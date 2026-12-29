const sentences = [
  ["There was once a young shepherd boy.","Ngày xưa có một cậu bé chăn cừu."],
  ["Every day he took his sheep up the hill near his village.","Ngày nào cậu cũng lùa đàn cừu lên ngọn đồi gần làng."],
  ["He sat there all day and watched the sheep.","Cậu ngồi đó cả ngày để trông đàn cừu."],
  ["It was very quiet, and he was very bored.","Ở đó rất yên tĩnh, và cậu thấy rất chán."],
  ["\"I want some fun,\" he thought. \"I have an idea!\"","\"Mình muốn có chút vui vẻ,\" cậu nghĩ. \"Mình có ý này!\""],
  ["He ran down the hill and shouted, \"Wolf! Wolf! A wolf is eating my sheep!\"","Cậu chạy xuống đồi và hét lên: \"Sói! Sói! Có sói đang ăn thịt cừu của tôi!\""],
  ["The people in the village heard him.","Dân làng nghe thấy tiếng cậu."],
  ["They stopped their work and ran up the hill to help him.","Họ bỏ dở công việc và chạy lên đồi để giúp cậu."],
  ["But there was no wolf.","Nhưng chẳng có con sói nào cả."],
  ["The boy laughed and laughed. \"There is no wolf! It was a joke!\"","Cậu bé cười mãi không thôi. \"Làm gì có sói! Tôi đùa thôi!\""],
  ["The people were angry, and they went back to the village.","Mọi người tức giận và quay về làng."],
  ["A few days later, the boy did it again.","Vài ngày sau, cậu bé lại làm như thế."],
  ["\"Wolf! Wolf! Please help me!\" he shouted.","\"Sói! Sói! Cứu tôi với!\" cậu hét lên."],
  ["Again the people ran up the hill, and again there was no wolf.","Dân làng lại chạy lên đồi, và lại chẳng có con sói nào."],
  ["\"You are a bad boy,\" they said. \"Don't tell lies!\"","\"Cậu là một đứa trẻ hư,\" họ nói. \"Đừng nói dối!\""],
  ["But the boy only laughed.","Nhưng cậu bé chỉ cười."],
  ["One evening, a real wolf came out of the forest.","Một buổi tối, một con sói thật từ trong rừng đi ra."],
  ["The boy was very afraid. \"Wolf! Wolf! Please help me! It's true!\"","Cậu bé vô cùng sợ hãi. \"Sói! Sói! Cứu tôi với! Thật đấy!\""],
  ["The people heard him, but they did not come.","Dân làng nghe thấy tiếng cậu, nhưng họ không đến."],
  ["\"He is telling lies again,\" they said.","\"Nó lại nói dối nữa rồi,\" họ nói."],
  ["The wolf ate many of the boy's sheep, and the others ran away.","Con sói ăn thịt nhiều con cừu của cậu bé, và những con khác chạy tán loạn."],
  ["The boy cried. He understood that nobody believes a liar, even when he tells the truth.","Cậu bé khóc. Cậu hiểu ra rằng không ai tin một kẻ nói dối, ngay cả khi hắn nói thật."]
];
const focusWords = ["hill","sheep","village","wolf","lies","laughed","people","shepherd","believes","liar"];
const grammar = [
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",18],
  ["Giới thiệu sự vật, nhân vật","there + be + cụm danh từ","Cấu trúc này giới thiệu người hoặc vật xuất hiện trong khung cảnh. Chú ý sự hòa hợp giữa động từ be và danh từ theo sau.",8]
];
const questions = [
  ["Where did the boy take his sheep every day?",["To a river","Up a hill","Into a cave"],1,1],
  ["“hill” có nghĩa là gì?",["con cừu, đàn cừu","ngôi làng","đồi"],2,1],
  ["Điền từ theo đúng lời truyện. But there was no ___.",["wolf","hill","sheep"],0,8],
  ["Sự việc nào xảy ra trước trong truyện?",["Again the people ran up the hill, and again there was no wolf.","The wolf ate many of the boy's sheep, and the others ran away.","Every day he took his sheep up the hill near his village."],2,1]
];
