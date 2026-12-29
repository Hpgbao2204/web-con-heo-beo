const sentences = [
  ["The smallest of seven brothers heard a plan to leave them in the woods.","Cậu út trong bảy anh em nghe được kế hoạch bỏ họ trong rừng."],
  ["He filled his pockets with white stones and dropped them along the path.","Cậu nhét đầy sỏi trắng vào túi rồi thả dọc lối đi."],
  ["The stones showed them the way home in the moonlight.","Ánh trăng chiếu lên sỏi dẫn họ về nhà."],
  ["The next time he had only bread, and the birds ate it.","Lần sau cậu chỉ có bánh mì và bị chim ăn mất."],
  ["The boys found a house where a hungry giant lived.","Anh em tìm được một căn nhà có gã khổng lồ đói bụng sống trong đó."],
  ["They ran away at night, but the giant followed in magic boots.","Họ trốn đi lúc đêm nhưng gã đuổi theo bằng đôi hia thần."],
  ["When he stopped to sleep, the little boy pulled off the boots.","Khi gã dừng lại ngủ, cậu bé tháo đôi hia của gã ra."],
  ["They became small enough to fit him and carried him home in a few steps.","Đôi hia thu nhỏ vừa chân và đưa cậu về trong vài bước."]
];
const focusWords = 'plan path moonlight brothers filled white stones'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",0]];
const questions = [
  ["What first showed the boys the way home?",["Flowers","White stones","Bread"],1,2],
  ["Trong truyện, “plan” có nghĩa gì?",["kế hoạch","ánh trăng","đã đổ đầy"],0,0],
  ["Điền từ còn thiếu: He filled his pockets with white stones and dropped them along the ___.",["brothers","moonlight","path"],2,1]
];
