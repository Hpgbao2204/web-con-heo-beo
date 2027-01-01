// Adapted practice sets. Each answer belongs to its prompt, independent of button order.
const activities = {
 "books": [
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "我们是来旅游的。",
      "a": "🧳 Du khách đi chơi",
      "py": "wǒ men shì lái lǚ yóu de 。",
      "options": [
       "🧳 Du khách đi chơi",
       "🤝 Làm quen bạn mới",
       "👩🏻‍🏫 Giải thích chữ Hán"
      ]
     },
     {
      "q": "我来介绍几个新朋友。",
      "a": "🤝 Làm quen bạn mới",
      "py": "wǒ lái jiè shào jǐ gè xīn péng yǒu 。",
      "options": [
       "🧳 Du khách đi chơi",
       "🤝 Làm quen bạn mới",
       "👩🏻‍🏫 Giải thích chữ Hán"
      ]
     },
     {
      "q": "请你说说这个字的意思。",
      "a": "👩🏻‍🏫 Giải thích chữ Hán",
      "py": "qǐng nǐ shuō shuō zhè ge zì de yì si 。",
      "options": [
       "🧳 Du khách đi chơi",
       "🤝 Làm quen bạn mới",
       "👩🏻‍🏫 Giải thích chữ Hán"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w13"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "我是昨天[]妈妈打的电话。",
      "a": "给",
      "py": "wǒ shì zuó tiān gěi mā mā dǎ dī diàn huà 。"
     },
     {
      "q": "这是我第三[]到西安。",
      "a": "次",
      "py": "zhè shì wǒ dì sān cì dào xī ān 。"
     },
     {
      "q": "这些字我都不[]。",
      "a": "懂",
      "py": "zhè xiē zì wǒ dōu bù dǒng 。"
     },
     {
      "q": "[]，我今天不能来。",
      "a": "不好意思",
      "py": "bù hǎo yì sī ， wǒ jīn tiān bù néng lái 。"
     }
    ],
    "bank": [
     "不好意思",
     "懂",
     "给",
     "次"
    ],
    "start": 14,
    "src": "w14"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你是来旅游的吧？",
      "a": "不是，我是来上学的。",
      "py": "nǐ shì lái lǚ yóu de ba ？",
      "options": [
       "王老师，她说饺子很好吃。",
       "不用谢，有事给我打电话。",
       "我爸爸，他是中国人。",
       "不是，我是来上学的。"
      ]
     },
     {
      "q": "谁介绍了这家饭店？",
      "a": "王老师，她说饺子很好吃。",
      "py": "shuí jiè shào le zhè jiā fàn diàn ？",
      "options": [
       "王老师，她说饺子很好吃。",
       "不用谢，有事给我打电话。",
       "我爸爸，他是中国人。",
       "不是，我是来上学的。"
      ]
     },
     {
      "q": "谢谢你来帮忙。",
      "a": "不用谢，有事给我打电话。",
      "py": "xiè xiè nǐ lái bāng máng 。",
      "options": [
       "王老师，她说饺子很好吃。",
       "不用谢，有事给我打电话。",
       "我爸爸，他是中国人。",
       "不是，我是来上学的。"
      ]
     },
     {
      "q": "谁让你学中文的？",
      "a": "我爸爸，他是中国人。",
      "py": "shuí ràng nǐ xué zhōng wén de ？",
      "options": [
       "王老师，她说饺子很好吃。",
       "不用谢，有事给我打电话。",
       "我爸爸，他是中国人。",
       "不是，我是来上学的。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w15"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "朋友来西安接我，还介绍了一家饭店。他介绍了什么？",
      "a": "饭店",
      "py": "péng yǒu lái xī ān jiē wǒ ， hái jiè shào le yī jiā fàn diàn 。 tā jiè shào le shén me ？",
      "options": [
       "饭店",
       "机场",
       "学校"
      ]
     },
     {
      "q": "在北京，一雪请我吃了烤鸭。她做了什么？",
      "a": "请我吃饭",
      "py": "zài běi jīng ， yī xuě qǐng wǒ chī le kǎo yā 。 tā zuò le shén me ？",
      "options": [
       "请我吃饭",
       "带我上课",
       "送我回家"
      ]
     },
     {
      "q": "爸爸在上海工作，让我从北京坐火车去看他。他在哪儿工作？",
      "a": "上海",
      "py": "bà bà zài shàng hǎi gōng zuò ， ràng wǒ cóng běi jīng zuò huǒ chē qù kàn tā 。 tā zài nǎ ér gōng zuò ？",
      "options": [
       "上海",
       "西安",
       "北京"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w16"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "他(yǒu)[]时候不吃晚饭。",
      "a": "有",
      "py": "tā yǒu shí hòu bù chī wǎn fàn 。"
     },
     {
      "q": "我(yǐ)[]经到北京了。",
      "a": "已",
      "py": "wǒ yǐ jīng dào běi jīng le 。"
     },
     {
      "q": "这个不贵，(nà)[]我们买这个吧。",
      "a": "那",
      "py": "zhè ge bù guì ， nà wǒ men mǎi zhè ge ba 。"
     }
    ],
    "bank": [
     "有",
     "已",
     "那"
    ],
    "start": 28,
    "src": "w17x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "我和朋友去看电影，她买了票。",
      "a": "🎟️ Vé xem phim",
      "py": "wǒ hé péng yǒu qù kàn diàn yǐng ， tā mǎi le piào 。",
      "options": [
       "🥢 Món ăn ở quán",
       "🎟️ Vé xem phim",
       "🏫 Lớp trống"
      ]
     },
     {
      "q": "学生都出去了，教室里没有人。",
      "a": "🏫 Lớp trống",
      "py": "xué shēng dōu chū qù le ， jiào shì lǐ méi yǒu rén 。",
      "options": [
       "🥢 Món ăn ở quán",
       "🎟️ Vé xem phim",
       "🏫 Lớp trống"
      ]
     },
     {
      "q": "这里的菜十多块钱，很好吃。",
      "a": "🥢 Món ăn ở quán",
      "py": "zhè lǐ de cài shí duō kuài qián ， hěn hǎo chī 。",
      "options": [
       "🥢 Món ăn ở quán",
       "🎟️ Vé xem phim",
       "🏫 Lớp trống"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w23"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "外面下雨，我还是在[]里看书吧。",
      "a": "教室",
      "py": "wài miàn xià yǔ ， wǒ hái shì zài jiào shì lǐ kàn shū ba 。"
     },
     {
      "q": "那个[]没有去北大的公交车。",
      "a": "车站",
      "py": "nà ge chē zhàn méi yǒu qù běi dà de gōng jiāo chē 。"
     },
     {
      "q": "她家有点儿[]，别让她来接了。",
      "a": "远",
      "py": "tā jiā yǒu diǎn ér yuǎn ， bié ràng tā lái jiē le 。"
     },
     {
      "q": "这里有一[]多名学生。",
      "a": "万",
      "py": "zhè lǐ yǒu yī wàn duō míng xué shēng 。"
     }
    ],
    "bank": [
     "万",
     "教室",
     "车站",
     "远"
    ],
    "start": 14,
    "src": "w24"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你生病了，我去看你吧。",
      "a": "我没事，你别过来了。",
      "py": "nǐ shēng bìng le ， wǒ qù kàn nǐ ba 。",
      "options": [
       "天气不好，还是在家看电视吧。",
       "他五岁多了。",
       "我去找人来帮忙。",
       "我没事，你别过来了。"
      ]
     },
     {
      "q": "您儿子几岁了？",
      "a": "他五岁多了。",
      "py": "nín ér zi jǐ suì le ？",
      "options": [
       "天气不好，还是在家看电视吧。",
       "他五岁多了。",
       "我去找人来帮忙。",
       "我没事，你别过来了。"
      ]
     },
     {
      "q": "我们去看电影吧？",
      "a": "天气不好，还是在家看电视吧。",
      "py": "wǒ men qù kàn diàn yǐng ba ？",
      "options": [
       "天气不好，还是在家看电视吧。",
       "他五岁多了。",
       "我去找人来帮忙。",
       "我没事，你别过来了。"
      ]
     },
     {
      "q": "今天工作太多了。",
      "a": "我去找人来帮忙。",
      "py": "jīn tiān gōng zuò tài duō le 。",
      "options": [
       "天气不好，还是在家看电视吧。",
       "他五岁多了。",
       "我去找人来帮忙。",
       "我没事，你别过来了。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w25"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "我要去外国上大学，妈妈让我给她朋友打电话。我去外国做什么？",
      "a": "上大学",
      "py": "wǒ yào qù wài guó shàng dà xué ， mā mā ràng wǒ gěi tā péng yǒu dǎ diàn huà 。 wǒ qù wài guó zuò shén me ？",
      "options": [
       "打电话",
       "找朋友",
       "上大学"
      ]
     },
     {
      "q": "我在网上认识的朋友九月来北京学中文。他来做什么？",
      "a": "学中文",
      "py": "wǒ zài wǎng shàng rèn shí de péng yǒu jiǔ yuè lái běi jīng xué zhōng wén 。 tā lái zuò shén me ？",
      "options": [
       "旅游",
       "学中文",
       "找工作"
      ]
     },
     {
      "q": "爸爸说公交车上太冷，让我学开车。他希望我怎么上班？",
      "a": "开车",
      "py": "bà bà shuō gōng jiāo chē shàng tài lěng ， ràng wǒ xué kāi chē 。 tā xī wàng wǒ zěn me shàng bān ？",
      "options": [
       "开车",
       "打车",
       "坐公交车"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w26"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我在(wǎng)[]上买了电影票。",
      "a": "网",
      "py": "wǒ zài wǎng shàng mǎi le diàn yǐng piào 。"
     },
     {
      "q": "老师在那(jiān)[]教室上课。",
      "a": "间",
      "py": "lǎo shī zài nà jiān jiào shì shàng kè 。"
     },
     {
      "q": "我们下次再过(lái)[]吧。",
      "a": "来",
      "py": "wǒ men xià cì zài guò lái ba 。"
     }
    ],
    "bank": [
     "网",
     "间",
     "来"
    ],
    "start": 28,
    "src": "w27x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "先去洗洗手，再吃饭。",
      "a": "🫧 Rửa tay",
      "py": "xiān qù xǐ xǐ shǒu ， zài chī fàn 。",
      "options": [
       "🫧 Rửa tay",
       "📖 Xem thực đơn",
       "💻 Xong việc trước 5 giờ"
      ]
     },
     {
      "q": "她不到五点就做完工作了。",
      "a": "💻 Xong việc trước 5 giờ",
      "py": "tā bú dào wǔ diǎn jiù zuò wán gōng zuò le 。",
      "options": [
       "🫧 Rửa tay",
       "📖 Xem thực đơn",
       "💻 Xong việc trước 5 giờ"
      ]
     },
     {
      "q": "这儿的菜不错，看看想吃什么。",
      "a": "📖 Xem thực đơn",
      "py": "zhè ér de cài bù cuò ， kàn kàn xiǎng chī shén me 。",
      "options": [
       "🫧 Rửa tay",
       "📖 Xem thực đơn",
       "💻 Xong việc trước 5 giờ"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w33"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "[]间教室都有人。",
      "a": "每",
      "py": "měi jiān jiào shì dōu yǒu rén 。"
     },
     {
      "q": "我早上七点[]，晚上八点回来。",
      "a": "出去",
      "py": "wǒ zǎo shàng qī diǎn chū qù ， wǎn shàng bā diǎn huí lái 。"
     },
     {
      "q": "电影票[]便宜啊！",
      "a": "这么",
      "py": "diàn yǐng piào zhè me pián yi a ！"
     },
     {
      "q": "我[]回家，你别来接了。",
      "a": "自己",
      "py": "wǒ zì jǐ huí jiā ， nǐ bié lái jiē le 。"
     }
    ],
    "bank": [
     "每",
     "出去",
     "自己",
     "这么"
    ],
    "start": 14,
    "src": "w34"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你们吃好了吗？",
      "a": "吃好了，今天的菜真好吃。",
      "py": "nǐ men chī hǎo le ma ？",
      "options": [
       "这星期工作很多。",
       "她去医院了。",
       "给我吧，我洗洗。",
       "吃好了，今天的菜真好吃。"
      ]
     },
     {
      "q": "她为什么没来上课？",
      "a": "她去医院了。",
      "py": "tā wèi shén me méi lái shàng kè ？",
      "options": [
       "这星期工作很多。",
       "她去医院了。",
       "给我吧，我洗洗。",
       "吃好了，今天的菜真好吃。"
      ]
     },
     {
      "q": "你看，我买了很多苹果。",
      "a": "给我吧，我洗洗。",
      "py": "nǐ kàn ， wǒ mǎi le hěn duō píng guǒ 。",
      "options": [
       "这星期工作很多。",
       "她去医院了。",
       "给我吧，我洗洗。",
       "吃好了，今天的菜真好吃。"
      ]
     },
     {
      "q": "为什么每天这么晚回来？",
      "a": "这星期工作很多。",
      "py": "wèi shén me měi tiān zhè me wǎn huí lái ？",
      "options": [
       "这星期工作很多。",
       "她去医院了。",
       "给我吧，我洗洗。",
       "吃好了，今天的菜真好吃。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w35"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "我看完了一本好书，想介绍给学生。谁要看这本书？",
      "a": "学生",
      "py": "wǒ kàn wán le yī běn hǎo shū ， xiǎng jiè shào gěi xué shēng 。 shuí yào kàn zhè běn shū ？",
      "options": [
       "学生",
       "朋友",
       "老师"
      ]
     },
     {
      "q": "女朋友公司有事，我只好跟同学去看电影。我和谁去了？",
      "a": "同学",
      "py": "nǚ péng yǒu gōng sī yǒu shì ， wǒ zhǐ hǎo gēn tóng xué qù kàn diàn yǐng 。 wǒ hé shuí qù le ？",
      "options": [
       "同学",
       "妈妈",
       "女朋友"
      ]
     },
     {
      "q": "我来北京旅游，昨天去北大看了看。我去北大做什么？",
      "a": "参观",
      "py": "wǒ lái běi jīng lǚ yóu ， zuó tiān qù běi dà kàn le kàn 。 wǒ qù běi dà zuò shén me ？",
      "options": [
       "参观",
       "上课",
       "看朋友"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w36"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "你今天(wèi)[]什么来晚了？",
      "a": "为",
      "py": "nǐ jīn tiān wèi shén me lái wǎn le ？"
     },
     {
      "q": "外面(zhè)[]么热，回去吧。",
      "a": "这",
      "py": "wài miàn zhè me rè ， huí qù ba 。"
     },
     {
      "q": "这个电影很(bù)[]错。",
      "a": "不",
      "py": "zhè ge diàn yǐng hěn bú cuò 。"
     }
    ],
    "bank": [
     "为",
     "这",
     "不"
    ],
    "start": 28,
    "src": "w37x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "孩子和妈妈去商场。",
      "a": "🛍️ Hai mẹ con mua sắm",
      "py": "hái zi hé mā mā qù shāng chǎng 。",
      "options": [
       "🍗 Vịt quay",
       "☕ Chiếc cốc",
       "🛍️ Hai mẹ con mua sắm"
      ]
     },
     {
      "q": "我喜欢杯子的颜色。",
      "a": "☕ Chiếc cốc",
      "py": "wǒ xǐ huān bēi zi de yán sè 。",
      "options": [
       "🍗 Vịt quay",
       "☕ Chiếc cốc",
       "🛍️ Hai mẹ con mua sắm"
      ]
     },
     {
      "q": "我吃过北京烤鸭。",
      "a": "🍗 Vịt quay",
      "py": "wǒ chī guò běi jīng kǎo yā 。",
      "options": [
       "🍗 Vịt quay",
       "☕ Chiếc cốc",
       "🛍️ Hai mẹ con mua sắm"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w43"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "想给孩子买一[]裤子。",
      "a": "条",
      "py": "xiǎng gěi hái zi mǎi yī tiáo kù zi 。"
     },
     {
      "q": "前面有商场，我们[]看看吧。",
      "a": "过去",
      "py": "qián miàn yǒu shāng chǎng ， wǒ men guò qù kàn kàn ba 。"
     },
     {
      "q": "这是你的[]吗？我的在学校。",
      "a": "书包",
      "py": "zhè shì nǐ de shū bāo ma ？ wǒ de zài xué xiào 。"
     },
     {
      "q": "我们打车来，[]车站太远了。",
      "a": "因为",
      "py": "wǒ men dǎ chē lái ， yīn wèi chē zhàn tài yuǎn le 。"
     }
    ],
    "bank": [
     "过去",
     "书包",
     "因为",
     "条"
    ],
    "start": 14,
    "src": "w44"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "家里还有吃的吗？",
      "a": "还有包子和饺子。",
      "py": "jiā lǐ hái yǒu chī de ma ？",
      "options": [
       "我不喜欢这个颜色。",
       "还有包子和饺子。",
       "去过，学校很漂亮。",
       "工作太累了，想休息。"
      ]
     },
     {
      "q": "去过北京大学吗？",
      "a": "去过，学校很漂亮。",
      "py": "qù guò běi jīng dà xué ma ？",
      "options": [
       "我不喜欢这个颜色。",
       "还有包子和饺子。",
       "去过，学校很漂亮。",
       "工作太累了，想休息。"
      ]
     },
     {
      "q": "你为什么想旅游？",
      "a": "工作太累了，想休息。",
      "py": "nǐ wèi shén me xiǎng lǚ yóu ？",
      "options": [
       "我不喜欢这个颜色。",
       "还有包子和饺子。",
       "去过，学校很漂亮。",
       "工作太累了，想休息。"
      ]
     },
     {
      "q": "这件衣服怎么样？",
      "a": "我不喜欢这个颜色。",
      "py": "zhè jiàn yī fú zěn me yàng ？",
      "options": [
       "我不喜欢这个颜色。",
       "还有包子和饺子。",
       "去过，学校很漂亮。",
       "工作太累了，想休息。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w45"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "这家店的菜好吃又便宜，所以人很多。为什么人多？",
      "a": "菜好吃",
      "py": "zhè jiā diàn de cài hǎo chī yòu pián yi ， suǒ yǐ rén hěn duō 。 wèi shén me rén duō ？",
      "options": [
       "菜好吃",
       "人很少",
       "不用钱"
      ]
     },
     {
      "q": "王老师病了，我们想去她家看她。我们要去哪儿？",
      "a": "老师家",
      "py": "wáng lǎo shī bìng le ， wǒ men xiǎng qù tā jiā kàn tā 。 wǒ men yào qù nǎ ér ？",
      "options": [
       "医院",
       "老师家",
       "超市"
      ]
     },
     {
      "q": "我喜欢红裤子，朋友说白色好看。朋友喜欢什么颜色？",
      "a": "白色",
      "py": "wǒ xǐ huān hóng kù zi ， péng yǒu shuō bái sè hǎo kàn 。 péng yǒu xǐ huān shén me yán sè ？",
      "options": [
       "黑色",
       "红色",
       "白色"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w46"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "她没买(guò)[]绿色的衣服。",
      "a": "过",
      "py": "tā méi mǎi guò lǜ sè de yī fú 。"
     },
     {
      "q": "这是新开的商(chǎng)[]。",
      "a": "场",
      "py": "zhè shì xīn kāi de shāng chǎng 。"
     },
     {
      "q": "因为明天休息，所(yǐ)[]我可以晚点睡。",
      "a": "以",
      "py": "yīn wèi míng tiān xiū xī ， suǒ yǐ wǒ kě yǐ wǎn diǎn shuì 。"
     }
    ],
    "bank": [
     "以",
     "过",
     "场"
    ],
    "start": 28,
    "src": "w47x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "儿子给我拿来一个苹果。",
      "a": "🍎 Mang táo",
      "py": "ér zi gěi wǒ ná lái yí gè píng guǒ 。",
      "options": [
       "🏨 Rời khách sạn",
       "📖 Lấy sách",
       "🍎 Mang táo"
      ]
     },
     {
      "q": "他跟妈妈走出了酒店。",
      "a": "🏨 Rời khách sạn",
      "py": "tā gēn mā mā zǒu chū le jiǔ diàn 。",
      "options": [
       "🏨 Rời khách sạn",
       "📖 Lấy sách",
       "🍎 Mang táo"
      ]
     },
     {
      "q": "她拿出一本书。",
      "a": "📖 Lấy sách",
      "py": "tā ná chū yī běn shū 。",
      "options": [
       "🏨 Rời khách sạn",
       "📖 Lấy sách",
       "🍎 Mang táo"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w53"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "同学们在教室里[]老师。",
      "a": "等",
      "py": "tóng xué men zài jiào shì lǐ děng lǎo shī 。"
     },
     {
      "q": "外面冷，你[]喝杯茶吧。",
      "a": "进来",
      "py": "wài miàn lěng ， nǐ jìn lái hē bēi chá ba 。"
     },
     {
      "q": "下面人很多，我们[]看看。",
      "a": "下去",
      "py": "xià miàn rén hěn duō ， wǒ men xià qù kàn kàn 。"
     },
     {
      "q": "吃完饭[]我去超市吧。",
      "a": "跟",
      "py": "chī wán fàn gēn wǒ qù chāo shì ba 。"
     }
    ],
    "bank": [
     "下去",
     "跟",
     "进来",
     "等"
    ],
    "start": 14,
    "src": "w54"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你怎么买了这么多水果？",
      "a": "不是我买的，是小王送的。",
      "py": "nǐ zěn me mǎi le zhè me duō shuǐ guǒ ？",
      "options": [
       "今天星期天，让我再睡一会儿吧。",
       "他打电话说还在公司。",
       "不是我买的，是小王送的。",
       "我跟他说过，他不来。"
      ]
     },
     {
      "q": "都十点了，快起床！",
      "a": "今天星期天，让我再睡一会儿吧。",
      "py": "dōu shí diǎn le ， kuài qǐ chuáng ！",
      "options": [
       "今天星期天，让我再睡一会儿吧。",
       "他打电话说还在公司。",
       "不是我买的，是小王送的。",
       "我跟他说过，他不来。"
      ]
     },
     {
      "q": "叫爷爷来一起住吧。",
      "a": "我跟他说过，他不来。",
      "py": "jiào yé yé lái yì qǐ zhù ba 。",
      "options": [
       "今天星期天，让我再睡一会儿吧。",
       "他打电话说还在公司。",
       "不是我买的，是小王送的。",
       "我跟他说过，他不来。"
      ]
     },
     {
      "q": "爸爸还没回家吗？",
      "a": "他打电话说还在公司。",
      "py": "bà bà hái méi huí jiā ma ？",
      "options": [
       "今天星期天，让我再睡一会儿吧。",
       "他打电话说还在公司。",
       "不是我买的，是小王送的。",
       "我跟他说过，他不来。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w55"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "小猫病了，我要上班，先送它去爷爷家。为什么要送小猫去？",
      "a": "小猫生病了",
      "py": "xiǎo māo bìng le ， wǒ yào shàng bān ， xiān sòng tā qù yé yé jiā 。 wèi shén me yào sòng xiǎo māo qù ？",
      "options": [
       "小猫想买东西",
       "小猫生病了",
       "爷爷饿了"
      ]
     },
     {
      "q": "李文做菜，我洗水果，天中买奶茶。李文做什么？",
      "a": "做菜",
      "py": "lǐ wén zuò cài ， wǒ xǐ shuǐ guǒ ， tiān zhōng mǎi nǎi chá 。 lǐ wén zuò shén me ？",
      "options": [
       "买奶茶",
       "做菜",
       "洗水果"
      ]
     },
     {
      "q": "第一次去他家，全家都下来接我，我很不好意思。为什么？",
      "a": "很多人来接我",
      "py": "dì yī cì qù tā jiā ， quán jiā dōu xià lái jiē wǒ ， wǒ hěn bù hǎo yì sī 。 wèi shén me ？",
      "options": [
       "我忘带钱了",
       "很多人来接我",
       "我来晚了"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w56"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我到楼下了，你(xià)[]来吧。",
      "a": "下",
      "py": "wǒ dào lóu xià le ， nǐ xià lái ba 。"
     },
     {
      "q": "你(gēn)[]我去爷爷家吗？",
      "a": "跟",
      "py": "nǐ gēn wǒ qù yé yé jiā ma ？"
     },
     {
      "q": "我一(huì)[]儿就到。",
      "a": "会",
      "py": "wǒ yī huì er jiù dào 。"
     }
    ],
    "bank": [
     "跟",
     "会",
     "下"
    ],
    "start": 28,
    "src": "w57x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "妈妈做了几个肉菜。",
      "a": "🍲 Nấu món thịt",
      "py": "mā mā zuò le jǐ gè ròu cài 。",
      "options": [
       "🎒 Mở cặp",
       "🍲 Nấu món thịt",
       "🏫 Vui vẻ đi học"
      ]
     },
     {
      "q": "他打开书包拿出书。",
      "a": "🎒 Mở cặp",
      "py": "tā dǎ kāi shū bāo ná chū shū 。",
      "options": [
       "🎒 Mở cặp",
       "🍲 Nấu món thịt",
       "🏫 Vui vẻ đi học"
      ]
     },
     {
      "q": "孩子们高高兴兴地上学。",
      "a": "🏫 Vui vẻ đi học",
      "py": "hái zi men gāo gāo xìng xìng dì shàng xué 。",
      "options": [
       "🎒 Mở cặp",
       "🍲 Nấu món thịt",
       "🏫 Vui vẻ đi học"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w63"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "书啊、[]啊都在书包里。",
      "a": "画笔",
      "py": "shū a 、 huà bǐ a dōu zài shū bāo lǐ 。"
     },
     {
      "q": "爷爷，生日想怎么[]？",
      "a": "过",
      "py": "yé yé ， shēng rì xiǎng zěn me guò ？"
     },
     {
      "q": "很[]时间没吃鱼了。",
      "a": "长",
      "py": "hěn zhǎng shí jiān méi chī yú le 。"
     },
     {
      "q": "我都[]了今天是我的生日！",
      "a": "忘",
      "py": "wǒ dōu wàng le jīn tiān shì wǒ de shēng rì ！"
     }
    ],
    "bank": [
     "过",
     "长",
     "忘",
     "画笔"
    ],
    "start": 14,
    "src": "w64"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "爸爸怎么不来看电视？",
      "a": "他累了，去睡觉了。",
      "py": "bà bà zěn me bù lái kàn diàn shì ？",
      "options": [
       "他累了，去睡觉了。",
       "那我们去旅游吧。",
       "喜欢，我和弟弟都喜欢。",
       "这么大，我们吃得完吗？"
      ]
     },
     {
      "q": "你喜欢画画吗？",
      "a": "喜欢，我和弟弟都喜欢。",
      "py": "nǐ xǐ huān huà huà ma ？",
      "options": [
       "他累了，去睡觉了。",
       "那我们去旅游吧。",
       "喜欢，我和弟弟都喜欢。",
       "这么大，我们吃得完吗？"
      ]
     },
     {
      "q": "我给你买了个大蛋糕。",
      "a": "这么大，我们吃得完吗？",
      "py": "wǒ gěi nǐ mǎi le gè dà dàn gāo 。",
      "options": [
       "他累了，去睡觉了。",
       "那我们去旅游吧。",
       "喜欢，我和弟弟都喜欢。",
       "这么大，我们吃得完吗？"
      ]
     },
     {
      "q": "我下星期才上班。",
      "a": "那我们去旅游吧。",
      "py": "wǒ xià xīng qī cái shàng bān 。",
      "options": [
       "他累了，去睡觉了。",
       "那我们去旅游吧。",
       "喜欢，我和弟弟都喜欢。",
       "这么大，我们吃得完吗？"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w65"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "我过生日，爷爷给我买了画笔。为什么买画笔？",
      "a": "我过生日",
      "py": "wǒ guò shēng rì ， yé yé gěi wǒ mǎi le huà bǐ 。 wèi shén me mǎi huà bǐ ？",
      "options": [
       "我过生日",
       "画笔坏了",
       "老师让买"
      ]
     },
     {
      "q": "今天我不舒服，没跟小猫玩。为什么？",
      "a": "身体不舒服",
      "py": "jīn tiān wǒ bù shū fú ， méi gēn xiǎo māo wán 。 wèi shén me ？",
      "options": [
       "我要上课",
       "小猫生气",
       "身体不舒服"
      ]
     },
     {
      "q": "小李生病没上班，睡醒才去买水果。他为什么没上班？",
      "a": "生病了",
      "py": "xiǎo lǐ shēng bìng méi shàng bān ， shuì xǐng cái qù mǎi shuǐ guǒ 。 tā wèi shén me méi shàng bān ？",
      "options": [
       "生病了",
       "去旅游",
       "去看电影"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w66"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "他舒舒服服(dì)[]睡了一觉。",
      "a": "地",
      "py": "tā shū shū fú fú dì shuì le yī jiào 。"
     },
     {
      "q": "妈妈做的鸡(ròu)[]饭很好吃。",
      "a": "肉",
      "py": "mā mā zuò de jī ròu fàn hěn hǎo chī 。"
     },
     {
      "q": "这条裤子有点儿(zhǎng)[]。",
      "a": "长",
      "py": "zhè tiáo kù zi yǒu diǎn ér zhǎng 。"
     }
    ],
    "bank": [
     "肉",
     "地",
     "长"
    ],
    "start": 28,
    "src": "w67x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "他的字写得很漂亮。",
      "a": "✍️ Viết chữ đẹp",
      "py": "tā de zì xiě dé hěn piào liàng 。",
      "options": [
       "🛝 Trẻ đang chơi",
       "✍️ Viết chữ đẹp",
       "🧳 Đi du lịch"
      ]
     },
     {
      "q": "孩子们玩得很高兴。",
      "a": "🛝 Trẻ đang chơi",
      "py": "hái zi men wán dé hěn gāo xìng 。",
      "options": [
       "🛝 Trẻ đang chơi",
       "✍️ Viết chữ đẹp",
       "🧳 Đi du lịch"
      ]
     },
     {
      "q": "她有时间就去旅游。",
      "a": "🧳 Đi du lịch",
      "py": "tā yǒu shí jiān jiù qù lǚ yóu 。",
      "options": [
       "🛝 Trẻ đang chơi",
       "✍️ Viết chữ đẹp",
       "🧳 Đi du lịch"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w73"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "[]前走就能看到车站。",
      "a": "往",
      "py": "wǎng qián zǒu jiù néng kàn dào chē zhàn 。"
     },
     {
      "q": "爷爷的[]是看书。",
      "a": "爱好",
      "py": "yé yé de ài hào shì kàn shū 。"
     },
     {
      "q": "我喜欢游泳、[]什么的。",
      "a": "跑步",
      "py": "wǒ xǐ huān yóu yǒng 、 pǎo bù shén me de 。"
     },
     {
      "q": "他不爱[]，我们自己去打球吧。",
      "a": "运动",
      "py": "tā bù ài yùn dòng ， wǒ men zì jǐ qù dǎ qiú ba 。"
     }
    ],
    "bank": [
     "运动",
     "爱好",
     "往",
     "跑步"
    ],
    "start": 14,
    "src": "w74"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你会踢足球吗？",
      "a": "会，但踢得不好。",
      "py": "nǐ huì tī zú qiú ma ？",
      "options": [
       "那我们出去运动吧。",
       "鱼做得很好。",
       "会，但踢得不好。",
       "是，一下班就来。"
      ]
     },
     {
      "q": "今天的菜怎么样？",
      "a": "鱼做得很好。",
      "py": "jīn tiān de cài zěn me yàng ？",
      "options": [
       "那我们出去运动吧。",
       "鱼做得很好。",
       "会，但踢得不好。",
       "是，一下班就来。"
      ]
     },
     {
      "q": "你每天都来游泳吗？",
      "a": "是，一下班就来。",
      "py": "nǐ měi tiān dōu lái yóu yǒng ma ？",
      "options": [
       "那我们出去运动吧。",
       "鱼做得很好。",
       "会，但踢得不好。",
       "是，一下班就来。"
      ]
     },
     {
      "q": "别在家玩手机了。",
      "a": "那我们出去运动吧。",
      "py": "bié zài jiā wán shǒu jī le 。",
      "options": [
       "那我们出去运动吧。",
       "鱼做得很好。",
       "会，但踢得不好。",
       "是，一下班就来。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w75"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "我觉得中文说得不好，老师却说我说得不错。老师觉得怎么样？",
      "a": "不错",
      "py": "wǒ jué de zhōng wén shuō dé bù hǎo ， lǎo shī què shuō wǒ shuō dé bù cuò 。 lǎo shī jué de zěn me yàng ？",
      "options": [
       "很差",
       "不错",
       "没听过"
      ]
     },
     {
      "q": "我去过泰国和加拿大，今年想去中国。接下来想去哪儿？",
      "a": "中国",
      "py": "wǒ qù guò tài guó hé jiā ná dà ， jīn nián xiǎng qù zhōng guó 。 jiē xià lái xiǎng qù nǎ ér ？",
      "options": [
       "中国",
       "加拿大",
       "泰国"
      ]
     },
     {
      "q": "奶奶过生日，爸爸做鱼，妈妈做长寿面。谁做面？",
      "a": "妈妈",
      "py": "nǎi nǎi guò shēng rì ， bà bà zuò yú ， mā mā zuò cháng shòu miàn 。 shuí zuò miàn ？",
      "options": [
       "奶奶",
       "妈妈",
       "爸爸"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w76"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "你汉字写(dé)[]怎么样？",
      "a": "得",
      "py": "nǐ hàn zì xiě dé zěn me yàng ？"
     },
     {
      "q": "爸爸的(ài)[]好是游泳。",
      "a": "爱",
      "py": "bà bà de ài hào shì yóu yǒng 。"
     },
     {
      "q": "我在足球场(tī)[]球。",
      "a": "踢",
      "py": "wǒ zài zú qiú chǎng tī qiú 。"
     }
    ],
    "bank": [
     "踢",
     "爱",
     "得"
    ],
    "start": 28,
    "src": "w77x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "看看手表，都几点了？",
      "a": "⌚ Xem giờ",
      "py": "kàn kàn shǒu biǎo ， dōu jǐ diǎn le ？",
      "options": [
       "⬅️ Rẽ trái",
       "⌚ Xem giờ",
       "🐟 Gọi món"
      ]
     },
     {
      "q": "我点了两道菜和一条鱼。",
      "a": "🐟 Gọi món",
      "py": "wǒ diǎn le liǎng dào cài hé yī tiáo yú 。",
      "options": [
       "⬅️ Rẽ trái",
       "⌚ Xem giờ",
       "🐟 Gọi món"
      ]
     },
     {
      "q": "往左边走就到商场。",
      "a": "⬅️ Rẽ trái",
      "py": "wǎng zuǒ biān zǒu jiù dào shāng chǎng 。",
      "options": [
       "⬅️ Rẽ trái",
       "⌚ Xem giờ",
       "🐟 Gọi món"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w83"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "看完电影，他们去[]吃饭。",
      "a": "饭馆",
      "py": "kàn wán diàn yǐng ， tā men qù fàn guǎn chī fàn 。"
     },
     {
      "q": "我[]坐的是你同学吗？",
      "a": "右边",
      "py": "wǒ yòu biān zuò de shì nǐ tóng xué ma ？"
     },
     {
      "q": "我[]了一条鱼。",
      "a": "点",
      "py": "wǒ diǎn le yī tiáo yú 。"
     },
     {
      "q": "我们买了一块新[]。",
      "a": "手表",
      "py": "wǒ men mǎi le yī kuài xīn shǒu biǎo 。"
     }
    ],
    "bank": [
     "右边",
     "手表",
     "点",
     "饭馆"
    ],
    "start": 14,
    "src": "w84"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "都是网上买的吗？",
      "a": "是啊，比超市便宜。",
      "py": "dōu shì wǎng shàng mǎi de ma ？",
      "options": [
       "比昨天冷。",
       "是啊，比超市便宜。",
       "我想给她唱首生日歌。",
       "没事，等你来再点菜。"
      ]
     },
     {
      "q": "今天天气怎么样？",
      "a": "比昨天冷。",
      "py": "jīn tiān tiān qì zěn me yàng ？",
      "options": [
       "比昨天冷。",
       "是啊，比超市便宜。",
       "我想给她唱首生日歌。",
       "没事，等你来再点菜。"
      ]
     },
     {
      "q": "不好意思，我晚点到。",
      "a": "没事，等你来再点菜。",
      "py": "bù hǎo yì sī ， wǒ wǎn diǎn dào 。",
      "options": [
       "比昨天冷。",
       "是啊，比超市便宜。",
       "我想给她唱首生日歌。",
       "没事，等你来再点菜。"
      ]
     },
     {
      "q": "今天是我妻子的生日。",
      "a": "我想给她唱首生日歌。",
      "py": "jīn tiān shì wǒ qī zǐ de shēng rì 。",
      "options": [
       "比昨天冷。",
       "是啊，比超市便宜。",
       "我想给她唱首生日歌。",
       "没事，等你来再点菜。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w85"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "虽然今天很冷，爸爸还是叫我起床去跑步。爸爸叫我做什么？",
      "a": "跑步",
      "py": "suī rán jīn tiān hěn lěng ， bà bà hái shì jiào wǒ qǐ chuáng qù pǎo bù 。 bà bà jiào wǒ zuò shén me ？",
      "options": [
       "吃早饭",
       "跑步",
       "去看病"
      ]
     },
     {
      "q": "坐出租车很快，但比公交车贵。我觉得出租车怎么样？",
      "a": "贵",
      "py": "zuò chū zū chē hěn kuài ， dàn bǐ gōng jiāo chē guì 。 wǒ jué de chū zū chē zěn me yàng ？",
      "options": [
       "慢",
       "贵",
       "没意思"
      ]
     },
     {
      "q": "我不会做菜，朋友来我就上网点菜。我怎么准备饭菜？",
      "a": "在网上点",
      "py": "wǒ bú huì zuò cài ， péng yǒu lái wǒ jiù shàng wǎng diǎn cài 。 wǒ zěn me zhǔn bèi fàn cài ？",
      "options": [
       "自己做",
       "在网上点",
       "请朋友做"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w86"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "小王坐在我的左(biān)[]。",
      "a": "边",
      "py": "xiǎo wáng zuò zài wǒ de zuǒ biān 。"
     },
     {
      "q": "今天他们(diǎn)[]了很多菜。",
      "a": "点",
      "py": "jīn tiān tā men diǎn le hěn duō cài 。"
     },
     {
      "q": "红衣服(bǐ)[]黑衣服贵。",
      "a": "比",
      "py": "hóng yī fú bǐ hēi yī fú guì 。"
     }
    ],
    "bank": [
     "点",
     "比",
     "边"
    ],
    "start": 28,
    "src": "w87x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "商场旁边有一家饭馆。",
      "a": "🏬 Quán ăn cạnh khu mua sắm",
      "py": "shāng chǎng páng biān yǒu yī jiā fàn guǎn 。",
      "options": [
       "🏬 Quán ăn cạnh khu mua sắm",
       "☕ Đọc sách bên quán",
       "🚶 Đi bộ đến trường"
      ]
     },
     {
      "q": "男孩儿在咖啡店门口看书。",
      "a": "☕ Đọc sách bên quán",
      "py": "nán hái er zài kā fēi diàn mén kǒu kàn shū 。",
      "options": [
       "🏬 Quán ăn cạnh khu mua sắm",
       "☕ Đọc sách bên quán",
       "🚶 Đi bộ đến trường"
      ]
     },
     {
      "q": "学校很近，他们走路上学。",
      "a": "🚶 Đi bộ đến trường",
      "py": "xué xiào hěn jìn ， tā men zǒu lù shàng xué 。",
      "options": [
       "🏬 Quán ăn cạnh khu mua sắm",
       "☕ Đọc sách bên quán",
       "🚶 Đi bộ đến trường"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w93"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "我[]写，对不对？",
      "a": "这样",
      "py": "wǒ zhè yàng xiě ， duì bú duì ？"
     },
     {
      "q": "车站[]酒店很近。",
      "a": "离",
      "py": "chē zhàn lí jiǔ diàn hěn jìn 。"
     },
     {
      "q": "下[]我休息。",
      "a": "周",
      "py": "xià zhōu wǒ xiū xī 。"
     },
     {
      "q": "公司不远，我每天[]上班。",
      "a": "走路",
      "py": "gōng sī bù yuǎn ， wǒ měi tiān zǒu lù shàng bān 。"
     }
    ],
    "bank": [
     "离",
     "走路",
     "这样",
     "周"
    ],
    "start": 14,
    "src": "w94"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "这本书真有意思。",
      "a": "都看一天了，休息一下吧。",
      "py": "zhè běn shū zhēn yǒu yì si 。",
      "options": [
       "都看一天了，休息一下吧。",
       "可以，这儿没人。",
       "还没有昨天好。",
       "两周了。"
      ]
     },
     {
      "q": "今天好点了吗？",
      "a": "还没有昨天好。",
      "py": "jīn tiān hǎo diǎn le ma ？",
      "options": [
       "都看一天了，休息一下吧。",
       "可以，这儿没人。",
       "还没有昨天好。",
       "两周了。"
      ]
     },
     {
      "q": "我能坐你旁边吗？",
      "a": "可以，这儿没人。",
      "py": "wǒ néng zuò nǐ páng biān ma ？",
      "options": [
       "都看一天了，休息一下吧。",
       "可以，这儿没人。",
       "还没有昨天好。",
       "两周了。"
      ]
     },
     {
      "q": "来上海多久了？",
      "a": "两周了。",
      "py": "lái shàng hǎi duō jiǔ le ？",
      "options": [
       "都看一天了，休息一下吧。",
       "可以，这儿没人。",
       "还没有昨天好。",
       "两周了。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w95"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "奶奶做饭，爷爷跟我看书写字。爷爷做什么？",
      "a": "和我一起学习",
      "py": "nǎi nǎi zuò fàn ， yé yé gēn wǒ kàn shū xiě zì 。 yé yé zuò shén me ？",
      "options": [
       "和我一起学习",
       "给我做饭",
       "去上班"
      ]
     },
     {
      "q": "儿子不舒服，我从公司走了十分钟到学校。我怎么去学校的？",
      "a": "走路",
      "py": "ér zi bù shū fú ， wǒ cóng gōng sī zǒu le shí fēn zhōng dào xué xiào 。 wǒ zěn me qù xué xiào de ？",
      "options": [
       "走路",
       "打车",
       "坐公交车"
      ]
     },
     {
      "q": "女儿爱运动，下课就打篮球。她喜欢什么？",
      "a": "打篮球",
      "py": "nǚ ér ài yùn dòng ， xià kè jiù dǎ lán qiú 。 tā xǐ huān shén me ？",
      "options": [
       "看书",
       "打篮球",
       "睡觉"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w96"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我的(gè)[]子比爸爸高。",
      "a": "个",
      "py": "wǒ de gè zi bǐ bà bà gāo 。"
     },
     {
      "q": "手表(huài)[]了，不走了。",
      "a": "坏",
      "py": "shǒu biǎo huài le ， bù zǒu le 。"
     },
     {
      "q": "丈夫这两(zhōu)[]很忙。",
      "a": "周",
      "py": "zhàng fū zhè liǎng zhōu hěn máng 。"
     }
    ],
    "bank": [
     "周",
     "个",
     "坏"
    ],
    "start": 28,
    "src": "w97x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "快开学了，我买了新书包。",
      "a": "🎒 Cặp mới",
      "py": "kuài kāi xué le ， wǒ mǎi le xīn shū bāo 。",
      "options": [
       "📒 Đưa vở",
       "💯 Thi điểm cao",
       "🎒 Cặp mới"
      ]
     },
     {
      "q": "请把本子拿给我。",
      "a": "📒 Đưa vở",
      "py": "qǐng bǎ běn zi ná gěi wǒ 。",
      "options": [
       "📒 Đưa vở",
       "💯 Thi điểm cao",
       "🎒 Cặp mới"
      ]
     },
     {
      "q": "这次我考得很好。",
      "a": "💯 Thi điểm cao",
      "py": "zhè cì wǒ kǎo dé hěn hǎo 。",
      "options": [
       "📒 Đưa vở",
       "💯 Thi điểm cao",
       "🎒 Cặp mới"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w103"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "这道[]做错了。",
      "a": "题",
      "py": "zhè dào tí zuò cuò le 。"
     },
     {
      "q": "这个[]上有你的名字。",
      "a": "本子",
      "py": "zhè ge běn zi shàng yǒu nǐ de míng zì 。"
     },
     {
      "q": "这次[]你考得怎么样？",
      "a": "考试",
      "py": "zhè cì kǎo shì nǐ kǎo dé zěn me yàng ？"
     },
     {
      "q": "她个子高，坐在我[]。",
      "a": "后面",
      "py": "tā gè zi gāo ， zuò zài wǒ hòu miàn 。"
     }
    ],
    "bank": [
     "本子",
     "题",
     "考试",
     "后面"
    ],
    "start": 14,
    "src": "w104"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "谁帮你准备画笔的？",
      "a": "没人帮我，我自己准备的。",
      "py": "shuí bāng nǐ zhǔn bèi huà bǐ de ？",
      "options": [
       "别去了，我有两个，给你一个。",
       "我三号回去。",
       "我也不知道，问老师吧。",
       "没人帮我，我自己准备的。"
      ]
     },
     {
      "q": "这道题我做对了吗？",
      "a": "我也不知道，问老师吧。",
      "py": "zhè dào tí wǒ zuò duì le ma ？",
      "options": [
       "别去了，我有两个，给你一个。",
       "我三号回去。",
       "我也不知道，问老师吧。",
       "没人帮我，我自己准备的。"
      ]
     },
     {
      "q": "我忘带本子了，我去买一个。",
      "a": "别去了，我有两个，给你一个。",
      "py": "wǒ wàng dài běn zi le ， wǒ qù mǎi yí gè 。",
      "options": [
       "别去了，我有两个，给你一个。",
       "我三号回去。",
       "我也不知道，问老师吧。",
       "没人帮我，我自己准备的。"
      ]
     },
     {
      "q": "快开学了，你什么时候回来？",
      "a": "我三号回去。",
      "py": "kuài kāi xué le ， nǐ shén me shí hòu huí lái ？",
      "options": [
       "别去了，我有两个，给你一个。",
       "我三号回去。",
       "我也不知道，问老师吧。",
       "没人帮我，我自己准备的。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w105"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "女儿上小学了，字写得很好。她现在是？",
      "a": "小学生",
      "py": "nǚ ér shàng xiǎo xué le ， zì xiě dé hěn hǎo 。 tā xiàn zài shì ？",
      "options": [
       "老师",
       "小学生",
       "大学生"
      ]
     },
     {
      "q": "爷爷觉得家里的菜更好吃，所以在家过生日。为什么在家过？",
      "a": "家里的菜好吃",
      "py": "yé yé jué de jiā lǐ de cài gèng hǎo chī ， suǒ yǐ zài jiā guò shēng rì 。 wèi shén me zài jiā guò ？",
      "options": [
       "饭馆没开",
       "家里的菜好吃",
       "爸爸生病了"
      ]
     },
     {
      "q": "快开学了，我在网上给儿子买了笔和本子。买的是什么？",
      "a": "学习用品",
      "py": "kuài kāi xué le ， wǒ zài wǎng shàng gěi ér zi mǎi le bǐ hé běn zi 。 mǎi de shì shén me ？",
      "options": [
       "衣服",
       "电影票",
       "学习用品"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w106"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "书包在门(hòu)[]面。",
      "a": "后",
      "py": "shū bāo zài mén hòu miàn 。"
     },
     {
      "q": "我们明天开(xué)[]。",
      "a": "学",
      "py": "wǒ men míng tiān kāi xué 。"
     },
     {
      "q": "这个(cí)[]写对了吗？",
      "a": "词",
      "py": "zhè ge cí xiě duì le ma ？"
     }
    ],
    "bank": [
     "学",
     "后",
     "词"
    ],
    "start": 28,
    "src": "w107x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "这是店里最贵的手表。",
      "a": "⌚ Đồng hồ đắt tiền",
      "py": "zhè shì diàn lǐ zuì guì de shǒu biǎo 。",
      "options": [
       "🤕 Vẫn đau đầu",
       "⌚ Đồng hồ đắt tiền",
       "🚗❄️ Lái xe lúc tuyết rơi"
      ]
     },
     {
      "q": "下雪了，车开得很慢。",
      "a": "🚗❄️ Lái xe lúc tuyết rơi",
      "py": "xià xuě le ， chē kāi dé hěn màn 。",
      "options": [
       "🤕 Vẫn đau đầu",
       "⌚ Đồng hồ đắt tiền",
       "🚗❄️ Lái xe lúc tuyết rơi"
      ]
     },
     {
      "q": "吃了药，她还是头疼。",
      "a": "🤕 Vẫn đau đầu",
      "py": "chī le yào ， tā hái shì tóu téng 。",
      "options": [
       "🤕 Vẫn đau đầu",
       "⌚ Đồng hồ đắt tiền",
       "🚗❄️ Lái xe lúc tuyết rơi"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w113"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "我一[]门就看见爷爷。",
      "a": "进",
      "py": "wǒ yī jìn mén jiù kàn jiàn yé yé 。"
     },
     {
      "q": "儿子是全校个子[]高的男孩。",
      "a": "最",
      "py": "ér zi shì quán xiào gè zi zuì gāo de nán hái 。"
     },
     {
      "q": "昨晚没睡好，头很[]。",
      "a": "疼",
      "py": "zuó wǎn méi shuì hǎo ， tóu hěn téng 。"
     },
     {
      "q": "请问，哪里有卖药的[]？",
      "a": "药店",
      "py": "qǐng wèn ， nǎ lǐ yǒu mài yào de yào diàn ？"
     }
    ],
    "bank": [
     "最",
     "进",
     "疼",
     "药店"
    ],
    "start": 14,
    "src": "w114"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "怎么没接电话？",
      "a": "你打来时我在上课。",
      "py": "zěn me méi jiē diàn huà ？",
      "options": [
       "没事，我慢点开。",
       "比昨天好多了。",
       "好的，我会提醒他。",
       "你打来时我在上课。"
      ]
     },
     {
      "q": "外面下雪，别开车了。",
      "a": "没事，我慢点开。",
      "py": "wài miàn xià xuě ， bié kāi chē le 。",
      "options": [
       "没事，我慢点开。",
       "比昨天好多了。",
       "好的，我会提醒他。",
       "你打来时我在上课。"
      ]
     },
     {
      "q": "动动手，还疼吗？",
      "a": "比昨天好多了。",
      "py": "dòng dòng shǒu ， hái téng ma ？",
      "options": [
       "没事，我慢点开。",
       "比昨天好多了。",
       "好的，我会提醒他。",
       "你打来时我在上课。"
      ]
     },
     {
      "q": "记得让爷爷吃药。",
      "a": "好的，我会提醒他。",
      "py": "jì de ràng yé yé chī yào 。",
      "options": [
       "没事，我慢点开。",
       "比昨天好多了。",
       "好的，我会提醒他。",
       "你打来时我在上课。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w115"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "白药一天三次，绿药两次，红药一次。白药一天几次？",
      "a": "三次",
      "py": "bái yào yī tiān sān cì ， lǜ yào liǎng cì ， hóng yào yī cì 。 bái yào yī tiān jǐ cì ？",
      "options": [
       "两次",
       "三次",
       "一次"
      ]
     },
     {
      "q": "小学时爷爷走路送我，中学后我自己坐车。小学时怎么上学？",
      "a": "走路",
      "py": "xiǎo xué shí yé yé zǒu lù sòng wǒ ， zhōng xué hòu wǒ zì jǐ zuò chē 。 xiǎo xué shí zěn me shàng xué ？",
      "options": [
       "坐车",
       "骑车",
       "走路"
      ]
     },
     {
      "q": "我今天头疼，开得慢，最后才到公司。今天怎么了？",
      "a": "头疼",
      "py": "wǒ jīn tiān tóu téng ， kāi dé màn ， zuì hòu cái dào gōng sī 。 jīn tiān zěn me le ？",
      "options": [
       "头疼",
       "起床晚",
       "没上班"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w116"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "李爷爷，您请(jìn)[]！",
      "a": "进",
      "py": "lǐ yé yé ， nín qǐng jìn ！"
     },
     {
      "q": "我到家(shí)[]，饭已经做好了。",
      "a": "时",
      "py": "wǒ dào jiā shí ， fàn yǐ jīng zuò hǎo le 。"
     },
     {
      "q": "我每天跑步，但跑得很(màn)[]。",
      "a": "慢",
      "py": "wǒ měi tiān pǎo bù ， dàn pǎo dé hěn màn 。"
     }
    ],
    "bank": [
     "时",
     "慢",
     "进"
    ],
    "start": 28,
    "src": "w117x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "小狗比他跑得快。",
      "a": "🐕 Chó chạy nhanh",
      "py": "xiǎo gǒu bǐ tā pǎo dé kuài 。",
      "options": [
       "🐕 Chó chạy nhanh",
       "🌥️ Trời chuyển âm u",
       "🚘 Đang lái xe"
      ]
     },
     {
      "q": "他正开车，晚点再打电话。",
      "a": "🚘 Đang lái xe",
      "py": "tā zhèng kāi chē ， wǎn diǎn zài dǎ diàn huà 。",
      "options": [
       "🐕 Chó chạy nhanh",
       "🌥️ Trời chuyển âm u",
       "🚘 Đang lái xe"
      ]
     },
     {
      "q": "上午天晴，现在阴了。",
      "a": "🌥️ Trời chuyển âm u",
      "py": "shàng wǔ tiān qíng ， xiàn zài yīn le 。",
      "options": [
       "🐕 Chó chạy nhanh",
       "🌥️ Trời chuyển âm u",
       "🚘 Đang lái xe"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w123"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "我家在电影院后面的那座[]里。",
      "a": "楼",
      "py": "wǒ jiā zài diàn yǐng yuàn hòu miàn de nà zuò lóu lǐ 。"
     },
     {
      "q": "他[]就爱吃肉。",
      "a": "从小",
      "py": "tā cóng xiǎo jiù ài chī ròu 。"
     },
     {
      "q": "每天坐[]上班。",
      "a": "地铁",
      "py": "měi tiān zuò dì tiě shàng bān 。"
     },
     {
      "q": "今天没有云，是个[]天。",
      "a": "晴",
      "py": "jīn tiān méi yǒu yún ， shì gè qíng tiān 。"
     }
    ],
    "bank": [
     "从小",
     "晴",
     "地铁",
     "楼"
    ],
    "start": 14,
    "src": "w124"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "家离学校远吗？",
      "a": "不远，坐三站地铁就到。",
      "py": "jiā lí xué xiào yuǎn ma ？",
      "options": [
       "不远，坐三站地铁就到。",
       "好多了，头不疼了。",
       "喜欢游泳。",
       "红的比黑的好看。"
      ]
     },
     {
      "q": "小时候有什么爱好？",
      "a": "喜欢游泳。",
      "py": "xiǎo shí hòu yǒu shén me ài hào ？",
      "options": [
       "不远，坐三站地铁就到。",
       "好多了，头不疼了。",
       "喜欢游泳。",
       "红的比黑的好看。"
      ]
     },
     {
      "q": "今天身体好点了吗？",
      "a": "好多了，头不疼了。",
      "py": "jīn tiān shēn tǐ hǎo diǎn le ma ？",
      "options": [
       "不远，坐三站地铁就到。",
       "好多了，头不疼了。",
       "喜欢游泳。",
       "红的比黑的好看。"
      ]
     },
     {
      "q": "哪个杯子好看？",
      "a": "红的比黑的好看。",
      "py": "nǎ ge bēi zi hǎo kàn ？",
      "options": [
       "不远，坐三站地铁就到。",
       "好多了，头不疼了。",
       "喜欢游泳。",
       "红的比黑的好看。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w125"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "一个人旅游，累了就休息，想玩就出去。我为什么喜欢自己旅游？",
      "a": "想做什么就做什么",
      "py": "yí gè rén lǚ yóu ， lèi le jiù xiū xī ， xiǎng wán jiù chū qù 。 wǒ wèi shén me xǐ huān zì jǐ lǚ yóu ？",
      "options": [
       "想做什么就做什么",
       "不用花钱",
       "不会累"
      ]
     },
     {
      "q": "今天我坐地铁，比走路快，第一个到学校。为什么早到？",
      "a": "地铁快",
      "py": "jīn tiān wǒ zuò dì tiě ， bǐ zǒu lù kuài ， dì yí gè dào xué xiào 。 wèi shén me zǎo dào ？",
      "options": [
       "地铁快",
       "没下雨",
       "跑得快"
      ]
     },
     {
      "q": "我比同学高得多，老师让我学篮球。为什么？",
      "a": "个子高",
      "py": "wǒ bǐ tóng xué gāo dé duō ， lǎo shī ràng wǒ xué lán qiú 。 wèi shén me ？",
      "options": [
       "学习好",
       "个子高",
       "我爱篮球"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w126"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我(cóng)[]小就在这儿玩。",
      "a": "从",
      "py": "wǒ cóng xiǎo jiù zài zhè ér wán 。"
     },
     {
      "q": "坐(dì)[]铁比公交车快。",
      "a": "地",
      "py": "zuò dì tiě bǐ gōng jiāo chē kuài 。"
     },
     {
      "q": "小李个子(hǎo)[]高啊！",
      "a": "好",
      "py": "xiǎo lǐ gè zi hǎo gāo a ！"
     }
    ],
    "bank": [
     "好",
     "地",
     "从"
    ],
    "start": 28,
    "src": "w127x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "学生们都坐在教室里。",
      "a": "🧑🏻‍🏫 Học sinh trong lớp",
      "py": "xué shēng men dōu zuò zài jiào shì lǐ 。",
      "options": [
       "🚻 Nhà vệ sinh",
       "🧑🏻‍🏫 Học sinh trong lớp",
       "💐 Hoa được tặng"
      ]
     },
     {
      "q": "左边是男洗手间，右边是女洗手间。",
      "a": "🚻 Nhà vệ sinh",
      "py": "zuǒ biān shì nán xǐ shǒu jiān ， yòu biān shì nǚ xǐ shǒu jiān 。",
      "options": [
       "🚻 Nhà vệ sinh",
       "🧑🏻‍🏫 Học sinh trong lớp",
       "💐 Hoa được tặng"
      ]
     },
     {
      "q": "谁送的花这么漂亮？",
      "a": "💐 Hoa được tặng",
      "py": "shuí sòng de huā zhè me piào liàng ？",
      "options": [
       "🚻 Nhà vệ sinh",
       "🧑🏻‍🏫 Học sinh trong lớp",
       "💐 Hoa được tặng"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w133"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "送你一个本子，[]你就能写字了。",
      "a": "那样",
      "py": "sòng nǐ yí gè běn zi ， nà yàng nǐ jiù néng xiě zì le 。"
     },
     {
      "q": "桌子[]放着两杯咖啡。",
      "a": "上面",
      "py": "zhuō zi shàng miàn fàng zhe liǎng bēi kā fēi 。"
     },
     {
      "q": "王老师[]得很好。",
      "a": "教",
      "py": "wáng lǎo shī jiào dé hěn hǎo 。"
     },
     {
      "q": "[]快到了，给奶奶买个礼物吧。",
      "a": "新年",
      "py": "xīn nián kuài dào le ， gěi nǎi nǎi mǎi gè lǐ wù ba 。"
     }
    ],
    "bank": [
     "上面",
     "新年",
     "教",
     "那样"
    ],
    "start": 14,
    "src": "w134"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "找我有事吗？",
      "a": "我想告诉你，我要去上海了。",
      "py": "zhǎo wǒ yǒu shì ma ？",
      "options": [
       "那你找谁一起看呢？",
       "可能会下雨。",
       "没有，我还比他高一点儿。",
       "我想告诉你，我要去上海了。"
      ]
     },
     {
      "q": "明天天气怎么样？",
      "a": "可能会下雨。",
      "py": "míng tiān tiān qì zěn me yàng ？",
      "options": [
       "那你找谁一起看呢？",
       "可能会下雨。",
       "没有，我还比他高一点儿。",
       "我想告诉你，我要去上海了。"
      ]
     },
     {
      "q": "你儿子比你高了吧？",
      "a": "没有，我还比他高一点儿。",
      "py": "nǐ ér zi bǐ nǐ gāo le ba ？",
      "options": [
       "那你找谁一起看呢？",
       "可能会下雨。",
       "没有，我还比他高一点儿。",
       "我想告诉你，我要去上海了。"
      ]
     },
     {
      "q": "朋友送了我两张电影票。",
      "a": "那你找谁一起看呢？",
      "py": "péng yǒu sòng le wǒ liǎng zhāng diàn yǐng piào 。",
      "options": [
       "那你找谁一起看呢？",
       "可能会下雨。",
       "没有，我还比他高一点儿。",
       "我想告诉你，我要去上海了。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w135"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "我教会奶奶在网上买东西，她很高兴。她为什么高兴？",
      "a": "会网购了",
      "py": "wǒ jiào huì nǎi nǎi zài wǎng shàng mǎi dōng xī ， tā hěn gāo xìng 。 tā wèi shén me gāo xìng ？",
      "options": [
       "会网购了",
       "买了车",
       "去了商场"
      ]
     },
     {
      "q": "新老师比李老师小两岁，个子很高。新老师怎么样？",
      "a": "个子高",
      "py": "xīn lǎo shī bǐ lǐ lǎo shī xiǎo liǎng suì ， gè zi hěn gāo 。 xīn lǎo shī zěn me yàng ？",
      "options": [
       "回国了",
       "比李老师大",
       "个子高"
      ]
     },
     {
      "q": "丈夫记得今天是我生日，准备了礼物。丈夫怎么样？",
      "a": "记得妻子生日",
      "py": "zhàng fū jì de jīn tiān shì wǒ shēng rì ， zhǔn bèi le lǐ wù 。 zhàng fū zěn me yàng ？",
      "options": [
       "忘了生日",
       "没准备礼物",
       "记得妻子生日"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w136"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我(xī)[]望能再来。",
      "a": "希",
      "py": "wǒ xī wàng néng zài lái 。"
     },
     {
      "q": "新(nián)[]快乐！",
      "a": "年",
      "py": "xīn nián kuài lè ！"
     },
     {
      "q": "他(kě)[]能在教室。",
      "a": "可",
      "py": "tā kě néng zài jiào shì 。"
     }
    ],
    "bank": [
     "可",
     "希",
     "年"
    ],
    "start": 28,
    "src": "w137x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "这条裤子多好看啊！",
      "a": "👖 Quần dài",
      "py": "zhè tiáo kù zi duō hǎo kàn a ！",
      "options": [
       "👖 Quần dài",
       "💐 Bạn trai cầm hoa",
       "🐱 Mắt mèo"
      ]
     },
     {
      "q": "男朋友手里拿着花。",
      "a": "💐 Bạn trai cầm hoa",
      "py": "nán péng yǒu shǒu lǐ ná zhe huā 。",
      "options": [
       "👖 Quần dài",
       "💐 Bạn trai cầm hoa",
       "🐱 Mắt mèo"
      ]
     },
     {
      "q": "小猫的眼睛一大一小。",
      "a": "🐱 Mắt mèo",
      "py": "xiǎo māo de yǎn jīng yī dà yī xiǎo 。",
      "options": [
       "👖 Quần dài",
       "💐 Bạn trai cầm hoa",
       "🐱 Mắt mèo"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w143"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "他家[]今年七岁。",
      "a": "小孩儿",
      "py": "tā jiā xiǎo hái ér jīn nián qī suì 。"
     },
     {
      "q": "你比他矮，站在他[]吧。",
      "a": "前面",
      "py": "nǐ bǐ tā ǎi ， zhàn zài tā qián miàn ba 。"
     },
     {
      "q": "你[]里有什么？",
      "a": "包",
      "py": "nǐ bāo lǐ yǒu shén me ？"
     },
     {
      "q": "这部电影真[]，别看了。",
      "a": "没意思",
      "py": "zhè bù diàn yǐng zhēn méi yì si ， bié kàn le 。"
     }
    ],
    "bank": [
     "小孩儿",
     "包",
     "没意思",
     "前面"
    ],
    "start": 14,
    "src": "w144"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "她跳舞跳得真好！",
      "a": "是啊，她从小就学跳舞。",
      "py": "tā tiào wǔ tiào dé zhēn hǎo ！",
      "options": [
       "走十分钟就到。",
       "太好了，多准备些好吃的。",
       "是啊，她从小就学跳舞。",
       "电视前面那块是你的吗？"
      ]
     },
     {
      "q": "看见我的手表了吗？",
      "a": "电视前面那块是你的吗？",
      "py": "kàn jiàn wǒ de shǒu biǎo le ma ？",
      "options": [
       "走十分钟就到。",
       "太好了，多准备些好吃的。",
       "是啊，她从小就学跳舞。",
       "电视前面那块是你的吗？"
      ]
     },
     {
      "q": "孩子们今年都回来过年。",
      "a": "太好了，多准备些好吃的。",
      "py": "hái zi men jīn nián dōu huí lái guò nián 。",
      "options": [
       "走十分钟就到。",
       "太好了，多准备些好吃的。",
       "是啊，她从小就学跳舞。",
       "电视前面那块是你的吗？"
      ]
     },
     {
      "q": "新房子离公司很近吧？",
      "a": "走十分钟就到。",
      "py": "xīn fáng zi lí gōng sī hěn jìn ba ？",
      "options": [
       "走十分钟就到。",
       "太好了，多准备些好吃的。",
       "是啊，她从小就学跳舞。",
       "电视前面那块是你的吗？"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w145"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "弟弟爱玩手机，睡得晚，常说眼睛累。他怎么了？",
      "a": "眼睛不舒服",
      "py": "dì di ài wán shǒu jī ， shuì dé wǎn ， cháng shuō yǎn jīng lèi 。 tā zěn me le ？",
      "options": [
       "不玩手机",
       "眼睛不舒服",
       "睡得早"
      ]
     },
     {
      "q": "过年时，爸妈做好饭等孩子回来。爸妈做什么？",
      "a": "准备饭菜",
      "py": "guò nián shí ， bà mā zuò hǎo fàn děng hái zi huí lái 。 bà mā zuò shén me ？",
      "options": [
       "准备饭菜",
       "买机票",
       "去学校"
      ]
     },
     {
      "q": "家月的新包上写着她的名字。包上有什么？",
      "a": "她的名字",
      "py": "jiā yuè de xīn bāo shàng xiě zhe tā de míng zì 。 bāo shàng yǒu shén me ？",
      "options": [
       "她的名字",
       "照片",
       "花"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w146"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我(xìng)[]王，叫王一飞。",
      "a": "姓",
      "py": "wǒ xìng wáng ， jiào wáng yī fēi 。"
     },
     {
      "q": "班里男孩儿比(nǚ)[]孩儿少。",
      "a": "女",
      "py": "bān lǐ nán hái er bǐ nǚ hái ér shǎo 。"
     },
     {
      "q": "这本书(méi)[]意思。",
      "a": "没",
      "py": "zhè běn shū méi yì si 。"
     }
    ],
    "bank": [
     "女",
     "姓",
     "没"
    ],
    "start": 28,
    "src": "w147x789x945"
   }
  ],
  [
   {
    "title": "Ghép câu với tình huống",
    "items": [
     {
      "q": "这个月我已经出国两次了。",
      "a": "🛂 Ra nước ngoài",
      "py": "zhè ge yuè wǒ yǐ jīng chū guó liǎng cì le 。",
      "options": [
       "💼 Đi làm sớm",
       "🛂 Ra nước ngoài",
       "🐦 Cho chim ăn"
      ]
     },
     {
      "q": "他不到七点就出门上班了。",
      "a": "💼 Đi làm sớm",
      "py": "tā bú dào qī diǎn jiù chū mén shàng bān le 。",
      "options": [
       "💼 Đi làm sớm",
       "🛂 Ra nước ngoài",
       "🐦 Cho chim ăn"
      ]
     },
     {
      "q": "奶奶天天给小鸟准备吃的。",
      "a": "🐦 Cho chim ăn",
      "py": "nǎi nǎi tiān tiān gěi xiǎo niǎo zhǔn bèi chī de 。",
      "options": [
       "💼 Đi làm sớm",
       "🛂 Ra nước ngoài",
       "🐦 Cho chim ăn"
      ]
     }
    ],
    "bank": [],
    "start": 11,
    "src": "w153"
   },
   {
    "title": "Điền từ",
    "items": [
     {
      "q": "这条[]很长。",
      "a": "路",
      "py": "zhè tiáo lù hěn zhǎng 。"
     },
     {
      "q": "我上[]时，姐姐上大学了。",
      "a": "高中",
      "py": "wǒ shàng gāo zhōng shí ， jiě jiě shàng dà xué le 。"
     },
     {
      "q": "我想坐飞机，明天去上海的[]还有吗？",
      "a": "机票",
      "py": "wǒ xiǎng zuò fēi jī ， míng tiān qù shàng hǎi de jī piào hái yǒu ma ？"
     },
     {
      "q": "你第一次[]吗？",
      "a": "出国",
      "py": "nǐ dì yī cì chū guó ma ？"
     }
    ],
    "bank": [
     "高中",
     "出国",
     "路",
     "机票"
    ],
    "start": 14,
    "src": "w154"
   },
   {
    "title": "Nối lời thoại",
    "items": [
     {
      "q": "你等我，我去买门票。",
      "a": "我们一起买吧。",
      "py": "nǐ děng wǒ ， wǒ qù mǎi mén piào 。",
      "options": [
       "是的，她要去中国上大学。",
       "没事，这条路我开过很多次。",
       "我们一起买吧。",
       "没有，她只比我大四岁。"
      ]
     },
     {
      "q": "你们老师有四十岁吗？",
      "a": "没有，她只比我大四岁。",
      "py": "nǐ men lǎo shī yǒu sì shí suì ma ？",
      "options": [
       "是的，她要去中国上大学。",
       "没事，这条路我开过很多次。",
       "我们一起买吧。",
       "没有，她只比我大四岁。"
      ]
     },
     {
      "q": "安妮说她要出国了吗？",
      "a": "是的，她要去中国上大学。",
      "py": "ān nī shuō tā yào chū guó le ma ？",
      "options": [
       "是的，她要去中国上大学。",
       "没事，这条路我开过很多次。",
       "我们一起买吧。",
       "没有，她只比我大四岁。"
      ]
     },
     {
      "q": "要下雨了，别开车吧。",
      "a": "没事，这条路我开过很多次。",
      "py": "yào xià yǔ le ， bié kāi chē ba 。",
      "options": [
       "是的，她要去中国上大学。",
       "没事，这条路我开过很多次。",
       "我们一起买吧。",
       "没有，她只比我大四岁。"
      ]
     }
    ],
    "bank": [],
    "start": 18,
    "src": "w155"
   },
   {
    "title": "Đọc hiểu",
    "items": [
     {
      "q": "早买机票，有时比火车票便宜。机票怎么样？",
      "a": "有时很便宜",
      "py": "zǎo mǎi jī piào ， yǒu shí bǐ huǒ chē piào pián yi 。 jī piào zěn me yàng ？",
      "options": [
       "有时很便宜",
       "总是便宜",
       "总是贵"
      ]
     },
     {
      "q": "北京的新机场又大又漂亮，每天人很多。机场怎么样？",
      "a": "很漂亮",
      "py": "běi jīng de xīn jī chǎng yòu dà yòu piào liàng ， měi tiān rén hěn duō 。 jī chǎng zěn me yàng ？",
      "options": [
       "人不多",
       "很漂亮",
       "很小"
      ]
     },
     {
      "q": "中文老师教得很好，我特别爱上她的课。为什么喜欢？",
      "a": "她教得好",
      "py": "zhōng wén lǎo shī jiào dé hěn hǎo ， wǒ tè bié ài shàng tā de kè 。 wèi shén me xǐ huān ？",
      "options": [
       "课多",
       "她教得好",
       "她是中国人"
      ]
     }
    ],
    "bank": [],
    "start": 22,
    "src": "w156"
   },
   {
    "title": "Chọn chữ theo pinyin",
    "items": [
     {
      "q": "我们是高(zhōng)[]同学。",
      "a": "中",
      "py": "wǒ men shì gāo zhōng tóng xué 。"
     },
     {
      "q": "我每天走这条(lù)[]。",
      "a": "路",
      "py": "wǒ měi tiān zǒu zhè tiáo lù 。"
     },
     {
      "q": "我就要出(guó)[]上学了。",
      "a": "国",
      "py": "wǒ jiù yào chū guó shàng xué le 。"
     }
    ],
    "bank": [
     "中",
     "路",
     "国"
    ],
    "start": 28,
    "src": "w157x789x945"
   }
  ]
 ],
 "grammar": [
  {
   "note": "",
   "zh": "你是这里的老师吧？",
   "py": "nǐ shì zhè lǐ de lǎo shī ba ？",
   "vi": "Bạn là giáo viên ở đây phải không?",
   "q": "你是这里的老师[]？",
   "a": "吧"
  },
  {
   "note": "",
   "zh": "他是昨天到的。",
   "py": "tā shì zuó tiān dào de 。",
   "vi": "Anh ấy đến vào hôm qua.",
   "q": "他是昨天到[]。",
   "a": "的"
  },
  {
   "note": "",
   "zh": "妈妈让我去接妹妹。",
   "py": "mā mā ràng wǒ qù jiē mèi mèi 。",
   "vi": "Mẹ bảo mình đi đón em gái.",
   "q": "妈妈[]我去接妹妹。",
   "a": "让"
  },
  {
   "note": "",
   "zh": "太远了，我们还是坐车吧。",
   "py": "tài yuǎn le ， wǒ men hái shì zuò chē ba 。",
   "vi": "Xa quá, hay là đi xe đi.",
   "q": "太远了，我们[]坐车吧。",
   "a": "还是"
  },
  {
   "note": "",
   "zh": "我等了十多分钟。",
   "py": "wǒ děng le shí duō fēn zhōng 。",
   "vi": "Mình đợi hơn mười phút.",
   "q": "我等了十[]分钟。",
   "a": "多"
  },
  {
   "note": "",
   "zh": "这是你买的票吗？",
   "py": "zhè shì nǐ mǎi de piào ma ？",
   "vi": "Đây là vé bạn mua à?",
   "q": "这是你买[]票吗？",
   "a": "的"
  },
  {
   "note": "",
   "zh": "我已经吃完饭了。",
   "py": "wǒ yǐ jīng chī wán fàn le 。",
   "vi": "Mình ăn cơm xong rồi.",
   "q": "我已经吃[]饭了。",
   "a": "完"
  },
  {
   "note": "",
   "zh": "这个菜你尝一尝。",
   "py": "zhè ge cài nǐ cháng yī cháng 。",
   "vi": "Bạn thử nếm món này xem.",
   "q": "这个菜你尝一[]。",
   "a": "尝"
  },
  {
   "note": "",
   "zh": "他看了看手表。",
   "py": "tā kàn le kàn shǒu biǎo 。",
   "vi": "Anh ấy nhìn qua đồng hồ.",
   "q": "他看[]看手表。",
   "a": "了"
  },
  {
   "note": "",
   "zh": "我没吃过北京烤鸭。",
   "py": "wǒ méi chī guò běi jīng kǎo yā 。",
   "vi": "Mình chưa từng ăn vịt quay Bắc Kinh.",
   "q": "我没吃[]北京烤鸭。",
   "a": "过"
  },
  {
   "note": "",
   "zh": "因为下雨，所以我们没出去。",
   "py": "yīn wèi xià yǔ ， suǒ yǐ wǒ men méi chū qù 。",
   "vi": "Vì mưa nên bọn mình không ra ngoài.",
   "q": "因为下雨，[]我们没出去。",
   "a": "所以"
  },
  {
   "note": "",
   "zh": "我要白色的。",
   "py": "wǒ yào bái sè de 。",
   "vi": "Mình muốn cái màu trắng.",
   "q": "我要白色[]。",
   "a": "的"
  },
  {
   "note": "",
   "zh": "我在楼上，你上来吧。",
   "py": "wǒ zài lóu shàng ， nǐ shàng lái ba 。",
   "vi": "Mình ở trên lầu, bạn lên đây nhé.",
   "q": "我在楼上，你上[]吧。",
   "a": "来"
  },
  {
   "note": "",
   "zh": "他回家去了。",
   "py": "tā huí jiā qù le 。",
   "vi": "Anh ấy đã về nhà rồi (rời khỏi đây).",
   "q": "他回家[]了。",
   "a": "去"
  },
  {
   "note": "",
   "zh": "都八点了，快走吧！",
   "py": "dōu bā diǎn le ， kuài zǒu ba ！",
   "vi": "Đã tám giờ rồi, đi mau thôi!",
   "q": "[]八点了，快走吧！",
   "a": "都"
  },
  {
   "note": "",
   "zh": "他有一双大大的眼睛。",
   "py": "tā yǒu yī shuāng dà dà de yǎn jīng 。",
   "vi": "Anh ấy có đôi mắt to tròn.",
   "q": "他有一双大[]的眼睛。",
   "a": "大"
  },
  {
   "note": "",
   "zh": "她买了水果、牛奶什么的。",
   "py": "tā mǎi le shuǐ guǒ 、 niú nǎi shén me de 。",
   "vi": "Cô ấy mua trái cây, sữa và những thứ tương tự.",
   "q": "她买了水果、牛奶[]。",
   "a": "什么的"
  },
  {
   "note": "",
   "zh": "请慢慢地说。",
   "py": "qǐng màn màn dì shuō 。",
   "vi": "Xin nói chầm chậm.",
   "q": "请慢慢[]说。",
   "a": "地"
  },
  {
   "note": "",
   "zh": "我一到家就给你打电话。",
   "py": "wǒ yī dào jiā jiù gěi nǐ dǎ diàn huà 。",
   "vi": "Mình sẽ gọi ngay khi về tới nhà.",
   "q": "我一到家[]给你打电话。",
   "a": "就"
  },
  {
   "note": "",
   "zh": "他写得很好。",
   "py": "tā xiě dé hěn hǎo 。",
   "vi": "Anh ấy viết rất tốt.",
   "q": "他写[]很好。",
   "a": "得"
  },
  {
   "note": "",
   "zh": "她打球打得很好。",
   "py": "tā dǎ qiú dǎ dé hěn hǎo 。",
   "vi": "Cô ấy chơi bóng rất giỏi.",
   "q": "她打球打[]很好。",
   "a": "得"
  },
  {
   "note": "",
   "zh": "我比妹妹高。",
   "py": "wǒ bǐ mèi mèi gāo 。",
   "vi": "Mình cao hơn em gái.",
   "q": "我[]妹妹高。",
   "a": "比"
  },
  {
   "note": "",
   "zh": "这件比那件更漂亮。",
   "py": "zhè jiàn bǐ nà jiàn gèng piào liàng 。",
   "vi": "Cái này còn đẹp hơn cái kia.",
   "q": "这件比那件[]漂亮。",
   "a": "更"
  },
  {
   "note": "",
   "zh": "虽然很累，但是我很快乐。",
   "py": "suī rán hěn lèi ， dàn shì wǒ hěn kuài lè 。",
   "vi": "Tuy rất mệt nhưng mình vui.",
   "q": "虽然很累，[]我很快乐。",
   "a": "但是"
  },
  {
   "note": "",
   "zh": "我没有他那么高。",
   "py": "wǒ méi yǒu tā nà me gāo 。",
   "vi": "Mình không cao bằng anh ấy.",
   "q": "我没有他[]高。",
   "a": "那么"
  },
  {
   "note": "",
   "zh": "车站离我家很近。",
   "py": "chē zhàn lí wǒ jiā hěn jìn 。",
   "vi": "Trạm xe rất gần nhà mình.",
   "q": "车站[]我家很近。",
   "a": "离"
  },
  {
   "note": "",
   "zh": "她等了两个小时。",
   "py": "tā děng le liǎng gè xiǎo shí 。",
   "vi": "Cô ấy đã chờ hai tiếng.",
   "q": "她等了两[]小时。",
   "a": "个"
  },
  {
   "note": "",
   "zh": "这本书我看过。",
   "py": "zhè běn shū wǒ kàn guò 。",
   "vi": "Cuốn sách này mình đã đọc rồi.",
   "q": "这本书我看[]。",
   "a": "过"
  },
  {
   "note": "",
   "zh": "你喝咖啡还是喝茶？",
   "py": "nǐ hē kā fēi hái shì hē chá ？",
   "vi": "Bạn uống cà phê hay trà?",
   "q": "你喝咖啡[]喝茶？",
   "a": "还是"
  },
  {
   "note": "",
   "zh": "快要下雨了。",
   "py": "kuài yào xià yǔ le 。",
   "vi": "Trời sắp mưa.",
   "q": "快要下雨[]。",
   "a": "了"
  },
  {
   "note": "",
   "zh": "门还开着。",
   "py": "mén hái kāi zhe 。",
   "vi": "Cửa vẫn đang mở.",
   "q": "门还开[]。",
   "a": "着"
  },
  {
   "note": "",
   "zh": "她手里拿着一本书。",
   "py": "tā shǒu lǐ ná zhe yī běn shū 。",
   "vi": "Cô ấy đang cầm một cuốn sách.",
   "q": "她手里拿[]一本书。",
   "a": "着"
  },
  {
   "note": "",
   "zh": "我最喜欢游泳。",
   "py": "wǒ zuì xǐ huān yóu yǒng 。",
   "vi": "Mình thích bơi nhất.",
   "q": "我[]喜欢游泳。",
   "a": "最"
  },
  {
   "note": "",
   "zh": "今天比昨天热多了。",
   "py": "jīn tiān bǐ zuó tiān rè duō le 。",
   "vi": "Hôm nay nóng hơn hôm qua nhiều.",
   "q": "今天比昨天热[]。",
   "a": "多了"
  },
  {
   "note": "",
   "zh": "她写得比我快。",
   "py": "tā xiě dé bǐ wǒ kuài 。",
   "vi": "Cô ấy viết nhanh hơn mình.",
   "q": "她写得[]我快。",
   "a": "比"
  },
  {
   "note": "",
   "zh": "他踢球踢得比我好。",
   "py": "tā tī qiú tī dé bǐ wǒ hǎo 。",
   "vi": "Anh ấy đá bóng giỏi hơn mình.",
   "q": "他踢球踢[]比我好。",
   "a": "得"
  },
  {
   "note": "",
   "zh": "我送给老师一束花。",
   "py": "wǒ sòng gěi lǎo shī yī shù huā 。",
   "vi": "Mình tặng cô giáo một bó hoa.",
   "q": "我送[]老师一束花。",
   "a": "给"
  },
  {
   "note": "",
   "zh": "姐姐比我大三岁。",
   "py": "jiě jiě bǐ wǒ dà sān suì 。",
   "vi": "Chị gái hơn mình ba tuổi.",
   "q": "姐姐比我大三[]。",
   "a": "岁"
  },
  {
   "note": "",
   "zh": "这个比那个贵一点儿。",
   "py": "zhè ge bǐ nà ge guì yì diǎn ér 。",
   "vi": "Cái này đắt hơn cái kia một chút.",
   "q": "这个比那个贵[]。",
   "a": "一点儿"
  },
  {
   "note": "",
   "zh": "门口站着两个人。",
   "py": "mén kǒu zhàn zhe liǎng gè rén 。",
   "vi": "Có hai người đứng ở cửa.",
   "q": "门口站[]两个人。",
   "a": "着"
  },
  {
   "note": "",
   "zh": "这儿多漂亮啊！",
   "py": "zhè ér duō piào liàng a ！",
   "vi": "Ở đây đẹp biết bao!",
   "q": "这儿多漂亮[]！",
   "a": "啊"
  },
  {
   "note": "",
   "zh": "我在屋里，他走进来了。",
   "py": "wǒ zài wū lǐ ， tā zǒu jìn lái le 。",
   "vi": "Mình ở trong phòng, anh ấy bước vào đây.",
   "q": "我在屋里，他走进[]了。",
   "a": "来"
  },
  {
   "note": "",
   "zh": "她去过两次中国。",
   "py": "tā qù guò liǎng cì zhōng guó 。",
   "vi": "Cô ấy đã đến Trung Quốc hai lần.",
   "q": "她去过两[]中国。",
   "a": "次"
  },
  {
   "note": "",
   "zh": "我找过他三次。",
   "py": "wǒ zhǎo guò tā sān cì 。",
   "vi": "Mình đã tìm anh ấy ba lần.",
   "q": "我找过他三[]。",
   "a": "次"
  },
  {
   "note": "",
   "zh": "他有一米八高。",
   "py": "tā yǒu yī mǐ bā gāo 。",
   "vi": "Anh ấy cao đến một mét tám.",
   "q": "他[]一米八高。",
   "a": "有"
  }
 ],
 "refs": [
  {
   "note": "Thêm 面 sau từ chỉ hướng để nói về một phía. Cả 前面 và 后面 có thể đứng sau tên vật.",
   "zh": "学校后面有一家店。",
   "py": "xué xiào hòu miàn yǒu yī jiā diàn 。",
   "vi": "Phía sau trường có một cửa hàng.",
   "q": "学校后[]有一家店。",
   "a": "面"
  },
  {
   "note": "左 và 右 chỉ trái và phải. Khi chỉ vị trí dùng 左边, 右边. Khi chỉ hướng dùng 往左, 往右.",
   "zh": "出门往左走。",
   "py": "chū mén wǎng zuǒ zǒu 。",
   "vi": "Ra cửa rồi đi sang trái.",
   "q": "出门往[]走。",
   "a": "左"
  },
  {
   "note": "Lặp động từ để nói làm thử hoặc làm một lát. 看看, 看一看 đều nhẹ hơn 看. Đã làm thì dùng 看了看. Động từ hai âm như 休息 lặp cả cụm.",
   "zh": "请你看一看。",
   "py": "qǐng nǐ kàn yī kàn 。",
   "vi": "Bạn xem thử nhé.",
   "q": "请你看一[]。",
   "a": "看"
  },
  {
   "note": "可能 đứng trước vị ngữ để nói điều có khả năng xảy ra. 不可能 phủ nhận khả năng, 可能不 là có thể không.",
   "zh": "他今天可能不来。",
   "py": "tā jīn tiān kě néng bù lái 。",
   "vi": "Hôm nay có thể anh ấy không đến.",
   "q": "他今天[]不来。",
   "a": "可能"
  },
  {
   "note": "Từ ly hợp có phần động từ và tân ngữ. Khi đếm số lần, đặt số lần ở giữa hai phần như 游了两次泳. Nói 帮我一个忙 để nhờ giúp.",
   "zh": "请你帮我一个忙。",
   "py": "qǐng nǐ bāng wǒ yí gè máng 。",
   "vi": "Bạn giúp mình một việc nhé.",
   "q": "请你帮我一个[]。",
   "a": "忙"
  },
  {
   "note": "为什么 hỏi nguyên nhân. Giữ trật tự câu kể và đặt cụm này trước hành động, không thêm 吗.",
   "zh": "你为什么学中文？",
   "py": "nǐ wèi shén me xué zhōng wén ？",
   "vi": "Vì sao bạn học tiếng Trung?",
   "q": "你[]学中文？",
   "a": "为什么"
  },
  {
   "note": "自己 chỉ chính người đang được nói đến. Đặt sau chủ ngữ còn nhấn mạnh tự làm, không nhờ người khác.",
   "zh": "我自己做饭。",
   "py": "wǒ zì jǐ zuò fàn 。",
   "vi": "Mình tự nấu cơm.",
   "q": "我[]做饭。",
   "a": "自己"
  },
  {
   "note": "这么, 那么 chỉ mức độ. 这样, 那样 chỉ cách làm. 每 đi với lượng từ hoặc đơn vị như 每天 và thường đi cùng 都.",
   "zh": "我每天都跑步。",
   "py": "wǒ měi tiān dōu pǎo bù 。",
   "vi": "Ngày nào mình cũng chạy bộ.",
   "q": "我[]天都跑步。",
   "a": "每"
  },
  {
   "note": "Tính từ một âm có thể lặp AA, một số từ hai âm lặp AABB. Thường không thêm 很 trước dạng đã lặp.",
   "zh": "她高高兴兴地回家了。",
   "py": "tā gāo gāo xìng xìng dì huí jiā le 。",
   "vi": "Cô ấy vui vẻ về nhà.",
   "q": "她高高兴[]地回家了。",
   "a": "兴"
  },
  {
   "note": "万 bằng mười nghìn. 好多 là rất nhiều, còn số tròn chục cộng 多 chỉ nhiều hơn mốc đó nhưng chưa đến chục tiếp theo.",
   "zh": "这里有两万人。",
   "py": "zhè lǐ yǒu liǎng wàn rén 。",
   "vi": "Ở đây có hai mươi nghìn người.",
   "q": "这里有两[]人。",
   "a": "万"
  },
  {
   "note": "条 dùng cho vật dài, 位 gọi người lịch sự, 间 đếm phòng, 名 thường đếm người theo vai trò trong văn viết.",
   "zh": "我买了一条裤子。",
   "py": "wǒ mǎi le yī tiáo kù zi 。",
   "vi": "Mình mua một chiếc quần.",
   "q": "我买了一[]裤子。",
   "a": "条"
  },
  {
   "note": "包 vốn là gói, cũng có thể làm đơn vị đếm. Đặt sau số và trước vật được đóng gói.",
   "zh": "我买了两包茶。",
   "py": "wǒ mǎi le liǎng bāo chá 。",
   "vi": "Mình mua hai gói trà.",
   "q": "我买了两[]茶。",
   "a": "包"
  },
  {
   "note": "次 đếm số lần thực hiện hành động. Thường đặt sau động từ hoặc sau 了, 过.",
   "zh": "我去过三次。",
   "py": "wǒ qù guò sān cì 。",
   "vi": "Mình đã đi ba lần.",
   "q": "我去过三[]。",
   "a": "次"
  },
  {
   "note": "多 có thể hỏi mức độ hoặc biểu thị cảm thán. 好 trước tính từ có nghĩa rất. 最 biểu thị mức cao nhất trong nhóm.",
   "zh": "她跑得最快。",
   "py": "tā pǎo dé zuì kuài 。",
   "vi": "Cô ấy chạy nhanh nhất.",
   "q": "她跑得[]快。",
   "a": "最"
  },
  {
   "note": "一起 đặt trước động từ, diễn tả hai người trở lên cùng tham gia một việc.",
   "zh": "我们一起吃饭吧。",
   "py": "wǒ men yì qǐ chī fàn ba 。",
   "vi": "Mình ăn cùng nhau nhé.",
   "q": "我们[]吃饭吧。",
   "a": "一起"
  },
  {
   "note": "还 là vẫn, 已经 là đã, 有时候 là có lúc. 正 nhấn mạnh đang diễn ra, 快 hoặc 快要 đi cùng 了 để báo sắp xảy ra.",
   "zh": "他正在看书。",
   "py": "tā zhèng zài kàn shū 。",
   "vi": "Anh ấy đang đọc sách.",
   "q": "他[]在看书。",
   "a": "正"
  },
  {
   "note": "常 và 经常 đều chỉ tần suất thường xuyên. Đặt trước động từ, sau chủ ngữ.",
   "zh": "我经常坐地铁。",
   "py": "wǒ jīng cháng zuò dì tiě 。",
   "vi": "Mình thường đi tàu điện ngầm.",
   "q": "我[]坐地铁。",
   "a": "经常"
  },
  {
   "note": "别 đứng trước động từ để khuyên hoặc yêu cầu đừng làm gì. Không dùng 不 để thay thế trong lời can ngăn này.",
   "zh": "别说话。",
   "py": "bié shuō huà 。",
   "vi": "Đừng nói chuyện.",
   "q": "[]说话。",
   "a": "别"
  },
  {
   "note": "先…再… sắp thứ tự hai việc. 就 nhấn mạnh việc tiếp theo diễn ra ngay hoặc sớm.",
   "zh": "先洗手，再吃饭。",
   "py": "xiān xǐ shǒu ， zài chī fàn 。",
   "vi": "Rửa tay trước rồi mới ăn.",
   "q": "先洗手，[]吃饭。",
   "a": "再"
  },
  {
   "note": "都…了 nhấn mạnh đã tới một mốc, 就 có thể nhấn mạnh chỉ có vậy, 还是…吧 gợi ý phương án sau cân nhắc.",
   "zh": "我们还是打车吧。",
   "py": "wǒ men hái shì dǎ chē ba 。",
   "vi": "Hay là mình đi taxi đi.",
   "q": "我们[]打车吧。",
   "a": "还是"
  },
  {
   "note": "从 đặt trước mốc bắt đầu. Dùng cùng 到 để chỉ cả khoảng thời gian hay đoạn đường.",
   "zh": "我从九点工作到五点。",
   "py": "wǒ cóng jiǔ diǎn gōng zuò dào wǔ diǎn 。",
   "vi": "Mình làm từ chín giờ đến năm giờ.",
   "q": "我[]九点工作到五点。",
   "a": "从"
  },
  {
   "note": "往 chỉ hướng di chuyển, chưa khẳng định đã đến. Đặt 往 + hướng trước động từ.",
   "zh": "请往右走。",
   "py": "qǐng wǎng yòu zǒu 。",
   "vi": "Mời đi về bên phải.",
   "q": "请[]右走。",
   "a": "往"
  },
  {
   "note": "从 cũng chỉ nơi đi ra hoặc nơi đi qua, đứng trước địa điểm và hành động.",
   "zh": "我从北京来。",
   "py": "wǒ cóng běi jīng lái 。",
   "vi": "Mình từ Bắc Kinh đến.",
   "q": "我[]北京来。",
   "a": "从"
  },
  {
   "note": "给 + người đặt trước hành động để chỉ người nhận hoặc người được làm giúp.",
   "zh": "我给妈妈打电话。",
   "py": "wǒ gěi mā mā dǎ diàn huà 。",
   "vi": "Mình gọi điện cho mẹ.",
   "q": "我[]妈妈打电话。",
   "a": "给"
  },
  {
   "note": "Đưa đối tượng so sánh sau 比, đặt đặc điểm sau cả hai đối tượng. Không thêm 很 trực tiếp trước tính từ trong mẫu này.",
   "zh": "他比我高。",
   "py": "tā bǐ wǒ gāo 。",
   "vi": "Anh ấy cao hơn mình.",
   "q": "他[]我高。",
   "a": "比"
  },
  {
   "note": "跟 + người trước động từ nêu người cùng tham gia hoặc người mình nói chuyện với.",
   "zh": "我跟老师说了。",
   "py": "wǒ gēn lǎo shī shuō le 。",
   "vi": "Mình đã nói với thầy rồi.",
   "q": "我[]老师说了。",
   "a": "跟"
  },
  {
   "note": "因为 giới thiệu nguyên nhân. Khi lý do là một cụm danh từ, đặt nó ngay sau 因为.",
   "zh": "因为天气不好，我们没去。",
   "py": "yīn wèi tiān qì bù hǎo ， wǒ men méi qù 。",
   "vi": "Vì thời tiết xấu nên chúng mình không đi.",
   "q": "[]天气不好，我们没去。",
   "a": "因为"
  },
  {
   "note": "跟 có thể nối hai danh từ ngang hàng như 和. Dùng 都 để nói về cả hai.",
   "zh": "哥哥跟姐姐都在家。",
   "py": "gē gē gēn jiě jiě dōu zài jiā 。",
   "vi": "Anh trai và chị gái đều ở nhà.",
   "q": "哥哥[]姐姐都在家。",
   "a": "跟"
  },
  {
   "note": "但 hoặc 但是 chuyển ý. 那 nêu cách xử lý tiếp theo. 还是 nêu lựa chọn trong câu hỏi. 因为…所以… nối nguyên nhân với kết quả.",
   "zh": "我想去，但是没时间。",
   "py": "wǒ xiǎng qù ， dàn shì méi shí jiān 。",
   "vi": "Mình muốn đi nhưng không có thời gian.",
   "q": "我想去，[]没时间。",
   "a": "但是"
  },
  {
   "note": "地 đứng trước động từ để tả cách làm. 得 đứng sau động từ để dẫn phần nhận xét. So sánh 慢慢地走 với 走得很慢.",
   "zh": "她说得很快。",
   "py": "tā shuō dé hěn kuài 。",
   "vi": "Cô ấy nói rất nhanh.",
   "q": "她说[]很快。",
   "a": "得"
  },
  {
   "note": "过 đứng sau động từ để nói về trải nghiệm trước đây. Phủ định bằng 没 hoặc 没有, giữ 过.",
   "zh": "我没去过上海。",
   "py": "wǒ méi qù guò shàng hǎi 。",
   "vi": "Mình chưa từng đi Thượng Hải.",
   "q": "我没去[]上海。",
   "a": "过"
  },
  {
   "note": "着 đọc nhẹ zhe sau động từ để tả trạng thái vẫn còn. So sánh 门开了 là cửa đã mở và 门开着 là cửa đang mở.",
   "zh": "门开着。",
   "py": "mén kāi zhe 。",
   "vi": "Cửa đang mở.",
   "q": "门开[]。",
   "a": "着"
  },
  {
   "note": "呢 có thể hỏi tiếp, 吧 có thể đề nghị hoặc xin xác nhận, 的 có thể khẳng định chắc chắn, 啊 biểu lộ cảm xúc.",
   "zh": "我很好，你呢？",
   "py": "wǒ hěn hǎo ， nǐ ne ？",
   "vi": "Mình khoẻ, còn bạn?",
   "q": "我很好，你[]？",
   "a": "呢"
  },
  {
   "note": "Bổ ngữ đi sau động từ, cho biết kết quả, hướng hoặc mức độ. 听懂 có nghĩa nghe và hiểu, khác với chỉ 听.",
   "zh": "我听懂了。",
   "py": "wǒ tīng dǒng le 。",
   "vi": "Mình nghe hiểu rồi.",
   "q": "我听[]了。",
   "a": "懂"
  },
  {
   "note": "Khi đã rõ danh từ, dùng phần miêu tả + 的 thay cho cả vật hoặc người đó.",
   "zh": "我要红色的。",
   "py": "wǒ yào hóng sè de 。",
   "vi": "Mình muốn cái màu đỏ.",
   "q": "我要红色[]。",
   "a": "的"
  },
  {
   "note": "Cùng một chủ ngữ thực hiện nhiều hành động nối tiếp hoặc hành động sau nêu mục đích. Không cần dịch từ để.",
   "zh": "我去商店买水。",
   "py": "wǒ qù shāng diàn mǎi shuǐ 。",
   "vi": "Mình đến cửa hàng mua nước.",
   "q": "我[]商店买水。",
   "a": "去"
  },
  {
   "note": "Trong 请他来, 他 vừa là người được mời vừa là người thực hiện 来. Đặt người đó giữa hai động từ.",
   "zh": "我请他来。",
   "py": "wǒ qǐng tā lái 。",
   "vi": "Mình mời anh ấy đến.",
   "q": "我请[]来。",
   "a": "他"
  },
  {
   "note": "Cụm danh từ gọi tên người hoặc vật. Định ngữ thường đi trước danh từ trung tâm, ví dụ 我的书.",
   "zh": "这是我的书。",
   "py": "zhè shì wǒ de shū 。",
   "vi": "Đây là sách của mình.",
   "q": "这是我[]书。",
   "a": "的"
  },
  {
   "note": "Một động từ cùng tân ngữ có thể làm cả vị ngữ, như 看电影, 学中文. Đặt thời gian trước cụm hành động.",
   "zh": "我晚上看电影。",
   "py": "wǒ wǎn shàng kàn diàn yǐng 。",
   "vi": "Tối mình xem phim.",
   "q": "我晚上[]电影。",
   "a": "看"
  },
  {
   "note": "Cụm tính từ như 很好, 非常漂亮 có thể trực tiếp làm vị ngữ, thường không dùng 是 ở trước.",
   "zh": "她很忙。",
   "py": "tā hěn máng 。",
   "vi": "Cô ấy bận.",
   "q": "她[]忙。",
   "a": "很"
  },
  {
   "note": "什么的 đứng sau vài ví dụ, tương ứng với vân vân hoặc những thứ tương tự trong khẩu ngữ.",
   "zh": "我买了水果、面包什么的。",
   "py": "wǒ mǎi le shuǐ guǒ 、 miàn bāo shén me de 。",
   "vi": "Mình mua trái cây, bánh mì và vài thứ khác.",
   "q": "我买了水果、面包[]。",
   "a": "什么的"
  },
  {
   "note": "还是…吧 gợi ý phương án được xem là hợp lý hơn sau khi cân nhắc, khác với 还是 trong câu hỏi lựa chọn.",
   "zh": "太晚了，还是回家吧。",
   "py": "tài wǎn le ， hái shì huí jiā ba 。",
   "vi": "Muộn rồi, hay là về nhà đi.",
   "q": "太晚了，[]回家吧。",
   "a": "还是"
  },
  {
   "note": "快要, 要, 就要 kết hợp 了 để báo một việc sắp xảy ra. Với thời gian cụ thể thường dùng 就要.",
   "zh": "明天就要开学了。",
   "py": "míng tiān jiù yào kāi xué le 。",
   "vi": "Ngày mai là khai giảng rồi.",
   "q": "明天就要开学[]。",
   "a": "了"
  },
  {
   "note": "都…了 nhấn mạnh đã đến mức hoặc mốc này rồi, thường gợi sự bất ngờ hay sốt ruột.",
   "zh": "都十点了，你怎么还不睡？",
   "py": "dōu shí diǎn le ， nǐ zěn me hái bù shuì ？",
   "vi": "Đã mười giờ rồi, sao bạn còn chưa ngủ?",
   "q": "[]十点了，你怎么还不睡？",
   "a": "都"
  },
  {
   "note": "Đưa vật chịu tác động lên đầu nếu muốn nói về kết quả của nó. Có thể lược người làm khi đã rõ.",
   "zh": "饭做好了。",
   "py": "fàn zuò hǎo le 。",
   "vi": "Cơm nấu xong rồi.",
   "q": "饭做好[]。",
   "a": "了"
  },
  {
   "note": "Ngày, thứ, tuổi hoặc giá có thể đứng ngay sau chủ ngữ trong câu khẳng định ngắn, không bắt buộc có 是.",
   "zh": "今天星期三。",
   "py": "jīn tiān xīng qī sān 。",
   "vi": "Hôm nay là thứ Tư.",
   "q": "今天星期[]。",
   "a": "三"
  },
  {
   "note": "Đưa cả cụm mô tả lên trước danh từ, dùng 的 làm cầu nối. 我买的书 là quyển sách mình mua.",
   "zh": "这是我昨天买的书。",
   "py": "zhè shì wǒ zuó tiān mǎi de shū 。",
   "vi": "Đây là sách mình mua hôm qua.",
   "q": "这是我昨天买[]书。",
   "a": "的"
  },
  {
   "note": "完 chỉ làm xong, 到 chỉ đạt được, 懂 là hiểu. Bổ ngữ kết quả đứng sát động từ, trước 了.",
   "zh": "我写完了。",
   "py": "wǒ xiě wán le 。",
   "vi": "Mình đã viết xong.",
   "q": "我写[]了。",
   "a": "完"
  },
  {
   "note": "来 chỉ hướng về người nói hoặc điểm nhìn, 去 là ra xa. Xác định người nói ở đâu trước khi chọn.",
   "zh": "我在里面，请进来。",
   "py": "wǒ zài lǐ miàn ， qǐng jìn lái 。",
   "vi": "Mình ở bên trong, mời vào.",
   "q": "我在里面，请进[]。",
   "a": "来"
  },
  {
   "note": "上 lên, 下 xuống, 进 vào, 出 ra, 过 qua, 回 trở lại. Thêm sau động từ để nêu hướng.",
   "zh": "他走进教室。",
   "py": "tā zǒu jìn jiào shì 。",
   "vi": "Anh ấy bước vào lớp.",
   "q": "他走[]教室。",
   "a": "进"
  },
  {
   "note": "Ghép động từ, hướng di chuyển và 来 hoặc 去. Nếu có địa điểm thì đặt trước 来 hoặc 去.",
   "zh": "她跑进教室来了。",
   "py": "tā pǎo jìn jiào shì lái le 。",
   "vi": "Cô ấy chạy vào lớp về phía mình.",
   "q": "她跑进教室[]了。",
   "a": "来"
  },
  {
   "note": "Dùng động từ + 得 + nhận xét để nói hành động diễn ra thế nào. Khi hỏi thay nhận xét bằng 怎么样.",
   "zh": "他唱得很好。",
   "py": "tā chàng dé hěn hǎo 。",
   "vi": "Anh ấy hát hay.",
   "q": "他唱[]很好。",
   "a": "得"
  },
  {
   "note": "Khoảng thời gian đứng sau hành động. Khi có tân ngữ có thể lặp động từ, như 学中文学了两年.",
   "zh": "我等了两个小时。",
   "py": "wǒ děng le liǎng gè xiǎo shí 。",
   "vi": "Mình đã chờ hai tiếng.",
   "q": "我等了两[]小时。",
   "a": "个"
  },
  {
   "note": "Tính từ có thể đi với 了 và khoảng thời gian để nói một trạng thái kéo dài bao lâu.",
   "zh": "天冷了三天了。",
   "py": "tiān lěng le sān tiān le 。",
   "vi": "Trời lạnh ba ngày rồi.",
   "q": "天冷了三[]了。",
   "a": "天"
  },
  {
   "note": "Nêu chủ đề trước, sau đó là cụm chủ vị nhỏ nói về một bộ phận hay đặc điểm của chủ đề.",
   "zh": "他身体很好。",
   "py": "tā shēn tǐ hěn hǎo 。",
   "vi": "Anh ấy có sức khoẻ tốt.",
   "q": "他[]很好。",
   "a": "身体"
  },
  {
   "note": "Đặt 还是 giữa hai lựa chọn. Khi chờ người nghe chọn một phương án thì không thêm 吗.",
   "zh": "喝茶还是喝水？",
   "py": "hē chá hái shì hē shuǐ ？",
   "vi": "Uống trà hay nước?",
   "q": "喝茶[]喝水？",
   "a": "还是"
  },
  {
   "note": "Dùng 别 + hành động + 了 để nhắc dừng việc đang làm, giọng có thể nhẹ hơn khi thêm lời giải thích.",
   "zh": "别看了，休息一下吧。",
   "py": "bié kàn le ， xiū xī yī xià ba 。",
   "vi": "Đừng xem nữa, nghỉ một lát đi.",
   "q": "[]看了，休息一下吧。",
   "a": "别"
  },
  {
   "note": "Dùng 是…的 để mô tả đặc điểm hay phân loại, ví dụ nói về màu của một vật đã biết.",
   "zh": "我的书包是红色的。",
   "py": "wǒ de shū bāo shì hóng sè de 。",
   "vi": "Cặp của mình màu đỏ.",
   "q": "我的书包是红色[]。",
   "a": "的"
  },
  {
   "note": "有 + số lượng diễn tả đã đạt đến mức nào, thường dùng trong câu ước lượng tuổi, chiều cao, khoảng cách.",
   "zh": "他有一米八高。",
   "py": "tā yǒu yī mǐ bā gāo 。",
   "vi": "Anh ấy cao đến một mét tám.",
   "q": "他[]一米八高。",
   "a": "有"
  },
  {
   "note": "Đặt nơi chốn trước 有 + người hoặc vật để giới thiệu sự hiện diện. Muốn nói vị trí của vật đã biết thì dùng 在.",
   "zh": "桌子上有一本书。",
   "py": "zhuō zi shàng yǒu yī běn shū 。",
   "vi": "Trên bàn có một cuốn sách.",
   "q": "桌子上[]一本书。",
   "a": "有"
  },
  {
   "note": "A 比 B + tính từ nghĩa là A hơn B về đặc điểm ấy. Muốn nhấn mạnh hơn nữa có thể thêm 更 trước tính từ.",
   "zh": "今天比昨天冷。",
   "py": "jīn tiān bǐ zuó tiān lěng 。",
   "vi": "Hôm nay lạnh hơn hôm qua.",
   "q": "今天[]昨天冷。",
   "a": "比"
  },
  {
   "note": "Đặt phần chênh lệch sau tính từ, như 高两厘米, 大三岁. 多了 và 得多 diễn tả hơn nhiều.",
   "zh": "他比我大两岁。",
   "py": "tā bǐ wǒ dà liǎng suì 。",
   "vi": "Anh ấy hơn mình hai tuổi.",
   "q": "他比我大两[]。",
   "a": "岁"
  },
  {
   "note": "跟…一样 là bằng nhau. 没有…那么… diễn tả kém hơn, khác với 不比 là không hơn.",
   "zh": "我跟她一样高。",
   "py": "wǒ gēn tā yī yàng gāo 。",
   "vi": "Mình cao bằng cô ấy.",
   "q": "我跟她一[]高。",
   "a": "样"
  },
  {
   "note": "Có thể đặt 比 ở trước động từ hoặc sau 得. 我比他跑得快 và 我跑得比他快 cùng nghĩa.",
   "zh": "我跑得比他快。",
   "py": "wǒ pǎo dé bǐ tā kuài 。",
   "vi": "Mình chạy nhanh hơn anh ấy.",
   "q": "我跑得[]他快。",
   "a": "比"
  },
  {
   "note": "Với sự việc đã xảy ra, dùng 是…的 để làm nổi bật khi nào, ở đâu, bằng cách nào hoặc ai làm.",
   "zh": "我是昨天来的。",
   "py": "wǒ shì zuó tiān lái de 。",
   "vi": "Mình đến vào hôm qua.",
   "q": "我是昨天来[]。",
   "a": "的"
  },
  {
   "note": "请 mang sắc thái mời hoặc nhờ, 让 và 叫 thường mang nghĩa bảo hoặc yêu cầu. Theo sau là người rồi hành động.",
   "zh": "老师让我们读课文。",
   "py": "lǎo shī ràng wǒ men dú kè wén 。",
   "vi": "Thầy bảo chúng mình đọc bài khoá.",
   "q": "老师[]我们读课文。",
   "a": "让"
  },
  {
   "note": "Khi 给 là động từ trao, đặt người nhận trước vật được cho. Không lặp lại 给.",
   "zh": "她给我一本书。",
   "py": "tā gěi wǒ yī běn shū 。",
   "vi": "Cô ấy cho mình một cuốn sách.",
   "q": "她[]我一本书。",
   "a": "给"
  },
  {
   "note": "Khi hai phương án đều là mệnh đề, dùng 还是 để nối và có thể thêm 是 trước phương án đầu.",
   "zh": "你来我家，还是我去你家？",
   "py": "nǐ lái wǒ jiā ， hái shì wǒ qù nǐ jiā ？",
   "vi": "Bạn đến nhà mình hay mình đến nhà bạn?",
   "q": "你来我家，[]我去你家？",
   "a": "还是"
  },
  {
   "note": "虽然 nêu điều kiện bất lợi hoặc nền. 但是 mở ra kết quả khác dự đoán. Trong tiếng Trung dùng cả hai rất tự nhiên.",
   "zh": "虽然很累，但是他很高兴。",
   "py": "suī rán hěn lèi ， dàn shì tā hěn gāo xìng 。",
   "vi": "Dù rất mệt nhưng anh ấy vui.",
   "q": "虽然很累，[]他很高兴。",
   "a": "但是"
  },
  {
   "note": "因为 mở đầu nguyên nhân, 所以 giới thiệu kết quả. Có thể lược một vế nối nếu quan hệ đã rõ.",
   "zh": "因为下雨，所以我没去。",
   "py": "yīn wèi xià yǔ ， suǒ yǐ wǒ méi qù 。",
   "vi": "Vì mưa nên mình đã không đi.",
   "q": "因为下雨，[]我没去。",
   "a": "所以"
  },
  {
   "note": "一…就… diễn tả hai việc xảy ra sát nhau. Nếu hai người khác nhau, nêu chủ ngữ thứ hai trước 就.",
   "zh": "我一回家就睡觉。",
   "py": "wǒ yī huí jiā jiù shuì jiào 。",
   "vi": "Vừa về đến nhà mình đã đi ngủ.",
   "q": "我一回家[]睡觉。",
   "a": "就"
  },
  {
   "note": "V + 着 tả cách đồ vật được đặt hoặc tư thế ai đó đang giữ, không nhấn vào thay đổi trạng thái.",
   "zh": "墙上挂着一幅画。",
   "py": "qiáng shàng guà zhe yī fú huà 。",
   "vi": "Trên tường có treo một bức tranh.",
   "q": "墙上挂[]一幅画。",
   "a": "着"
  },
  {
   "note": "Trong V1 着 V2, hành động đầu làm nền hay cách thức cho hành động chính phía sau.",
   "zh": "她笑着说。",
   "py": "tā xiào zhe shuō 。",
   "vi": "Cô ấy vừa cười vừa nói.",
   "q": "她笑[]说。",
   "a": "着"
  },
  {
   "note": "Hỏi về trải nghiệm bằng V + 过 + 吗 hoặc V + 过 + 没有. Đáp chưa từng bằng 没 + V + 过.",
   "zh": "你吃过烤鸭吗？",
   "py": "nǐ chī guò kǎo yā ma ？",
   "vi": "Bạn đã từng ăn vịt quay chưa?",
   "q": "你吃[]烤鸭吗？",
   "a": "过"
  },
  {
   "note": "第 đứng trước số để chỉ thứ tự. Có danh từ thì thường cần lượng từ như 第一次, 第二个学生.",
   "zh": "这是我第一次来。",
   "py": "zhè shì wǒ dì yī cì lái 。",
   "vi": "Đây là lần đầu mình đến.",
   "q": "这是我[]一次来。",
   "a": "第"
  },
  {
   "note": "几 đứng trước lượng từ có thể chỉ một số ít chưa xác định khi câu không mang ý hỏi.",
   "zh": "我买了几本书。",
   "py": "wǒ mǎi le jǐ běn shū 。",
   "vi": "Mình mua vài cuốn sách.",
   "q": "我买了[]本书。",
   "a": "几"
  },
  {
   "note": "Với số tròn chục, tròn trăm, dùng 多 trước lượng từ. 二十多个人 nghĩa là hơn hai mươi và chưa tới ba mươi người.",
   "zh": "班里有二十多个学生。",
   "py": "bān lǐ yǒu èr shí duō gè xué shēng 。",
   "vi": "Lớp có hơn hai mươi học sinh.",
   "q": "班里有二十[]个学生。",
   "a": "多"
  },
  {
   "note": "Nếu đơn vị có thể chia nhỏ, đặt 多 sau đơn vị để nói lẻ thêm một phần. 一个多小时 nằm giữa một và hai giờ.",
   "zh": "我等了一个多小时。",
   "py": "wǒ děng le yí gè duō xiǎo shí 。",
   "vi": "Mình đợi hơn một tiếng.",
   "q": "我等了一个[]小时。",
   "a": "多"
  }
 ],
 "read": [
  {
   "q": "Ai đến đón hai bạn?",
   "a": "王一雪",
   "options": [
    "安妮",
    "王老师本人",
    "王一雪"
   ],
   "why": "Chị của cô giáo, 王一雪."
  },
  {
   "q": "Hai bạn muốn quay lại trường để làm gì?",
   "a": "看电影",
   "options": [
    "去医院",
    "买烤鸭",
    "看电影"
   ],
   "why": "Xem phim. Vé ở trường không đắt."
  },
  {
   "q": "Vì sao Lưu Minh phải quay lại làm việc?",
   "a": "医院打电话让他回去",
   "options": [
    "医院打电话让他回去",
    "朋友请他吃饭",
    "孩子想回家"
   ],
   "why": "Sau khi anh đưa con đi học về, bệnh viện gọi anh trở lại."
  },
  {
   "q": "Vì sao mẹ bảo con thử quần đỏ?",
   "a": "女儿没穿过红裤子",
   "options": [
    "只卖红色的",
    "白色的太贵",
    "女儿没穿过红裤子"
   ],
   "why": "Vì con chưa từng mặc quần màu đỏ."
  },
  {
   "q": "Vì sao hai bạn đi bộ về khách sạn?",
   "a": "吃得太多了",
   "options": [
    "找不到车站",
    "酒店没有车",
    "吃得太多了"
   ],
   "why": "Họ ăn quá nhiều nên quyết định đi bộ sau bữa ăn."
  },
  {
   "q": "Ăn tối xong cả nhà làm gì?",
   "a": "看电影",
   "options": [
    "去买书",
    "踢足球",
    "看电影"
   ],
   "why": "Cả nhà đi xem phim rồi về nhà, các con đi ngủ sớm."
  },
  {
   "q": "Từ bao giờ Thiên Trung tập thể thao cùng bố?",
   "a": "上小学时",
   "options": [
    "上小学时",
    "上大学后",
    "去年"
   ],
   "why": "Từ khi bắt đầu học tiểu học."
  },
  {
   "q": "Người chồng tặng vợ món quà nào?",
   "a": "手表",
   "options": [
    "花",
    "手表",
    "书包"
   ],
   "why": "Một chiếc đồng hồ đeo tay rất đẹp."
  },
  {
   "q": "Hai người có mua được quần áo ưng ý không?",
   "a": "没有",
   "options": [
    "没去商场",
    "买到了",
    "没有"
   ],
   "why": "Không. Rời cửa hàng, họ ghé quán cà phê rồi đi bộ về."
  },
  {
   "q": "Vì sao cô bé cảm thấy bố mẹ còn bận hơn hai chị em?",
   "a": "爸爸帮弟弟准备东西，妈妈帮姐姐复习",
   "options": [
    "爸爸妈妈都要考试",
    "他们在搬家",
    "爸爸帮弟弟准备东西，妈妈帮姐姐复习"
   ],
   "why": "Bố giúp em chuẩn bị đồ đi học, mẹ nhắc chị ôn bài và xem lại câu sai."
  },
  {
   "q": "Ai đưa Gia Nguyệt đi bệnh viện, ai đến thăm?",
   "a": "王老师送她去，李文来看她",
   "options": [
    "安妮送她去，王老师来看她",
    "王老师送她去，李文来看她",
    "她自己去，没有人来"
   ],
   "why": "Cô Vương đưa bạn ấy đi. Lý Văn đến thăm sau khi bạn ấy về."
  },
  {
   "q": "Vì sao Gia Nguyệt vẫn vui dù chạy chậm hơn?",
   "a": "李文会等她",
   "options": [
    "李文会等她",
    "她不用跑步",
    "她跑得比李文快"
   ],
   "why": "Lý Văn chạy nhanh hơn nhưng sẽ đợi cô ấy."
  },
  {
   "q": "Annie tặng gì cho Gia Nguyệt và cả lớp tặng gì cho cô?",
   "a": "本子和花",
   "options": [
    "机票和手表",
    "画笔和蛋糕",
    "本子和花"
   ],
   "why": "Annie tặng vở mới. Cả lớp tặng hoa cho cô Vương."
  },
  {
   "q": "Ai giới thiệu để hai người quen nhau?",
   "a": "一飞的姐姐",
   "options": [
    "杨同乐的弟弟",
    "男朋友的同学",
    "一飞的姐姐"
   ],
   "why": "Chị gái của Nhất Phi, đồng nghiệp của Dương Đồng Lạc."
  },
  {
   "q": "Hai bạn có điểm gì chung trong lịch bay?",
   "a": "星期五飞到北京",
   "options": [
    "星期五飞到北京",
    "都是第一次坐飞机",
    "在同一家公司工作"
   ],
   "why": "Cả hai đều bay vào thứ Sáu và cùng đến Bắc Kinh."
  }
 ],
 "exam": [
  {
   "title": "Ghép câu với tình huống",
   "items": [
    {
     "q": "这家饭馆的鱼很好吃。",
     "a": "🐟 Món cá ngon",
     "py": "zhè jiā fàn guǎn de yú hěn hǎo chī 。",
     "options": [
      "🤒 Bị ốm",
      "🐟 Món cá ngon",
      "🏫 Lớp học trống",
      "🚇 Đi tàu điện",
      "⌚ Đồng hồ mới"
     ]
    },
    {
     "q": "教室里没有人，进去学习吧。",
     "a": "🏫 Lớp học trống",
     "py": "jiào shì lǐ méi yǒu rén ， jìn qù xué xí ba 。",
     "options": [
      "🤒 Bị ốm",
      "🐟 Món cá ngon",
      "🏫 Lớp học trống",
      "🚇 Đi tàu điện",
      "⌚ Đồng hồ mới"
     ]
    },
    {
     "q": "坐地铁快一些。",
     "a": "🚇 Đi tàu điện",
     "py": "zuò dì tiě kuài yī xiē 。",
     "options": [
      "🤒 Bị ốm",
      "🐟 Món cá ngon",
      "🏫 Lớp học trống",
      "🚇 Đi tàu điện",
      "⌚ Đồng hồ mới"
     ]
    },
    {
     "q": "这是我新买的手表。",
     "a": "⌚ Đồng hồ mới",
     "py": "zhè shì wǒ xīn mǎi de shǒu biǎo 。",
     "options": [
      "🤒 Bị ốm",
      "🐟 Món cá ngon",
      "🏫 Lớp học trống",
      "🚇 Đi tàu điện",
      "⌚ Đồng hồ mới"
     ]
    },
    {
     "q": "我不舒服，今天没上学。",
     "a": "🤒 Bị ốm",
     "py": "wǒ bù shū fú ， jīn tiān méi shàng xué 。",
     "options": [
      "🤒 Bị ốm",
      "🐟 Món cá ngon",
      "🏫 Lớp học trống",
      "🚇 Đi tàu điện",
      "⌚ Đồng hồ mới"
     ]
    }
   ],
   "bank": [],
   "start": 26,
   "src": "w165"
  },
  {
   "title": "Điền từ",
   "items": [
    {
     "q": "你手里[]的是什么？",
     "a": "拿",
     "py": "nǐ shǒu lǐ ná de shì shén me ？"
    },
    {
     "q": "弟弟十六岁，正在上[]。",
     "a": "高中",
     "py": "dì di shí liù suì ， zhèng zài shàng gāo zhōng 。"
    },
    {
     "q": "请[]我这个字的意思。",
     "a": "告诉",
     "py": "qǐng gào sù wǒ zhè ge zì de yì si 。"
    },
    {
     "q": "这道题你做了多[]时间？",
     "a": "长",
     "py": "zhè dào tí nǐ zuò le duō zhǎng shí jiān ？"
    },
    {
     "q": "昨天那个男人是你[]吗？",
     "a": "丈夫",
     "py": "zuó tiān nà ge nán rén shì nǐ zhàng fū ma ？"
    }
   ],
   "bank": [
    "高中",
    "告诉",
    "丈夫",
    "拿",
    "长"
   ],
   "start": 31,
   "src": "w166"
  },
  {
   "title": "Nối lời thoại",
   "items": [
    {
     "q": "洗手间在哪儿？",
     "a": "出门往左走就能看到。",
     "py": "xǐ shǒu jiān zài nǎ ér ？",
     "options": [
      "回来，我只回去过年。",
      "我也错了，问老师吧。",
      "昨天过生日，朋友送的。",
      "这几天没好看的，还是别去了。",
      "出门往左走就能看到。"
     ]
    },
    {
     "q": "晚上看电影吧。",
     "a": "这几天没好看的，还是别去了。",
     "py": "wǎn shàng kàn diàn yǐng ba 。",
     "options": [
      "回来，我只回去过年。",
      "我也错了，问老师吧。",
      "昨天过生日，朋友送的。",
      "这几天没好看的，还是别去了。",
      "出门往左走就能看到。"
     ]
    },
    {
     "q": "这道题怎么做？",
     "a": "我也错了，问老师吧。",
     "py": "zhè dào tí zěn me zuò ？",
     "options": [
      "回来，我只回去过年。",
      "我也错了，问老师吧。",
      "昨天过生日，朋友送的。",
      "这几天没好看的，还是别去了。",
      "出门往左走就能看到。"
     ]
    },
    {
     "q": "包真漂亮，新买的吗？",
     "a": "昨天过生日，朋友送的。",
     "py": "bāo zhēn piào liàng ， xīn mǎi de ma ？",
     "options": [
      "回来，我只回去过年。",
      "我也错了，问老师吧。",
      "昨天过生日，朋友送的。",
      "这几天没好看的，还是别去了。",
      "出门往左走就能看到。"
     ]
    },
    {
     "q": "你回国后还回来吗？",
     "a": "回来，我只回去过年。",
     "py": "nǐ huí guó hòu hái huí lái ma ？",
     "options": [
      "回来，我只回去过年。",
      "我也错了，问老师吧。",
      "昨天过生日，朋友送的。",
      "这几天没好看的，还是别去了。",
      "出门往左走就能看到。"
     ]
    }
   ],
   "bank": [],
   "start": 36,
   "src": "w167"
  },
  {
   "title": "Nối lời thoại",
   "items": [
    {
     "q": "爷爷奶奶呢？",
     "a": "爷爷买菜去了，奶奶在做饭。",
     "py": "yé yé nǎi nǎi ne ？",
     "options": [
      "因为我最喜欢这个颜色。",
      "不错，可家里好像有一件。",
      "爷爷买菜去了，奶奶在做饭。",
      "还有一个多星期。",
      "女生多一些。"
     ]
    },
    {
     "q": "什么时候开学？",
     "a": "还有一个多星期。",
     "py": "shén me shí hòu kāi xué ？",
     "options": [
      "因为我最喜欢这个颜色。",
      "不错，可家里好像有一件。",
      "爷爷买菜去了，奶奶在做饭。",
      "还有一个多星期。",
      "女生多一些。"
     ]
    },
    {
     "q": "怎么买绿色的？",
     "a": "因为我最喜欢这个颜色。",
     "py": "zěn me mǎi lǜ sè de ？",
     "options": [
      "因为我最喜欢这个颜色。",
      "不错，可家里好像有一件。",
      "爷爷买菜去了，奶奶在做饭。",
      "还有一个多星期。",
      "女生多一些。"
     ]
    },
    {
     "q": "这件衣服怎么样？",
     "a": "不错，可家里好像有一件。",
     "py": "zhè jiàn yī fú zěn me yàng ？",
     "options": [
      "因为我最喜欢这个颜色。",
      "不错，可家里好像有一件。",
      "爷爷买菜去了，奶奶在做饭。",
      "还有一个多星期。",
      "女生多一些。"
     ]
    },
    {
     "q": "班里男生多还是女生多？",
     "a": "女生多一些。",
     "py": "bān lǐ nán shēng duō hái shì nǚ shēng duō ？",
     "options": [
      "因为我最喜欢这个颜色。",
      "不错，可家里好像有一件。",
      "爷爷买菜去了，奶奶在做饭。",
      "还有一个多星期。",
      "女生多一些。"
     ]
    }
   ],
   "bank": [],
   "start": 41,
   "src": "w168"
  },
  {
   "title": "Đọc hiểu",
   "items": [
    {
     "q": "虽然左边的花贵，但很好看，就买左边的。为什么选左边？",
     "a": "很好看",
     "py": "suī rán zuǒ biān de huā guì ， dàn hěn hǎo kàn ， jiù mǎi zuǒ biān de 。 wèi shén me xuǎn zuǒ biān ？",
     "options": [
      "很好看",
      "便宜",
      "颜色多"
     ]
    },
    {
     "q": "每次踢完球我都很高兴。踢球让我觉得怎么样？",
     "a": "快乐",
     "py": "měi cì tī wán qiú wǒ dōu hěn gāo xìng 。 tī qiú ràng wǒ jué de zěn me yàng ？",
     "options": [
      "累",
      "没意思",
      "快乐"
     ]
    },
    {
     "q": "书包在桌子下，奶茶在桌子上。奶茶在哪儿？",
     "a": "桌子上",
     "py": "shū bāo zài zhuō zi xià ， nǎi chá zài zhuō zi shàng 。 nǎi chá zài nǎ ér ？",
     "options": [
      "桌子上",
      "书包里",
      "桌子下"
     ]
    }
   ],
   "bank": [],
   "start": 46,
   "src": "w169"
  },
  {
   "title": "Đọc hiểu",
   "items": [
    {
     "q": "最近我常头疼，医生让我多休息。医生让我做什么？",
     "a": "休息",
     "py": "zuì jìn wǒ cháng tóu téng ， yī shēng ràng wǒ duō xiū xī 。 yī shēng ràng wǒ zuò shén me ？",
     "options": [
      "工作",
      "休息",
      "运动"
     ]
    },
    {
     "q": "今天鱼卖完了，买了菜和水果，明天再去买鱼。明天买什么？",
     "a": "鱼",
     "py": "jīn tiān yú mài wán le ， mǎi le cài hé shuǐ guǒ ， míng tiān zài qù mǎi yú 。 míng tiān mǎi shén me ？",
     "options": [
      "鱼",
      "菜",
      "水果"
     ]
    }
   ],
   "bank": [],
   "start": 49,
   "src": "w170"
  },
  {
   "title": "Chọn chữ theo pinyin",
   "items": [
    {
     "q": "我到(xué)[]校门口了。",
     "a": "学",
     "py": "wǒ dào xué xiào mén kǒu le 。"
    },
    {
     "q": "他考了第一(míng)[]。",
     "a": "名",
     "py": "tā kǎo le dì yì míng 。"
    },
    {
     "q": "电影院(hòu)[]面有超市。",
     "a": "后",
     "py": "diàn yǐng yuàn hòu miàn yǒu chāo shì 。"
    },
    {
     "q": "您(kě)[]能没见过我。",
     "a": "可",
     "py": "nín kě néng méi jiàn guò wǒ 。"
    },
    {
     "q": "你(wèi)[]什么还不去机场？",
     "a": "为",
     "py": "nǐ wèi shén me hái bù qù jī chǎng ？"
    }
   ],
   "bank": [
    "学",
    "可",
    "后",
    "为",
    "名"
   ],
   "start": 56,
   "src": "w174x145x600"
  }
 ]
};
