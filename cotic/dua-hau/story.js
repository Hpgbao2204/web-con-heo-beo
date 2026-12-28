const sentences = [
  ["A king sent a young man and his family to a lonely island.","Một vị vua đày một chàng trai cùng gia đình ra đảo hoang."],
  ["They had little food and no boat.","Họ có rất ít thức ăn và không có thuyền."],
  ["One morning, a bird dropped some black seeds on the sand.","Một sáng nọ, một con chim đánh rơi vài hạt đen trên cát."],
  ["The man planted the seeds and gave them water every day.","Chàng trai gieo hạt rồi tưới nước mỗi ngày."],
  ["Soon, green vines grew all over the sand.","Chẳng bao lâu, những dây leo xanh bò khắp mặt cát."],
  ["A large round fruit grew on each vine.","Trên mỗi dây mọc ra một quả tròn to."],
  ["He cut one open and found sweet red fruit inside.","Chàng bổ thử một quả và thấy phần ruột đỏ ngọt lịm."],
  ["His family saved the seeds to grow more watermelons.","Gia đình chàng giữ hạt lại để trồng thêm dưa hấu."],
  ["He wrote his name on a watermelon and put it in the sea.","Chàng khắc tên mình lên một quả dưa hấu rồi thả xuống biển."],
  ["A sailor found it and came to the island to trade for more.","Một thủy thủ vớt được và tìm đến đảo để đổi thêm dưa."],
  ["When the king heard the story, he invited the family home.","Khi nghe chuyện, nhà vua mời cả gia đình trở về."]
];
const focusWords = 'island seeds sand vines fruit sailor trade'.split(' ');
const grammar = [["Quá khứ đơn với hai hành động","S + V2 + and + V2","“Planted” và “gave” có cùng chủ ngữ. Ta dùng “and” để nối hai việc xảy ra lần lượt.",3]];
const questions = [
  ["What fell on the sand?",["A letter","Black seeds","A red flower"],1,2],
  ["What color was the fruit inside?",["Red","Green","Black"],0,6],
  ["Who came to trade?",["The king","A bird","A sailor"],2,9]
];
