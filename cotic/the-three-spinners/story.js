const sentences = [
  ["There was once a girl who was lazy and would not spin, however much her mother asked her to.","Ngày xưa có một cô gái lười biếng, không chịu kéo sợi, dù mẹ cô có bảo bao nhiêu lần đi nữa."],
  ["At last the mother became so angry that she shouted at her, and the girl began to cry loudly.","Cuối cùng bà mẹ giận đến mức quát mắng, và cô gái òa khóc thật to."],
  ["Just then the queen was driving past, and when she heard the crying, she stopped and asked what was wrong.","Đúng lúc đó hoàng hậu đi xe ngang qua, nghe tiếng khóc, bà dừng lại và hỏi có chuyện gì."],
  ["The mother was ashamed to tell the truth, so she said something else.","Bà mẹ xấu hổ không dám nói thật, nên bà nói một chuyện khác."],
  ["\"I can't stop her spinning. She wants to spin all the time, and I am poor and can't buy enough flax.\"","\"Tôi không cách nào bắt nó ngừng kéo sợi. Lúc nào nó cũng muốn kéo sợi, mà tôi thì nghèo, không mua đủ lanh cho nó.\""],
  ["\"I love nothing more than spinning,\" said the queen. \"Let me take her to the palace. I have plenty of flax.\"","\"Ta chẳng thích gì hơn là kéo sợi,\" hoàng hậu nói. \"Hãy để ta đưa nó về cung. Ta có rất nhiều lanh.\""],
  ["At the palace, the queen showed her three rooms that were full of the finest flax from top to bottom.","Ở cung điện, hoàng hậu cho cô xem ba căn phòng chất đầy loại lanh tốt nhất từ sàn đến trần."],
  ["\"Spin all this flax for me,\" she said, \"and when it is done, you shall marry my eldest son.\"","\"Hãy kéo hết chỗ lanh này cho ta,\" bà nói, \"và khi xong việc, con sẽ được lấy con trai cả của ta.\""],
  ["\"It doesn't matter that you are poor. Your hard work is dowry enough.\"","\"Con nghèo cũng chẳng sao. Sự chăm chỉ của con đã là của hồi môn đủ rồi.\""],
  ["The girl was terrified, because she couldn't have spun all that flax even if she had lived to be three hundred years old.","Cô gái kinh hãi, vì dù có sống đến ba trăm tuổi cô cũng không thể kéo hết chỗ lanh ấy."],
  ["For three days she sat and cried and didn't move a finger.","Suốt ba ngày cô ngồi khóc và chẳng động đến một ngón tay."],
  ["As she looked sadly out of the window, she saw three strange women coming towards the palace.","Khi đang buồn bã nhìn ra cửa sổ, cô thấy ba người đàn bà kỳ lạ đang đi về phía cung điện."],
  ["The first had a wide, flat foot, and the second had a lower lip so big that it hung down over her chin.","Người thứ nhất có một bàn chân to bè, còn người thứ hai có môi dưới to đến mức trễ xuống tận cằm."],
  ["The third had a very broad thumb.","Người thứ ba có một ngón tay cái rất to bè."],
  ["When they heard her problem, they said, \"We will spin the flax for you, if you promise us one thing.\"","Khi nghe chuyện của cô, họ nói: \"Chúng ta sẽ kéo hết chỗ lanh cho cháu, nếu cháu hứa với chúng ta một điều.\""],
  ["\"Invite us to your wedding, call us your cousins and let us sit at your table.\"","\"Hãy mời chúng ta đến dự đám cưới, gọi chúng ta là chị em họ và cho chúng ta ngồi cùng bàn.\""],
  ["The girl gladly promised, and she let them in secretly.","Cô gái vui vẻ hứa, rồi lén cho họ vào."],
  ["The first drew out the thread and pressed the wheel with her big foot.","Người thứ nhất kéo sợi ra và đạp bánh xe bằng bàn chân to bè."],
  ["The second wet the thread with her lip, and the third twisted it with her thumb and struck the table.","Người thứ hai làm ướt sợi bằng môi, còn người thứ ba xoắn sợi bằng ngón cái và gõ xuống bàn."],
  ["Every time she struck the table, a skein of the finest thread fell to the ground.","Mỗi lần bà gõ xuống bàn, một cuộn chỉ mịn nhất lại rơi xuống đất."],
  ["The girl hid the three spinners whenever the queen came, and she showed her the beautiful thread.","Cô gái giấu ba người thợ kéo sợi mỗi khi hoàng hậu đến, và đưa cho bà xem những cuộn chỉ tuyệt đẹp."],
  ["The queen praised her again and again, and soon the three rooms were empty.","Hoàng hậu khen cô hết lời, và chẳng mấy chốc ba căn phòng đã trống trơn."],
  ["\"Don't forget your promise,\" said the three women as they left. \"It will bring you good luck.\"","\"Đừng quên lời hứa của cháu,\" ba người đàn bà nói khi ra về. \"Nó sẽ mang lại may mắn cho cháu.\""],
  ["When the wedding was prepared, the girl said, \"I have three cousins who have been very kind to me. May I invite them?\"","Khi đám cưới được chuẩn bị, cô gái nói: \"Con có ba người chị em họ đã rất tốt với con. Con có thể mời họ không?\""],
  ["The three women came in strange clothes, and the bride welcomed them warmly.","Ba người đàn bà đến trong những bộ quần áo kỳ quặc, và cô dâu niềm nở đón chào họ."],
  ["\"Why do your cousins look so strange?\" the prince asked the first one. \"How did you get such a broad foot?\"","\"Sao các chị em họ của nàng trông kỳ lạ thế?\" hoàng tử hỏi người thứ nhất. \"Sao bà lại có bàn chân to bè thế?\""],
  ["\"From treading the spinning wheel,\" she answered.","\"Do đạp xa kéo sợi đấy,\" bà đáp."],
  ["The second said her lip had grown from wetting the thread, and the third said her thumb had grown from twisting it.","Người thứ hai nói môi bà to ra do làm ướt sợi, còn người thứ ba nói ngón cái bà to ra do xoắn sợi."],
  ["The prince was horrified. \"Then my beautiful bride shall never touch a spinning wheel again!\"","Hoàng tử kinh hoàng. \"Vậy thì cô dâu xinh đẹp của ta sẽ không bao giờ được chạm vào xa kéo sợi nữa!\""],
  ["And so the lazy girl never had to spin again for the rest of her life.","Và thế là cô gái lười biếng chẳng bao giờ phải kéo sợi nữa suốt quãng đời còn lại."]
];
const focusWords = ["spinning","flax","cousins","thread","wheel","spin","foot","broad","invite","women"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",0],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",10]
];
const questions = [
  ["What did the women want to be called at the wedding?",["Cousins","Sisters","Aunts"],0,15],
  ["“spinning” có nghĩa là gì?",["cây lanh","kéo sợi, đang quay","anh chị em họ"],1,4],
  ["Điền từ theo đúng lời truyện. The third had a very ___ thumb.",["spinning","flax","broad"],2,13],
  ["Sự việc nào xảy ra trước trong truyện?",["For three days she sat and cried and didn't move a finger.","The mother was ashamed to tell the truth, so she said something else.","And so the lazy girl never had to spin again for the rest of her life."],1,3]
];
