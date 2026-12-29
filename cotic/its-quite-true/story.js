const sentences = [
  ["A white hen lost one small feather before bed.","Một cô gà mái trắng rụng một chiếc lông nhỏ trước giờ ngủ."],
  ["She laughed and said she looked better without it.","Cô cười bảo thiếu chiếc lông ấy trông mình đẹp hơn."],
  ["Another hen heard only half the story.","Một cô gà khác chỉ nghe được nửa câu chuyện."],
  ["She told an owl that a hen was pulling out her own feathers.","Cô kể với cú rằng một cô gà đang tự nhổ lông."],
  ["The owl told two birds about three hens with no feathers.","Cú kể cho hai con chim về ba cô gà trụi lông."],
  ["By morning the story was about five dead hens.","Đến sáng câu chuyện đã thành năm cô gà chết."],
  ["The white hen heard the story and believed every word.","Cô gà mái trắng nghe chuyện và tin từng lời."],
  ["She never knew it was about her.","Cô chẳng bao giờ biết chuyện đó kể về chính mình."]
];
const focusWords = 'pulling feathers hens dead small looked better'.split(' ');
const grammar = [["Diễn tả sự thiếu vắng","without + danh từ hoặc V-ing","“Without” mang nghĩa không có hoặc không làm việc gì. Nếu theo sau là động từ, hãy dùng dạng -ing.",1],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",4]];
const questions = [
  ["How many feathers did the first hen lose?",["One","Three","Five"],0,0],
  ["Trong truyện, “pulling” có nghĩa gì?",["những con gà mái","nhỏ","đang kéo, nhổ"],2,3],
  ["Điền từ còn thiếu: She told an owl that a hen was pulling out her own ___.",["hens","feathers","dead"],1,3]
];
