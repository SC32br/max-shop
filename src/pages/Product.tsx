import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById, getProductImagePath } from '@/config/catalog'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import styles from './Product.module.css'

export function Product() {
  const { productId } = useParams<{ productId: string }>()
  const product = productId ? getProductById(productId) : undefined
  const { add } = useCart()
  const { has, toggle } = useFavorites()
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<'gallery' | 'video'>('gallery')
  const [fullscreenOpen, setFullscreenOpen] = useState(false)
  const [fullscreenTab, setFullscreenTab] = useState<'photo' | 'video'>('photo')

  if (!productId) {
    return (
      <main className={styles.main}>
        <p>Товар не указан.</p>
        <Link to="/catalog">В каталог</Link>
      </main>
    )
  }

  if (!product) {
    return (
      <main className={styles.main}>
        <p>Товар не найден.</p>
        <Link to="/catalog">В каталог</Link>
      </main>
    )
  }

  const fav = has(product.id)
  const price = product.priceFrom ?? null
  const images = product.imageIds.map((key) => getProductImagePath(key))
  const mainImage = images[activeImageIndex] ?? images[0]

  const openFullscreen = (tab: 'photo' | 'video') => {
    setFullscreenTab(tab)
    setFullscreenOpen(true)
  }

  return (
    <main className={styles.main}>
      <div className={styles.gallery}>
        <button
          type="button"
          className={styles.mainImageWrap}
          onClick={() => openFullscreen('photo')}
          aria-label="Открыть фото в полном размере"
        >
          {mainImage ? (
            <img src={mainImage} alt="" className={styles.mainImage} />
          ) : (
            <div className={styles.placeholder} />
          )}
        </button>
        {images.length > 1 && (
          <div className={styles.thumbs}>
            {images.map((src, i) => (
              <button
                key={product.imageIds[i] ?? i}
                type="button"
                className={`${styles.thumb} ${i === activeImageIndex ? styles.thumbActive : ''}`}
                onClick={() => setActiveImageIndex(i)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          className={activeTab === 'gallery' ? styles.tabActive : styles.tab}
          onClick={() => setActiveTab('gallery')}
        >
          Фото
        </button>
        {product.videoUrl && (
          <button
            type="button"
            className={activeTab === 'video' ? styles.tabActive : styles.tab}
            onClick={() => setActiveTab('video')}
          >
            Обзор
          </button>
        )}
      </div>
      {activeTab === 'video' && product.videoUrl && (
        <div className={styles.videoWrap}>
          <button type="button" className={styles.videoOverlay} onClick={() => openFullscreen('video')} aria-label="Открыть видео на весь экран" />
          <iframe
            src={product.videoUrl}
            title="Обзор"
            className={styles.video}
            allowFullScreen
          />
        </div>
      )}

      <h1 className={styles.title}>{product.name}</h1>
      {price != null && <p className={styles.price}>от {price.toLocaleString('ru-RU')} ₽</p>}
      {product.description && <p className={styles.desc}>{product.description}</p>}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.favBtn}
          onClick={() => toggle(product.id)}
          aria-label={fav ? 'Убрать из избранного' : 'В избранное'}
        >
          {fav ? '♥' : '♡'} Избранное
        </button>
        {price != null && (
          <button
            type="button"
            className={styles.addBtn}
            onClick={() => add(product.id, product.name, price)}
          >
            В корзину
          </button>
        )}
        {price == null && (
          <Link to="/chekklimat" className={styles.addBtn}>
            Оставить заявку
          </Link>
        )}
      </div>

      <Link to="/catalog" className={styles.backLink}>
        ← В каталог
      </Link>

      {fullscreenOpen && (
        <div className={styles.fullscreenOverlay} onClick={() => setFullscreenOpen(false)} role="presentation">
          <div className={styles.fullscreenContent} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.fullscreenClose} onClick={() => setFullscreenOpen(false)} aria-label="Закрыть">
              ×
            </button>
            <div className={styles.fullscreenTabs}>
              <button type="button" className={fullscreenTab === 'photo' ? styles.ftabActive : styles.ftab} onClick={() => setFullscreenTab('photo')}>Фото</button>
              {product.videoUrl && <button type="button" className={fullscreenTab === 'video' ? styles.ftabActive : styles.ftab} onClick={() => setFullscreenTab('video')}>Обзор</button>}
            </div>
            {fullscreenTab === 'photo' && (
              <div className={styles.fullscreenGallery}>
                {images.map((src, i) => (
                  <img key={product.imageIds[i] ?? i} src={src} alt="" className={styles.fullscreenImg} />
                ))}
              </div>
            )}
            {fullscreenTab === 'video' && product.videoUrl && (
              <iframe src={product.videoUrl} title="Обзор" className={styles.fullscreenVideo} allowFullScreen />
            )}
          </div>
        </div>
      )}
    </main>
  )
}
