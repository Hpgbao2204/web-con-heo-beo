const sentences = [
  ["A prince sent a princess a rose and a bird that sang beautifully.","Một hoàng tử gửi tặng công chúa một đóa hồng và một con chim hót rất hay."],
  ["She wanted toys instead and sent both gifts back.","Nàng thích đồ chơi hơn nên trả lại cả hai món quà."],
  ["The prince put on old clothes and got work looking after the pigs.","Hoàng tử mặc đồ cũ và xin được việc chăn lợn."],
  ["He made a little pot that played music.","Chàng làm một chiếc nồi nhỏ biết chơi nhạc."],
  ["The princess gave him ten kisses for the pot.","Công chúa đổi mười nụ hôn lấy chiếc nồi."],
  ["Then he made a toy that could play every dance in the world.","Sau đó chàng làm món đồ chơi có thể phát mọi điệu nhảy trên đời."],
  ["The king caught them together and sent them both away.","Nhà vua bắt gặp hai người bên nhau và đuổi cả hai đi."],
  ["The prince showed her who he was and went home alone.","Hoàng tử tiết lộ thân phận rồi một mình trở về."]
];
const focusWords = 'beautifully toys instead looking pigs kisses prince'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",5],["Quá khứ đơn bất quy tắc","chủ ngữ + V2","Những động từ như “give – gave”, “see – saw” và “go – went” biến đổi khi kể chuyện quá khứ. Tra động từ trong câu để xem nghĩa.",0]];
const questions = [
  ["What did the prince look after?",["Geese","Pigs","Sheep"],1,2],
  ["Trong truyện, “beautifully” có nghĩa gì?",["một cách tuyệt đẹp","thay vào đó","đàn heo"],0,0],
  ["Điền từ còn thiếu: She wanted ___ instead and sent both gifts back.",["looking","instead","toys"],2,1]
];
