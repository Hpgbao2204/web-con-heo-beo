const sentences = [
  ["There was once a poor little girl. She lived with her mother.","Ngày xưa có một cô bé nghèo. Cô sống cùng mẹ."],
  ["They had nothing to eat, and they were very hungry.","Họ không có gì để ăn, và họ rất đói."],
  ["One day the girl went into the forest. There she met an old woman.","Một hôm cô bé đi vào rừng. Ở đó cô gặp một bà lão."],
  ["The old woman knew about the girl's problem, and she gave her a little pot.","Bà lão biết chuyện khó khăn của cô bé, và bà cho cô một cái nồi nhỏ."],
  ["\"When you say, 'Cook, little pot, cook!' it will cook good, sweet porridge.\"","\"Khi cháu nói: 'Nấu đi, nồi nhỏ, nấu đi!' nó sẽ nấu cháo ngọt ngon lành.\""],
  ["\"And when you say, 'Stop, little pot!' it will stop.\"","\"Và khi cháu nói: 'Dừng lại, nồi nhỏ!' nó sẽ dừng.\""],
  ["The girl took the pot home to her mother.","Cô bé mang cái nồi về nhà cho mẹ."],
  ["\"Cook, little pot, cook!\" she said, and the pot cooked sweet porridge.","\"Nấu đi, nồi nhỏ, nấu đi!\" cô nói, và cái nồi nấu ra cháo ngọt."],
  ["They ate and ate, and they were not hungry any more.","Họ ăn mãi, ăn mãi, và họ không còn đói nữa."],
  ["\"Stop, little pot!\" said the girl, and the pot stopped.","\"Dừng lại, nồi nhỏ!\" cô bé nói, và cái nồi dừng lại."],
  ["Now they had porridge every day, and they were very happy.","Giờ ngày nào họ cũng có cháo ăn, và họ rất hạnh phúc."],
  ["One day the girl went out.","Một hôm cô bé đi ra ngoài."],
  ["Her mother was hungry, so she said, \"Cook, little pot, cook!\"","Mẹ cô đói, nên bà nói: \"Nấu đi, nồi nhỏ, nấu đi!\""],
  ["The pot cooked, and the mother ate until she was full.","Cái nồi nấu, và người mẹ ăn cho đến khi no."],
  ["Then she wanted the pot to stop, but she didn't know the words!","Rồi bà muốn cái nồi dừng lại, nhưng bà không biết câu thần chú!"],
  ["So the pot cooked and cooked.","Thế là cái nồi cứ nấu mãi, nấu mãi."],
  ["The porridge came over the top of the pot.","Cháo trào qua miệng nồi."],
  ["It filled the kitchen and then the whole house.","Nó tràn ngập căn bếp rồi cả ngôi nhà."],
  ["Then it filled the next house, and then the street.","Rồi nó tràn sang nhà bên cạnh, rồi ra cả con phố."],
  ["Soon there was porridge everywhere in the town!","Chẳng mấy chốc khắp thị trấn đâu đâu cũng là cháo!"],
  ["Nobody knew what to do.","Không ai biết phải làm gì."],
  ["Only one house in the town was still dry.","Chỉ còn một ngôi nhà trong thị trấn là chưa bị ngập."],
  ["Then the little girl came home. \"Stop, little pot!\" she said.","Rồi cô bé về đến nhà. \"Dừng lại, nồi nhỏ!\" cô nói."],
  ["And the pot stopped.","Và cái nồi dừng lại."],
  ["Anyone who wanted to go into the town had to eat their way through the porridge!","Ai muốn vào thị trấn đều phải ăn để mở đường xuyên qua đống cháo!"]
];
const focusWords = ["porridge","stop","hungry","sweet","mother","town","filled","girl","problem","house"];
const grammar = [
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",14],
  ["Diễn tả sự cần thiết","have to / has to / had to + động từ","Tìm hành động mà nhân vật buộc phải làm. Had to là dạng quá khứ của have to.",24]
];
const questions = [
  ["Which words made the pot stop cooking?",["Rest, little pot!","Sleep, little pot!","Stop, little pot!"],2,5],
  ["“porridge” có nghĩa là gì?",["cháo","dừng","đói"],0,4],
  ["Điền từ theo đúng lời truyện. One day the ___ went out.",["porridge","girl","stop"],1,11],
  ["Sự việc nào xảy ra trước trong truyện?",["There was once a poor little girl. She lived with her mother.","Her mother was hungry, so she said, \"Cook, little pot, cook!\"","Then the little girl came home. \"Stop, little pot!\" she said."],0,0]
];
