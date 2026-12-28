const sentences = [
  ["Every morning, Cinderella woke up before the sun rose.","Sáng nào Lọ Lem cũng thức dậy trước khi mặt trời mọc."],
  ["While her two stepsisters slept, she swept the kitchen floor and lit the fire.","Trong khi hai cô chị kế còn ngủ, cô quét sàn bếp và nhóm lửa."],
  ["Her only quiet place was the garden, where a little hazel tree grew.","Góc bình yên duy nhất của cô là khu vườn có một cây phỉ nhỏ."],
  ["She had planted it in memory of her mother.","Cô đã trồng cây ấy để tưởng nhớ mẹ mình."],
  ["Whenever she sang there, a white bird came to listen.","Mỗi khi cô hát ở đó, một chú chim trắng lại đến lắng nghe."],
  ["One afternoon, a letter arrived from the palace.","Một buổi chiều, một lá thư từ cung điện được gửi tới."],
  ["The prince was holding a ball, and everyone in the village was invited.","Hoàng tử sắp tổ chức một buổi dạ hội và mọi người trong làng đều được mời."],
  ["Cinderella asked if she could go too.","Lọ Lem hỏi liệu cô có thể đi cùng không."],
  ["Her stepmother poured a bowl of lentils into the ashes.","Mẹ kế đổ một bát đậu lăng vào đống tro."],
  ["“You can go if you pick them all out by sunset,” she said.","Bà nói, “Nếu nhặt hết chúng ra trước lúc mặt trời lặn thì con được đi.”"],
  ["Cinderella opened the window and called for help.","Lọ Lem mở cửa sổ và cất tiếng gọi giúp đỡ."],
  ["Within minutes, dozens of birds had picked out every lentil.","Chỉ trong vài phút, hàng chục chú chim đã nhặt hết từng hạt đậu."],
  ["But her stepmother broke her promise and left without her.","Thế nhưng mẹ kế lại thất hứa và bỏ đi mà không đưa cô theo."],
  ["As Cinderella cried beneath the tree, the white bird shook a branch.","Khi Lọ Lem đang khóc dưới gốc cây, chú chim trắng rung một cành cây."],
  ["A silk dress and a pair of golden shoes fell into her arms.","Một chiếc váy lụa và một đôi hài vàng rơi vào vòng tay cô."],
  ["At the palace, nobody recognized the girl in silk.","Ở cung điện, không ai nhận ra cô gái mặc váy lụa."],
  ["The prince asked her to dance, but she was afraid of making a mistake.","Hoàng tử mời cô nhảy, nhưng cô sợ mình sẽ bước sai."],
  ["“Just follow the music,” he whispered.","“Cứ bước theo tiếng nhạc thôi,” chàng thì thầm."],
  ["Soon they were laughing so hard that they almost missed the last dance.","Chẳng mấy chốc, cả hai cười vui đến nỗi suýt bỏ lỡ điệu nhảy cuối cùng."],
  ["Suddenly, Cinderella saw her stepsisters heading for the door.","Bỗng Lọ Lem thấy hai cô chị kế đang đi về phía cửa."],
  ["She hurried down the steps to get home before them.","Cô vội xuống cầu thang để về nhà trước họ."],
  ["One golden shoe slipped off, and the prince picked it up.","Một chiếc hài vàng tuột khỏi chân cô và hoàng tử nhặt nó lên."],
  ["The next day, he went from house to house in search of its owner.","Hôm sau, chàng đi từ nhà này sang nhà khác để tìm chủ nhân chiếc hài."],
  ["Both stepsisters tried to squeeze their feet into the shoe.","Cả hai cô chị kế đều cố nhét chân vào chiếc hài."],
  ["It was too small for either of them.","Chiếc hài quá nhỏ với cả hai người."],
  ["Just as the prince was leaving, he heard someone singing in the garden.","Đúng lúc hoàng tử sắp rời đi, chàng nghe thấy ai đó hát trong vườn."],
  ["He knew the tune at once.","Chàng nhận ra giai điệu ấy ngay lập tức."],
  ["It was the song they had danced to the night before.","Đó là bản nhạc mà hai người đã nhảy theo tối hôm trước."],
  ["The shoe fit Cinderella perfectly, and she showed him the other one.","Chiếc hài vừa khít chân Lọ Lem, và cô đưa chàng xem chiếc còn lại."],
  ["This time, she asked him to dance, right there under the hazel tree.","Lần này, chính cô mời chàng nhảy, ngay dưới gốc cây phỉ."]
];
const focusWords = 'swept hazel memory palace ball lentils sunset promise beneath recognized whispered slipped squeeze tune perfectly'.split(' ');
const grammar = [
  ['Quá khứ đơn','S + động từ quá khứ','Kể các hành động đã xảy ra. “Woke up” là quá khứ của “wake up”, còn “rose” là quá khứ của “rise”.',0],
  ['Quá khứ hoàn thành','S + had + V3','Cô trồng cây trước thời điểm câu chuyện bắt đầu. Dùng “had planted” để lùi về việc xảy ra trước đó.',3],
  ['Câu điều kiện có thật','If + hiện tại đơn, S + can + V','Điều kiện là nhặt hết đậu. Khi điều kiện được đáp ứng, Lọ Lem được phép đi dự tiệc.',9],
  ['Sợ làm điều gì','be afraid of + V-ing','Sau giới từ “of”, động từ chuyển sang dạng -ing. “Make a mistake” nghĩa là mắc lỗi.',16],
  ['Diễn tả kết quả','so + tính từ / trạng từ + that …','“So hard” diễn tả mức độ cười. Mệnh đề bắt đầu bằng “that” cho biết kết quả là họ suýt lỡ điệu nhảy.',18],
  ['Hành động đang diễn ra','was / were + V-ing','Hoàng tử đang rời đi thì nghe tiếng hát. Quá khứ tiếp diễn tạo bối cảnh cho hành động ngắn “heard”.',25]
];
const questions = [
 ['Why did Cinderella plant the hazel tree?', ['To feed the birds','To remember her mother','To hide her shoes'],1,3],
 ['What did her stepmother mix with the ashes?', ['Lentils','Silk','Flowers'],0,8],
 ['Trong truyện, “broke her promise” có nghĩa gì?', ['Giữ lời hứa','Quên mất lời hứa','Không làm theo lời đã hứa'],2,12],
 ['The girl was afraid of ___ a mistake.', ['make','making','made'],1,16],
 ['How did the prince find Cinderella in the garden?', ['He heard her singing.','He followed a white bird.','Her stepsisters told him.'],0,25],
 ['Who asked for the final dance under the tree?', ['The prince','The bird','Cinderella'],2,29]
];
