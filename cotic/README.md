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
4. Thêm các từ mới vào `vocabulary.js`, được tải sau `dictionary.js`. Mỗi mục có phiên âm Mỹ, từ loại, nghĩa và ví dụ. Trình đọc giữ nguyên dấu nháy đơn giữa các chữ cái, ví dụ `don't` và `mother's`.
5. Với truyện mới dùng WAV, chạy `narrate.ps1` bằng Windows PowerShell có giọng Microsoft Zira Desktop để tạo `story.wav`, `cues.js` và các tệp còn thiếu trong `words/`. Script bỏ qua thư mục đã có `story.mp3` để giữ đồng bộ mốc phát. Khi thay một bản MP3, cập nhật cả `story.js`, `cues.js`, tệp âm thanh và phiên bản tài nguyên.
6. Mở thư viện, kiểm tra bìa, liên kết trực tiếp, tra từ, âm thanh và bài ôn trước khi push nhánh riêng.

## Bản đầy đủ

63 truyện có `edition: "full1"` trong `catalog.js` dùng nội dung Anh – Việt từ tài liệu do người dùng cung cấp. Mỗi cặp đoạn tương ứng với một lần bấm dịch hoặc nghe. Các truyện này dùng `story.mp3` với mốc phát riêng. Tiến độ và điểm ôn tập được lưu theo phiên bản. Sổ từ dùng chung giữa các phiên bản.

Mức A1–B1 là ước lượng. Phiên âm bổ sung có sử dụng dữ liệu từ [CMUdict](./CMUdict-LICENSE.txt).
