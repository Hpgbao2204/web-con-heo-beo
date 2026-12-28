const sentences = [
  ["A hare saw a tortoise on the road.","Một chú thỏ rừng nhìn thấy một chú rùa trên đường."],
  ["“You are so slow!” said the hare.","Thỏ nói, “Cậu chậm quá!”"],
  ["“Let us race to that tree,” said the tortoise.","Rùa nói, “Chúng ta chạy đua tới cái cây kia nhé.”"],
  ["The hare ran fast and the tortoise walked slowly.","Thỏ chạy nhanh còn rùa đi chậm rãi."],
  ["Soon the hare stopped under a tree.","Chẳng mấy chốc, thỏ dừng lại dưới một gốc cây."],
  ["“I can sleep for a little while,” he said.","Thỏ nói, “Mình có thể ngủ một lát.”"],
  ["The tortoise walked on, one step at a time.","Rùa cứ đi tiếp, từng bước một."],
  ["When the hare woke up, the tortoise was near the end.","Khi thỏ thức dậy, rùa đã gần tới đích."],
  ["The hare ran, but he was too late.","Thỏ chạy nhưng đã quá muộn."],
  ["The tortoise won the race!","Rùa đã thắng cuộc đua!"]
];
const focusWords = 'hare tortoise race slowly stopped step won'.split(' ');
const grammar = [["Trạng từ chỉ cách thức","Động từ + trạng từ","“Fast” và “slowly” bổ nghĩa cho “ran” và “walked”, cho biết hai con vật di chuyển thế nào.",3]];
const questions = [
  ["Where did the hare stop?",["Under a tree","In a house","In the sea"],0,4],
  ["What did the hare do?",["He sang.","He slept.","He ate."],1,5],
  ["Who won?",["The hare","A bird","The tortoise"],2,9]
];
