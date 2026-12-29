const sentences = [
  ["Once upon a time, a country mouse lived in a small hole under an old tree.","Ngày xửa ngày xưa, có một chú chuột đồng sống trong cái hang nhỏ dưới gốc cây già."],
  ["One day, his cousin from the town came to visit him.","Một hôm, người anh họ ở thị trấn đến thăm chú."],
  ["The country mouse was very happy, and he gave his cousin the best food he had.","Chuột đồng rất vui, và chú mời anh họ những món ngon nhất mình có."],
  ["There were some beans, a little barley and a small piece of cheese.","Có ít hạt đậu, một chút lúa mạch và một mẩu pho mát nhỏ."],
  ["The town mouse ate a little, but he did not look pleased.","Chuột thành phố ăn một chút, nhưng trông không hài lòng."],
  ["\"How can you live like this?\" he asked. \"Your food is so plain, and your life is so boring.\"","\"Sao em có thể sống thế này được?\" chuột thành phố hỏi. \"Đồ ăn của em đơn giản quá, cuộc sống thì tẻ nhạt quá.\""],
  ["\"Come to the town with me, and I will show you how to live well.\"","\"Lên thị trấn với anh đi, anh sẽ cho em thấy thế nào là sống sung sướng.\""],
  ["So the two mice left the country and walked to the town.","Thế là hai chú chuột rời đồng quê và đi bộ lên thị trấn."],
  ["They arrived late at night at a big, beautiful house.","Họ đến một ngôi nhà lớn, lộng lẫy khi trời đã khuya."],
  ["In the dining room, there was a long table with the leftovers of a great dinner.","Trong phòng ăn có một chiếc bàn dài với thức ăn còn thừa từ một bữa tiệc lớn."],
  ["There were cakes, jellies, fruit, cheese and fresh white bread.","Có bánh ngọt, thạch, trái cây, pho mát và bánh mì trắng mới nướng."],
  ["The country mouse had never seen so much delicious food in his life.","Cả đời chuột đồng chưa từng thấy nhiều món ngon đến thế."],
  ["\"Help yourself,\" said the town mouse proudly.","\"Cứ tự nhiên nhé,\" chuột thành phố nói đầy tự hào."],
  ["But just as they started to eat, the door suddenly opened.","Nhưng vừa mới bắt đầu ăn thì cánh cửa bỗng bật mở."],
  ["Two big dogs ran into the room, barking loudly.","Hai con chó to chạy ùa vào phòng, sủa ầm ĩ."],
  ["The mice jumped off the table and ran into a small hole in the wall.","Hai chú chuột nhảy khỏi bàn và chạy trốn vào một cái lỗ nhỏ trên tường."],
  ["They waited there in the dark, shaking with fear.","Chúng nấp trong bóng tối, run lên vì sợ hãi."],
  ["When it was quiet again, they came back to the table.","Khi mọi thứ yên tĩnh trở lại, chúng quay lại bàn ăn."],
  ["But then a cat came out from under a chair, and they had to run away again.","Nhưng rồi một con mèo chui ra từ gầm ghế, và chúng lại phải bỏ chạy."],
  ["At last, the country mouse said, \"Thank you, cousin, but I am going home.\"","Cuối cùng, chuột đồng nói: \"Cảm ơn anh, nhưng em về nhà đây.\""],
  ["\"You have wonderful food here, but you are never safe.\"","\"Ở đây anh có đồ ăn tuyệt vời, nhưng anh chẳng bao giờ được an toàn.\""],
  ["\"I would rather eat my beans in peace than eat cakes in fear.\"","\"Em thà ăn đậu trong yên bình còn hơn ăn bánh ngọt trong sợ hãi.\""],
  ["So he went back to the country, and he was happy in his little home under the tree.","Thế là chú trở về đồng quê, và chú sống vui vẻ trong ngôi nhà nhỏ dưới gốc cây."]
];
const focusWords = ["cousin","country","food","beans","cakes","mouse","cheese","town","hole","fear"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",21],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",4]
];
const questions = [
  ["Where did the country mouse live?",["In a barn","Behind a cupboard","Under an old tree"],2,0],
  ["“cousin” có nghĩa là gì?",["anh chị em họ","vùng quê, đất nước","thức ăn"],0,1],
  ["Điền từ theo đúng lời truyện. \"Help yourself,\" said the town ___ proudly.",["cousin","mouse","country"],1,12],
  ["Sự việc nào xảy ra trước trong truyện?",["\"Come to the town with me, and I will show you how to live well.\"","There were cakes, jellies, fruit, cheese and fresh white bread.","\"I would rather eat my beans in peace than eat cakes in fear.\""],0,6]
];
