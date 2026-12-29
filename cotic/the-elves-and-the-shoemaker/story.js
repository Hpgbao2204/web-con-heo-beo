const sentences = [
  ["There was once a shoemaker. He worked hard, but he was very poor.","Ngày xưa có một ông thợ đóng giày. Ông làm việc chăm chỉ, nhưng rất nghèo."],
  ["One day he had only enough leather for one pair of shoes.","Một hôm ông chỉ còn đủ da để làm một đôi giày."],
  ["In the evening, he cut the leather.","Buổi tối, ông cắt da."],
  ["\"I will make the shoes tomorrow morning,\" he said.","\"Sáng mai mình sẽ làm đôi giày,\" ông nói."],
  ["Then he went to bed and slept peacefully.","Rồi ông đi ngủ và ngủ thật yên giấc."],
  ["In the morning, he went to his table.","Buổi sáng, ông đi đến bàn làm việc."],
  ["There were the shoes, and they were finished!","Đôi giày ở đó, và chúng đã được làm xong!"],
  ["He looked at them carefully. Every stitch was perfect.","Ông nhìn kỹ chúng. Từng đường may đều hoàn hảo."],
  ["Soon a man came into the shop.","Chẳng bao lâu có một người đàn ông bước vào tiệm."],
  ["He liked the shoes very much, and he paid a lot of money for them.","Ông ấy rất thích đôi giày và trả rất nhiều tiền để mua."],
  ["With the money, the shoemaker bought leather for two pairs of shoes.","Với số tiền đó, ông thợ giày mua da đủ làm hai đôi giày."],
  ["That evening he cut the leather again.","Tối hôm đó ông lại cắt da."],
  ["In the morning, the two pairs were ready!","Sáng hôm sau, cả hai đôi đã xong!"],
  ["It happened again and again, and soon the shoemaker was rich.","Chuyện đó cứ lặp đi lặp lại, và chẳng bao lâu ông thợ giày trở nên giàu có."],
  ["One evening, just before Christmas, the shoemaker spoke to his wife.","Một buổi tối, ngay trước Giáng sinh, ông thợ giày nói với vợ."],
  ["\"Who is helping us? Let's stay up tonight and watch.\"","\"Ai đang giúp chúng ta nhỉ? Tối nay mình thức để xem đi.\""],
  ["They lit a candle and hid behind some coats in the corner.","Họ thắp một ngọn nến và nấp sau mấy chiếc áo khoác trong góc phòng."],
  ["At midnight, two little men came in.","Đến nửa đêm, hai người tí hon bước vào."],
  ["They had no clothes, and they were very small.","Họ không mặc quần áo, và họ rất nhỏ bé."],
  ["They sat at the table and began to sew and hammer very quickly.","Họ ngồi vào bàn và bắt đầu khâu và đóng búa thật nhanh."],
  ["They didn't stop until all the shoes were finished.","Họ không dừng lại cho đến khi tất cả giày đều xong."],
  ["Then they ran away quickly.","Rồi họ chạy đi thật nhanh."],
  ["In the morning, the wife said, \"The little men helped us, and they made us rich.\"","Sáng hôm sau, người vợ nói: \"Những người tí hon đã giúp chúng ta, và làm chúng ta giàu có.\""],
  ["\"But they have no clothes. They must be very cold.\"","\"Nhưng họ không có quần áo. Chắc họ lạnh lắm.\""],
  ["\"I will make them little shirts, trousers and coats.\"","\"Em sẽ may cho họ những chiếc áo sơ mi, quần và áo khoác nhỏ xíu.\""],
  ["\"And I will make them two little pairs of shoes,\" said the shoemaker.","\"Còn anh sẽ làm cho họ hai đôi giày nhỏ,\" ông thợ giày nói."],
  ["They worked for many days.","Họ làm việc suốt nhiều ngày."],
  ["Then they put the presents on the table and hid again.","Rồi họ đặt quà lên bàn và lại đi trốn."],
  ["At midnight, the little men came in.","Đến nửa đêm, những người tí hon bước vào."],
  ["They wanted to work, but they saw the beautiful clothes.","Họ định làm việc, nhưng họ nhìn thấy những bộ quần áo đẹp."],
  ["They were very surprised and very happy!","Họ rất ngạc nhiên và rất vui!"],
  ["They put on the clothes quickly and began to sing.","Họ vội mặc quần áo vào và bắt đầu hát."],
  ["\"Now we are fine young men! Why should we make shoes again?\"","\"Giờ chúng ta là những chàng trai bảnh bao! Việc gì phải đóng giày nữa?\""],
  ["They danced and jumped over the chairs and tables.","Họ nhảy múa và nhảy qua ghế, qua bàn."],
  ["Then they danced out of the door.","Rồi họ nhảy múa ra khỏi cửa."],
  ["They never came back again.","Họ không bao giờ quay lại nữa."],
  ["But the shoemaker was always lucky, and he was happy for the rest of his life.","Nhưng ông thợ giày luôn gặp may mắn, và ông sống hạnh phúc suốt quãng đời còn lại."]
];
const focusWords = ["shoemaker","leather","pairs","coats","clothes","shoes","midnight","morning","table","finished"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",23],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",20]
];
const questions = [
  ["How many pairs of shoes could the shoemaker make with his last piece of leather?",["Three pairs","Five pairs","One pair"],2,1],
  ["“shoemaker” có nghĩa là gì?",["thợ giày","da thuộc","một đôi"],0,0],
  ["Điền từ theo đúng lời truyện. In the evening, he cut the ___.",["shoemaker","leather","pairs"],1,2],
  ["Sự việc nào xảy ra trước trong truyện?",["There was once a shoemaker. He worked hard, but he was very poor.","It happened again and again, and soon the shoemaker was rich.","\"Now we are fine young men! Why should we make shoes again?\""],0,0]
];
