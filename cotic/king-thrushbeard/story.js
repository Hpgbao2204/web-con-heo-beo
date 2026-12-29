const sentences = [
  ["A king had a daughter who was very beautiful, but so proud that no man was good enough for her.","Một vị vua có cô con gái rất xinh đẹp, nhưng kiêu ngạo đến mức không người đàn ông nào đủ tốt với nàng."],
  ["The king held a great feast and invited every young man who wished to marry her.","Nhà vua mở một bữa tiệc lớn và mời tất cả các chàng trai muốn cưới nàng."],
  ["They stood in a row according to their rank: first the kings, then the princes, the dukes and the lords.","Họ đứng thành hàng theo thứ bậc: đầu tiên là các vị vua, rồi đến hoàng tử, công tước và lãnh chúa."],
  ["The princess walked past them all and found something wrong with every one.","Công chúa đi ngang qua tất cả và chê bai từng người một."],
  ["One was too fat, one too tall, one too short, and one too pale.","Người thì quá béo, người quá cao, người quá thấp, người lại quá xanh xao."],
  ["She laughed most of all at a good young king whose chin was a little crooked.","Nàng cười nhạo nhiều nhất một vị vua trẻ tốt bụng có cái cằm hơi lệch."],
  ["\"He has a chin like a thrush's beak!\" she cried, and from then on he was called King Thrushbeard.","\"Cằm hắn trông như mỏ chim hét!\" nàng kêu lên, và từ đó chàng bị gọi là Vua Râu Chim Hét."],
  ["The old king was so angry with his daughter that he swore she would marry the first beggar who came to the door.","Vua cha giận con gái đến mức thề rằng nàng sẽ phải lấy gã ăn mày đầu tiên đến gõ cửa."],
  ["A few days later, a poor musician sang under the window, hoping for a little money.","Vài ngày sau, một nhạc công nghèo hát dưới cửa sổ, mong xin được ít tiền."],
  ["The king called him in, and his song pleased him so much that he gave him his daughter as a wife.","Nhà vua gọi anh ta vào, và bài hát làm ngài hài lòng đến mức ngài gả luôn con gái cho anh ta."],
  ["The princess was horrified, but the king had made a promise, and she was married to the beggar on the spot.","Công chúa kinh hoàng, nhưng nhà vua đã thề, và nàng bị gả cho gã ăn mày ngay tại chỗ."],
  ["\"Now you must go away with your husband,\" said the king.","\"Giờ con phải đi theo chồng con,\" nhà vua nói."],
  ["On the way, they passed a great forest, a beautiful meadow and a large city.","Trên đường đi, họ đi qua một khu rừng lớn, một đồng cỏ tuyệt đẹp và một thành phố lớn."],
  ["\"Whose is all this?\" she asked each time. \"It belongs to King Thrushbeard. If you had married him, it would be yours.\"","\"Những thứ này là của ai?\" lần nào nàng cũng hỏi. \"Của Vua Râu Chim Hét. Nếu nàng lấy chàng, tất cả đã là của nàng.\""],
  ["\"Oh, if only I had married King Thrushbeard!\" she sighed.","\"Ôi, giá mà ta đã lấy Vua Râu Chim Hét!\" nàng thở dài."],
  ["At last they came to a tiny little house. \"Where are your servants?\" she asked.","Cuối cùng họ đến một ngôi nhà nhỏ xíu. \"Người hầu của chàng đâu?\" nàng hỏi."],
  ["\"Servants? You must do the work yourself. Light the fire and cook my dinner.\"","\"Người hầu ư? Nàng phải tự làm việc. Nhóm lửa và nấu bữa tối cho ta đi.\""],
  ["But the princess didn't know how to light a fire or cook, so the beggar had to help her.","Nhưng công chúa không biết nhóm lửa hay nấu nướng, nên gã ăn mày phải giúp nàng."],
  ["Then he asked her to weave baskets, but the willow sticks hurt her soft hands.","Rồi anh bảo nàng đan giỏ, nhưng những cành liễu làm đau đôi bàn tay mềm mại của nàng."],
  ["He tried to teach her to spin, but the thread cut her fingers until they bled.","Anh thử dạy nàng kéo sợi, nhưng sợi chỉ cứa vào ngón tay nàng đến chảy máu."],
  ["\"You are good for nothing,\" he said. \"I'll try selling pots and bowls in the market.\"","\"Nàng chẳng được tích sự gì,\" anh nói. \"Để ta thử cho nàng bán nồi niêu bát đĩa ở chợ xem.\""],
  ["She sat in the market, ashamed, because people from her father's kingdom might see her.","Nàng ngồi ở chợ, đầy xấu hổ, vì những người từ vương quốc của cha có thể nhìn thấy nàng."],
  ["At first many people bought from her because she was beautiful.","Lúc đầu nhiều người mua hàng của nàng vì nàng xinh đẹp."],
  ["But one day a drunk soldier rode his horse right through her stall and smashed all the pots into a thousand pieces.","Nhưng một hôm, một gã lính say rượu phi ngựa thẳng qua sạp hàng của nàng và đập vỡ tất cả nồi niêu thành nghìn mảnh."],
  ["She ran home crying, but her husband only said, \"What did you expect? Sitting at the corner of the market with pots!\"","Nàng chạy về nhà khóc lóc, nhưng chồng nàng chỉ nói: \"Nàng còn mong gì nữa? Ngồi bán nồi ở góc chợ cơ mà!\""],
  ["\"I have found you a job as a kitchen maid in the king's castle,\" he said.","\"Ta đã tìm cho nàng một chân phụ bếp trong lâu đài nhà vua,\" anh nói."],
  ["So the princess became a kitchen maid and did the dirtiest work.","Thế là công chúa trở thành người phụ bếp và làm những việc bẩn thỉu nhất."],
  ["She sewed little pots into her pockets so that she could take home the leftovers for their dinner.","Nàng khâu những chiếc nồi nhỏ vào túi để có thể mang thức ăn thừa về cho bữa tối."],
  ["One evening there was a wedding in the castle, and she stood by the door to watch.","Một buổi tối, trong lâu đài có đám cưới, và nàng đứng bên cửa để xem."],
  ["She thought sadly about her pride, which had brought her so low.","Nàng buồn bã nghĩ về lòng kiêu ngạo đã khiến nàng sa sút đến thế này."],
  ["Suddenly the king's son came in, dressed in silk and velvet, and took her hand to dance.","Bỗng con trai nhà vua bước vào, mặc lụa và nhung, và nắm tay nàng mời khiêu vũ."],
  ["She was terrified, because she saw that it was King Thrushbeard.","Nàng kinh hoàng, vì nàng nhận ra đó chính là Vua Râu Chim Hét."],
  ["As he pulled her into the hall, the pots fell out of her pockets and the soup spilled all over the floor.","Khi chàng kéo nàng vào sảnh, những chiếc nồi rơi khỏi túi và súp đổ tung tóe khắp sàn."],
  ["Everyone laughed, and she wished she were a thousand miles under the ground.","Mọi người cười ồ, và nàng ước gì mình được chui xuống đất sâu nghìn dặm."],
  ["She ran out of the door, but a man caught her on the stairs and brought her back.","Nàng chạy ra khỏi cửa, nhưng một người đàn ông bắt lấy nàng trên cầu thang và đưa nàng quay lại."],
  ["\"Don't be afraid,\" said King Thrushbeard kindly. \"I and the poor musician are the same person.\"","\"Đừng sợ,\" Vua Râu Chim Hét dịu dàng nói. \"Ta và gã nhạc công nghèo kia là một người.\""],
  ["\"I disguised myself because I loved you, and I was also the soldier who broke your pots.\"","\"Ta đã cải trang vì ta yêu nàng, và ta cũng chính là gã lính đã đập vỡ nồi của nàng.\""],
  ["\"I did all this to break your pride and to punish you for laughing at me.\"","\"Ta làm tất cả để bẻ gãy lòng kiêu ngạo của nàng và trừng phạt nàng vì đã chế giễu ta.\""],
  ["The princess wept bitterly. \"I have been very wrong, and I am not worthy to be your wife.\"","Công chúa khóc nức nở. \"Thiếp đã sai nhiều lắm, và thiếp không xứng đáng làm vợ chàng.\""],
  ["\"Those bad days are over,\" he said. \"Now we will celebrate our wedding.\"","\"Những ngày tồi tệ đã qua rồi,\" chàng nói. \"Giờ chúng ta sẽ làm lễ cưới.\""],
  ["She was dressed in splendid clothes, her father came with all his court, and the wedding was full of joy.","Nàng được mặc những bộ y phục lộng lẫy, vua cha cùng cả triều đình đến dự, và đám cưới tràn ngập niềm vui."]
];
const focusWords = ["pots","beggar","market","pride","chin","musician","wrong","dinner","wedding","wished"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",11],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",17]
];
const questions = [
  ["Who was the poor musician really?",["A prince’s servant","A merchant","King Thrushbeard"],2,35],
  ["“pots” có nghĩa là gì?",["những chiếc nồi","người ăn xin","chợ"],0,20],
  ["Điền từ theo đúng lời truyện. She thought sadly about her ___, which had brought her so low.",["pots","pride","beggar"],1,29],
  ["Sự việc nào xảy ra trước trong truyện?",["One was too fat, one too tall, one too short, and one too pale.","At first many people bought from her because she was beautiful.","She thought sadly about her pride, which had brought her so low."],0,4]
];
