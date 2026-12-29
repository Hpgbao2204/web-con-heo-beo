const sentences = [
  ["There was once a poor prince who had a very small kingdom, but it was big enough to marry on.","Ngày xưa có một hoàng tử nghèo có một vương quốc rất nhỏ, nhưng cũng đủ lớn để cưới vợ."],
  ["He wanted to marry the emperor's daughter, so he sent her two presents in silver boxes.","Chàng muốn cưới con gái hoàng đế, nên chàng gửi tặng nàng hai món quà đựng trong hộp bạc."],
  ["The first was a rose from his father's grave. It bloomed only once every five years, and its scent made people forget all their sorrows.","Món thứ nhất là một bông hồng từ mộ cha chàng. Nó chỉ nở năm năm một lần, và hương thơm của nó khiến người ta quên hết mọi muộn phiền."],
  ["The second was a nightingale that could sing every beautiful song in the world.","Món thứ hai là một con chim họa mi có thể hót mọi bài hát hay nhất trên đời."],
  ["The princess clapped her hands, hoping for a little kitten, but she found only the rose.","Công chúa vỗ tay, mong là một chú mèo con, nhưng nàng chỉ thấy bông hồng."],
  ["\"Ugh, it's not made by hand, it's real!\" she said, and she didn't want it.","\"Eo ôi, nó không phải đồ thủ công, nó là thật!\" nàng nói, và nàng không thèm lấy."],
  ["When she saw that the nightingale was a real bird too, she let it fly away.","Khi thấy con họa mi cũng là chim thật, nàng thả nó bay đi."],
  ["She also refused to see the prince.","Nàng còn từ chối gặp hoàng tử."],
  ["But the prince was not discouraged. He painted his face brown and black, pulled his cap down over his eyes and knocked at the palace.","Nhưng hoàng tử không nản lòng. Chàng bôi mặt nâu đen, kéo mũ sụp xuống mắt và gõ cửa cung điện."],
  ["\"Good day, Emperor! Can I have a job here in the palace?\"","\"Chào hoàng đế! Tôi có thể làm việc ở cung điện được không?\""],
  ["\"Well, there are so many people looking for work,\" said the emperor, \"but I need someone to look after the pigs.\"","\"Chà, có rất nhiều người tìm việc,\" hoàng đế nói, \"nhưng ta đang cần người chăn lợn.\""],
  ["So the prince became the imperial swineherd, and he was given a miserable little room near the pigsty.","Thế là hoàng tử trở thành người chăn lợn của hoàng gia, và chàng được cho một căn phòng nhỏ tồi tàn gần chuồng lợn."],
  ["All day he sat and worked, and by the evening he had made a pretty little pot with bells all around it.","Cả ngày chàng ngồi làm việc, và đến tối chàng đã làm xong một chiếc nồi nhỏ xinh xắn có chuông gắn quanh vành."],
  ["When the pot was boiling, the bells played an old tune.","Khi nồi sôi, những chiếc chuông chơi một giai điệu cổ."],
  ["And if you held your finger in the steam, you could smell what was cooking in every kitchen in the town.","Và nếu bạn đưa ngón tay vào hơi nước, bạn có thể ngửi thấy món gì đang được nấu trong mọi gian bếp của thị trấn."],
  ["The princess was walking past with her ladies when she heard the tune, and she stopped, delighted.","Công chúa đang đi dạo cùng các thị nữ thì nghe thấy giai điệu ấy, và nàng dừng lại, thích thú."],
  ["\"That's the only song I can play on the piano! Go and ask him how much the pot costs.\"","\"Đó là bài duy nhất ta biết chơi trên đàn piano! Đi hỏi hắn cái nồi giá bao nhiêu.\""],
  ["One of the ladies went, but she came back blushing. \"He wants ten kisses from the princess.\"","Một thị nữ đi hỏi, nhưng quay về mặt đỏ bừng. \"Hắn đòi mười nụ hôn của công chúa.\""],
  ["\"How rude!\" said the princess, and she walked away.","\"Thật hỗn láo!\" công chúa nói rồi bỏ đi."],
  ["But when she heard the bells again, she changed her mind.","Nhưng khi nghe tiếng chuông lần nữa, nàng đổi ý."],
  ["\"Stand around me so that nobody can see,\" she said to her ladies, and they held out their skirts.","\"Đứng quanh ta để không ai nhìn thấy,\" nàng bảo các thị nữ, và họ xòe váy ra che."],
  ["The swineherd got his ten kisses, and the princess got the pot.","Người chăn lợn nhận được mười nụ hôn, và công chúa có được cái nồi."],
  ["All week they had fun smelling what everyone in town was cooking.","Cả tuần họ vui vẻ ngửi xem mọi người trong thị trấn đang nấu món gì."],
  ["The swineherd did not waste a single day, and next he made a rattle.","Người chăn lợn không bỏ phí một ngày nào, và tiếp theo chàng làm một chiếc lúc lắc."],
  ["When you turned it, it played every waltz and polka in the world.","Khi bạn quay nó, nó chơi mọi điệu valse và polka trên đời."],
  ["This time he wanted a hundred kisses from the princess.","Lần này chàng đòi một trăm nụ hôn của công chúa."],
  ["\"He must be mad!\" said the princess, but she wanted the rattle so much that she agreed.","\"Hắn điên rồi!\" công chúa nói, nhưng nàng muốn chiếc lúc lắc đến mức nàng đồng ý."],
  ["The ladies stood around her again and counted the kisses.","Các thị nữ lại đứng quanh nàng và đếm từng nụ hôn."],
  ["The emperor saw the crowd from his balcony and came down in his slippers to see what was happening.","Hoàng đế nhìn thấy đám đông từ ban công và đi dép lê xuống xem chuyện gì đang xảy ra."],
  ["When he saw his daughter kissing the swineherd, he was furious, and he hit them both with his slipper.","Khi thấy con gái mình đang hôn người chăn lợn, ngài nổi giận, và lấy dép đánh cả hai."],
  ["\"Out of my kingdom, both of you!\" he shouted.","\"Cút khỏi vương quốc của ta, cả hai đứa!\" ngài quát."],
  ["So the princess stood outside in the rain, crying, while the swineherd stood beside her.","Thế là công chúa đứng ngoài trời mưa, khóc lóc, còn người chăn lợn đứng cạnh nàng."],
  ["\"Oh, if only I had married the handsome prince!\" she sobbed.","\"Ôi, giá mà ta đã lấy chàng hoàng tử đẹp trai kia!\" nàng nức nở."],
  ["The swineherd went behind a tree, washed his face, and put on his royal clothes.","Người chăn lợn đi ra sau một gốc cây, rửa mặt và mặc bộ y phục hoàng gia."],
  ["He looked so handsome that the princess bowed to him.","Chàng trông đẹp trai đến mức công chúa phải cúi chào."],
  ["\"I have learned to despise you,\" he said.","\"Ta đã học được cách khinh thường nàng,\" chàng nói."],
  ["\"You didn't want an honest prince, a rose or a nightingale, but you kissed a swineherd for a toy.\"","\"Nàng không muốn một hoàng tử chân thành, một bông hồng hay một con họa mi, nhưng lại đi hôn một gã chăn lợn để đổi lấy món đồ chơi.\""],
  ["\"Now you have what you deserve.\"","\"Giờ thì nàng đã nhận được điều nàng đáng phải nhận.\""],
  ["Then he went back to his kingdom and shut the door in her face, and she had to stand outside and sing:","Rồi chàng trở về vương quốc của mình và đóng sập cửa trước mặt nàng, và nàng phải đứng ngoài mà hát:"],
  ["\"Oh, my dear Augustine, all is lost, lost, lost!\"","\"Ôi, Augustine yêu dấu, mất hết rồi, mất hết, mất hết!\""]
];
const focusWords = ["kisses","ladies","swineherd","bells","rattle","tune","lost","nightingale","played","face"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",9],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",23]
];
const questions = [
  ["Which animals needed someone to look after them?",["Pigs","Horses","Geese"],0,10],
  ["“kisses” có nghĩa là gì?",["quý bà","những nụ hôn","người chăn lợn"],1,17],
  ["Điền từ theo đúng lời truyện. \"Oh, my dear Augustine, all is ___, ___, ___!\"",["kisses","ladies","lost"],2,39],
  ["Sự việc nào xảy ra trước trong truyện?",["The swineherd got his ten kisses, and the princess got the pot.","\"Good day, Emperor! Can I have a job here in the palace?\"","\"Oh, if only I had married the handsome prince!\" she sobbed."],1,9]
];
