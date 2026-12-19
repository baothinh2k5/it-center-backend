# Hướng dẫn Kiểm thử Postman, Đưa lên GitHub & Triển khai Render

Tài liệu hướng dẫn từng bước hoàn thành đầy đủ **7 yêu cầu triển khai** trong `BTTRIENKHAIWEB.pdf`.

---

## Phần 1: Chạy Local & Kiểm thử bằng Postman (Bước 4)

### 1.1. Khởi động server local
```powershell
cd d:\ccnpmm\week7_1
npm start
```
Server chạy tại: `http://localhost:3000`

### 1.2. Các Request cần test trên Postman (Local)
*(Sau khi deploy lên Render ở Phần 3, chỉ cần thay `http://localhost:3000` bằng `https://<ten-service>.onrender.com` để kiểm tra qua Internet.)*

| # | Chức năng | Method | URL Test (Local) | Kết quả mong đợi |
| :-: | :--- | :---: | :--- | :--- |
| 1 | Kiểm tra trạng thái Server | `GET` | `http://localhost:3000/health` | `200 OK`, `status: "OK"`, thông báo đang hoạt động |
| 2 | Lấy thông tin trung tâm | `GET` | `http://localhost:3000/api/center` | `200 OK`, có `name`, `address`, `phone`, `email` |
| 3a | Lấy toàn bộ danh sách khóa học | `GET` | `http://localhost:3000/api/courses` | `200 OK`, trả về `total: 6` khóa học đầy đủ thuộc tính |
| 3b | Lọc các khóa học đang mở | `GET` | `http://localhost:3000/api/courses?status=true` | `200 OK`, chỉ trả về `total: 4` khóa học có `status: true` |
| 4a | Xem chi tiết khóa học tồn tại | `GET` | `http://localhost:3000/api/courses/1` | `200 OK`, trả về khóa học có `id: 1` |
| 4b | Xem chi tiết khóa học **không tồn tại** | `GET` | `http://localhost:3000/api/courses/999` | `404 Not Found`, thông báo `Không tìm thấy khóa học có id = 999` |
| 5a | Tìm kiếm khóa học (không phân biệt hoa/thường) | `GET` | `http://localhost:3000/api/courses/search?name=React` | `200 OK`, trả về 2 khóa học chứa `React` |
| 5b | Tìm kiếm bằng chữ thường | `GET` | `http://localhost:3000/api/courses/search?name=react` | `200 OK`, kết quả giống `5a` |
| 5c | Tìm kiếm không có kết quả | `GET` | `http://localhost:3000/api/courses/search?name=Blockchain` | `404 Not Found`, thông báo không tìm thấy khóa học phù hợp |

---

## Phần 2: Đưa mã nguồn lên GitHub (Bước 5)

Thư mục `d:\ccnpmm\week7_1` đã được khởi tạo sẵn Git (`git init`) và commit đầy đủ mã nguồn sạch (đã bỏ qua `node_modules/` qua `.gitignore`).

### Các bước đẩy lên GitHub:
1. Đăng nhập **https://github.com** → bấm **New repository**.
2. Đặt tên repo (ví dụ: `it-center-backend`), chọn **Public**, **không** tích chọn *Add a README file* → bấm **Create repository**.
3. Chạy 2 lệnh sau trong PowerShell tại `d:\ccnpmm\week7_1` (thay `<USERNAME>` bằng tên GitHub của bạn):

```powershell
cd d:\ccnpmm\week7_1
git remote add origin https://github.com/<USERNAME>/it-center-backend.git
git push -u origin main
```

---

## Phần 3: Triển khai Backend lên Render bằng Docker (Bước 6)

Dự án đã có sẵn `Dockerfile`, `.dockerignore` và `render.yaml` cấu hình `runtime: docker`.

1. Truy cập **https://dashboard.render.com** và đăng nhập bằng tài khoản **GitHub**.
2. Bấm **New +** → chọn **Web Service**.
3. Chọn repository **`it-center-backend`** vừa đẩy lên ở Phần 2 → bấm **Connect**.
4. Điền cấu hình (Render sẽ tự phát hiện `Dockerfile`):
   - **Name:** `it-center-backend` *(tùy chọn)*
   - **Language / Runtime:** `Docker`
   - **Branch:** `main`
   - **Root Directory:** *(để trống)*
   - **Dockerfile Path:** `./Dockerfile`
   - **Instance Type:** `Free`
   - *(Trong mục Advanced → Health Check Path điền `/health`)*
5. Bấm **Deploy Web Service** và đợi 1–2 phút để Render build Docker image và chuyển sang trạng thái **Live** (màu xanh).
6. Copy đường dẫn Internet do Render cấp, có dạng:
   `https://it-center-backend-xxxx.onrender.com`

---

## Phần 4: Kiểm tra các API thông qua địa chỉ Internet (Bước 7)

Thay `<RENDER_URL>` bằng đường dẫn thật từ Render và gửi lại trên **Postman** (hoặc mở trực tiếp trên trình duyệt) để chụp màn hình nộp bài:

1. `GET https://<RENDER_URL>/health`
2. `GET https://<RENDER_URL>/api/center`
3. `GET https://<RENDER_URL>/api/courses`
4. `GET https://<RENDER_URL>/api/courses?status=true`
5. `GET https://<RENDER_URL>/api/courses/1`
6. `GET https://<RENDER_URL>/api/courses/999` *(chứng minh xử lý không tìm thấy khóa học)*
7. `GET https://<RENDER_URL>/api/courses/search?name=React`

> **Lưu ý gói Free của Render:** Nếu server không có request trong 15 phút, Render sẽ tạm ngủ (spin down); request đầu tiên sau đó có thể mất ~20–40 giây để khởi động lại, các request tiếp theo sẽ phản hồi ngay lập tức.
