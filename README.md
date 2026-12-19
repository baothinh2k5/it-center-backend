# IT Training Center Backend API (Node.js + Express)

Ứng dụng Backend cung cấp thông tin về trung tâm đào tạo tin học và các khóa học, sẵn sàng triển khai lên **Render**.

## Danh sách Endpoints

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :---: | :--- | :--- |
| 1. Kiểm tra trạng thái Server | `GET` | `/health` | Trả về trạng thái hoạt động của server |
| 2. Lấy thông tin trung tâm | `GET` | `/api/center` | Trả về tên, địa chỉ, SĐT, email trung tâm |
| 3. Hiển thị danh sách khóa học | `GET` | `/api/courses` | Lấy tất cả khóa học; lọc khóa đang mở bằng `?status=true` |
| 4. Xem chi tiết khóa học | `GET` | `/api/courses/:id` | Lấy chi tiết khóa học theo `id` (trả về `404` nếu không tồn tại) |
| 5. Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm theo tên khóa học không phân biệt chữ hoa/thường |

## Chạy Local

```powershell
npm install
npm start
```

Mặc định server chạy tại `http://localhost:3000`. Xem hướng dẫn test Postman và triển khai GitHub + Render chi tiết trong file `POSTMAN_AND_DEPLOY_GUIDE.md`.
