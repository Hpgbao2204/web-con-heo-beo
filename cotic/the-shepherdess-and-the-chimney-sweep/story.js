const sentences = [
  ["Have you ever seen an old wooden cabinet, black with age and carved all over with leaves and flowers?","Bạn đã bao giờ thấy một chiếc tủ gỗ cổ, đen sẫm vì năm tháng và chạm trổ khắp nơi hình lá và hoa chưa?"],
  ["One stood in a living room, and in the middle of it was a carved man with a long beard, little horns and the legs of a goat.","Có một chiếc như thế đứng trong phòng khách, và chính giữa là hình một người đàn ông chạm khắc có bộ râu dài, đôi sừng nhỏ và đôi chân dê."],
  ["The children called him Major-General-Field-Sergeant-Commander-Goat's-Legs, because it was a hard name to say.","Lũ trẻ gọi ông là Thiếu-tướng-Thống-chế-Trung-sĩ-Chỉ-huy-Chân-dê, vì đó là một cái tên khó đọc."],
  ["He was always looking at the table under the mirror, where a lovely little porcelain shepherdess stood.","Ông lúc nào cũng nhìn về chiếc bàn dưới tấm gương, nơi có một cô bé chăn cừu bằng sứ xinh xắn đang đứng."],
  ["She wore golden shoes and a little rose pinned to her dress, and she had a golden hat and a shepherd's crook.","Cô mang đôi giày vàng, cài một bông hồng nhỏ trên váy, đội chiếc mũ vàng và cầm một cây gậy chăn cừu."],
  ["Close to her stood a little chimney-sweep, as black as coal, but also made of porcelain, and as clean and pretty as anyone.","Ngay cạnh cô là một chú bé thợ cạo ống khói nhỏ, đen như than, nhưng cũng làm bằng sứ, và sạch sẽ, xinh xắn chẳng kém ai."],
  ["They had been placed together from the very beginning, and so they had fallen in love.","Họ được đặt cạnh nhau ngay từ đầu, và vì thế họ đã yêu nhau."],
  ["Next to them stood a much bigger figure, an old Chinaman who could nod his head.","Bên cạnh họ là một bức tượng lớn hơn nhiều, một ông lão người Hoa có thể gật gù cái đầu."],
  ["He claimed that he was the shepherdess's grandfather, although he could not prove it.","Ông khẳng định mình là ông nội của cô bé chăn cừu, dù ông không thể chứng minh điều đó."],
  ["The carved man with goat's legs had asked to marry her, and the old Chinaman had nodded his head to say yes.","Người đàn ông chạm khắc có chân dê đã hỏi cưới cô, và ông lão người Hoa đã gật đầu đồng ý."],
  ["\"He has a whole cabinet full of silver, and you will be his wife tonight, as soon as the old cabinet creaks,\" said the Chinaman.","\"Ông ta có cả một tủ đầy đồ bạc, và đêm nay con sẽ là vợ ông ta, ngay khi chiếc tủ cũ kêu cót két,\" ông lão nói."],
  ["The little shepherdess began to cry, and she looked at her chimney-sweep.","Cô bé chăn cừu bắt đầu khóc, và cô nhìn chú bé thợ cạo ống khói của mình."],
  ["\"Please, let's go out into the wide world together,\" she said. \"We can't stay here.\"","\"Làm ơn, chúng mình hãy cùng nhau đi ra thế giới rộng lớn,\" cô nói. \"Chúng mình không thể ở lại đây.\""],
  ["\"I will do whatever you wish,\" said the chimney-sweep.","\"Anh sẽ làm bất cứ điều gì em muốn,\" chú bé thợ cạo ống khói nói."],
  ["So they climbed down from the table, using the carved leaves on the table leg.","Thế là họ trèo xuống khỏi bàn, bám vào những chiếc lá chạm khắc trên chân bàn."],
  ["Behind them the old Chinaman began to rock, and the carved man shouted, \"They're running away!\"","Sau lưng họ, ông lão người Hoa bắt đầu đung đưa, còn người đàn ông chạm khắc hét lên: \"Chúng bỏ trốn rồi!\""],
  ["They hid in an old cupboard and then climbed into the big stove.","Họ trốn vào một chiếc tủ cũ rồi chui vào trong lò sưởi lớn."],
  ["\"Now we must go up the chimney,\" said the chimney-sweep. \"Are you brave enough?\"","\"Giờ chúng mình phải trèo lên ống khói,\" chú bé thợ cạo ống khói nói. \"Em có đủ dũng cảm không?\""],
  ["It was dark and narrow inside the chimney, but he knew the way, and he helped her up step by step.","Bên trong ống khói vừa tối vừa hẹp, nhưng chú thuộc đường, và chú giúp cô trèo lên từng bậc một."],
  ["At last they reached the top and sat down on the edge of the chimney.","Cuối cùng họ lên đến đỉnh và ngồi xuống trên miệng ống khói."],
  ["Above them was the sky with all its stars, and below them were the roofs of the whole town.","Phía trên họ là bầu trời đầy sao, và bên dưới là mái nhà của cả thị trấn."],
  ["They could see so far, out into the wide world.","Họ có thể nhìn rất xa, ra tận thế giới rộng lớn."],
  ["The poor shepherdess had never imagined that the world was so big.","Cô bé chăn cừu tội nghiệp chưa bao giờ tưởng tượng thế giới lại rộng lớn đến thế."],
  ["She leaned her head on her chimney-sweep's shoulder and cried so much that the gold came off her belt.","Cô tựa đầu vào vai chú bé thợ cạo ống khói và khóc nhiều đến mức lớp vàng trên thắt lưng bong ra."],
  ["\"It is too much,\" she said. \"I can't bear it. The world is too big. Please take me back to the little table.\"","\"Quá sức em rồi,\" cô nói. \"Em không chịu nổi. Thế giới rộng quá. Làm ơn đưa em về chiếc bàn nhỏ đi.\""],
  ["The chimney-sweep tried to talk sensibly to her, but it was no use, so they climbed back down.","Chú bé thợ cạo ống khói cố nói lý lẽ với cô, nhưng vô ích, thế là họ lại trèo xuống."],
  ["When they came out of the stove, they saw that the old Chinaman had fallen off the table while chasing them.","Khi chui ra khỏi lò sưởi, họ thấy ông lão người Hoa đã ngã khỏi bàn trong lúc đuổi theo họ."],
  ["He lay on the floor, broken into three pieces.","Ông nằm trên sàn, vỡ làm ba mảnh."],
  ["\"How terrible!\" said the shepherdess. \"Old grandfather is broken, and it's all our fault.\"","\"Kinh khủng quá!\" cô bé chăn cừu nói. \"Ông nội vỡ rồi, và tất cả là lỗi của chúng mình.\""],
  ["\"He can be mended,\" said the chimney-sweep. \"They will glue him together and put a rivet in his neck.\"","\"Ông có thể được sửa lại,\" chú bé thợ cạo ống khói nói. \"Người ta sẽ dán ông lại và đóng một cái đinh tán vào cổ ông.\""],
  ["And so it was done. The family had him glued, but now he could no longer nod his head.","Và mọi chuyện diễn ra đúng như thế. Gia đình cho dán ông lại, nhưng giờ ông không thể gật đầu được nữa."],
  ["When the carved man asked again whether he might marry the shepherdess, the old Chinaman could not nod.","Khi người đàn ông chạm khắc lại hỏi xin cưới cô bé chăn cừu, ông lão người Hoa không thể gật đầu."],
  ["So the two little porcelain figures stayed together and loved each other until they were broken to pieces.","Thế là hai bức tượng sứ nhỏ được ở bên nhau và yêu nhau cho đến khi vỡ tan thành từng mảnh."]
];
const focusWords = ["shepherdess","cabinet","carved","chinaman","chimney","porcelain","broken","legs","table","fallen"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",21],
  ["Động từ nguyên mẫu có to","động từ + to + động từ nguyên mẫu","Động từ sau to cho biết hành động mà nhân vật muốn, bắt đầu, cố gắng, quyết định hoặc hứa thực hiện.",11]
];
const questions = [
  ["What was the little chimney-sweep made of?",["Coal","Porcelain","Glass"],1,5],
  ["“shepherdess” có nghĩa là gì?",["tủ","chạm khắc","cô gái chăn cừu"],2,3],
  ["Điền từ theo đúng lời truyện. He lay on the floor, ___ into three pieces.",["broken","shepherdess","cabinet"],0,27],
  ["Sự việc nào xảy ra trước trong truyện?",["They hid in an old cupboard and then climbed into the big stove.","The poor shepherdess had never imagined that the world was so big.","Next to them stood a much bigger figure, an old Chinaman who could nod his head."],2,7]
];
