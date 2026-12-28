# Góc cổ tích

[Thư viện](https://hpgbao2204.github.io/web-con-heo-beo/cotic/) · [Lọ Lem](https://hpgbao2204.github.io/web-con-heo-beo/cotic/cinderella/)

Trang chạy trực tiếp trên GitHub Pages. Mỗi truyện có địa chỉ riêng dạng `cotic/<tên-truyện>/`. Thêm `#on-tap` sau dấu gạch chéo cuối để mở thẳng bài ôn.

## Học và ôn tập

- Chạm vào một từ để nghe giọng Mỹ, xem phiên âm, từ loại, nghĩa và ví dụ. Chọn **Lưu từ** để thêm vào sổ chung.
- Bấm biểu tượng dịch ở cạnh câu để hiện hoặc ẩn tiếng Việt. Nút loa phát riêng câu đó. Thanh phát dưới cùng đọc liên tục.
- Bấm **Sổ từ** để ôn tất cả hoặc ôn những từ đến hạn. Từ mới lưu có thể ôn ngay. Nếu nhớ, khoảng cách ôn tăng dần từ 1 đến 3, 7, 14 và 30 ngày. Nếu chưa nhớ, ôn lại sau 10 phút.
- Chọn **Nhắc ôn từ**, đặt giờ, tải tệp `.ics` và thêm vào ứng dụng Lịch có bật thông báo. Đây là sự kiện lặp hằng ngày, kể cả ngày không có từ đến hạn. Xóa sự kiện trong Lịch để dừng.
- Tiến độ, kết quả gần nhất và sổ từ được lưu trong trình duyệt trên thiết bị hiện tại. Mở qua GitHub Pages để dùng chung sổ giữa các truyện. Khi mở tệp trực tiếp, trình duyệt có thể tách vùng lưu theo từng tệp.

## Thêm truyện

1. Tạo thư mục với tên chữ thường, không dấu, nối bằng gạch ngang. Sao chép `index.html` của một truyện sẵn có rồi đổi tiêu đề và `data-story` cho khớp tên thư mục.
2. Thêm một dòng vào `catalog.js`. Dùng `image` chứa đường dẫn ảnh vuông tính từ thư mục `cotic`, ví dụ `"image":"ten-truyen/bia.jpg"`. Sáu truyện đầu dùng `tile` đánh số từ 0 đến 5 trong `covers.png`.
3. Tạo `story.js` theo mẫu trong `dua-hau`. Giữ mảng `sentences` đúng cú pháp JSON để tạo audio. Mỗi câu có bản tiếng Anh và bản tiếng Việt. Chỉ số câu trong phần ngữ pháp và câu hỏi bắt đầu từ 0.
4. Thêm các từ mới vào `dictionary.js`. Mỗi dòng có phiên âm Mỹ, từ loại, nghĩa và một câu ngắn chứa chính từ đó. Trình đọc đang tách từ theo các nhóm chữ cái tiếng Anh A–Z. Viết đầy đủ từ rút gọn.
5. Chạy `narrate.ps1` bằng Windows PowerShell có giọng Microsoft Zira Desktop để tạo `story.wav`, `cues.js` và các tệp còn thiếu trong `words/`. Lưu các tệp này cùng mã nguồn để thiết bị khác nghe được mà không cần cài giọng đọc.
6. Mở thư viện, kiểm tra bìa, liên kết trực tiếp, tra từ, âm thanh và bài ôn trước khi push nhánh riêng.

Bản tiếng Anh và tiếng Việt được kể lại từ truyện dân gian Việt Nam, truyện Grimm và ngụ ngôn Aesop. Mức đọc A1–B1 là ước lượng cho các bản kể này.
