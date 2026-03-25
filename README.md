# Inventory API

## 1) Cai dat

```bash
npm install
copy .env.example .env
```

Chinh sua `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/inventory_db
```

## 2) Chay du an

```bash
npm run dev
```

Server: `http://localhost:3000`

## 3) API da hoan thanh

### Product

- `POST /api/products`
  - Body:

```json
{
  "name": "Iphone 16",
  "price": 25000000,
  "description": "Dien thoai"
}
```

> Khi tao product moi, system tu dong tao 1 inventory tuong ung voi stock=0, reserved=0, soldCount=0.

### Inventory

- `GET /api/inventories` (co join product)
- `GET /api/inventories/:id` (co join product)

- `POST /api/inventories/add-stock`

```json
{
  "product": "<productId>",
  "quantity": 10
}
```

- `POST /api/inventories/remove-stock`

```json
{
  "product": "<productId>",
  "quantity": 2
}
```

- `POST /api/inventories/reservation`

```json
{
  "product": "<productId>",
  "quantity": 3
}
```

- `POST /api/inventories/sold`

```json
{
  "product": "<productId>",
  "quantity": 1
}
```

## 4) Luong test nhanh tren Postman

1. Tao product bang `POST /api/products`
2. `GET /api/inventories` de lay inventoryId va productId
3. Goi `add-stock`
4. Goi `remove-stock`
5. Goi `reservation`
6. Goi `sold`
7. Goi lai `GET /api/inventories/:id` de xem ket qua cuoi

## 5) Yeu cau Git

```bash
git init
git add .
git commit -m "Implement inventory APIs with auto inventory creation"
```

Neu ban da co remote:

```bash
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## 6) Nop file Word co hinh Postman

Da tao file mau: `BAOCAO_POSTMAN.md`.
Ban mo file nay, copy noi dung sang Word, chen anh man hinh ket qua Postman theo tung muc.
