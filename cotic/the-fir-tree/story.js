const sentences = [
  ["Out in the forest stood a pretty little fir tree in a good place, with plenty of sun and fresh air.","Ngoài khu rừng có một cây thông nhỏ xinh mọc ở một chỗ tốt, có nhiều nắng và không khí trong lành."],
  ["Around it grew many taller companions, both pines and firs, but the little tree was not happy.","Quanh nó mọc nhiều bạn cao lớn hơn, cả thông và linh sam, nhưng cây thông nhỏ không vui."],
  ["It wanted so much to be big that it did not enjoy the warm sun or the birds or the clouds.","Nó khao khát được lớn đến mức chẳng tận hưởng ánh nắng ấm áp, chim chóc hay những đám mây."],
  ["When children came to pick strawberries and said, \"What a lovely little tree!\", it felt annoyed.","Khi lũ trẻ đến hái dâu và nói: \"Cây nhỏ xinh quá!\", nó cảm thấy bực bội."],
  ["In winter, a hare often came running and jumped right over it, which made the tree very cross.","Vào mùa đông, một chú thỏ rừng thường chạy tới và nhảy qua đầu nó, khiến cây rất tức giận."],
  ["\"Oh, if only I were as tall as the others!\" it sighed.","\"Ôi, giá mà mình cao bằng các bạn kia!\" nó thở dài."],
  ["\"Enjoy your youth,\" said the sunbeams, \"and the fresh life that is in you.\" But the tree did not listen.","\"Hãy tận hưởng tuổi trẻ của mình,\" những tia nắng nói, \"và sức sống tươi mới trong ngươi.\" Nhưng cây không chịu nghe."],
  ["Every autumn, woodcutters came and cut down the biggest trees, and the little fir tree trembled.","Mỗi mùa thu, những người tiều phu đến đốn những cây to nhất, và cây thông nhỏ run rẩy."],
  ["A stork told it that the great trees became masts on ships that sailed across the sea.","Một con cò kể cho nó nghe rằng những cây lớn trở thành cột buồm trên những con tàu vượt biển."],
  ["\"How I wish I were big enough to go across the sea!\" thought the fir tree.","\"Ước gì mình đủ lớn để vượt biển!\" cây thông nghĩ."],
  ["At Christmas, smaller trees were cut down, and they were the most beautiful ones.","Vào dịp Giáng sinh, những cây nhỏ hơn bị đốn, và đó là những cây đẹp nhất."],
  ["\"Where are they going?\" asked the fir tree.","\"Chúng đi đâu thế?\" cây thông hỏi."],
  ["\"We know! We know!\" chirped the sparrows. \"We have looked in at the windows in the town.\"","\"Bọn tôi biết! Bọn tôi biết!\" lũ chim sẻ líu lo. \"Bọn tôi đã nhìn qua cửa sổ ở thị trấn.\""],
  ["\"They are planted in the middle of warm rooms and decorated with golden apples, toys and hundreds of candles.\"","\"Chúng được dựng giữa những căn phòng ấm áp và trang trí bằng táo vàng, đồ chơi và hàng trăm ngọn nến.\""],
  ["\"Then what happens?\" asked the fir tree, shaking with excitement. \"We didn't see any more, but it was wonderful!\"","\"Rồi sau đó thì sao?\" cây thông hỏi, run lên vì phấn khích. \"Bọn tôi không thấy gì thêm, nhưng tuyệt lắm!\""],
  ["The next Christmas, the fir tree was the first to be cut down.","Giáng sinh năm sau, cây thông là cây đầu tiên bị đốn."],
  ["The axe hurt it deeply, and it felt sad to leave its home, but it was soon carried into a large, beautiful room.","Lưỡi rìu làm nó đau đớn, và nó buồn vì phải rời quê nhà, nhưng chẳng mấy chốc nó được mang vào một căn phòng lớn, đẹp đẽ."],
  ["Servants decorated it with little bags of sweets, red apples, toys and hundreds of small candles.","Người hầu trang trí nó bằng những túi kẹo nhỏ, táo đỏ, đồ chơi và hàng trăm ngọn nến nhỏ."],
  ["At the very top, they fixed a big star made of gold tinsel.","Trên tận đỉnh, họ gắn một ngôi sao lớn làm bằng kim tuyến vàng."],
  ["In the evening the candles were lit, and the tree shone so brightly that it trembled with joy.","Buổi tối nến được thắp, và cây tỏa sáng rực rỡ đến mức run lên vì vui sướng."],
  ["The children rushed in, danced around it, and then pulled off all the presents.","Lũ trẻ ùa vào, nhảy múa quanh nó, rồi giật lấy hết quà."],
  ["Afterwards, a stout little man told them the story of Humpty-Dumpty, who fell down the stairs and still married a princess.","Sau đó, một người đàn ông nhỏ béo kể cho chúng nghe câu chuyện về Humpty-Dumpty, kẻ ngã cầu thang mà vẫn cưới được công chúa."],
  ["\"Tomorrow I will be decorated again,\" thought the tree, and it looked forward to the next evening.","\"Mai mình sẽ lại được trang trí,\" cây nghĩ, và nó háo hức chờ tối hôm sau."],
  ["But the next morning, the servants dragged the tree out of the room and up the stairs to the attic.","Nhưng sáng hôm sau, những người hầu lôi cây ra khỏi phòng và kéo lên cầu thang đến gác mái."],
  ["They put it in a dark corner where no daylight came, and there it stood, day after day.","Họ đặt nó vào một góc tối không có ánh sáng ban ngày, và nó đứng đó, ngày này qua ngày khác."],
  ["\"They are probably keeping me here until spring,\" thought the tree. \"How kind and thoughtful people are!\"","\"Có lẽ họ giữ mình ở đây cho đến mùa xuân,\" cây nghĩ. \"Con người thật tốt bụng và chu đáo!\""],
  ["Some little mice came to visit, and the tree told them all about its youth in the forest.","Vài chú chuột nhắt đến thăm, và cây kể cho chúng nghe tất cả về tuổi trẻ của mình trong rừng."],
  ["\"How happy you must have been!\" said the mice, and as it spoke, the tree realised that those had been happy times.","\"Hẳn anh đã hạnh phúc lắm!\" lũ chuột nói, và khi đang kể, cây nhận ra đó từng là những ngày hạnh phúc."],
  ["It also told them the story of Humpty-Dumpty again and again, until the rats came and said it was a boring story.","Nó cũng kể đi kể lại câu chuyện Humpty-Dumpty, cho đến khi lũ chuột cống đến và bảo đó là một câu chuyện nhàm chán."],
  ["After that, even the little mice stayed away, and the tree was alone.","Từ đó, ngay cả mấy chú chuột nhắt cũng không đến nữa, và cây chỉ còn một mình."],
  ["One morning, people came to clear the attic, and the tree was thrown out into the courtyard.","Một buổi sáng, người ta đến dọn gác mái, và cây bị ném ra ngoài sân."],
  ["The sun was shining, the roses were blooming, and the swallows were singing. \"Now I will live!\" it cried.","Mặt trời đang chiếu sáng, hoa hồng đang nở, và chim én đang hót. \"Giờ mình sẽ được sống!\" nó reo lên."],
  ["But when it looked at itself, it saw that its needles were yellow and dry.","Nhưng khi nhìn lại mình, nó thấy những chiếc lá kim đã vàng úa và khô héo."],
  ["The children were playing in the courtyard, and one of them tore off the golden star, which was still on its top.","Lũ trẻ đang chơi trong sân, và một đứa giật lấy ngôi sao vàng vẫn còn trên ngọn cây."],
  ["\"Past! Past!\" said the poor tree. \"If only I had been happy when I could!\"","\"Qua rồi! Qua rồi!\" cây đáng thương nói. \"Giá mà mình đã biết hạnh phúc khi còn có thể!\""],
  ["Then a servant came and chopped the tree into small pieces, and it was burned under the big kettle in the kitchen.","Rồi một người hầu đến chặt cây thành từng mảnh nhỏ, và nó bị đốt dưới chiếc ấm lớn trong bếp."],
  ["With every pop of the flames, it remembered a summer day in the forest or a winter night under the stars.","Với mỗi tiếng lửa nổ lách tách, nó lại nhớ về một ngày hè trong rừng hay một đêm đông dưới bầu trời sao."],
  ["Now it was over — and so is this story, as all stories are over in the end.","Giờ thì mọi thứ đã qua — và câu chuyện này cũng vậy, như mọi câu chuyện rồi cũng đến hồi kết."]
];
const focusWords = ["decorated","candles","mice","story","youth","enjoy","toys","courtyard","happy","trembled"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",27],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",2]
];
const questions = [
  ["Who visited the tree to hear about its youth?",["Children","Little mice","Rabbits"],1,26],
  ["“decorated” có nghĩa là gì?",["những cây nến","những con chuột","trang trí"],2,13],
  ["Điền từ theo đúng lời truyện. After that, even the little ___ stayed away, and the tree was alone.",["mice","decorated","candles"],0,29],
  ["Sự việc nào xảy ra trước trong truyện?",["The next Christmas, the fir tree was the first to be cut down.","After that, even the little mice stayed away, and the tree was alone.","\"Oh, if only I were as tall as the others!\" it sighed."],2,5]
];
