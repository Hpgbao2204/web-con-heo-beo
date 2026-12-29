const sentences = [
  ["A girl loved a pair of red shoes more than anything in the world.","Một cô gái yêu đôi giày đỏ hơn bất cứ thứ gì trên đời."],
  ["At a dance she showed them to an old soldier.","Tại buổi khiêu vũ, cô khoe chúng với một người lính già."],
  ["He touched the shoes and told them to keep dancing.","Ông chạm vào đôi giày và bảo chúng hãy cứ nhảy mãi."],
  ["At first she laughed as her feet moved on their own.","Ban đầu cô bật cười khi đôi chân tự chuyển động."],
  ["Then the music stopped, but her feet kept going.","Rồi nhạc tắt mà chân cô vẫn không dừng."],
  ["The shoes carried her through the woods until she cried for help.","Đôi giày kéo cô đi xuyên rừng cho tới khi cô kêu cứu."],
  ["A man freed her, and the empty shoes danced away into the night.","Một người giải thoát cho cô và đôi giày rỗng nhảy múa khuất vào màn đêm."],
  ["For the first time she was happy to sit still.","Lần đầu tiên cô thấy hạnh phúc khi được ngồi yên."]
];
const focusWords = 'world soldier dancing freed happy girl loved'.split(' ');
const grammar = [["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",5],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",0]];
const questions = [
  ["What happened when the music stopped?",["Her feet kept dancing.","The shoes broke.","She went home."],0,4],
  ["Trong truyện, “world” có nghĩa gì?",["đang nhảy múa","vui vẻ","thế giới"],2,0],
  ["Điền từ còn thiếu: At a dance she showed them to an old ___.",["dancing","soldier","freed"],1,1]
];
