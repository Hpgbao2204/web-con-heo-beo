const sentences = [
  ["Two brothers shared the land their father had left them.","Hai anh em chia nhau đất đai cha để lại."],
  ["The older brother took the house and all the fields.","Người anh lấy ngôi nhà và toàn bộ ruộng đồng."],
  ["The younger brother got just one starfruit tree.","Người em chỉ được một cây khế."],
  ["One day, a giant bird came to eat the ripe fruit.","Một hôm, một con chim khổng lồ tới ăn những quả khế chín."],
  ["“If you eat it all, what will I sell?” asked the younger brother.","Người em hỏi, “Chim ăn hết thì tôi lấy gì để bán?”"],
  ["“Bring a small bag and I will pay you in gold,” said the bird.","Chim nói, “Hãy mang một chiếc túi nhỏ, ta sẽ trả cho anh bằng vàng.”"],
  ["The bird carried him across the sea to an island of gold.","Chim chở người em vượt biển tới một hòn đảo đầy vàng."],
  ["He filled his small bag and flew home safely.","Người em bỏ vàng đầy túi nhỏ rồi bay về nhà an toàn."],
  ["His older brother wanted the tree and offered his house for it.","Người anh muốn lấy cây khế nên đề nghị đổi cả ngôi nhà."],
  ["When the bird came back, the older brother brought a huge bag.","Khi chim quay lại, người anh mang theo một chiếc túi khổng lồ."],
  ["He took so much gold that the bird could barely fly.","Người anh lấy nhiều vàng đến nỗi chim gần như không thể bay."],
  ["A strong wind blew, and the heavy bag pulled him into the sea.","Một cơn gió mạnh thổi tới, và chiếc túi nặng kéo người anh xuống biển."]
];
const focusWords = 'shared fields starfruit ripe gold barely heavy'.split(' ');
const grammar = [["Nhiều đến nỗi","so much + danh từ không đếm được + that …","“Gold” ở đây là vàng tính theo lượng. Dùng “so much” trước “gold” và “that” để dẫn ra kết quả.",10]];
const questions = [
  ["What did the younger brother get?",["A house","A tree","A boat"],1,2],
  ["How did the bird pay?",["With fruit","With land","With gold"],2,5],
  ["Why could the bird barely fly?",["The bag was too heavy.","It was sleepy.","It was lost."],0,10]
];
