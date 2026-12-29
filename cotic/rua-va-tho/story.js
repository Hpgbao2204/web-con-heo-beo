const sentences = [
  ["A hare was always saying how fast he could run.","Một chú thỏ rừng lúc nào cũng khoe mình chạy nhanh đến thế nào."],
  ["\"Nobody is faster than me,\" he said. \"I am the fastest animal in the forest.\"","\"Không ai nhanh hơn tôi,\" nó nói. \"Tôi là con vật nhanh nhất khu rừng.\""],
  ["One day he saw a tortoise walking very slowly.","Một hôm nó thấy một chú rùa đang đi rất chậm."],
  ["\"You are so slow!\" laughed the hare. \"Can you even walk?\"","\"Anh chậm quá!\" thỏ cười. \"Anh có đi nổi không thế?\""],
  ["The tortoise was not angry. \"Let's have a race,\" she said quietly.","Rùa không giận. \"Chúng ta thi chạy đi,\" rùa nhẹ nhàng nói."],
  ["The hare laughed even more, but he agreed.","Thỏ càng cười to hơn, nhưng nó vẫn đồng ý."],
  ["All the animals came to watch the race.","Tất cả các con vật đến xem cuộc đua."],
  ["The fox said, \"Ready, steady, go!\"","Con cáo hô: \"Chuẩn bị, sẵn sàng, chạy!\""],
  ["The hare ran like the wind, and soon he could not see the tortoise any more.","Thỏ chạy nhanh như gió, và chẳng bao lâu nó không còn nhìn thấy rùa nữa."],
  ["The tortoise walked slowly, but she didn't stop.","Rùa bước đi chậm rãi, nhưng không hề dừng lại."],
  ["Halfway through the race, the hare looked back. The tortoise was far, far behind.","Giữa chặng đua, thỏ ngoái lại. Rùa còn ở xa tít phía sau."],
  ["\"I have lots of time,\" he thought. \"I will have a little sleep under this tree.\"","\"Mình còn nhiều thời gian,\" nó nghĩ. \"Mình sẽ chợp mắt một lát dưới gốc cây này.\""],
  ["It was warm and quiet, and soon the hare was fast asleep.","Trời ấm áp và yên tĩnh, và chẳng mấy chốc thỏ đã ngủ say."],
  ["Meanwhile, the tortoise walked on, step by step.","Trong khi đó, rùa vẫn bước tiếp, từng bước một."],
  ["She walked past the sleeping hare, and she did not stop.","Rùa đi ngang qua chú thỏ đang ngủ, và không hề dừng lại."],
  ["When the hare woke up, the sun was going down.","Khi thỏ tỉnh dậy, mặt trời đang lặn."],
  ["He ran as fast as he could to the finish line.","Nó chạy nhanh hết sức đến vạch đích."],
  ["But the tortoise was already there, and all the animals were cheering for her.","Nhưng rùa đã ở đó rồi, và tất cả các con vật đang reo hò cổ vũ rùa."],
  ["The hare was very surprised and ashamed.","Thỏ vô cùng ngạc nhiên và xấu hổ."],
  ["\"Slow and steady wins the race,\" said the tortoise with a smile.","\"Chậm mà chắc thì thắng cuộc,\" rùa mỉm cười nói."]
];
const focusWords = ["tortoise","hare","slow","steady","step","animals","cheering","wins","walked","stop"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",16],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",9]
];
const questions = [
  ["Where did the hare plan to sleep?",["Under a tree","By the finish line","In a cave"],0,11],
  ["“tortoise” có nghĩa là gì?",["thỏ rừng","rùa cạn","chậm"],1,2],
  ["Điền từ theo đúng lời truyện. The fox said, \"Ready, ___, go!\"",["tortoise","hare","steady"],2,7],
  ["Sự việc nào xảy ra trước trong truyện?",["It was warm and quiet, and soon the hare was fast asleep.","The tortoise was not angry. \"Let's have a race,\" she said quietly.","\"Slow and steady wins the race,\" said the tortoise with a smile."],1,4]
];
