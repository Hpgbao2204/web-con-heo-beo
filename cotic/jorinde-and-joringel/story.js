const sentences = [
  ["Long ago there was an old castle in the middle of a large, thick forest, where an old witch lived all alone.","Ngày xưa có một tòa lâu đài cổ giữa một khu rừng rậm rộng lớn, nơi một mụ phù thủy già sống một mình."],
  ["By day she changed herself into a cat or an owl, but in the evening she became a woman again.","Ban ngày mụ biến thành mèo hoặc cú, nhưng đến tối mụ lại trở thành người."],
  ["She could attract animals and birds, and then she killed them and cooked them.","Mụ có thể dụ muông thú và chim chóc đến, rồi giết và nấu chúng."],
  ["If anyone came within a hundred steps of the castle, they had to stand still and could not move until she set them free.","Ai đến gần lâu đài trong vòng một trăm bước đều phải đứng im và không thể cử động cho đến khi mụ thả ra."],
  ["But if a young girl came close, the witch changed her into a bird, put her in a cage and carried her into a room in the castle.","Nhưng nếu một cô gái trẻ đến gần, mụ phù thủy biến cô thành chim, nhốt vào lồng và mang vào một căn phòng trong lâu đài."],
  ["She already had about seven thousand of these cages with rare birds in them.","Mụ đã có khoảng bảy nghìn chiếc lồng như thế với những con chim quý hiếm bên trong."],
  ["Now, there was once a girl called Jorinde, who was more beautiful than all other girls.","Có một cô gái tên là Jorinde, xinh đẹp hơn tất cả những cô gái khác."],
  ["She and a handsome young man called Joringel had promised to marry each other.","Nàng và một chàng trai khôi ngô tên Joringel đã hứa hẹn sẽ cưới nhau."],
  ["One evening they went for a walk in the forest so that they could be alone and talk.","Một buổi tối, họ đi dạo trong rừng để được ở riêng và trò chuyện."],
  ["\"Be careful not to go too near the castle,\" said Joringel.","\"Hãy cẩn thận đừng đến quá gần lâu đài,\" Joringel nói."],
  ["It was a beautiful evening, but they both felt sad, as if they were going to die.","Đó là một buổi tối đẹp trời, nhưng cả hai đều thấy buồn, như thể họ sắp phải chết."],
  ["Without noticing, they had come close to the old castle walls.","Không hề hay biết, họ đã đến gần những bức tường của lâu đài cổ."],
  ["Jorinde began to sing, but suddenly her song changed into \"tweet, tweet\": she had become a nightingale.","Jorinde bắt đầu hát, nhưng bỗng tiếng hát của nàng biến thành \"chíp, chíp\": nàng đã hóa thành chim họa mi."],
  ["An owl with glowing eyes flew three times around her and cried, \"Tu-whoo, tu-whoo!\"","Một con cú với đôi mắt rực sáng bay ba vòng quanh nàng và kêu: \"Hu-hu, hu-hu!\""],
  ["Joringel could not move. He stood there like a stone, unable to cry, speak or move his hands or feet.","Joringel không thể cử động. Chàng đứng đó như hòn đá, không thể khóc, không thể nói, cũng chẳng nhúc nhích được tay chân."],
  ["The owl flew into a bush, and out came a bent old woman, yellow and thin, with big red eyes and a crooked nose.","Con cú bay vào một bụi cây, và bước ra là một bà lão lưng còng, vàng vọt, gầy gò, với đôi mắt đỏ to và chiếc mũi khoằm."],
  ["She caught the nightingale and carried it away in her hand.","Mụ bắt lấy chú chim họa mi và mang nó đi trong tay."],
  ["When the witch came back, she said in a hollow voice, \"Greetings, Zachiel. When the moon shines on the cage, set him free.\"","Khi mụ phù thủy quay lại, mụ nói bằng giọng rỗng tuếch: \"Chào Zachiel. Khi trăng chiếu vào lồng, hãy thả hắn ra.\""],
  ["Joringel was free again, and he fell on his knees and begged her to give him back his Jorinde.","Joringel được tự do trở lại, chàng quỳ sụp xuống van xin mụ trả lại Jorinde cho chàng."],
  ["But she said he would never have her again, and she went away.","Nhưng mụ nói chàng sẽ không bao giờ có lại nàng, rồi bỏ đi."],
  ["He called, he wept, he complained, but it was all in vain.","Chàng gọi, chàng khóc, chàng than thở, nhưng tất cả đều vô ích."],
  ["At last he went to a strange village, where he looked after sheep for a long time.","Cuối cùng chàng đến một ngôi làng xa lạ, nơi chàng chăn cừu trong một thời gian dài."],
  ["He often walked around the castle, but never too close.","Chàng thường đi quanh lâu đài, nhưng không bao giờ đến quá gần."],
  ["One night he dreamed that he found a blood-red flower with a beautiful large pearl in the middle.","Một đêm chàng mơ thấy mình tìm được một bông hoa đỏ như máu với một viên ngọc trai lớn tuyệt đẹp ở giữa."],
  ["He picked the flower and went to the castle, and everything he touched with it was freed from magic.","Chàng hái bông hoa và đến lâu đài, và mọi thứ chàng chạm vào bằng bông hoa đều được giải thoát khỏi phép thuật."],
  ["He also dreamed that in this way he got his Jorinde back.","Chàng còn mơ thấy bằng cách đó chàng đã tìm lại được Jorinde."],
  ["When he woke up, he began to search over hills and valleys for such a flower.","Khi tỉnh dậy, chàng bắt đầu đi khắp đồi núi thung lũng để tìm một bông hoa như thế."],
  ["He searched until the ninth day, and early in the morning he found the blood-red flower.","Chàng tìm cho đến ngày thứ chín, và sáng sớm hôm đó chàng tìm thấy bông hoa đỏ như máu."],
  ["In the middle of it there was a big drop of dew, as large as the finest pearl.","Ở giữa bông hoa có một giọt sương lớn, to như viên ngọc trai đẹp nhất."],
  ["He carried the flower day and night until he came to the castle.","Chàng mang bông hoa suốt ngày đêm cho đến khi tới lâu đài."],
  ["When he came within a hundred steps of it, he did not get stuck, but walked on right up to the door.","Khi đến cách lâu đài một trăm bước, chàng không bị đứng im, mà cứ thế bước thẳng đến cửa."],
  ["He touched the door with the flower, and it sprang open.","Chàng chạm bông hoa vào cánh cửa, và nó bật mở."],
  ["He followed the sound of birds until he found the room where the witch was feeding her seven thousand birds.","Chàng lần theo tiếng chim cho đến khi tìm thấy căn phòng nơi mụ phù thủy đang cho bảy nghìn con chim ăn."],
  ["When she saw Joringel, she was furious and spat poison at him, but she could not come within two steps of him.","Khi thấy Joringel, mụ giận điên lên và phun nọc độc vào chàng, nhưng mụ không thể đến gần chàng trong vòng hai bước."],
  ["He looked at the cages, but there were hundreds of nightingales. How could he find his Jorinde?","Chàng nhìn những chiếc lồng, nhưng có đến hàng trăm con họa mi. Làm sao chàng tìm được Jorinde của mình?"],
  ["Then he saw the old woman secretly take a cage with a bird in it and walk towards the door.","Rồi chàng thấy bà lão lén cầm một chiếc lồng có con chim bên trong và đi về phía cửa."],
  ["He quickly jumped towards her and touched the cage and the old woman with the flower.","Chàng vội lao về phía mụ và chạm bông hoa vào chiếc lồng và vào bà lão."],
  ["Now she could no longer use her magic, and Jorinde stood there, as beautiful as she had been before.","Giờ mụ không thể dùng phép thuật được nữa, và Jorinde đứng đó, xinh đẹp như trước kia."],
  ["She threw her arms around his neck, and they held each other tightly.","Nàng vòng tay ôm lấy cổ chàng, và họ ôm nhau thật chặt."],
  ["Then he turned all the other birds back into young women.","Rồi chàng biến tất cả những con chim khác trở lại thành những cô gái trẻ."],
  ["He went home with his Jorinde, and they lived together happily for a long time.","Chàng cùng Jorinde trở về nhà, và họ sống bên nhau hạnh phúc rất lâu."]
];
const focusWords = ["cage","move","steps","close","flower","cages","pearl","changed","touched","birds"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",19],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",30]
];
const questions = [
  ["What did Joringel touch the cage with?",["A flower","A stick","A feather"],0,36],
  ["“cage” có nghĩa là gì?",["di chuyển","cái lồng","các bậc thang"],1,4],
  ["Điền từ theo đúng lời truyện. He often walked around the castle, but never too ___.",["cage","move","close"],2,22],
  ["Sự việc nào xảy ra trước trong truyện?",["But she said he would never have her again, and she went away.","Without noticing, they had come close to the old castle walls.","He carried the flower day and night until he came to the castle."],1,11]
];
