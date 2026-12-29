const sentences = [
  ["Many years ago, there lived an emperor who loved new clothes more than anything else.","Nhiều năm trước, có một vị hoàng đế yêu quần áo mới hơn bất cứ thứ gì khác."],
  ["He spent all his money on beautiful coats, shirts and hats.","Ông tiêu hết tiền vào những chiếc áo khoác, áo sơ mi và mũ đẹp."],
  ["He didn't care about his soldiers, and he only went out to show off his new clothes.","Ông chẳng quan tâm đến binh lính của mình, và ông chỉ ra ngoài để khoe quần áo mới."],
  ["He had a different coat for every hour of the day.","Ông có một chiếc áo khác nhau cho mỗi giờ trong ngày."],
  ["People usually say \"The king is in his meeting room,\" but about him they always said, \"The emperor is in his dressing room.\"","Người ta thường nói \"Nhà vua đang ở phòng họp\", nhưng về ông thì người ta luôn nói: \"Hoàng đế đang ở phòng thay đồ.\""],
  ["One day, two cheats came to the city. They said they were weavers.","Một ngày nọ, hai kẻ lừa đảo đến thành phố. Chúng nói chúng là thợ dệt."],
  ["\"We can weave the most beautiful cloth in the world,\" they said.","\"Chúng tôi có thể dệt loại vải đẹp nhất trên đời,\" chúng nói."],
  ["\"It is also magic. Stupid people, and people who are bad at their jobs, cannot see it.\"","\"Nó còn có phép thuật. Những kẻ ngu ngốc và những người không làm tốt công việc của mình sẽ không nhìn thấy nó.\""],
  ["\"What wonderful clothes!\" thought the emperor. \"With them I can find out who is clever and who is stupid.\"","\"Bộ quần áo tuyệt vời làm sao!\" hoàng đế nghĩ. \"Với nó, ta có thể biết ai thông minh và ai ngu ngốc.\""],
  ["He gave the two men a lot of money, and they began to work.","Ông đưa cho hai gã rất nhiều tiền, và chúng bắt đầu làm việc."],
  ["They set up two looms and pretended to weave, but there was nothing on the looms at all.","Chúng dựng hai khung cửi và giả vờ dệt, nhưng trên khung cửi chẳng có gì cả."],
  ["They asked for the finest silk and the purest gold thread, and they put it all in their own bags.","Chúng đòi loại lụa tốt nhất và chỉ vàng ròng nhất, rồi bỏ hết vào túi riêng."],
  ["After a while, the emperor wanted to know how the work was going.","Một thời gian sau, hoàng đế muốn biết công việc tiến triển ra sao."],
  ["But he felt a little nervous about going himself, so he sent his honest old minister.","Nhưng ông hơi lo lắng khi tự mình đi xem, nên ông cử vị quan thượng thư già trung thực của mình."],
  ["The minister looked at the looms, but he couldn't see anything.","Vị thượng thư nhìn vào khung cửi, nhưng ông chẳng thấy gì cả."],
  ["\"Am I stupid?\" he thought. \"Nobody must know that I can't see the cloth!\"","\"Mình ngu ngốc ư?\" ông nghĩ. \"Không ai được biết rằng mình không nhìn thấy vải!\""],
  ["\"Isn't it beautiful? Look at the colours!\" said the cheats.","\"Đẹp không ạ? Ngài nhìn những màu sắc này xem!\" bọn lừa đảo nói."],
  ["\"Oh, it's charming! I will tell the emperor how much I like it,\" said the minister.","\"Ồ, thật là duyên dáng! Ta sẽ tâu với hoàng đế rằng ta thích nó đến nhường nào,\" vị thượng thư nói."],
  ["Then another official went, and the same thing happened.","Rồi một viên quan khác đến, và chuyện y như vậy lại xảy ra."],
  ["Soon everybody in the city was talking about the wonderful cloth.","Chẳng bao lâu, cả thành phố đều bàn tán về tấm vải tuyệt vời."],
  ["At last the emperor went to see the cloth himself.","Cuối cùng hoàng đế tự mình đến xem tấm vải."],
  ["He looked at the looms, and his heart stopped. He couldn't see anything!","Ông nhìn vào khung cửi, và tim ông như ngừng đập. Ông chẳng thấy gì cả!"],
  ["\"Am I too stupid to be emperor? This is terrible!\" he thought.","\"Chẳng lẽ ta quá ngu ngốc để làm hoàng đế? Thật khủng khiếp!\" ông nghĩ."],
  ["But he said, \"Oh, it's very beautiful! I like it very much!\"","Nhưng ông nói: \"Ồ, đẹp lắm! Ta rất thích!\""],
  ["All the ministers nodded and said, \"Beautiful! Wonderful!\" although they couldn't see anything either.","Tất cả các quan gật gù và nói: \"Đẹp quá! Tuyệt vời!\" dù họ cũng chẳng thấy gì cả."],
  ["There was going to be a big procession the next day, and the emperor wanted to wear his new clothes.","Ngày hôm sau sẽ có một cuộc diễu hành lớn, và hoàng đế muốn mặc bộ quần áo mới."],
  ["The cheats worked all night with scissors and needles without thread.","Bọn lừa đảo làm việc suốt đêm với kéo và kim không có chỉ."],
  ["In the morning, they pretended to dress the emperor in the new clothes.","Sáng hôm sau, chúng giả vờ mặc bộ quần áo mới cho hoàng đế."],
  ["\"They are as light as a spider's web. You will feel as if you are wearing nothing at all!\"","\"Chúng nhẹ như tơ nhện. Bệ hạ sẽ cảm thấy như không mặc gì cả!\""],
  ["The emperor walked through the streets under a beautiful golden canopy.","Hoàng đế bước đi trên phố dưới một chiếc lọng vàng tuyệt đẹp."],
  ["Two servants walked behind him, pretending to carry the long end of his coat.","Hai người hầu đi phía sau, giả vờ nâng vạt áo dài của ông."],
  ["All the people in the streets shouted, \"How beautiful the emperor's new clothes are!\"","Mọi người trên phố đều reo lên: \"Bộ quần áo mới của hoàng đế đẹp làm sao!\""],
  ["Nobody wanted to say that they couldn't see anything, because then they would seem stupid.","Không ai muốn nói rằng họ chẳng thấy gì, vì như thế họ sẽ có vẻ ngu ngốc."],
  ["But suddenly a little child said, \"But he isn't wearing anything at all!\"","Nhưng bỗng một đứa trẻ nói: \"Nhưng ông ấy có mặc gì đâu!\""],
  ["\"Listen to the innocent child!\" said his father.","\"Nghe đứa trẻ ngây thơ nói kìa!\" cha cậu bé nói."],
  ["People began to whisper what the child had said, and soon the whole crowd was shouting it.","Mọi người bắt đầu thì thầm lời đứa trẻ nói, và chẳng mấy chốc cả đám đông đều hét lên câu ấy."],
  ["The emperor shivered, because he knew the people were right.","Hoàng đế rùng mình, vì ông biết dân chúng nói đúng."],
  ["But he thought, \"I must finish the procession now.\"","Nhưng ông nghĩ: \"Giờ ta phải đi hết cuộc diễu hành.\""],
  ["So he walked on even more proudly, and the servants kept holding the coat that wasn't there.","Thế là ông càng bước đi kiêu hãnh hơn, còn những người hầu vẫn tiếp tục nâng vạt áo không hề tồn tại."]
];
const focusWords = ["looms","cheats","minister","stupid","cloth","emperor","procession","coat","wonderful","clothes"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",37],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",2]
];
const questions = [
  ["What did the two cheats claim to be?",["Weavers","Farmers","Sailors"],0,5],
  ["“looms” có nghĩa là gì?",["lừa gạt","khung cửi","vị quan, bộ trưởng"],1,10],
  ["Điền từ theo đúng lời truyện. At last the emperor went to see the ___ himself.",["looms","cheats","cloth"],2,20],
  ["Sự việc nào xảy ra trước trong truyện?",["\"Am I too stupid to be emperor? This is terrible!\" he thought.","\"We can weave the most beautiful cloth in the world,\" they said.","The emperor shivered, because he knew the people were right."],1,6]
];
