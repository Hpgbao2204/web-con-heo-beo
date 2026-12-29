const sentences = [
  ["Once there was a widow who had two daughters.","Ngày xưa có một bà góa có hai cô con gái."],
  ["The elder daughter was just like her mother: proud, rude and unpleasant.","Cô chị giống hệt mẹ: kiêu căng, thô lỗ và khó chịu."],
  ["The younger daughter was like her late father: kind, gentle and very beautiful.","Cô em thì giống người cha đã khuất: tốt bụng, dịu dàng và rất xinh đẹp."],
  ["The mother loved the elder daughter and hated the younger one.","Bà mẹ yêu chiều cô chị và ghét bỏ cô em."],
  ["She made the younger girl do all the hard work in the house.","Bà bắt cô em làm hết mọi việc nặng nhọc trong nhà."],
  ["Twice a day, the girl had to walk far into the forest to fetch water from a spring.","Mỗi ngày hai lần, cô phải đi bộ thật xa vào rừng để lấy nước ở một con suối."],
  ["One day, when the girl was at the spring, a poor old woman came to her.","Một hôm, khi cô gái đang ở bên suối, có một bà lão nghèo khổ đến gần cô."],
  ["\"Please, my dear, could you give me a drink of water?\" she asked.","\"Cháu yêu ơi, cháu có thể cho bà xin ngụm nước không?\" bà hỏi."],
  ["\"Of course,\" said the girl with a smile.","\"Dạ, tất nhiên rồi ạ,\" cô gái mỉm cười nói."],
  ["She filled her jug with the cleanest water and held it up so the old woman could drink easily.","Cô múc đầy bình nước trong nhất và nâng lên để bà lão uống cho dễ."],
  ["The old woman was really a fairy, and she wanted to see how kind the girl was.","Bà lão thật ra là một nàng tiên, và bà muốn xem cô gái tốt bụng đến mức nào."],
  ["\"You are so kind and polite,\" said the fairy, \"that I will give you a gift.\"","\"Cháu thật tốt bụng và lễ phép,\" nàng tiên nói, \"nên ta sẽ tặng cháu một món quà.\""],
  ["\"From now on, every time you speak, a flower or a jewel will fall from your mouth.\"","\"Từ nay về sau, mỗi lần cháu nói, sẽ có một bông hoa hoặc một viên ngọc rơi ra từ miệng cháu.\""],
  ["When the girl came home late, her mother shouted at her.","Khi cô gái về nhà muộn, mẹ cô quát mắng cô."],
  ["\"I'm sorry, Mother, that I was so long,\" said the girl.","\"Con xin lỗi mẹ vì đã đi lâu quá,\" cô gái nói."],
  ["As she spoke, two roses, two pearls and two large diamonds fell from her mouth.","Khi cô nói, hai bông hồng, hai viên ngọc trai và hai viên kim cương lớn rơi ra từ miệng cô."],
  ["Her mother could not believe her eyes.","Mẹ cô không thể tin vào mắt mình."],
  ["When she heard the whole story, she called her favourite daughter at once.","Nghe hết câu chuyện, bà lập tức gọi cô con gái cưng của mình."],
  ["\"Go to the spring,\" she said. \"When a poor woman asks for water, give it to her nicely.\"","\"Ra suối đi,\" bà nói. \"Khi có bà lão nghèo xin nước, hãy cho bà ấy thật tử tế.\""],
  ["The elder daughter went to the spring, grumbling all the way.","Cô chị ra suối, vừa đi vừa càu nhàu suốt dọc đường."],
  ["This time, the fairy came as a beautiful lady in fine clothes.","Lần này, nàng tiên hiện ra trong dáng một quý bà xinh đẹp mặc quần áo sang trọng."],
  ["\"Could you give me a drink of water, please?\" she asked.","\"Cô có thể cho tôi xin chút nước được không?\" bà hỏi."],
  ["\"Did I come here just to serve you?\" answered the girl rudely. \"Get it yourself!\"","\"Tôi ra đây chỉ để hầu hạ bà chắc?\" cô gái trả lời hỗn hào. \"Tự đi mà lấy!\""],
  ["\"You are not very polite,\" said the fairy calmly.","\"Cô chẳng lễ phép chút nào,\" nàng tiên bình thản nói."],
  ["\"So from now on, every time you speak, a snake or a toad will come out of your mouth.\"","\"Vậy nên từ nay về sau, mỗi lần cô nói, sẽ có một con rắn hoặc một con cóc chui ra từ miệng cô.\""],
  ["When the elder daughter came home and spoke, two snakes and two toads came out.","Khi cô chị về nhà và cất lời, hai con rắn và hai con cóc chui ra."],
  ["The mother was furious, and she blamed her younger daughter.","Bà mẹ vô cùng giận dữ, và bà đổ lỗi cho cô con gái út."],
  ["She chased the poor girl out of the house, and the girl ran crying into the forest.","Bà đuổi cô gái tội nghiệp ra khỏi nhà, và cô vừa khóc vừa chạy vào rừng."],
  ["There, a young prince who was coming back from hunting found her.","Ở đó, một hoàng tử trẻ đang đi săn trở về đã tìm thấy cô."],
  ["He asked her why she was crying, and as she told him, pearls and diamonds fell from her lips.","Chàng hỏi vì sao cô khóc, và khi cô kể, ngọc trai và kim cương rơi ra từ đôi môi cô."],
  ["The prince fell in love with her kindness, took her to the palace and married her.","Hoàng tử đem lòng yêu sự tốt bụng của cô, đưa cô về cung điện và cưới cô làm vợ."],
  ["As for the elder sister, she became so unpleasant that even her mother sent her away.","Còn cô chị thì trở nên khó chịu đến mức ngay cả mẹ cô cũng đuổi cô đi."],
  ["She wandered alone into the forest, and nobody ever saw her again.","Cô lang thang một mình vào rừng, và không ai còn thấy cô nữa."]
];
const focusWords = ["younger","elder","fairy","spring","unpleasant","mouth","drink","polite","diamonds","late"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",16],
  ["Quá khứ tiếp diễn","was / were + động từ đuôi -ing","Cấu trúc này miêu tả một hành động đang diễn ra tại một thời điểm trong quá khứ.",28]
];
const questions = [
  ["What would come out of the girl’s mouth when she spoke?",["A fish or a bird","A snake or a toad","A rose or a lily"],1,24],
  ["“younger” có nghĩa là gì?",["lớn tuổi hơn","bà tiên","nhỏ tuổi hơn"],2,2],
  ["Điền từ theo đúng lời truyện. \"You are not very polite,\" said the ___ calmly.",["fairy","younger","elder"],0,23],
  ["Sự việc nào xảy ra trước trong truyện?",["This time, the fairy came as a beautiful lady in fine clothes.","The mother was furious, and she blamed her younger daughter.","The mother loved the elder daughter and hated the younger one."],2,3]
];
