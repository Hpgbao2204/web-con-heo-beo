const sentences = [
  ["A girl in a red hood carried a basket of warm bread.","Một cô bé đội mũ trùm đỏ xách theo giỏ bánh mì còn ấm."],
  ["Her grandmother was sick and lived across the woods.","Bà của cô đang ốm và sống ở bên kia khu rừng."],
  ["On the way, a wolf asked the girl where she was going.","Dọc đường, một con sói hỏi cô bé đang đi đâu."],
  ["She pointed to a little house with a green door.","Cô chỉ về phía ngôi nhà nhỏ có cánh cửa màu xanh lá."],
  ["While she picked flowers, the wolf ran ahead.","Trong lúc cô hái hoa, sói chạy lên trước."],
  ["He locked her grandmother in a closet and put on her nightcap.","Nó nhốt bà vào tủ rồi đội chiếc mũ ngủ của bà."],
  ["When the girl arrived, she saw two large ears above the blanket.","Khi đến nơi, cô bé thấy hai cái tai to nhô lên trên chăn."],
  ["“Grandma, why are your ears so big?”","“Bà ơi, sao tai bà to thế?”"],
  ["“So I can hear you better,” said the wolf.","Sói đáp, “Để bà nghe cháu rõ hơn.”"],
  ["Then the girl heard three knocks from the closet.","Rồi cô bé nghe thấy ba tiếng gõ từ trong tủ."],
  ["She threw the blanket over the wolf and opened the closet.","Cô trùm chăn lên con sói rồi mở tủ."],
  ["The two of them ran outside and called for help.","Hai bà cháu chạy ra ngoài và kêu cứu."],
  ["A woodcutter chased the wolf away.","Một bác tiều phu đuổi con sói đi."],
  ["At last, the girl and her grandmother shared the warm bread.","Cuối cùng, hai bà cháu cùng ăn bánh mì vẫn còn ấm."]
];
const focusWords = 'hood basket woods wolf ahead blanket knocks woodcutter'.split(' ');
const grammar = [["Hai việc diễn ra cùng lúc","While + S + V, S + V","“While” nối hai việc diễn ra cùng lúc. Cô bé đang hái hoa thì sói tranh thủ chạy lên trước.",4]];
const questions = [
  ["What was in the basket?",["Apples","Bread","Flowers"],1,0],
  ["Where was Grandma?",["In a closet","In the garden","Under a tree"],0,5],
  ["What did the girl hear?",["A song","A bell","Three knocks"],2,9]
];
