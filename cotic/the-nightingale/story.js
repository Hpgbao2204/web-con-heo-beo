const sentences = [
  ["The emperor heard about a bird whose song made people cry.","Hoàng đế nghe kể về một con chim có tiếng hót khiến người ta rơi lệ."],
  ["A girl from the kitchen led him to a small brown nightingale.","Một cô bé làm việc trong bếp dẫn ông tới một chú họa mi nhỏ màu nâu."],
  ["Its song brought tears to his eyes.","Tiếng hót khiến ông xúc động rơi nước mắt."],
  ["Then he received a golden bird that could sing the same tune all day.","Rồi ông nhận được con chim vàng có thể hát mãi một giai điệu suốt ngày."],
  ["Everyone forgot the real bird until the golden one broke.","Mọi người quên mất chim thật cho đến khi chim vàng hỏng."],
  ["One night the emperor lay sick, alone in his bed.","Một đêm hoàng đế nằm bệnh một mình trên giường."],
  ["The nightingale returned to his window and sang until the sun rose.","Họa mi quay lại cửa sổ và hót cho đến khi mặt trời mọc."],
  ["He felt better and promised to let the bird come and go as it pleased.","Ông thấy khỏe hơn và hứa để họa mi tự do đến rồi đi tùy thích."]
];
const focusWords = 'brown nightingale tears eyes received felt pleased'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",3],["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",4]];
const questions = [
  ["What helped the sick emperor?",["The real bird singing","A golden cage","A new bed"],0,6],
  ["Trong truyện, “brown” có nghĩa gì?",["nước mắt","đã nhận được","màu nâu"],2,1],
  ["Điền từ còn thiếu: A girl from the kitchen led him to a small brown ___.",["tears","nightingale","eyes"],1,1]
];
