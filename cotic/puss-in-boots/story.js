const sentences = [
  ["When an old miller died, he left very little to his three sons.","Khi người thợ xay già qua đời, ông để lại rất ít của cải cho ba người con trai."],
  ["The eldest son took the mill, and the second son took the donkey.","Người con cả lấy cối xay, người con thứ hai lấy con lừa."],
  ["The youngest son got nothing but the cat.","Người con út chẳng được gì ngoài con mèo."],
  ["\"My brothers can earn a living together,\" he said sadly, \"but what can I do with a cat?\"","\"Các anh tôi có thể cùng nhau kiếm sống,\" anh buồn bã nói, \"còn tôi thì làm được gì với một con mèo?\""],
  ["The cat heard him and said, \"Don't worry, master. Just give me a bag and a pair of boots.\"","Con mèo nghe thấy và nói: \"Đừng lo, chủ nhân. Chỉ cần cho tôi một cái túi và một đôi ủng.\""],
  ["\"Then you will see that you have not done so badly after all.\"","\"Rồi cậu sẽ thấy rằng cậu cũng không đến nỗi thiệt thòi đâu.\""],
  ["The young man did not really believe the cat, but he gave him what he asked for.","Chàng trai không thật sự tin con mèo, nhưng vẫn đưa cho nó những thứ nó xin."],
  ["The cat pulled on the boots, put some lettuce in the bag and went into the woods.","Con mèo xỏ đôi ủng vào, bỏ ít rau xà lách vào túi rồi đi vào rừng."],
  ["Soon a young rabbit jumped into the bag, and the cat quickly closed it.","Chẳng mấy chốc một chú thỏ non nhảy vào túi, và con mèo nhanh chóng thắt miệng túi lại."],
  ["He took the rabbit straight to the king's palace.","Nó mang con thỏ thẳng đến cung điện của nhà vua."],
  ["\"Your Majesty,\" he said with a deep bow, \"this is a gift from my master, the Marquis of Carabas.\"","\"Tâu bệ hạ,\" nó cúi chào thật thấp, \"đây là món quà của chủ nhân tôi, Hầu tước xứ Carabas.\""],
  ["The name was invented, of course, but the king was very pleased.","Cái tên đó dĩ nhiên là bịa ra, nhưng nhà vua rất hài lòng."],
  ["For several months, the cat brought the king gifts of game from his \"master\".","Suốt mấy tháng liền, con mèo mang đến cho nhà vua những món quà là thú săn từ \"chủ nhân\" của nó."],
  ["One day, the cat heard that the king and his beautiful daughter were driving along the river.","Một hôm, con mèo nghe tin nhà vua và cô con gái xinh đẹp sẽ đi xe ngựa dọc bờ sông."],
  ["\"Do exactly what I tell you,\" he said to his master, \"and your fortune is made.\"","\"Cứ làm đúng như tôi bảo,\" nó nói với chủ, \"và cậu sẽ giàu to.\""],
  ["\"Go and swim in the river at that place, and leave the rest to me.\"","\"Hãy ra tắm sông ở chỗ kia, còn lại cứ để tôi lo.\""],
  ["While the young man was swimming, the cat hid his old clothes under a big stone.","Trong lúc chàng trai đang bơi, con mèo giấu bộ quần áo cũ của anh dưới một tảng đá lớn."],
  ["When the king's carriage passed, the cat shouted, \"Help! Help! The Marquis of Carabas is drowning!\"","Khi xe ngựa của nhà vua đi ngang qua, con mèo hét lên: \"Cứu với! Cứu với! Hầu tước xứ Carabas sắp chết đuối!\""],
  ["The king recognised the cat and sent his guards to help.","Nhà vua nhận ra con mèo và sai lính đến giúp."],
  ["The cat explained that thieves had stolen his master's clothes, so the king gave the young man a fine suit.","Con mèo giải thích rằng bọn trộm đã lấy mất quần áo của chủ nó, nên nhà vua tặng chàng trai một bộ đồ sang trọng."],
  ["In his new clothes, he looked so handsome that the princess fell in love with him at once.","Trong bộ quần áo mới, trông anh đẹp trai đến mức công chúa phải lòng anh ngay lập tức."],
  ["The king invited the young man into his carriage, and the cat ran on ahead.","Nhà vua mời chàng trai lên xe ngựa, còn con mèo thì chạy lên phía trước."],
  ["He came to some farm workers who were cutting grass in a big field.","Nó gặp mấy người nông dân đang cắt cỏ trên một cánh đồng lớn."],
  ["\"When the king asks whose field this is, say that it belongs to the Marquis of Carabas,\" he told them.","\"Khi nhà vua hỏi cánh đồng này của ai, hãy nói nó thuộc về Hầu tước xứ Carabas,\" nó bảo họ."],
  ["\"If you don't, you will be in big trouble!\"","\"Nếu không, các người sẽ gặp rắc rối to đấy!\""],
  ["The cat said the same thing to everyone he met along the road.","Con mèo nói điều tương tự với tất cả những ai nó gặp dọc đường."],
  ["So every time the king asked, the people answered, \"It belongs to the Marquis of Carabas.\"","Thế là mỗi lần nhà vua hỏi, mọi người đều trả lời: \"Thưa, nó thuộc về Hầu tước xứ Carabas.\""],
  ["The king was amazed at how rich the young man was.","Nhà vua kinh ngạc trước sự giàu có của chàng trai."],
  ["All this land really belonged to a rich ogre, who lived in a castle at the end of the road.","Thật ra toàn bộ đất đai này thuộc về một con yêu tinh giàu có, sống trong tòa lâu đài ở cuối con đường."],
  ["The cat went to the castle and asked to see the ogre.","Con mèo đến tòa lâu đài và xin gặp con yêu tinh."],
  ["\"I have heard that you can change into any animal you like,\" said the cat. \"Is that true?\"","\"Tôi nghe nói ngài có thể biến thành bất cứ con vật nào ngài muốn,\" con mèo nói. \"Có thật không ạ?\""],
  ["To prove it, the ogre turned into a huge lion, and the frightened cat jumped onto the roof.","Để chứng minh, con yêu tinh biến thành một con sư tử khổng lồ, và con mèo sợ hãi nhảy phắt lên mái nhà."],
  ["When the ogre changed back, the cat came down and said, \"That was wonderful!\"","Khi con yêu tinh biến trở lại, con mèo trèo xuống và nói: \"Thật tuyệt vời!\""],
  ["\"But surely you can't change into something very small, like a mouse?\"","\"Nhưng chắc chắn ngài không thể biến thành thứ gì thật nhỏ, như một con chuột chẳng hạn?\""],
  ["\"Impossible?\" cried the ogre. \"Watch this!\" And he turned into a tiny mouse.","\"Không thể ư?\" con yêu tinh kêu lên. \"Xem đây!\" Và hắn biến thành một con chuột tí hon."],
  ["In a flash, the cat jumped on the mouse and ate it up.","Nhanh như chớp, con mèo vồ lấy con chuột và ăn gọn."],
  ["Just then, the king's carriage arrived at the castle gate.","Đúng lúc đó, xe ngựa của nhà vua đến cổng lâu đài."],
  ["\"Welcome, Your Majesty, to the castle of the Marquis of Carabas!\" said the cat.","\"Kính chào bệ hạ đến với lâu đài của Hầu tước xứ Carabas!\" con mèo nói."],
  ["The king was so impressed by the castle and the young man's wealth that he offered him his daughter's hand.","Nhà vua ấn tượng với tòa lâu đài và sự giàu có của chàng trai đến mức gả công chúa cho anh."],
  ["The miller's son and the princess were married that very same day.","Con trai người thợ xay và công chúa kết hôn ngay trong ngày hôm đó."],
  ["The cat became a great lord, and he only chased mice when he wanted some fun.","Con mèo trở thành một vị lãnh chúa lớn, và nó chỉ đuổi bắt chuột khi muốn giải trí cho vui."]
];
const focusWords = ["marquis","ogre","master","rabbit","majesty","carriage","belongs","change","mouse","young"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",33],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",6]
];
const questions = [
  ["What tiny animal did the cat suggest to the ogre?",["A spider","A mouse","A bee"],1,33],
  ["“marquis” có nghĩa là gì?",["yêu tinh ăn thịt người","chủ nhân","hầu tước"],2,10],
  ["Điền từ theo đúng lời truyện. He took the ___ straight to the king's palace.",["rabbit","marquis","ogre"],0,9],
  ["Sự việc nào xảy ra trước trong truyện?",["The cat said the same thing to everyone he met along the road.","Just then, the king's carriage arrived at the castle gate.","\"Then you will see that you have not done so badly after all.\""],2,5]
];
