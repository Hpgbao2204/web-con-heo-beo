const sentences = [
  ["A king wanted to know which son should be king after him.","Một nhà vua muốn biết người con nào nên nối ngôi."],
  ["He blew three feathers into the air.","Ông thổi ba chiếc lông vũ lên không trung."],
  ["Each son had to follow a feather and bring back a beautiful carpet.","Mỗi người con phải đi theo một chiếc lông và mang về một tấm thảm đẹp."],
  ["Two feathers flew far away, but the last fell at the feet of the youngest son.","Hai chiếc bay đi xa còn chiếc cuối rơi ngay dưới chân người con út."],
  ["There he found a door in the ground.","Ở đó chàng tìm thấy một cánh cửa dưới đất."],
  ["A large toad opened it and gave him a carpet of fine silk.","Một con cóc lớn mở cửa và tặng chàng tấm thảm lụa mịn."],
  ["His brothers came home with old pieces of cloth.","Hai người anh trở về với những mảnh vải cũ."],
  ["The son who went the shortest way brought back the best carpet.","Người con đi quãng đường ngắn nhất đã mang về tấm thảm đẹp nhất."]
];
const focusWords = 'should carpet fine shortest king blew three'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",0],["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",7]];
const questions = [
  ["Who gave the youngest son a carpet?",["A toad","His father","A bird"],0,5],
  ["Trong truyện, “should” có nghĩa gì?",["mịn, tinh xảo","nhà vua","nên"],2,0],
  ["Điền từ còn thiếu: Each son had to follow a feather and bring back a beautiful ___.",["fine","carpet","shortest"],1,2]
];
