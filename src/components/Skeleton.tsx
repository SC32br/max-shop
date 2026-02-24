import styles from './Skeleton.module.css'

export function Skeleton({ className }: { className?: string }) {
  return <div className={[styles.skeleton, className].filter(Boolean).join(' ')} />
}

export function ProductCardSkeleton() {
  return (
    <div className={styles.card}>
      <Skeleton className={styles.image} />
      <Skeleton className={styles.line} />
      <Skeleton className={styles.lineShort} />
      <Skeleton className={styles.button} />
    </div>
  )
}
