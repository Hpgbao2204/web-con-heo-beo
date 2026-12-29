const sentences = [
  ["\"It is so wonderfully cold that my whole body crackles!\" said the snowman.","\"Trời lạnh tuyệt vời đến mức cả người ta kêu lách tách!\" người tuyết nói."],
  ["He had two pieces of roof tile for eyes and a mouth made of an old rake, so he had teeth too.","Ông có hai mảnh ngói làm mắt và cái miệng làm từ một cái cào cũ, nên ông có cả răng nữa."],
  ["The boys had built him that morning, and they had greeted him with cheers.","Lũ trẻ đã đắp ông sáng hôm đó, và chúng chào đón ông bằng những tiếng reo hò."],
  ["The sun was going down, and the full moon was rising, large and round.","Mặt trời đang lặn, và vầng trăng tròn đang lên, to và tròn vành vạnh."],
  ["\"There it is again on the other side,\" said the snowman, thinking that it was the sun.","\"Nó lại xuất hiện ở phía bên kia kìa,\" người tuyết nói, tưởng đó là mặt trời."],
  ["\"I have cured it of staring at me. Now it can hang there and shine, so that I can see myself.\"","\"Ta đã chữa cho nó cái tật nhìn chằm chằm vào ta. Giờ nó có thể treo đó mà tỏa sáng, để ta có thể nhìn thấy mình.\""],
  ["\"If only I knew how to move! I would love to slide on the ice like the boys.\"","\"Giá mà ta biết cách di chuyển! Ta rất muốn được trượt trên băng như lũ trẻ.\""],
  ["\"Out! Out!\" barked the old yard dog, who was chained by his kennel.","\"Cút! Cút!\" con chó giữ sân già bị xích cạnh chuồng sủa lên."],
  ["He was a little hoarse, because he had once been a house dog and lain by the stove.","Giọng nó hơi khàn, vì nó từng là chó nuôi trong nhà và nằm bên lò sưởi."],
  ["\"The sun will teach you to run,\" he said. \"I saw what happened to the snowman last year.\"","\"Mặt trời sẽ dạy ông chạy,\" nó nói. \"Tôi đã thấy chuyện gì xảy ra với người tuyết năm ngoái.\""],
  ["\"I don't understand you,\" said the snowman. \"Is that thing up there going to teach me to run?\"","\"Ta không hiểu ngươi,\" người tuyết nói. \"Cái thứ trên kia sẽ dạy ta chạy sao?\""],
  ["\"You don't understand anything,\" said the dog. \"You were only put together yesterday.\"","\"Ông chẳng hiểu gì cả,\" con chó nói. \"Ông mới được đắp lên từ hôm qua mà.\""],
  ["\"The thing you see up there now is called the moon, and the one that went before was the sun.\"","\"Cái ông thấy trên kia bây giờ gọi là mặt trăng, còn cái lặn đi lúc nãy là mặt trời.\""],
  ["\"She will come back tomorrow and teach you to run down into the ditch.\"","\"Ngày mai bà ấy sẽ quay lại và dạy ông chạy tuột xuống mương.\""],
  ["Through the window of the basement room, the snowman could see a black stove with a bright, glowing fire.","Qua cửa sổ căn phòng dưới tầng hầm, người tuyết có thể nhìn thấy một chiếc lò sưởi màu đen với ngọn lửa rực sáng."],
  ["\"What is that?\" he asked. \"I feel a strange longing deep inside me.\"","\"Cái gì thế?\" ông hỏi. \"Ta thấy một nỗi khao khát lạ lùng sâu trong lòng.\""],
  ["\"That's the stove,\" said the dog. \"It's the best thing in the world in winter.\"","\"Đó là lò sưởi,\" con chó nói. \"Nó là thứ tuyệt nhất trên đời vào mùa đông.\""],
  ["He told the snowman how he used to lie under it when he was young, warm and happy.","Nó kể cho người tuyết nghe hồi trẻ nó từng nằm dưới lò sưởi, ấm áp và hạnh phúc ra sao."],
  ["But one day he had bitten the youngest son, so he was chained outside in the cold.","Nhưng một hôm nó đã cắn cậu con trai út, thế là nó bị xích ở ngoài trời lạnh."],
  ["\"I must get inside and lean against her, even if I have to break the window,\" said the snowman.","\"Ta phải vào trong và tựa vào nó, dù có phải đập vỡ cửa sổ,\" người tuyết nói."],
  ["\"You will never get in, and if you did, you would be finished,\" said the dog.","\"Ông sẽ không bao giờ vào được, mà nếu vào được thì ông cũng tiêu đời,\" con chó nói."],
  ["All day and all night the snowman stood and looked at the stove with longing.","Suốt ngày suốt đêm người tuyết đứng nhìn chiếc lò sưởi với lòng khao khát."],
  ["Then the weather changed, and a thaw began.","Rồi thời tiết thay đổi, và băng tuyết bắt đầu tan."],
  ["The snowman said nothing and did not complain, which is a sure sign.","Người tuyết chẳng nói gì và cũng không than vãn, đó là một dấu hiệu chắc chắn."],
  ["One morning, he collapsed.","Một buổi sáng, ông sụp xuống."],
  ["Where he had stood, something like a broomstick was sticking up from the ground.","Ở chỗ ông từng đứng, có một vật giống như cán chổi đang cắm trên mặt đất."],
  ["The boys had built him around it, and on it was an old stove scraper.","Lũ trẻ đã đắp ông quanh nó, và trên đó là một cái nạo lò sưởi cũ."],
  ["\"Now I understand why he longed for the stove,\" said the yard dog. \"He had a stove scraper inside him!\"","\"Giờ thì tôi hiểu vì sao ông ấy khao khát lò sưởi,\" con chó giữ sân nói. \"Trong người ông ấy có một cái nạo lò sưởi!\""],
  ["Soon the winter was over. \"Out! Out!\" barked the yard dog.","Chẳng bao lâu mùa đông qua đi. \"Cút! Cút!\" con chó giữ sân sủa."],
  ["But the girls in the house sang a happy song about spring, and nobody thought about the snowman any more.","Nhưng các cô gái trong nhà hát một bài ca vui về mùa xuân, và chẳng ai còn nghĩ đến người tuyết nữa."]
];
const focusWords = ["snowman","understand","teach","stove","chained","scraper","yard","barked","longing","built"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",6],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",23]
];
const questions = [
  ["Where did the dog once lie?",["On the roof","Under a bench","By the stove"],2,8],
  ["“snowman” có nghĩa là gì?",["người tuyết","hiểu","dạy"],0,0],
  ["Điền từ theo đúng lời truyện. Soon the winter was over. \"Out! Out!\" ___ the yard dog.",["snowman","barked","understand"],1,28],
  ["Sự việc nào xảy ra trước trong truyện?",["\"Out! Out!\" barked the old yard dog, who was chained by his kennel.","\"What is that?\" he asked. \"I feel a strange longing deep inside me.\"","Soon the winter was over. \"Out! Out!\" barked the yard dog."],0,7]
];
