const sentences = [
  ["A princess liked to play with a golden ball beside a deep well.","Một nàng công chúa thích chơi bóng vàng bên một cái giếng sâu."],
  ["One day, the ball slipped from her hands and fell into the water.","Một hôm, quả bóng tuột khỏi tay nàng và rơi xuống nước."],
  ["A frog offered to bring it back if she would be his friend.","Một chú ếch đề nghị lấy bóng lên nếu nàng chịu làm bạn với chú."],
  ["She agreed at once, and the frog jumped into the well.","Nàng đồng ý ngay và ếch nhảy xuống giếng."],
  ["When he returned with the ball, she took it and ran home alone.","Khi ếch mang quả bóng về, nàng cầm lấy rồi chạy về nhà một mình."],
  ["That evening, a wet little visitor knocked at the palace door.","Tối ấy, một vị khách nhỏ ướt sũng gõ cửa cung điện."],
  ["The princess told her father about the promise she had made.","Công chúa kể cho vua cha nghe về lời hứa của mình."],
  ["“A promise is still a promise, even to a frog,” said the king.","Nhà vua nói, “Đã hứa thì phải giữ lời, dù là hứa với một chú ếch.”"],
  ["She opened the door and shared her dinner with the frog.","Nàng mở cửa và chia bữa tối với ếch."],
  ["As they talked, she forgot how strange he looked.","Trong lúc trò chuyện, nàng quên mất vẻ ngoài kỳ lạ của chú."],
  ["By morning, the spell was broken and a prince sat beside her.","Đến sáng, lời nguyền đã được hóa giải và một hoàng tử ngồi bên nàng."],
  ["He asked if she wanted to play ball again.","Chàng hỏi nàng có muốn chơi bóng nữa không."],
  ["“Yes,” she said, “but this time, far from the well!”","Nàng đáp, “Có chứ, nhưng lần này phải chơi thật xa cái giếng nhé!”"]
];
const focusWords = 'beside deep well frog agreed visitor promise spell'.split(' ');
const grammar = [["Câu hỏi gián tiếp","ask + if + chủ ngữ + động từ","Sau “if”, ta dùng trật tự của câu kể. “She wanted” diễn tả điều chàng muốn hỏi công chúa.",11]];
const questions = [
  ["Where did the ball fall?",["Into a bag","Into a well","Into a garden"],1,1],
  ["What did the frog want?",["A friend","A crown","A palace"],0,2],
  ["What did they share?",["A book","A boat","Dinner"],2,8]
];
