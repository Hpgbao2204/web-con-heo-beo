const sentences = [
  ["There were once five peas in one pod. They were green, and the pod was green, so they thought the whole world was green.","Ngày xưa có năm hạt đậu trong một quả đậu. Chúng màu xanh, quả đậu cũng màu xanh, nên chúng nghĩ cả thế giới đều màu xanh."],
  ["The sun shone on the pod and made it warm, and the rain made it clean.","Mặt trời chiếu lên quả đậu làm nó ấm áp, và mưa làm nó sạch sẽ."],
  ["The peas grew bigger and bigger, and they began to think.","Những hạt đậu lớn dần lên, và chúng bắt đầu suy nghĩ."],
  ["\"Are we going to sit here for ever?\" they asked. \"There must be something outside.\"","\"Chẳng lẽ chúng ta cứ ngồi đây mãi sao?\" chúng hỏi. \"Bên ngoài chắc phải có gì đó.\""],
  ["Weeks passed, and the peas turned yellow, and the pod turned yellow too.","Nhiều tuần trôi qua, những hạt đậu chuyển sang màu vàng, và quả đậu cũng chuyển vàng."],
  ["\"The whole world is turning yellow,\" they said.","\"Cả thế giới đang chuyển sang màu vàng,\" chúng nói."],
  ["One day the pod was picked and opened, and the five peas rolled into a boy's hand.","Một hôm quả đậu được hái xuống và tách ra, và năm hạt đậu lăn vào tay một cậu bé."],
  ["\"These are good for my pea-shooter,\" said the boy.","\"Mấy hạt này bắn ống thổi hay lắm đây,\" cậu bé nói."],
  ["He put the first pea in and blew. \"Now I am flying out into the wide world!\" it cried.","Cậu cho hạt đầu tiên vào và thổi. \"Giờ tôi bay ra thế giới rộng lớn đây!\" nó reo lên."],
  ["The second said, \"I will fly straight to the sun.\" The next two said they would go furthest.","Hạt thứ hai nói: \"Tôi sẽ bay thẳng lên mặt trời.\" Hai hạt tiếp theo nói chúng sẽ bay xa nhất."],
  ["The last one said, \"What will happen to me will happen.\" And it flew off too.","Hạt cuối cùng nói: \"Chuyện gì đến với mình sẽ đến.\" Rồi nó cũng bay đi."],
  ["The last pea landed in a crack under the window of an attic, where moss and soft earth had collected.","Hạt đậu cuối cùng rơi vào một khe nứt dưới cửa sổ một căn gác mái, nơi rêu và đất mềm tụ lại."],
  ["In the attic lived a poor woman and her little daughter, who had been ill in bed for a whole year.","Trong căn gác mái có một người đàn bà nghèo sống cùng cô con gái nhỏ, cô bé đã nằm liệt giường ốm suốt một năm trời."],
  ["Every day the mother went out to work, and the girl lay alone, quiet and patient.","Ngày nào người mẹ cũng ra ngoài làm việc, còn cô bé nằm một mình, lặng lẽ và kiên nhẫn."],
  ["In spring, the girl saw something green at the window. \"Mother, what is that little green thing?\"","Vào mùa xuân, cô bé thấy thứ gì đó xanh xanh ở cửa sổ. \"Mẹ ơi, cái gì xanh xanh nhỏ nhỏ kia thế?\""],
  ["\"It's a pea plant!\" said her mother. \"Now you have a little garden of your own.\"","\"Đó là một cây đậu!\" mẹ cô nói. \"Giờ con có một khu vườn nhỏ của riêng mình rồi.\""],
  ["The mother moved the bed closer to the window so that the girl could watch the plant grow.","Người mẹ kê giường lại gần cửa sổ để cô bé có thể ngắm cây lớn lên."],
  ["Every day the plant grew taller, and every day the girl felt a little better.","Mỗi ngày cây lại cao thêm, và mỗi ngày cô bé lại thấy khỏe hơn một chút."],
  ["\"I think I will get well again,\" she said. \"I feel so happy when the sun shines on my little pea.\"","\"Con nghĩ con sẽ khỏe lại,\" cô bé nói. \"Con thấy vui quá khi nắng chiếu vào cây đậu nhỏ của con.\""],
  ["The mother tied a string to the window so that the plant could climb.","Người mẹ buộc một sợi dây vào cửa sổ để cây có thể leo lên."],
  ["One morning there was a beautiful pink and white flower on it.","Một buổi sáng, trên cây nở một bông hoa trắng hồng tuyệt đẹp."],
  ["The little girl kissed its delicate leaves. It was like a holiday for her.","Cô bé hôn lên những chiếc lá mỏng manh của nó. Với cô, đó như một ngày lễ."],
  ["And the other peas? The one that wanted to fly furthest landed in a gutter and was swallowed by a pigeon.","Còn những hạt đậu khác thì sao? Hạt muốn bay xa nhất rơi xuống rãnh nước và bị một con bồ câu nuốt mất."],
  ["Two others were also eaten by pigeons, so at least they were useful.","Hai hạt khác cũng bị bồ câu ăn, nên ít ra chúng cũng có ích."],
  ["The fourth fell into the dirty water in the gutter and swelled up.","Hạt thứ tư rơi vào dòng nước bẩn trong rãnh và trương phình lên."],
  ["\"I am getting so wonderfully fat,\" it said. \"I am the most remarkable of all five.\"","\"Mình đang béo lên tuyệt vời làm sao,\" nó nói. \"Mình là hạt đáng nể nhất trong cả năm hạt.\""],
  ["But the little girl stood at the attic window with shining eyes and rosy cheeks.","Còn cô bé đứng bên cửa sổ gác mái với đôi mắt sáng ngời và đôi má ửng hồng."],
  ["She folded her thin hands over the pea flower and thanked God for it.","Cô chắp đôi bàn tay gầy trên bông hoa đậu và cảm tạ Chúa vì nó."]
];
const focusWords = ["peas","plant","attic","green","yellow","happen","landed","gutter","bigger","window"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",19],
  ["Giới thiệu sự vật, nhân vật","there + be + cụm danh từ","Cấu trúc này giới thiệu người hoặc vật xuất hiện trong khung cảnh. Chú ý sự hòa hợp giữa động từ be và danh từ theo sau.",20]
];
const questions = [
  ["What colour did the peas think the whole world was?",["Blue","Green","Yellow"],1,0],
  ["“peas” có nghĩa là gì?",["cây cối","gác mái","những hạt đậu"],2,0],
  ["Điền từ theo đúng lời truyện. \"The whole world is turning ___,\" they said.",["yellow","peas","plant"],0,5],
  ["Sự việc nào xảy ra trước trong truyện?",["The last one said, \"What will happen to me will happen.\" And it flew off too.","One morning there was a beautiful pink and white flower on it.","The peas grew bigger and bigger, and they began to think."],2,2]
];
