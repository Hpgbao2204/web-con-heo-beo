const sentences = [
  ["A boy watched the sheep on a hill.","Một cậu bé trông đàn cừu trên đồi."],
  ["The sheep ate grass all day.","Đàn cừu ăn cỏ suốt ngày."],
  ["The boy was bored.","Cậu bé thấy chán."],
  ["“Wolf! Help me!” he shouted.","Cậu hét lên, “Sói! Cứu cháu!”"],
  ["The people in the village ran up the hill.","Dân làng chạy lên đồi."],
  ["There was no wolf, and the boy laughed.","Chẳng có con sói nào, còn cậu bé thì cười."],
  ["The next day, he played the same trick.","Hôm sau, cậu lại giở trò cũ."],
  ["On the third day, a real wolf came.","Đến ngày thứ ba, một con sói thật xuất hiện."],
  ["“Please come!” the boy cried.","Cậu bé kêu lên, “Mọi người đến giúp cháu với!”"],
  ["This time, nobody came to help.","Lần này chẳng ai đến giúp."],
  ["The wolf took a sheep and ran away.","Sói bắt một con cừu rồi chạy mất."],
  ["Now the boy knew why nobody believed him.","Giờ cậu bé đã hiểu vì sao chẳng ai tin mình."]
];
const focusWords = 'boy sheep hill bored shouted trick real believed'.split(' ');
const grammar = [["Nói rằng không có gì","There was no + danh từ số ít","Dùng “there was no” để nói một thứ không có mặt ở đó trong quá khứ.",5]];
const questions = [
  ["Where were the sheep?",["On a hill","In a boat","At school"],0,0],
  ["Why did the boy play a trick?",["He was hungry.","He was bored.","He was cold."],1,2],
  ["Who came to help on the third day?",["His father","The villagers","Nobody"],2,9]
];
