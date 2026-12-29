const sentences = [
  ["A soldier came home from war with no money and no place to sleep.","Một người lính trở về sau chiến tranh, không tiền và không chỗ ngủ."],
  ["A stranger offered him a coat with gold in its pockets.","Một người lạ đưa cho anh chiếc áo có vàng trong túi."],
  ["In return he had to wear a bear skin for seven years without washing.","Đổi lại anh phải khoác da gấu bảy năm mà không được tắm rửa."],
  ["People ran from him, but he used his gold to help the poor.","Mọi người tránh xa anh nhưng anh dùng vàng để giúp người nghèo."],
  ["One day he saved an old man from losing his house.","Một hôm anh giúp một ông lão khỏi mất nhà."],
  ["The youngest daughter saw his kind heart and agreed to wait for him.","Cô con gái út nhận ra tấm lòng tốt của anh và bằng lòng chờ đợi."],
  ["He broke a ring in two and gave her half.","Anh bẻ đôi chiếc nhẫn và trao cô một nửa."],
  ["Years later a clean young man came to dinner and put the other half in her cup.","Nhiều năm sau một chàng trai sạch sẽ tới ăn tối và thả nửa còn lại vào cốc của cô."],
  ["Only then did she know her soldier had returned.","Lúc đó cô mới biết người lính của mình đã trở về."]
];
const focusWords = 'pockets skin washing losing kind wait half'.split(' ');
const grammar = [["Diễn tả sự thiếu vắng","without + danh từ hoặc V-ing","“Without” mang nghĩa không có hoặc không làm việc gì. Nếu theo sau là động từ, hãy dùng dạng -ing.",2],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",5]];
const questions = [
  ["How did the girl recognize the soldier?",["By half a ring","By his shoes","By his coat"],0,7],
  ["Trong truyện, “pockets” có nghĩa gì?",["tắm rửa, giặt","tử tế","túi áo hoặc quần"],2,1],
  ["Điền từ còn thiếu: In return he had to wear a bear ___ for seven years without washing.",["washing","skin","losing"],1,2]
];
