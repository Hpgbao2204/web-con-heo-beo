const sentences = [
  ["Each morning twelve princesses needed new shoes.","Sáng nào mười hai nàng công chúa cũng cần giày mới."],
  ["Their father locked the door at night, so how could the shoes wear out?","Vua cha khóa cửa mỗi đêm, vậy làm sao giày lại mòn được?"],
  ["An old soldier offered to find the answer.","Một người lính già tình nguyện tìm ra câu trả lời."],
  ["He poured away the drink they gave him and pretended to sleep.","Ông đổ đi ly nước họ đưa rồi giả vờ ngủ."],
  ["At midnight the oldest princess moved her bed and opened a secret door.","Nửa đêm, công chúa cả đẩy giường sang một bên và mở cánh cửa bí mật."],
  ["Under a magic coat, the soldier followed them without being seen.","Khoác áo choàng phép thuật, người lính theo sau mà không bị nhìn thấy."],
  ["He picked a silver branch as they crossed a forest under the ground.","Ông bẻ một cành bạc khi họ băng qua khu rừng dưới lòng đất."],
  ["On the other side of a lake they danced until their shoes wore out.","Ở bên kia hồ, họ nhảy múa đến mòn cả giày."],
  ["The next morning he showed the king the branch and told him everything.","Sáng hôm sau ông đưa cành cây cho nhà vua và kể lại mọi chuyện."]
];
const focusWords = 'twelve princesses needed wear find answer midnight'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",1],["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",7]];
const questions = [
  ["What did the soldier take from the forest?",["A silver branch","A golden shoe","A red rose"],0,6],
  ["Trong truyện, “twelve” có nghĩa gì?",["đã cần","tìm thấy","mười hai"],2,0],
  ["Điền từ còn thiếu: Each morning twelve ___ needed new shoes.",["needed","princesses","wear"],1,0]
];
