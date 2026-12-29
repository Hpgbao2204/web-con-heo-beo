const sentences = [
  ["Every night a golden apple disappeared from the garden of a king.","Mỗi đêm một quả táo vàng biến mất khỏi vườn của nhà vua."],
  ["His youngest son stayed awake and saw a golden bird take one.","Con trai út thức canh và thấy một con chim vàng lấy táo."],
  ["He followed the bird and met a fox who knew where it lived.","Chàng đuổi theo chim và gặp một con cáo biết nó sống ở đâu."],
  ["“Take the bird, but leave the golden cage behind,” said the fox.","Cáo dặn, “Lấy chim thôi, hãy bỏ lại lồng vàng.”"],
  ["The prince thought the bird would look better in the golden cage.","Hoàng tử nghĩ chim sẽ đẹp hơn trong lồng vàng."],
  ["As soon as he touched it, the bird cried out and the guards caught him.","Chàng vừa chạm vào lồng thì chim kêu lên và lính canh bắt chàng."],
  ["To win his freedom he had to bring the king a golden horse.","Để được tự do, chàng phải mang về cho vị vua ấy một con ngựa vàng."],
  ["This time he listened to the fox and left the golden saddle behind.","Lần này chàng nghe lời cáo và bỏ lại yên vàng."],
  ["He returned with both the horse and the bird.","Chàng trở về cùng cả ngựa lẫn chim."]
];
const focusWords = 'apple disappeared awake cage guards freedom listened'.split(' ');
const grammar = [["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",2],["Hai sự việc nối tiếp","as soon as + mệnh đề","“As soon as” cho biết việc sau xảy ra ngay khi việc trước diễn ra.",5]];
const questions = [
  ["What did the prince have to find to be free?",["A magic ring","A golden horse","A golden key"],1,6],
  ["Trong truyện, “apple” có nghĩa gì?",["quả táo","thức, tỉnh táo","lính canh"],0,0],
  ["Điền từ còn thiếu: Every night a golden apple ___ from the garden of a king.",["cage","awake","disappeared"],2,0]
];
