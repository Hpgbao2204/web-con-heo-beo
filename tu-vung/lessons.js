'use strict';
const dictionary=Object.create(null);
const parts={'n.':'Danh từ','adj.':'Tính từ','v.':'Động từ','adv.':'Trạng từ','abbr.':'Viết tắt','conj.':'Liên từ',idiom:'Thành ngữ'};
const num=i=>String(i).padStart(2,'0');
const catalog=stories.map(({title,paragraphs,items,note},i)=>{
  const no=num(i+1);
  const terms=items.map(([word,pos,ipa,meaning,example,definition,topic])=>{
    const key=no+'-'+word.toLowerCase().replaceAll(' ','_');
    const audio='audio/'+word.toLowerCase().replaceAll(' ','_')+'.wav';
    dictionary[key]=[ipa.slice(1,-1),parts[pos],meaning,example,word,audio,' · '+no];
    return {key,word,part:parts[pos],ipa,meaning,definition,topic};
  });
  return {no,title,paragraphs,terms,note,art:'covers/'+no+'.svg',href:'?truyen='+no};
});
