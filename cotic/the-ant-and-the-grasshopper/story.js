const sentences = [
  ["It was a hot summer day.","Đó là một ngày hè nóng nực."],
  ["A grasshopper was sitting on a leaf, singing and playing his violin.","Một chú châu chấu đang ngồi trên chiếc lá, ca hát và kéo đàn vi-ô-lông."],
  ["He was very happy, and he didn't think about tomorrow.","Chú rất vui vẻ, và chẳng hề nghĩ đến ngày mai."],
  ["An ant walked past. She was carrying a big piece of corn to her nest.","Một cô kiến đi ngang qua. Cô đang tha một mẩu ngô to về tổ."],
  ["It was very heavy, and she was hot and tired.","Nó rất nặng, và cô vừa nóng vừa mệt."],
  ["\"Why are you working so hard?\" asked the grasshopper.","\"Sao cô làm việc vất vả thế?\" châu chấu hỏi."],
  ["\"Come and sing with me! The sun is shining, and there is lots of food.\"","\"Lại đây hát với tôi đi! Trời đang nắng đẹp, mà thức ăn thì nhiều vô kể.\""],
  ["\"I am collecting food for the winter,\" said the ant. \"You should do the same.\"","\"Tôi đang gom thức ăn cho mùa đông,\" kiến nói. \"Anh cũng nên làm vậy.\""],
  ["\"Winter? Winter is a long time away,\" laughed the grasshopper.","\"Mùa đông ư? Mùa đông còn lâu mới tới,\" châu chấu cười."],
  ["And he went on singing all summer, while the ant went on working.","Và chú cứ thế ca hát suốt mùa hè, trong khi kiến vẫn tiếp tục làm việc."],
  ["Then the winter came. It was cold, and snow covered the ground.","Rồi mùa đông đến. Trời lạnh giá, và tuyết phủ kín mặt đất."],
  ["The grasshopper couldn't find any food, and he was very hungry.","Châu chấu không tìm được chút thức ăn nào, và chú rất đói."],
  ["He went to the ant's house and knocked on the door.","Chú đến nhà kiến và gõ cửa."],
  ["\"Please give me some food,\" he said. \"I am cold and hungry.\"","\"Làm ơn cho tôi chút thức ăn,\" chú nói. \"Tôi vừa lạnh vừa đói.\""],
  ["\"What did you do all summer?\" asked the ant.","\"Cả mùa hè anh đã làm gì?\" kiến hỏi."],
  ["\"I sang and played my violin all day,\" said the grasshopper.","\"Tôi ca hát và kéo đàn suốt ngày,\" châu chấu nói."],
  ["\"You sang all summer?\" said the ant. \"Then you can dance all winter!\"","\"Anh hát suốt mùa hè à?\" kiến nói. \"Vậy thì giờ anh nhảy múa suốt mùa đông đi!\""],
  ["Then she closed the door.","Rồi cô đóng cửa lại."],
  ["The grasshopper understood: there is a time for work and a time for play.","Châu chấu hiểu ra: có lúc để làm việc và có lúc để vui chơi."]
];
const focusWords = ["grasshopper","summer","food","violin","winter","working","singing","sang","hungry","collecting"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",11],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",2]
];
const questions = [
  ["What instrument was the grasshopper playing?",["A violin","A flute","A drum"],0,1],
  ["“grasshopper” có nghĩa là gì?",["mùa hè","con châu chấu","thức ăn"],1,1],
  ["Điền từ theo đúng lời truyện. It was a hot ___ day.",["grasshopper","food","summer"],2,0],
  ["Sự việc nào xảy ra trước trong truyện?",["\"Winter? Winter is a long time away,\" laughed the grasshopper.","A grasshopper was sitting on a leaf, singing and playing his violin.","\"Please give me some food,\" he said. \"I am cold and hungry.\""],1,1]
];
