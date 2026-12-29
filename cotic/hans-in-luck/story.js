const sentences = [
  ["After seven years of work, a young man got a heavy piece of gold.","Sau bảy năm làm việc một chàng trai được trả một cục vàng nặng."],
  ["He wanted to get home fast, so he traded it for a horse.","Muốn về nhà nhanh nên anh đổi vàng lấy ngựa."],
  ["The horse threw him off, and he traded it for a cow.","Ngựa hất anh xuống nên anh đổi lấy bò."],
  ["He got no milk from the cow and took a pig instead.","Bò không cho sữa nên anh đổi lấy lợn."],
  ["Soon he had a goose, then a heavy stone to work with.","Chẳng bao lâu anh lại có một con ngỗng rồi một hòn đá nặng để làm việc."],
  ["He put the stone down by a well to get a drink.","Anh đặt đá bên giếng để uống nước."],
  ["It fell into the well and his hands were free.","Đá rơi xuống giếng và hai tay anh được tự do."],
  ["He ran home to his mother, happier than ever.","Anh chạy về với mẹ, hạnh phúc hơn bao giờ hết."]
];
const focusWords = 'traded horse milk happier work heavy gold'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",1],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",0]];
const questions = [
  ["What fell into the well?",["A horse","A goose","A stone"],2,6],
  ["Trong truyện, “traded” có nghĩa gì?",["làm việc","đã trao đổi","sữa"],1,1],
  ["Điền từ còn thiếu: He wanted to get home fast, so he traded it for a ___.",["horse","happier","milk"],0,1]
];
