const sentences = [
  ["Hans had worked for his master for seven years.","Hans đã làm việc cho chủ mình suốt bảy năm."],
  ["\"My time is over, and I want to go home to my mother,\" he said. \"Please give me my pay.\"","\"Thời hạn của tôi đã hết, và tôi muốn về nhà với mẹ,\" cậu nói. \"Xin ông trả công cho tôi.\""],
  ["His master gave him a piece of gold as big as his head, because Hans had always worked well.","Ông chủ đưa cho cậu một cục vàng to bằng cái đầu, vì Hans luôn làm việc chăm chỉ."],
  ["Hans wrapped it in a cloth, put it on his shoulder and set off for home.","Hans gói nó trong một tấm vải, vác lên vai rồi lên đường về nhà."],
  ["But the gold was very heavy, and soon his shoulder hurt.","Nhưng cục vàng rất nặng, và chẳng mấy chốc vai cậu đau nhức."],
  ["Just then, a man came riding along on a fine horse.","Đúng lúc đó, một người đàn ông cưỡi một con ngựa đẹp đi tới."],
  ["\"How lucky you are to ride!\" said Hans. \"My gold is so heavy that I can hardly walk.\"","\"Anh may mắn thật được cưỡi ngựa!\" Hans nói. \"Vàng của tôi nặng đến mức tôi gần như không bước nổi.\""],
  ["\"Let's change,\" said the rider. \"I'll give you my horse for your gold.\"","\"Đổi đi,\" người kỵ sĩ nói. \"Tôi sẽ đưa anh con ngựa của tôi để đổi lấy vàng.\""],
  ["Hans happily agreed, but when the horse began to run, it threw him into a ditch.","Hans vui vẻ đồng ý, nhưng khi con ngựa bắt đầu phi, nó hất cậu xuống một cái mương."],
  ["A farmer who was walking by with a cow caught the horse.","Một bác nông dân đang dắt bò đi ngang qua bắt được con ngựa."],
  ["\"I don't like riding at all,\" said Hans. \"A cow is much better. She is quiet, and she gives milk every day.\"","\"Tôi chẳng thích cưỡi ngựa chút nào,\" Hans nói. \"Một con bò tốt hơn nhiều. Nó hiền, mà ngày nào cũng cho sữa.\""],
  ["\"I'll give you my cow for your horse,\" said the farmer, and Hans was delighted.","\"Tôi sẽ đổi con bò của tôi lấy con ngựa của anh,\" bác nông dân nói, và Hans mừng rỡ."],
  ["It was a hot day, and Hans was thirsty, so he tried to milk the cow.","Hôm đó trời nóng, và Hans khát nước, nên cậu thử vắt sữa bò."],
  ["But he was not good at it, and the cow kicked him on the head. He fell down and saw stars.","Nhưng cậu không giỏi việc này, và con bò đá vào đầu cậu. Cậu ngã xuống và hoa cả mắt."],
  ["A butcher who came along with a young pig said, \"This cow is old. She won't give milk any more.\"","Một ông hàng thịt dắt theo một con lợn con đi tới nói: \"Con bò này già rồi. Nó không cho sữa nữa đâu.\""],
  ["So Hans changed the cow for the pig. \"What luck I have!\" he thought.","Thế là Hans đổi con bò lấy con lợn. \"Mình thật may mắn!\" cậu nghĩ."],
  ["A little later, he met a young man who was carrying a big white goose.","Một lát sau, cậu gặp một chàng trai đang ôm một con ngỗng trắng to."],
  ["\"Someone stole a pig from the mayor of the next village,\" said the young man. \"If they find you with it, you'll be in trouble.\"","\"Có người vừa ăn trộm một con lợn của ông trưởng làng bên,\" chàng trai nói. \"Nếu họ bắt gặp anh với nó, anh sẽ gặp rắc rối đấy.\""],
  ["Hans was frightened, so he gave the pig away for the goose.","Hans sợ hãi, nên cậu đổi con lợn lấy con ngỗng."],
  ["In the next village, Hans saw a knife-grinder who was singing happily as he worked.","Ở làng bên, Hans thấy một bác thợ mài dao đang vui vẻ ca hát trong khi làm việc."],
  ["\"You must be rich, because you are so happy,\" said Hans.","\"Chắc bác giàu lắm, vì bác vui vẻ thế,\" Hans nói."],
  ["\"A good grinder always has money in his pocket,\" the man replied.","\"Thợ mài giỏi thì lúc nào cũng có tiền trong túi,\" người đàn ông đáp."],
  ["\"Give me your goose, and I'll give you this grindstone. Then you can be a grinder too.\"","\"Đưa tôi con ngỗng, tôi sẽ đưa cậu hòn đá mài này. Rồi cậu cũng có thể làm thợ mài.\""],
  ["He also gave Hans an ordinary heavy stone from the road.","Ông còn đưa cho Hans thêm một hòn đá nặng bình thường nhặt bên đường."],
  ["Hans gave him the goose with joy. \"I must have been born lucky,\" he said.","Hans vui vẻ đưa con ngỗng. \"Chắc mình sinh ra đã may mắn rồi,\" cậu nói."],
  ["Hans walked on, but the stones were very heavy, and he was tired and thirsty.","Hans đi tiếp, nhưng hai hòn đá rất nặng, và cậu vừa mệt vừa khát."],
  ["He came to a well and put the stones carefully on the edge.","Cậu đến một cái giếng và cẩn thận đặt hai hòn đá lên thành giếng."],
  ["When he bent down to drink, he pushed them by accident, and they fell into the water.","Khi cúi xuống uống nước, cậu vô tình đẩy chúng, và chúng rơi xuống nước."],
  ["Hans jumped up and thanked heaven, because now he had nothing heavy to carry.","Hans nhảy cẫng lên và cảm ơn trời đất, vì giờ cậu chẳng còn gì nặng phải mang."],
  ["\"There is no one under the sun as lucky as I am!\" he cried.","\"Dưới gầm trời này không ai may mắn bằng mình!\" cậu reo lên."],
  ["With a light heart and nothing in his hands, he ran all the way home to his mother.","Với trái tim nhẹ nhõm và hai bàn tay trắng, cậu chạy một mạch về nhà với mẹ."]
];
const focusWords = ["grinder","goose","milk","lucky","heavy","horse","worked","shoulder","riding","give"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",20],
  ["Quá khứ tiếp diễn","was / were + động từ đuôi -ing","Cấu trúc này miêu tả một hành động đang diễn ra tại một thời điểm trong quá khứ.",9]
];
const questions = [
  ["Where did Hans put the stones?",["Under a tree","In his pocket","On the edge of a well"],2,26],
  ["“grinder” có nghĩa là gì?",["thợ mài","con ngỗng","sữa"],0,19],
  ["Điền từ theo đúng lời truyện. Hans had ___ for his master for seven years.",["grinder","worked","goose"],1,0],
  ["Sự việc nào xảy ra trước trong truyện?",["But the gold was very heavy, and soon his shoulder hurt.","Hans was frightened, so he gave the pig away for the goose.","\"A good grinder always has money in his pocket,\" the man replied."],0,4]
];
