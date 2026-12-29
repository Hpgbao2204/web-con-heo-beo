const sentences = [
  ["Two sisters lived beside a white rose and a red rose.","Hai chị em sống cạnh một cây hồng trắng và một cây hồng đỏ."],
  ["One winter night a bear asked to sit by their fire.","Một đêm đông một con gấu xin ngồi bên bếp lửa."],
  ["The girls let him in, and he stayed until spring.","Hai cô cho gấu vào và nó ở lại đến mùa xuân."],
  ["In the woods they found a little man with his beard caught in a branch.","Trong rừng hai cô thấy một người tí hon có bộ râu mắc vào cành cây."],
  ["They cut his beard to free him, but he shouted at them.","Họ cắt râu để cứu ông ta nhưng ông ta lại quát họ."],
  ["Later the bear found the man with a bag of stolen gold.","Sau đó gấu phát hiện ông ta cùng một túi vàng ăn cắp."],
  ["When the bear took back his gold, the spell ended.","Khi gấu lấy lại vàng, phép thuật tan biến."],
  ["A prince stood where their winter friend had been.","Một hoàng tử đứng ở chỗ người bạn mùa đông của họ vừa đứng."]
];
const focusWords = 'bear girls free stolen ended been lived'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6],["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",2]];
const questions = [
  ["Who was the bear?",["A farmer","A doctor","A prince"],2,7],
  ["Trong truyện, “bear” có nghĩa gì?",["đã kết thúc","con gấu","tự do, giải thoát"],1,1],
  ["Điền từ còn thiếu: The ___ let him in, and he stayed until spring.",["girls","stolen","free"],0,2]
];
