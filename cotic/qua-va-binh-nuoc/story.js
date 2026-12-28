const sentences = [
  ["It was a hot day, and a crow was thirsty.","Trời nóng nực và một con quạ đang khát nước."],
  ["She flew over a garden and saw a tall pitcher.","Quạ bay qua một khu vườn và nhìn thấy một cái bình cao."],
  ["There was a little water at the bottom.","Dưới đáy bình có một ít nước."],
  ["She tried to drink, but her beak was too short.","Quạ cố uống nhưng mỏ của nó quá ngắn."],
  ["She tried to push the pitcher over, but it was too heavy.","Quạ cố đẩy bình cho đổ nhưng bình quá nặng."],
  ["Then she saw some small stones on the ground.","Rồi quạ thấy vài viên sỏi nhỏ trên mặt đất."],
  ["She picked up a stone and dropped it into the pitcher.","Quạ nhặt một viên sỏi và thả vào bình."],
  ["The water rose a little.","Nước dâng lên một chút."],
  ["She dropped in more stones, one by one.","Quạ thả thêm từng viên sỏi một."],
  ["At last, the water was high enough for her to drink.","Cuối cùng, mực nước đã đủ cao để quạ uống được."]
];
const focusWords = 'crow thirsty pitcher bottom beak stones enough'.split(' ');
const grammar = [["Đủ để làm gì","tính từ + enough + for + người + to V","“Enough” đứng sau “high”. Cụm “for her to drink” cho biết mực nước đủ cao để quạ uống được.",9]];
const questions = [
  ["What did the crow need?",["Food","Water","A tree"],1,0],
  ["Why did she fail to push the pitcher over?",["It was too heavy.","It was empty.","It was hot."],0,4],
  ["What made the water rise?",["Rain","Sand","Stones"],2,8]
];
