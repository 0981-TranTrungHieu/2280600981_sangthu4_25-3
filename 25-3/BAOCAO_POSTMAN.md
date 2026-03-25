# BAO CAO CHAY API INVENTORY TREN POSTMAN

## Thong tin sinh vien
- Ho ten:
- MSSV:
- Lop:

## 1) Tao Product (tu dong tao Inventory)
- API: `POST /api/products`
- Request body:

```json
{
  "name": "Iphone 16",
  "price": 25000000,
  "description": "Dien thoai"
}
```

- Ket qua: Dan hinh anh Postman vao day.

## 2) Lay danh sach Inventory (join Product)
- API: `GET /api/inventories`
- Ket qua: Dan hinh anh Postman vao day.

## 3) Lay Inventory theo ID (join Product)
- API: `GET /api/inventories/:id`
- Ket qua: Dan hinh anh Postman vao day.

## 4) Add Stock
- API: `POST /api/inventories/add-stock`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 10
}
```

- Ket qua: Dan hinh anh Postman vao day.

## 5) Remove Stock
- API: `POST /api/inventories/remove-stock`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 2
}
```

- Ket qua: Dan hinh anh Postman vao day.

## 6) Reservation
- API: `POST /api/inventories/reservation`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 3
}
```

- Ket qua: Dan hinh anh Postman vao day.

## 7) Sold
- API: `POST /api/inventories/sold`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 1
}
```

- Ket qua: Dan hinh anh Postman vao day.

## 8) Ket luan
- Inventory duoc tao tu dong khi tao Product.
- Cac API tang/giam stock, dat cho (reservation), va ban hang (sold) hoat dong dung theo yeu cau.
