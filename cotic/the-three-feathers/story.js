const sentences = [
  ["There was once a king who had three sons. Two were clever, but the youngest didn't say much, so they called him Simpleton.","Ngày xưa có một vị vua có ba người con trai. Hai người thông minh, nhưng người út ít nói, nên họ gọi chàng là Khờ."],
  ["The king was old and weak, and he didn't know which son should be king after him.","Nhà vua đã già yếu, và ngài không biết người con nào nên làm vua sau mình."],
  ["\"Go out into the world,\" he said, \"and the one who brings me the finest carpet will be king.\"","\"Hãy đi khắp thế gian,\" ngài nói, \"và ai mang về cho ta tấm thảm đẹp nhất sẽ làm vua.\""],
  ["So that they wouldn't argue, he took them outside and blew three feathers into the air.","Để họ khỏi tranh cãi, ngài dẫn họ ra ngoài và thổi ba chiếc lông vũ lên không trung."],
  ["\"Follow your feather,\" he said.","\"Hãy đi theo chiếc lông của mình,\" ngài nói."],
  ["One feather flew to the east, one flew to the west, and the third flew straight up and fell down near the castle.","Một chiếc bay về hướng đông, một chiếc bay về hướng tây, còn chiếc thứ ba bay thẳng lên rồi rơi xuống gần lâu đài."],
  ["The two clever brothers laughed at Simpleton, who had to stay where his feather had fallen.","Hai người anh thông minh cười nhạo Khờ, người phải ở lại nơi chiếc lông của mình rơi xuống."],
  ["Simpleton sat down sadly, but then he noticed a trapdoor in the ground next to his feather.","Khờ buồn bã ngồi xuống, nhưng rồi chàng để ý thấy một cánh cửa sập dưới mặt đất ngay cạnh chiếc lông."],
  ["He lifted it and saw some steps, so he went down them.","Chàng nhấc nó lên và thấy mấy bậc thang, nên chàng bước xuống."],
  ["At the bottom there was another door, and behind it sat a big, fat toad with lots of little toads around her.","Dưới cùng có một cánh cửa khác, và đằng sau đó là một con cóc to béo với rất nhiều cóc con xung quanh."],
  ["\"What do you want?\" asked the big toad.","\"Cậu muốn gì?\" con cóc lớn hỏi."],
  ["\"I would like the most beautiful carpet in the world,\" said Simpleton.","\"Tôi muốn tấm thảm đẹp nhất trên đời,\" Khờ nói."],
  ["The toad opened a big box and gave him a carpet so beautiful that nobody on earth could have made it.","Con cóc mở một chiếc hộp lớn và đưa cho chàng một tấm thảm đẹp đến mức không ai trên đời có thể làm ra."],
  ["His brothers thought he was so stupid that he would find nothing, so they just bought rough cloths from the first shepherd's wife they met.","Các anh nghĩ chàng ngốc đến mức chẳng tìm được gì, nên họ chỉ mua những tấm vải thô của bà vợ người chăn cừu đầu tiên họ gặp."],
  ["When the king saw Simpleton's carpet, he said that the kingdom belonged to him.","Khi nhà vua thấy tấm thảm của Khờ, ngài tuyên bố vương quốc thuộc về chàng."],
  ["But the two brothers complained so much that the king set another task.","Nhưng hai người anh phàn nàn nhiều đến mức nhà vua đặt ra một thử thách khác."],
  ["\"The one who brings me the most beautiful ring will have the kingdom.\"","\"Ai mang về cho ta chiếc nhẫn đẹp nhất sẽ có được vương quốc.\""],
  ["Again he blew three feathers into the air, and again Simpleton's feather fell near the trapdoor.","Ngài lại thổi ba chiếc lông lên không trung, và một lần nữa chiếc lông của Khờ lại rơi gần cánh cửa sập."],
  ["The big toad gave him a ring that shone with precious stones and was more beautiful than any ring a goldsmith could make.","Con cóc lớn cho chàng một chiếc nhẫn lấp lánh đá quý, đẹp hơn bất kỳ chiếc nhẫn nào thợ kim hoàn có thể làm ra."],
  ["The clever brothers laughed at him again and brought home some old carriage rings, which they had knocked the nails out of.","Hai người anh thông minh lại cười nhạo chàng và mang về mấy chiếc vòng sắt cũ của xe ngựa, đã gõ hết đinh ra."],
  ["Once more, the king said that the kingdom belonged to Simpleton.","Một lần nữa, nhà vua tuyên bố vương quốc thuộc về Khờ."],
  ["The brothers still would not accept it, so the king set a third task.","Hai người anh vẫn không chịu chấp nhận, nên nhà vua đặt ra thử thách thứ ba."],
  ["\"The one who brings home the most beautiful wife will be king.\"","\"Ai đưa về người vợ đẹp nhất sẽ làm vua.\""],
  ["This time the big toad said, \"The most beautiful wife? She's not here right now, but you shall have her.\"","Lần này con cóc lớn nói: \"Người vợ đẹp nhất ư? Cô ấy chưa có ở đây, nhưng cậu sẽ có cô ấy.\""],
  ["She gave him a hollow yellow turnip pulled by six little mice.","Bà cho chàng một củ cải vàng khoét rỗng, được kéo bởi sáu chú chuột nhỏ."],
  ["\"What should I do with this?\" asked Simpleton sadly.","\"Tôi biết làm gì với thứ này?\" Khờ buồn bã hỏi."],
  ["\"Just put one of my little toads in it,\" said the big toad.","\"Cứ đặt một chú cóc nhỏ của ta vào đó,\" con cóc lớn nói."],
  ["He took one of the little toads at random and put it into the turnip.","Chàng chọn bừa một chú cóc nhỏ và đặt nó vào củ cải."],
  ["As soon as it sat inside, it became a beautiful young woman, the turnip became a carriage, and the mice became six horses.","Ngay khi nó ngồi vào trong, nó biến thành một thiếu nữ xinh đẹp, củ cải thành cỗ xe ngựa, và đàn chuột thành sáu con ngựa."],
  ["The brothers had not taken any trouble at all, and they brought home the first two peasant women they met.","Hai người anh chẳng thèm bỏ chút công sức nào, và họ dẫn về hai người đàn bà nông dân đầu tiên họ gặp."],
  ["When the king saw them, he said, \"The youngest shall have the kingdom after my death.\"","Khi nhà vua nhìn thấy họ, ngài nói: \"Đứa con út sẽ có được vương quốc sau khi ta qua đời.\""],
  ["But the brothers shouted that Simpleton must not be king, and they asked for one last test.","Nhưng hai người anh la lên rằng Khờ không được làm vua, và họ đòi một thử thách cuối cùng."],
  ["\"The wife who can jump through a ring hanging in the middle of the hall will be the best queen.\"","\"Người vợ nào nhảy qua được chiếc vòng treo giữa đại sảnh sẽ là hoàng hậu tốt nhất.\""],
  ["They thought that the peasant women were strong and could do it easily, but that the delicate young lady would fall.","Họ nghĩ những người đàn bà nông dân khỏe mạnh sẽ làm được dễ dàng, còn cô tiểu thư mảnh mai sẽ ngã."],
  ["The two peasant women jumped, but they were so clumsy that they fell and broke their arms and legs.","Hai người đàn bà nông dân nhảy, nhưng họ vụng về đến mức ngã gãy cả tay chân."],
  ["Then the beautiful young woman leaped through the ring as lightly as a deer.","Rồi cô thiếu nữ xinh đẹp nhảy qua vòng nhẹ nhàng như một con nai."],
  ["After that, nobody could argue any more. Simpleton received the crown, and he ruled wisely for a long time.","Sau đó, không ai còn cãi được nữa. Khờ nhận vương miện, và chàng trị vì một cách khôn ngoan suốt một thời gian dài."]
];
const focusWords = ["carpet","brings","turnip","peasant","toad","toads","feather","ring","argue","trapdoor"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",25],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",1]
];
const questions = [
  ["Who sat behind the door at the bottom?",["A little man","A big toad","An old queen"],1,9],
  ["“carpet” có nghĩa là gì?",["mang tới","củ cải","tấm thảm"],2,2],
  ["Điền từ theo đúng lời truyện. \"Follow your ___,\" he said.",["feather","carpet","brings"],0,4],
  ["Sự việc nào xảy ra trước trong truyện?",["\"The one who brings home the most beautiful wife will be king.\"","She gave him a hollow yellow turnip pulled by six little mice.","He lifted it and saw some steps, so he went down them."],2,8]
];
