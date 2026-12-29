const sentences = [
  ["Two men in a village had the same name.","Hai người đàn ông trong làng có cùng tên."],
  ["The rich one had four horses and the poor one had just one.","Người giàu có bốn con ngựa còn người nghèo chỉ có một."],
  ["On Sundays the poor man could use all five to work his field.","Vào chủ nhật người nghèo được dùng cả năm con để cày ruộng."],
  ["He called them his own, which made the rich man angry.","Anh gọi chúng là ngựa của mình khiến người giàu tức giận."],
  ["The rich man killed the only horse the poor man had.","Người giàu giết con ngựa duy nhất của người nghèo."],
  ["On his way to sell the skin, the poor man saw a farmer hiding food.","Trên đường bán da ngựa, người nghèo thấy một người làm ruộng giấu thức ăn."],
  ["He made the skin make a sound and said it could find a hidden dinner.","Anh làm tấm da phát ra tiếng rồi bảo nó biết tìm bữa tối bị giấu."],
  ["He sold the skin for a bag of gold.","Anh bán được tấm da lấy một túi vàng."],
  ["The rich man tried to sell four skins, but nobody wanted to buy them.","Người giàu thử bán bốn tấm da nhưng chẳng ai muốn mua."]
];
const focusWords = 'horses sundays hiding hidden skins village same'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",2],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",8]];
const questions = [
  ["How many horses did the rich man own?",["One","Four","Five"],1,1],
  ["Trong truyện, “horses” có nghĩa gì?",["những con ngựa","đang giấu, trốn","những bộ da"],0,1],
  ["Điền từ còn thiếu: On ___ the poor man could use all five to work his field.",["hidden","hiding","sundays"],2,2]
];
