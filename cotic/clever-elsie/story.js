const sentences = [
  ["There was once a man who had a daughter called Clever Elsie.","Ngày xưa có một người đàn ông có cô con gái tên là Elsie Thông Minh."],
  ["When she was grown up, her father said, \"We should find her a husband.\"","Khi cô lớn lên, cha cô nói: \"Chúng ta nên tìm cho nó một tấm chồng.\""],
  ["\"Yes,\" said the mother, \"if someone comes who wants her.\"","\"Phải đấy,\" người mẹ nói, \"nếu có ai đến muốn cưới nó.\""],
  ["At last a young man called Hans came from far away to ask for her.","Cuối cùng một chàng trai tên Hans từ xa đến hỏi cưới cô."],
  ["\"I will only marry her if she is really clever,\" he said.","\"Tôi chỉ cưới cô ấy nếu cô ấy thật sự thông minh,\" chàng nói."],
  ["\"Oh, she's very clever,\" said the father. \"She can see the wind coming up the street and hear the flies cough.\"","\"Ồ, con bé thông minh lắm,\" người cha nói. \"Nó có thể thấy gió thổi lên con phố và nghe được cả tiếng ruồi ho.\""],
  ["They sat down to eat, and the mother said, \"Elsie, go down to the cellar and get some beer.\"","Mọi người ngồi xuống ăn, và người mẹ nói: \"Elsie, xuống hầm lấy ít bia lên đây con.\""],
  ["Clever Elsie took the jug and went down to the cellar.","Elsie Thông Minh cầm cái bình và đi xuống hầm."],
  ["She put a little stool in front of the barrel so that she didn't have to bend down and hurt her back.","Cô đặt một chiếc ghế đẩu nhỏ trước thùng bia để khỏi phải cúi xuống mà đau lưng."],
  ["While the beer was running into the jug, she looked up at the wall.","Trong lúc bia chảy vào bình, cô ngước nhìn lên tường."],
  ["There, above her head, a pickaxe was stuck in the wall.","Ở đó, ngay trên đầu cô, có một cái cuốc chim cắm vào tường."],
  ["Elsie began to cry. \"If I marry Hans, we will have a child.\"","Elsie bắt đầu khóc. \"Nếu mình lấy Hans, chúng mình sẽ có con.\""],
  ["\"And if he comes down here to get beer, the pickaxe will fall on his head and kill him!\"","\"Và nếu nó xuống đây lấy bia, cái cuốc sẽ rơi trúng đầu và giết chết nó!\""],
  ["She sat there and cried with all her might.","Cô ngồi đó và khóc hết sức mình."],
  ["Upstairs, they waited for the beer, but Elsie didn't come back.","Ở trên nhà, mọi người chờ bia, nhưng Elsie không quay lên."],
  ["So the mother sent the maid. \"Go and see where Elsie is.\"","Thế là người mẹ sai cô hầu gái. \"Đi xem Elsie đâu rồi.\""],
  ["The maid found her crying and asked her why.","Cô hầu tìm thấy Elsie đang khóc và hỏi vì sao."],
  ["When Elsie told her about the pickaxe, the maid sat down and began to cry too. \"What a clever Elsie we have!\"","Khi Elsie kể về cái cuốc, cô hầu ngồi xuống và cũng bắt đầu khóc. \"Elsie nhà mình thông minh làm sao!\""],
  ["Then the servant boy came, and he cried too.","Rồi cậu đầy tớ đi xuống, và cậu cũng khóc."],
  ["Then the mother came, and then the father, and they all sat in the cellar and cried.","Rồi người mẹ xuống, rồi người cha, và tất cả ngồi trong hầm mà khóc."],
  ["And all the time, the beer was running out of the barrel onto the floor.","Và suốt lúc đó, bia cứ chảy khỏi thùng ra khắp sàn."],
  ["Hans waited alone upstairs, and at last he went down to the cellar.","Hans ngồi chờ một mình trên nhà, và cuối cùng chàng xuống hầm."],
  ["When he heard the story, he said, \"That is enough cleverness for my house.\"","Khi nghe câu chuyện, chàng nói: \"Thông minh thế là đủ cho nhà tôi rồi.\""],
  ["\"Since you are such a clever Elsie, I will marry you.\"","\"Vì nàng là một cô Elsie thông minh đến thế, tôi sẽ cưới nàng.\""],
  ["He took her by the hand, went upstairs and married her.","Chàng nắm tay cô, đi lên nhà và cưới cô."],
  ["Some time later, Hans sent her to the field to cut the corn while he went to work.","Một thời gian sau, Hans sai cô ra đồng gặt lúa trong khi chàng đi làm."],
  ["But Elsie ate her soup first and then said, \"Should I cut first or sleep first? I'll sleep first.\"","Nhưng Elsie ăn súp trước rồi nói: \"Mình nên gặt trước hay ngủ trước nhỉ? Thôi ngủ trước vậy.\""],
  ["She lay down in the corn and fell asleep until it was dark.","Cô nằm xuống giữa ruộng lúa và ngủ cho đến khi trời tối."],
  ["When Hans saw that no corn was cut, he went and hung a net with little bells around her while she slept.","Khi Hans thấy lúa chưa được gặt chút nào, chàng ra quàng một tấm lưới có gắn chuông nhỏ quanh người cô trong lúc cô ngủ."],
  ["When Elsie woke up, the bells jingled with every step, and she became confused. \"Is it me, or isn't it me?\"","Khi Elsie tỉnh dậy, chuông kêu leng keng theo từng bước chân, và cô trở nên bối rối. \"Đây có phải là mình không, hay không phải mình?\""],
  ["She ran home and knocked on the window. \"Hans, is Elsie inside?\"","Cô chạy về nhà và gõ cửa sổ. \"Hans ơi, Elsie có ở trong nhà không?\""],
  ["\"Yes,\" answered Hans, \"she is inside.\"","\"Có,\" Hans đáp, \"cô ấy ở trong nhà.\""],
  ["\"Oh dear, then I am not me!\" she cried, and she ran out of the village, and nobody ever saw her again.","\"Ôi trời, vậy mình không phải là mình rồi!\" cô kêu lên, rồi chạy ra khỏi làng, và không ai còn thấy cô nữa."]
];
const focusWords = ["cellar","pickaxe","beer","corn","clever","comes","maid","barrel","bells","waited"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",1],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",14]
];
const questions = [
  ["What was stuck in the wall above Elsie’s head?",["A sword","A knife","A pickaxe"],2,10],
  ["“cellar” có nghĩa là gì?",["hầm chứa","cuốc chim","bia"],0,6],
  ["Điền từ theo đúng lời truyện. The ___ found her crying and asked her why.",["cellar","maid","pickaxe"],1,16],
  ["Sự việc nào xảy ra trước trong truyện?",["There was once a man who had a daughter called Clever Elsie.","Upstairs, they waited for the beer, but Elsie didn't come back.","She ran home and knocked on the window. \"Hans, is Elsie inside?\""],0,0]
];
