const sentences = [
  ["Hansel and Gretel heard their father talking about the last piece of bread.","Hansel và Gretel nghe cha nói về mẩu bánh mì cuối cùng."],
  ["The next day he left them in the woods.","Hôm sau ông bỏ hai anh em trong rừng."],
  ["Hansel dropped bits of bread to mark the way home.","Hansel thả vụn bánh để đánh dấu đường về."],
  ["But the birds ate every bit.","Nhưng lũ chim ăn hết sạch."],
  ["The children found a little house made of cake.","Hai đứa trẻ tìm thấy một căn nhà nhỏ làm bằng bánh ngọt."],
  ["A witch lived there and wanted to eat them.","Một mụ phù thủy sống ở đó và muốn ăn thịt chúng."],
  ["Gretel asked the witch to show her how to open the oven.","Gretel nhờ mụ phù thủy chỉ cách mở lò nướng."],
  ["When the witch bent down, Gretel pushed her in and freed Hansel.","Khi mụ cúi xuống, Gretel đẩy mụ vào lò và giải thoát Hansel."],
  ["They found their way home with a bag of gold.","Hai anh em tìm được đường về nhà với một túi vàng."]
];
const focusWords = 'talking piece bits mark children cake show'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",7],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",5]];
const questions = [
  ["Who ate the bread on the path?",["The birds","A witch","Two mice"],0,3],
  ["Trong truyện, “talking” có nghĩa gì?",["những mẩu nhỏ","trẻ em, những đứa con","đang nói chuyện"],2,0],
  ["Điền từ còn thiếu: Hansel and Gretel heard their father talking about the last ___ of bread.",["bits","piece","mark"],1,0]
];
