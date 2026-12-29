const sentences = [
  ["A man had three sons. The youngest was called Simpleton, and everyone laughed at him.","Một người đàn ông có ba người con trai. Người út bị gọi là Khờ, và ai cũng chê cười cậu."],
  ["One day the eldest son went into the forest to cut wood, and his mother gave him a fine cake and a bottle of wine.","Một hôm người con cả vào rừng đốn củi, và mẹ cậu đưa cho cậu một chiếc bánh ngon và một chai rượu."],
  ["In the forest he met a little grey old man. \"Please give me some of your cake and wine. I am so hungry and thirsty.\"","Trong rừng cậu gặp một ông lão nhỏ bé áo xám. \"Làm ơn cho tôi chút bánh và rượu. Tôi đói và khát quá.\""],
  ["\"If I give you some, I won't have enough for myself,\" said the eldest son, and he walked on.","\"Nếu tôi cho ông, tôi sẽ không còn đủ cho mình,\" người con cả nói rồi đi tiếp."],
  ["Soon he cut his arm with the axe and had to go home.","Chẳng bao lâu cậu bị rìu chém vào tay và phải về nhà."],
  ["The same thing happened to the second son, who cut his leg.","Chuyện y như vậy cũng xảy ra với người con thứ hai, cậu bị chém vào chân."],
  ["Then Simpleton went, but his mother gave him only a dry cake made with water and a bottle of sour beer.","Rồi đến lượt Khờ đi, nhưng mẹ chỉ đưa cho cậu một chiếc bánh khô làm bằng nước và một chai bia chua."],
  ["When the little grey man asked for food, Simpleton said, \"I only have dry cake and sour beer, but let's share it.\"","Khi ông lão áo xám xin ăn, Khờ nói: \"Tôi chỉ có bánh khô và bia chua thôi, nhưng mình cùng chia nhau nhé.\""],
  ["When they sat down, the cake had become a fine cake and the beer had become good wine.","Khi họ ngồi xuống, chiếc bánh đã thành một chiếc bánh ngon và bia đã thành rượu ngon."],
  ["After they had eaten, the little man said, \"You have a good heart, and you share what you have.\"","Ăn xong, ông lão nói: \"Cậu có một trái tim tốt, và cậu biết chia sẻ những gì mình có.\""],
  ["\"Cut down that old tree, and you will find something at its roots.\"","\"Hãy đốn cái cây già kia, và cậu sẽ tìm thấy một thứ dưới gốc của nó.\""],
  ["Simpleton cut it down, and in the roots sat a goose with feathers of pure gold.","Khờ đốn cây, và dưới gốc cây là một con ngỗng có bộ lông bằng vàng ròng."],
  ["He picked it up and took it to an inn, where he wanted to spend the night.","Cậu ôm nó lên và mang đến một quán trọ, nơi cậu định nghỉ qua đêm."],
  ["The innkeeper had three daughters, and they all wanted one of the golden feathers.","Ông chủ quán có ba cô con gái, và cô nào cũng muốn có một chiếc lông vàng."],
  ["When Simpleton went out, the eldest daughter tried to pull out a feather, but her hand stuck to the goose.","Khi Khờ ra ngoài, cô chị cả định nhổ một chiếc lông, nhưng tay cô dính chặt vào con ngỗng."],
  ["The second daughter touched her sister and stuck to her, and the third stuck to the second.","Cô thứ hai chạm vào chị mình và bị dính vào chị, còn cô thứ ba dính vào cô thứ hai."],
  ["The next morning Simpleton took the goose and walked off, and the three girls had to run behind him.","Sáng hôm sau, Khờ ôm ngỗng ra đi, và ba cô gái phải chạy theo sau cậu."],
  ["A parson saw them and cried, \"Shame on you, girls! Why are you running after a young man?\"","Một ông mục sư nhìn thấy họ và kêu lên: \"Xấu hổ chưa, các cô! Sao lại chạy theo một chàng trai thế kia?\""],
  ["He took the youngest by the hand to pull her away, but he stuck too and had to run along.","Ông nắm tay cô út để kéo cô ra, nhưng ông cũng bị dính và phải chạy theo."],
  ["Then the sexton grabbed the parson's sleeve, and he stuck too.","Rồi ông thầy giữ nhà thờ túm lấy tay áo ông mục sư, và ông ta cũng bị dính."],
  ["Two farm workers with spades tried to help, but they stuck as well, so now seven people were running behind Simpleton and his goose.","Hai người làm công cầm xẻng định giúp, nhưng họ cũng bị dính nốt, thế là giờ có bảy người chạy theo sau Khờ và con ngỗng."],
  ["In the city, the king had a daughter who was so serious that nobody could ever make her laugh.","Ở kinh thành, nhà vua có một cô con gái nghiêm nghị đến mức chưa ai làm nàng cười được."],
  ["He had promised that whoever made her laugh could marry her.","Ông đã hứa rằng ai làm nàng cười sẽ được cưới nàng."],
  ["When the princess saw the seven people running behind Simpleton, all stuck together, she began to laugh and couldn't stop.","Khi công chúa nhìn thấy bảy người chạy theo Khờ, tất cả dính chặt vào nhau, nàng bật cười và không sao dừng lại được."],
  ["So Simpleton asked to marry her, but the king didn't want a son-in-law who was called Simpleton.","Thế là Khờ xin cưới nàng, nhưng nhà vua không muốn có một chàng rể bị gọi là Khờ."],
  ["\"First you must bring me a man who can drink a whole cellar full of wine,\" he said.","\"Trước hết ngươi phải mang đến cho ta một người có thể uống hết cả một hầm rượu,\" ông nói."],
  ["Simpleton went back to the forest, where he found a man with a very sad face.","Khờ quay lại khu rừng, nơi cậu gặp một người đàn ông mặt buồn rười rượi."],
  ["\"I am so thirsty,\" said the man. \"A barrel of wine is just a drop to me.\"","\"Tôi khát quá,\" người đàn ông nói. \"Một thùng rượu với tôi chỉ như một giọt.\""],
  ["Simpleton took him to the king's cellar, and the man drank until it was completely empty.","Khờ dẫn ông ta đến hầm rượu của nhà vua, và ông ta uống cho đến khi hầm rượu cạn sạch."],
  ["Next the king asked for a man who could eat a whole mountain of bread.","Tiếp theo nhà vua đòi một người có thể ăn hết cả một núi bánh mì."],
  ["Simpleton found a hungry man in the forest, and he ate the whole mountain in one day.","Khờ tìm được một người đói bụng trong rừng, và người đó ăn sạch cả núi bánh trong một ngày."],
  ["Last of all, the king asked for a ship that could sail on land and on water.","Cuối cùng, nhà vua đòi một con tàu có thể đi cả trên cạn lẫn dưới nước."],
  ["Simpleton went to the forest once more, and there sat the little grey man.","Khờ lại vào rừng một lần nữa, và ông lão áo xám đang ngồi ở đó."],
  ["\"I drank for you and I ate for you, and now I will give you the ship, because you were kind to me,\" he said.","\"Ta đã uống thay cậu, ăn thay cậu, và giờ ta sẽ cho cậu con tàu, vì cậu đã tốt với ta,\" ông nói."],
  ["When the king saw the ship, he could not refuse any longer.","Khi nhà vua thấy con tàu, ông không thể từ chối thêm được nữa."],
  ["Simpleton married the princess, and after the king died, he became king and lived happily with his wife for many years.","Khờ cưới công chúa, và sau khi nhà vua qua đời, cậu lên ngôi và sống hạnh phúc bên vợ nhiều năm."]
];
const focusWords = ["cake","goose","laugh","stuck","sour","beer","ship","wine","simpleton","grey"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",34],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",24]
];
const questions = [
  ["What made the princess laugh?",["A dancing bear","Seven people stuck together","A talking fish"],1,23],
  ["“cake” có nghĩa là gì?",["con ngỗng","cười","bánh ngọt"],2,1],
  ["Điền từ theo đúng lời truyện. When the king saw the ___, he could not refuse any longer.",["ship","cake","goose"],0,34],
  ["Sự việc nào xảy ra trước trong truyện?",["Then the sexton grabbed the parson's sleeve, and he stuck too.","When the king saw the ship, he could not refuse any longer.","The same thing happened to the second son, who cut his leg."],2,5]
];
