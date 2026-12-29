const sentences = [
  ["\"It's a terrible story!\" said a hen, who lived on the other side of the town.","\"Thật là một câu chuyện khủng khiếp!\" một cô gà mái sống ở đầu bên kia thị trấn nói."],
  ["But the story began in a quiet henhouse, with a small white hen who was very respectable.","Nhưng câu chuyện bắt đầu trong một chuồng gà yên tĩnh, với một cô gà mái trắng nhỏ rất đứng đắn."],
  ["In the evening, as she sat on her perch, she pecked herself, and a little feather fell out.","Buổi tối, khi đang đậu trên sào, cô rỉa lông, và một chiếc lông nhỏ rơi ra."],
  ["\"There it goes,\" she said. \"The more I peck, the more beautiful I become!\"","\"Rơi rồi kìa,\" cô nói. \"Mình càng rỉa lông thì càng xinh đẹp!\""],
  ["She only said it as a joke, and then she went to sleep.","Cô chỉ nói đùa vậy thôi, rồi cô đi ngủ."],
  ["But the hen next to her was not asleep. She heard everything, and she told her neighbour.","Nhưng cô gà mái bên cạnh chưa ngủ. Cô nghe thấy hết, và cô kể lại với hàng xóm."],
  ["\"There's a hen here who pecks out her feathers to look beautiful for the rooster. Isn't that shameful?\"","\"Ở đây có một cô gà tự nhổ lông để làm đẹp cho anh gà trống. Thật đáng xấu hổ phải không?\""],
  ["Above the henhouse lived an owl family, and they had very good ears.","Phía trên chuồng gà có một gia đình cú sinh sống, và chúng có đôi tai rất thính."],
  ["\"Did you hear that?\" said the mother owl. \"A hen has pecked out all her feathers for the rooster!\"","\"Mình có nghe thấy không?\" cú mẹ nói. \"Có một cô gà đã nhổ sạch lông vì anh gà trống!\""],
  ["\"She will freeze to death,\" said the father owl.","\"Cô ta sẽ chết cóng mất,\" cú bố nói."],
  ["The owls told the pigeons in the dovecote. \"Have you heard? Two hens have pecked out all their feathers!\"","Nhà cú kể cho lũ bồ câu trong chuồng. \"Các bạn nghe chưa? Có hai cô gà đã nhổ sạch lông!\""],
  ["The pigeons cooed the story to the hens in the next yard, and with every telling, the story grew.","Lũ bồ câu gù gù kể câu chuyện cho đàn gà ở sân bên cạnh, và cứ mỗi lần kể lại, câu chuyện lại lớn thêm."],
  ["\"Three hens have pecked out all their feathers to look beautiful!\" said the pigeons.","\"Có ba cô gà đã nhổ sạch lông để làm đẹp!\" lũ bồ câu nói."],
  ["The rooster crowed it from the fence: \"Four hens have pecked out their feathers for love, and they have died of cold!\"","Anh gà trống gáy vang từ hàng rào: \"Có bốn cô gà đã nhổ sạch lông vì tình, và họ đã chết vì lạnh!\""],
  ["The bats told it to the next town, and by now it was five hens.","Lũ dơi kể sang thị trấn bên cạnh, và đến lúc này đã thành năm cô gà."],
  ["\"They pecked out all their feathers to look thin and beautiful, and then they pecked each other to death for the rooster's love.\"","\"Họ nhổ sạch lông để trông mảnh mai xinh đẹp, rồi họ mổ nhau đến chết để giành tình yêu của anh gà trống.\""],
  ["\"What a shame for their families! Everyone must know this story.\"","\"Thật xấu hổ cho gia đình họ! Ai cũng phải biết câu chuyện này.\""],
  ["At last the story came back to the henhouse where it had started.","Cuối cùng câu chuyện quay về đúng cái chuồng gà nơi nó bắt đầu."],
  ["\"Five hens have pecked out all their feathers to show which of them was thinnest for the rooster, and then they pecked each other to death.\"","\"Năm cô gà đã nhổ sạch lông để xem ai gầy nhất trong mắt anh gà trống, rồi họ mổ nhau đến chết.\""],
  ["The little white hen, who had lost only one small feather, did not recognise her own story.","Cô gà mái trắng nhỏ, người chỉ rụng đúng một chiếc lông nhỏ, chẳng nhận ra câu chuyện của chính mình."],
  ["\"How terrible! I despise those hens,\" she said. \"Such things must be put in the newspapers.\"","\"Kinh khủng quá! Tôi khinh những cô gà ấy,\" cô nói. \"Chuyện như thế phải đưa lên báo mới được.\""],
  ["And it was put in the newspapers, and it is quite true: one little feather can easily become five hens.","Và chuyện đó được đăng lên báo thật, và điều này hoàn toàn đúng: một chiếc lông nhỏ có thể dễ dàng biến thành năm con gà."]
];
const focusWords = ["henhouse","pecked","hens","rooster","pigeons","feathers","newspapers","story","feather","death"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",16],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",19]
];
const questions = [
  ["How many feathers fell out when the first hen pecked herself?",["Two","One","Five"],1,2],
  ["“henhouse” có nghĩa là gì?",["mổ","những con gà mái","chuồng gà"],2,1],
  ["Điền từ theo đúng lời truyện. \"She will freeze to ___,\" said the father owl.",["death","henhouse","pecked"],0,9],
  ["Sự việc nào xảy ra trước trong truyện?",["Above the henhouse lived an owl family, and they had very good ears.","The bats told it to the next town, and by now it was five hens.","She only said it as a joke, and then she went to sleep."],2,4]
];
