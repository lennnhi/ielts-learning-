# IELTS Learning Hub — hướng dẫn triển khai

Bạn không cần mở các file code để đọc. Làm theo từng bước dưới đây. File này là hướng dẫn.

## 1. Tạo cơ sở dữ liệu và đăng nhập bằng Supabase
1. Vào https://supabase.com/ và đăng ký/đăng nhập bằng Google.
2. Chọn **New project**, đặt tên `ielts-learning-hub`, tạo mật khẩu database và chọn khu vực gần Việt Nam nếu có.
3. Khi project tạo xong, vào **SQL Editor** → **New query**.
4. Mở file `supabase-setup.sql`, sao chép toàn bộ nội dung, dán vào SQL Editor và bấm **Run**.
5. Vào **Project Settings → API** (hoặc **Connect**) và sao chép **Project URL** cùng **anon/public key**. Không dùng service_role key.

## 2. Kết nối website với Supabase
1. Mở file `app.js` bằng trình soạn thảo văn bản (Notepad).
2. Thay `YOUR_SUPABASE_URL` bằng Project URL.
3. Thay `YOUR_SUPABASE_ANON_KEY` bằng anon/public key.
4. Lưu file.

## 3. Đưa mã nguồn lên GitHub
1. Vào https://github.com/ và tạo tài khoản/đăng nhập.
2. Bấm dấu **+** → **New repository**, đặt tên `ielts-learning-hub`, chọn Public hoặc Private, rồi Create repository.
3. Trong repository, bấm **Add file → Upload files**.
4. Kéo 4 file `index.html`, `style.css`, `app.js`, `supabase-setup.sql` vào vùng upload. Không cần tải README lên nếu không muốn.
5. Bấm **Commit changes**.

## 4. Xuất bản bằng Vercel
1. Vào https://vercel.com/dashboard.
2. Bấm **Add New → Project**.
3. Chọn repository `ielts-learning-hub` → **Import**.
4. Framework Preset chọn **Other**; Build Command để trống; Output Directory để trống hoặc `.`.
5. Bấm **Deploy**. Vercel sẽ tạo link dạng `https://ten-du-an.vercel.app`.

## 5. Bật xác nhận email (nếu cần)
Trong Supabase → Authentication → URL Configuration, thêm link Vercel vào Site URL và Redirect URLs. Trong Authentication → Providers → Email, giữ Email provider bật. Tùy cài đặt xác nhận email, người dùng có thể cần bấm link trong email trước khi đăng nhập.

## Lưu ý
- Đây là bản nền tảng đầu tiên: có đăng nhập, lưu trạng thái bài học ngày đầu và band tự nhập cho 4 kỹ năng.
- Nội dung 180 ngày, audio Listening, bài đọc đầy đủ và chấm Writing/Speaking chưa được xây hoàn chỉnh trong bản này.
- Không chia sẻ mật khẩu database hay anon key riêng tư. Anon/public key được dùng phía trình duyệt; bảo vệ dữ liệu bằng Row Level Security đã cấu hình trong SQL.
- Mỗi tài khoản có dữ liệu tiến độ riêng. Bản hiện tại chỉ lưu trạng thái một bài học mẫu và điểm 4 kỹ năng; không tự tạo chấm điểm IELTS chính thức.
