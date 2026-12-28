const sentences = [
  ["A little mouse ran across the face of a sleeping lion.","Một chú chuột nhỏ chạy ngang mặt một con sư tử đang ngủ."],
  ["The lion woke up and caught the mouse in his paw.","Sư tử thức giấc và tóm lấy chuột trong lòng bàn chân."],
  ["“Please let me go,” said the mouse.","Chuột nói, “Xin hãy thả tôi ra.”"],
  ["“One day I will help you.”","“Một ngày nào đó tôi sẽ giúp ông.”"],
  ["The lion laughed, but he let the mouse go.","Sư tử bật cười nhưng vẫn thả chuột đi."],
  ["A few days later, the lion fell into a net.","Vài ngày sau, sư tử sa vào lưới."],
  ["The more he pulled, the tighter the net became.","Càng vùng vẫy, chiếc lưới càng siết chặt."],
  ["The mouse heard him and ran to help.","Chuột nghe tiếng sư tử và chạy tới giúp."],
  ["She cut the ropes with her little teeth.","Chuột dùng hàm răng nhỏ cắn đứt những sợi dây."],
  ["Even a small friend can make a big difference.","Ngay cả một người bạn bé nhỏ cũng có thể tạo nên khác biệt lớn lao."]
];
const focusWords = 'mouse lion caught paw net ropes teeth'.split(' ');
const grammar = [["Lời hứa với will","S + will + động từ nguyên mẫu","Chuột hứa sẽ giúp sư tử. Sau “will”, giữ nguyên động từ “help” dù chủ ngữ là ai.",3]];
const questions = [
  ["What did the lion catch?",["A mouse","A hare","A bird"],0,1],
  ["What trapped the lion?",["A door","A net","A tree"],1,5],
  ["How did the mouse cut the ropes?",["With a knife","With her feet","With her teeth"],2,8]
];
