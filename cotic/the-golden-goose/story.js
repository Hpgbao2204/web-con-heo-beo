const sentences = [
  ["A boy shared his bread with an old man in the woods.","Một cậu bé chia bánh mì với một ông lão trong rừng."],
  ["The man showed him a golden goose under a tree.","Ông chỉ cho cậu một con ngỗng vàng dưới gốc cây."],
  ["A girl tried to take a feather, but her hand stuck to the goose.","Một cô gái định lấy một chiếc lông nhưng tay cô dính vào con ngỗng."],
  ["Her sisters tried to help and got stuck too.","Các chị em của cô cố giúp rồi cũng bị dính theo."],
  ["Soon seven people were walking behind the boy.","Chẳng mấy chốc bảy người nối đuôi cậu bé."],
  ["A princess who never laughed saw them from her window.","Một công chúa chưa từng cười nhìn thấy họ từ cửa sổ."],
  ["When the goose turned around, all seven fell down together.","Khi ngỗng quay đầu, cả bảy người cùng ngã nhào."],
  ["The princess laughed so hard that the king came running.","Công chúa cười lớn đến nỗi nhà vua phải chạy tới xem."]
];
const focusWords = 'goose feather hand stuck sisters running shared'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",2]];
const questions = [
  ["What made the princess laugh?",["Seven people fell down.","A bird sang.","A boy danced."],0,6],
  ["Trong truyện, “goose” có nghĩa gì?",["bàn tay","chị em gái","con ngỗng"],2,1],
  ["Điền từ còn thiếu: A girl tried to take a ___, but her hand stuck to the goose.",["hand","feather","stuck"],1,2]
];
