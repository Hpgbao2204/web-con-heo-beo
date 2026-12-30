# Web con heo béo

[Trang chủ](https://hpgbao2204.github.io/web-con-heo-beo/) · [Heo học IELTS](https://hpgbao2204.github.io/web-con-heo-beo/hoc-ielts/) · [Góc cổ tích](https://hpgbao2204.github.io/web-con-heo-beo/cotic/) · [Heo học từ vựng](https://hpgbao2204.github.io/web-con-heo-beo/tu-vung/)

## Thêm tính năng

- Mỗi tính năng có một thư mục riêng ở gốc repo. Ví dụ, `hoc-ielts/index.html` mở tại `/web-con-heo-beo/hoc-ielts/`.
- Dùng HTML và CSS thuần, giữ tông hồng và hình ảnh chú heo. Các trang mới không cần bước build.
- Dùng đường dẫn tương đối như `./style.css` để liên kết vẫn đúng khi trang nằm dưới `/web-con-heo-beo/`.
- Thêm thẻ liên kết trong `index.html` ở gốc repo và đường dẫn GitHub Pages của tính năng mới vào đầu README.

## Xuất bản

Đẩy thay đổi lên nhánh riêng để chủ repo xem và merge. GitHub Pages tự cập nhật từ thư mục gốc của nhánh `main` sau khi merge. Repo đã tắt tự động triển khai lên Vercel trong `vercel.json`.
