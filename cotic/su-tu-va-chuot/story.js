const sentences = [
  ["One hot day, a big lion was sleeping under a tree.","Một ngày nóng nực, một con sư tử to lớn đang ngủ dưới gốc cây."],
  ["A little mouse was playing near him.","Một chú chuột nhỏ đang chơi gần đó."],
  ["The mouse did not see the lion, and it ran over his big paw.","Chú chuột không nhìn thấy sư tử, và nó chạy qua bàn chân to của sư tử."],
  ["The lion woke up. He was very angry.","Sư tử tỉnh dậy. Nó rất tức giận."],
  ["He caught the mouse with his paw.","Nó tóm lấy chú chuột bằng bàn chân của mình."],
  ["\"I am going to eat you,\" said the lion.","\"Ta sẽ ăn thịt ngươi,\" sư tử nói."],
  ["\"Please, don't eat me!\" said the little mouse.","\"Xin đừng ăn thịt tôi!\" chú chuột nhỏ nói."],
  ["\"Please let me go. One day I will help you.\"","\"Xin hãy thả tôi ra. Một ngày nào đó tôi sẽ giúp ông.\""],
  ["The lion laughed. \"You are so small! How can you help me?\"","Sư tử cười phá lên. \"Ngươi bé tí như thế! Làm sao ngươi giúp được ta?\""],
  ["But the lion was not very hungry, so he let the mouse go.","Nhưng sư tử không đói lắm, nên nó thả chú chuột đi."],
  ["A few days later, some hunters came to the forest.","Vài ngày sau, mấy người thợ săn đến khu rừng."],
  ["They put a big net between the trees.","Họ giăng một tấm lưới lớn giữa những cái cây."],
  ["The lion walked into the net, and he could not get out.","Sư tử bước vào tấm lưới, và nó không thể thoát ra được."],
  ["He pulled and pulled, but the net was too strong.","Nó kéo mãi kéo mãi, nhưng tấm lưới quá chắc."],
  ["He roared very loudly.","Nó gầm lên thật to."],
  ["The little mouse heard the lion and ran to him.","Chú chuột nhỏ nghe thấy tiếng sư tử và chạy đến."],
  ["\"Don't worry,\" said the mouse. \"I can help you.\"","\"Đừng lo,\" chú chuột nói. \"Tôi có thể giúp ông.\""],
  ["With her small, sharp teeth, she bit the ropes, one by one.","Bằng những chiếc răng nhỏ, sắc, chú cắn đứt từng sợi dây một."],
  ["Soon there was a big hole in the net, and the lion was free!","Chẳng mấy chốc tấm lưới có một lỗ thủng lớn, và sư tử được tự do!"],
  ["\"Thank you, little friend,\" said the lion. \"You were right.\"","\"Cảm ơn bạn nhỏ,\" sư tử nói. \"Bạn đã đúng.\""],
  ["From that day, the lion and the mouse were good friends.","Từ ngày đó, sư tử và chuột trở thành đôi bạn thân."]
];
const focusWords = ["lion","mouse","ropes","hunters","roared","pulled","worry","friend","small","playing"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",16],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",2]
];
const questions = [
  ["Who was playing near the lion?",["A hare","A bird","A little mouse"],2,1],
  ["“lion” có nghĩa là gì?",["sư tử","con chuột","những sợi dây"],0,0],
  ["Điền từ theo đúng lời truyện. He caught the ___ with his paw.",["lion","mouse","ropes"],1,4],
  ["Sự việc nào xảy ra trước trong truyện?",["The mouse did not see the lion, and it ran over his big paw.","The lion laughed. \"You are so small! How can you help me?\"","Soon there was a big hole in the net, and the lion was free!"],0,2]
];
