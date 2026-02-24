# coding=utf-8
"""
Backend for MAX_APP: serve static (Vite build) and accept orders via /api/send-order.
Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in environment (e.g. on Джино).
"""
import os
from pathlib import Path

import requests
from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__, static_folder=None)

# CORS for frontend on same or different origin
@app.after_request
def cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return response

TELEGRAM_BOT_TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '')
TELEGRAM_CHAT_ID = os.environ.get('TELEGRAM_CHAT_ID', '')

# Directory with Vite build output (index.html + assets)
DIST = Path(__file__).resolve().parent.parent / 'dist'


@app.route('/api/send-order', methods=['POST', 'OPTIONS'])
def send_order():
    if request.method == 'OPTIONS':
        return jsonify({'status': 'ok'}), 200

    try:
        data = request.json or {}
        phone = data.get('phone')
        address = data.get('address', '')
        cart = data.get('cart', [])
        user = data.get('user', {})
    except Exception:
        return jsonify({'error': 'Некорректный формат данных.'}), 400

    if not phone or not cart or not user:
        return jsonify({'error': 'Неполные данные заказа.'}), 400

    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        return jsonify({'error': 'Сервер не настроен для приёма заказов.'}), 503

    total_amount = sum(item.get('price', 0) * item.get('qty', 0) for item in cart)
    total_amount_text = f"{total_amount:,}".replace(',', ' ')

    items_list = [
        f"• {item.get('name', '')}\n×{item.get('qty', 0)} — {item.get('price', 0) * item.get('qty', 0):,} ₽".replace(',', ' ')
        for item in cart
    ]
    items_text = "\n\n".join(items_list)

    user_name = f"{user.get('first_name', 'Гость')} {user.get('last_name', '')}".strip()
    user_mention = f"@{user.get('username')}" if user.get('username') else ''
    address_text = f"Адрес: {address}\n" if address else ""

    msg = (
        f"<b>Новый заказ (НейроСинк)</b>\n\n"
        f"<b>Клиент:</b> {user_name} {user_mention}\n"
        f"<b>Телефон:</b> <a href=\"tel:{phone}\">{phone}</a>\n"
        f"{address_text}"
        f"<b>Состав заказа:</b>\n\n{items_text}\n\n"
        f"<b>Итого: {total_amount_text} ₽</b>"
    )

    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {'chat_id': TELEGRAM_CHAT_ID, 'text': msg, 'parse_mode': 'HTML'}

    try:
        response = requests.post(url, json=payload, timeout=10)
        response.raise_for_status()
        return jsonify({'message': 'Заказ успешно отправлен!'}), 200
    except requests.exceptions.RequestException as e:
        print(f"Ошибка отправки в Telegram: {e}")
        return jsonify({'error': 'Ошибка при отправке в Telegram.'}), 500


@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_spa(path):
    if path.startswith('api/'):
        return jsonify({'error': 'Not found'}), 404
    file_path = DIST / path
    if path and file_path.is_file():
        return send_from_directory(DIST, path)
    return send_from_directory(DIST, 'index.html')


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
