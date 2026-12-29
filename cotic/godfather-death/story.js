const sentences = [
  ["A poor man had twelve children and had to work day and night just to give them bread.","Một người đàn ông nghèo có mười hai đứa con và phải làm việc ngày đêm chỉ để có bánh mì cho chúng."],
  ["When the thirteenth was born, he went out onto the road to ask the first person he met to be the child's godfather.","Khi đứa thứ mười ba chào đời, ông ra đường để nhờ người đầu tiên mình gặp làm cha đỡ đầu cho đứa bé."],
  ["First he met God, who offered to look after the child, but the man refused.","Đầu tiên ông gặp Chúa, Người đề nghị chăm lo cho đứa bé, nhưng ông từ chối."],
  ["\"You give to the rich and let the poor go hungry,\" he said. \"I don't want you.\"","\"Ngài ban cho kẻ giàu mà để người nghèo chịu đói,\" ông nói. \"Tôi không muốn ngài.\""],
  ["Then he met the Devil, who promised the child gold and pleasure, but the man refused him too.","Rồi ông gặp Quỷ, kẻ hứa cho đứa bé vàng bạc và lạc thú, nhưng ông cũng từ chối nốt."],
  ["\"You deceive people and lead them astray,\" he said.","\"Ngươi lừa gạt con người và dẫn họ lầm đường lạc lối,\" ông nói."],
  ["At last a thin figure came towards him on legs as dry as sticks. \"Take me as godfather,\" said Death.","Cuối cùng một bóng hình gầy gò bước về phía ông trên đôi chân khô như que củi. \"Hãy chọn ta làm cha đỡ đầu,\" Thần Chết nói."],
  ["\"You treat the rich and the poor the same,\" said the man. \"You shall be my child's godfather.\"","\"Ngài đối xử với kẻ giàu và người nghèo như nhau,\" người đàn ông nói. \"Ngài sẽ là cha đỡ đầu của con tôi.\""],
  ["When the boy had grown up, his godfather took him into the forest and showed him a herb that grew there.","Khi cậu bé lớn lên, cha đỡ đầu dẫn cậu vào rừng và chỉ cho cậu một loại thảo dược mọc ở đó."],
  ["\"This is my christening present,\" said Death. \"I will make you a famous doctor.\"","\"Đây là quà rửa tội của ta,\" Thần Chết nói. \"Ta sẽ biến con thành một thầy thuốc nổi tiếng.\""],
  ["\"Whenever you are called to a sick person, I will appear to you.\"","\"Bất cứ khi nào con được gọi đến chữa cho người bệnh, ta sẽ hiện ra trước mặt con.\""],
  ["\"If I stand at the head of the bed, you may say that you can cure him, and give him this herb.\"","\"Nếu ta đứng ở đầu giường, con có thể nói rằng con chữa được cho người ấy, và cho họ dùng loại thảo dược này.\""],
  ["\"But if I stand at his feet, he belongs to me, and you must say that nothing can save him.\"","\"Nhưng nếu ta đứng ở cuối chân giường, người đó thuộc về ta, và con phải nói rằng không gì cứu được họ.\""],
  ["\"Never use the herb against my will, or it will be the worse for you.\"","\"Đừng bao giờ dùng thảo dược trái với ý ta, nếu không con sẽ phải trả giá.\""],
  ["Soon the young man was the most famous doctor in the world.","Chẳng bao lâu chàng trai trở thành thầy thuốc nổi tiếng nhất thế gian."],
  ["\"He only has to look at a patient to know whether he will live or die,\" people said.","\"Ông ấy chỉ cần nhìn bệnh nhân là biết người đó sống hay chết,\" người ta nói."],
  ["Rich people came from far away, and he became very wealthy.","Người giàu từ xa tìm đến, và chàng trở nên vô cùng giàu có."],
  ["One day the king fell ill, and when the doctor came, Death was standing at the king's feet.","Một hôm nhà vua lâm bệnh, và khi thầy thuốc đến, Thần Chết đang đứng ở cuối chân giường nhà vua."],
  ["\"If only I could cheat Death just this once,\" thought the doctor.","\"Giá mà mình có thể lừa Thần Chết dù chỉ một lần,\" thầy thuốc nghĩ."],
  ["He had the king turned around in the bed, so that Death was now standing at his head, and he gave him the herb.","Chàng cho xoay nhà vua lại trên giường, để Thần Chết giờ đứng ở đầu giường, rồi cho ngài dùng thảo dược."],
  ["The king recovered, but Death came to the doctor with a dark and angry face.","Nhà vua khỏi bệnh, nhưng Thần Chết đến gặp thầy thuốc với gương mặt u ám và giận dữ."],
  ["\"You have tricked me,\" he said. \"This time I will forgive you, because you are my godson. But if you do it again, I will take you instead.\"","\"Con đã lừa ta,\" Thần Chết nói. \"Lần này ta tha cho con, vì con là con đỡ đầu của ta. Nhưng nếu con làm thế lần nữa, ta sẽ bắt con thay vào đó.\""],
  ["Soon afterwards, the king's beautiful daughter became seriously ill.","Ít lâu sau, nàng công chúa xinh đẹp của nhà vua lâm bệnh nặng."],
  ["The king announced that whoever saved her would marry her and inherit the crown.","Nhà vua tuyên bố ai cứu được nàng sẽ được cưới nàng và kế thừa vương miện."],
  ["When the doctor came to her bed, Death was standing at her feet.","Khi thầy thuốc đến bên giường nàng, Thần Chết đang đứng ở cuối chân giường."],
  ["He remembered his godfather's warning, but the princess was so beautiful, and the reward was so great, that he forgot everything else.","Chàng nhớ lời cảnh báo của cha đỡ đầu, nhưng công chúa quá xinh đẹp, và phần thưởng quá lớn, đến mức chàng quên hết mọi thứ khác."],
  ["He did not see Death's angry eyes or his raised hand, and he turned the princess around in the bed.","Chàng không nhìn thấy đôi mắt giận dữ hay bàn tay giơ lên của Thần Chết, và chàng xoay công chúa lại trên giường."],
  ["He gave her the herb, and soon her cheeks were red and she was well again.","Chàng cho nàng dùng thảo dược, và chẳng mấy chốc má nàng hồng hào và nàng khỏe lại."],
  ["Then Death came, seized him with an ice-cold hand and led him into an underground cave.","Rồi Thần Chết đến, túm lấy chàng bằng bàn tay lạnh như băng và dẫn chàng vào một hang động dưới lòng đất."],
  ["Thousands and thousands of candles were burning there in endless rows, some large, some half-burned, and some very small.","Hàng nghìn hàng nghìn ngọn nến đang cháy ở đó thành những hàng dài vô tận, có cây lớn, có cây đã cháy một nửa, và có cây rất nhỏ."],
  ["\"These are the lights of people's lives,\" said Death. \"The big ones belong to children, the middle ones to married people, and the small ones to the old.\"","\"Đây là ngọn lửa sinh mệnh của con người,\" Thần Chết nói. \"Những cây lớn là của trẻ con, những cây vừa là của người đã lập gia đình, còn những cây nhỏ là của người già.\""],
  ["\"Show me the light of my life,\" said the doctor, thinking it must still be quite tall.","\"Hãy cho con xem ngọn nến sinh mệnh của con,\" thầy thuốc nói, nghĩ rằng nó hẳn vẫn còn khá cao."],
  ["Death pointed to a tiny stub that was just about to go out.","Thần Chết chỉ vào một mẩu nến tí xíu sắp sửa tắt."],
  ["\"Dear godfather, please light a new one for me, so that I can enjoy my life and marry the princess.\"","\"Cha đỡ đầu yêu quý, xin hãy thắp cho con một cây mới, để con được tận hưởng cuộc sống và cưới công chúa.\""],
  ["Death pretended to do as he asked and picked up a new candle.","Thần Chết giả vờ làm theo lời chàng và cầm lên một cây nến mới."],
  ["But because he wanted revenge, he let the little stub fall over as he was lighting the new one.","Nhưng vì muốn trả thù, Thần Chết để mẩu nến nhỏ đổ xuống trong lúc đang thắp cây mới."],
  ["The light went out, and at once the doctor fell to the ground. He was now in the hands of Death himself.","Ngọn lửa tắt, và ngay lập tức thầy thuốc ngã xuống đất. Giờ chàng đã nằm trong tay chính Thần Chết."]
];
const focusWords = ["godfather","herb","doctor","ones","stub","standing","refused","famous","death","rich"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",18],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",26]
];
const questions = [
  ["Where would Death stand if the patient could be cured?",["At the foot of the bed","At the head of the bed","Outside the door"],1,11],
  ["“godfather” có nghĩa là gì?",["thảo mộc","bác sĩ","cha đỡ đầu"],2,1],
  ["Điền từ theo đúng lời truyện. ___ pointed to a tiny stub that was just about to go out.",["death","godfather","herb"],0,32],
  ["Sự việc nào xảy ra trước trong truyện?",["Soon the young man was the most famous doctor in the world.","Death pretended to do as he asked and picked up a new candle.","\"Whenever you are called to a sick person, I will appear to you.\""],2,10]
];
