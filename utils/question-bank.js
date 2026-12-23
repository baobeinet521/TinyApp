/**
 * 上海小学一年级语数英闯关题库
 * 依据牛津上海版英语（1A/1B）与沪教版语文、数学一年级全册常见考点编写。
 * 每科 5 关（每关 5–6 题）+ 1 个终极快问快答题库（15 题）。
 * 标准版：3 个选项，每题答错可重试一次；所有题目均带解析。
 */

var SUBJECTS = [
    {
        id: 'english',
        name: '英语',
        icon: '🔤',
        tagline: '牛津上海版 · 一年级全册',
        color: '#f26d7d',
        soft: '#fff0f2',
        levels: [
            {
                name: '词汇小达人',
                icon: '🍎',
                unit: '1A/1B · 核心词汇',
                intro: '颜色、动物、数字和家人，一起来认一认单词吧！',
                passage: null,
                questions: [
                    {
                        q: '选出不同类的单词：',
                        options: ['red', 'blue', 'cat'],
                        answer: 2,
                        explain: 'red（红色）和 blue（蓝色）都是颜色，cat（猫）是动物，所以 cat 不同类。'
                    },
                    {
                        q: '“苹果”的英文是哪一个？',
                        options: ['banana', 'apple', 'orange'],
                        answer: 1,
                        explain: 'apple 是苹果；banana 是香蕉，orange 是橙子，虽然都是水果但不是苹果。'
                    },
                    {
                        q: '表示数字 5 的单词是？',
                        options: ['four', 'five', 'nine'],
                        answer: 1,
                        explain: 'five 表示 5；four 是 4，nine 是 9，注意不要把 four 和 five 混淆。'
                    },
                    {
                        q: '单词 dog 表示哪种动物？',
                        options: ['狗', '猫', '鸟'],
                        answer: 0,
                        explain: 'dog 是小狗；猫是 cat，鸟是 bird，三个词要分清。'
                    },
                    {
                        q: '选出不同类的单词：',
                        options: ['pencil', 'father', 'mother'],
                        answer: 0,
                        explain: 'father（爸爸）和 mother（妈妈）都是家庭成员，pencil（铅笔）是文具。'
                    },
                    {
                        q: '“黄色”的英文是？',
                        options: ['green', 'purple', 'yellow'],
                        answer: 2,
                        explain: 'yellow 是黄色；green 是绿色，purple 是紫色，都是别的颜色。'
                    }
                ]
            },
            {
                name: '句型小能手',
                icon: '💬',
                unit: '1A/1B · 核心句型',
                intro: '会问会答才是真本领，选出最合适的句子！',
                passage: null,
                questions: [
                    {
                        q: '— Hello, I\'m Alice.  — ____',
                        options: ['Good night.', 'Hi, I\'m Ben.', 'It\'s a cat.'],
                        answer: 1,
                        explain: '见面打招呼并自我介绍，用 Hi, I\'m...；Good night 是晚安，It\'s a cat 是回答“这是什么”。'
                    },
                    {
                        q: '— What colour is it?  — ____',
                        options: ['It\'s red.', 'It\'s a book.', 'I\'m fine.'],
                        answer: 0,
                        explain: 'What colour 问颜色，要用颜色词回答：It\'s red.；It\'s a book 答的是物品，I\'m fine 答的是身体状况。'
                    },
                    {
                        q: '— How many apples?  — ____',
                        options: ['It\'s red.', 'Three apples.', 'Yes, please.'],
                        answer: 1,
                        explain: 'How many 问数量，要回答数字加名词：Three apples.；其余选项答非所问。'
                    },
                    {
                        q: '— What\'s this?  — ____',
                        options: ['I\'m six.', 'Good morning.', 'It\'s a rabbit.'],
                        answer: 2,
                        explain: 'What\'s this 问“这是什么”，用 It\'s a/an... 回答；I\'m six 说年龄，Good morning 是问候。'
                    },
                    {
                        q: '— How are you?  — ____',
                        options: ['I\'m fine, thank you.', 'It\'s blue.', 'Two.'],
                        answer: 0,
                        explain: 'How are you 问“你好吗”，常用 I\'m fine, thank you. 回答；颜色和数字都不是应答。'
                    },
                    {
                        q: '— Do you like bananas?  — ____',
                        options: ['It\'s a banana.', 'I\'m five.', 'Yes, I do.'],
                        answer: 2,
                        explain: 'Do you like... 的一般疑问句用 Yes, I do. / No, I don\'t. 回答；另两项没有回答喜不喜欢。'
                    }
                ]
            },
            {
                name: '语法小关卡',
                icon: '🔤',
                unit: '1A/1B · a/an、be 动词、复数、can',
                intro: '小小的词形变化藏着大规则，仔细读一读！',
                passage: null,
                questions: [
                    {
                        q: '选出正确的一项：____ apple',
                        options: ['a', 'an', '不填'],
                        answer: 1,
                        explain: 'apple 读音以元音音素开头，前面要用 an；a 用在辅音音素开头的词前，如 a book。'
                    },
                    {
                        q: 'I ____ a boy.',
                        options: ['am', 'is', 'are'],
                        answer: 0,
                        explain: '主语 I 后面固定用 am；is 配 he/she/it，are 配 you/we/they。'
                    },
                    {
                        q: 'two ____',
                        options: ['cat', 'cats', 'a cat'],
                        answer: 1,
                        explain: 'two 表示两只，可数名词要用复数 cats；cat 是单数，a cat 只能表示一只。'
                    },
                    {
                        q: 'I can ____ a bicycle.',
                        options: ['rides', 'riding', 'ride'],
                        answer: 2,
                        explain: '情态动词 can 后面必须接动词原形 ride；rides（三单）和 riding（现在分词）都不能直接跟在 can 后。'
                    },
                    {
                        q: 'This ____ my father.',
                        options: ['am', 'are', 'is'],
                        answer: 2,
                        explain: 'This（这个）看作单数第三人称，用 is；am 只配 I，are 用于复数或 you。'
                    },
                    {
                        q: '____ you like milk?',
                        options: ['Do', 'Are', 'Is'],
                        answer: 0,
                        explain: 'like 是实义动词，一般疑问句要借助动词 Do；Are/Is 不能直接和动词原形 like 搭配。'
                    }
                ]
            },
            {
                name: '情景交际关',
                icon: '🌈',
                unit: '1A/1B · 真实情景应答',
                intro: '在不同场合说合适的话，你就是礼貌小达人！',
                passage: null,
                questions: [
                    {
                        q: '早上到学校见到老师，你应该说：',
                        options: ['Good morning, Miss Fang.', 'Good night.', 'Goodbye.'],
                        answer: 0,
                        explain: '早上问候用 Good morning；Good night 是睡前道晚安，Goodbye 是告别。'
                    },
                    {
                        q: '同学帮你捡起橡皮，你应该说：',
                        options: ['Sorry.', 'Thank you.', 'Hello.'],
                        answer: 1,
                        explain: '受到帮助要道谢：Thank you.；Sorry 是道歉，Hello 是打招呼。'
                    },
                    {
                        q: '不小心撞到了同学，你应该说：',
                        options: ['Sorry.', 'Thank you.', 'Goodbye.'],
                        answer: 0,
                        explain: '做错事或打扰别人用 Sorry 道歉；Thank you 表示感谢，不合情景。'
                    },
                    {
                        q: '别人问 What\'s your name?，你回答：',
                        options: ['I\'m fine.', 'It\'s a cat.', 'I\'m Kitty.'],
                        answer: 2,
                        explain: '问名字要报姓名：I\'m Kitty.；I\'m fine 回答“你好吗”，It\'s a cat 回答“这是什么”。'
                    },
                    {
                        q: '妈妈问 Do you like apples?，你不喜欢，怎么回答？',
                        options: ['No, I don\'t.', 'Yes, I do.', 'It\'s an apple.'],
                        answer: 0,
                        explain: '否定回答用 No, I don\'t.；Yes, I do. 表示喜欢，It\'s an apple 只是说物品是什么。'
                    },
                    {
                        q: '放学和朋友分别时，你说：',
                        options: ['Good morning!', 'How are you?', 'Goodbye!'],
                        answer: 2,
                        explain: '分别时说 Goodbye / Bye；Good morning 是早上问候，How are you 是询问近况。'
                    }
                ]
            },
            {
                name: '阅读小读者',
                icon: '📖',
                unit: '短文阅读 · 细节与推理',
                intro: '读一个小故事，找找藏在句子里的小线索！',
                passage: 'Hello! I am Kitty. I am six years old. Today is a sunny day. I go to the park with my mother. I see a red flower and a yellow flower. I see a small dog, too. The dog can run fast. I like bananas and milk. My mother likes apples. We play with a ball. The ball is blue. We are happy in the park.',
                questions: [
                    {
                        q: 'How old is Kitty?',
                        options: ['Five.', 'Six.', 'Seven.'],
                        answer: 1,
                        explain: '文中 I am six years old 说明 Kitty 六岁；Five（5）和 Seven（7）是干扰数字。'
                    },
                    {
                        q: 'What colour is the ball?',
                        options: ['Blue.', 'Red.', 'Yellow.'],
                        answer: 0,
                        explain: '文中 The ball is blue.；red 和 yellow 是花朵的颜色，不能看到原词就选。'
                    },
                    {
                        q: 'What does Kitty like?',
                        options: ['Apples.', 'Bananas and milk.', 'Dogs.'],
                        answer: 1,
                        explain: '文中 I like bananas and milk.；apples 是妈妈喜欢的，属于张冠李戴的干扰项。'
                    },
                    {
                        q: '推理题：Why can we know Kitty is happy?',
                        options: ['She is at school.', 'She has no friends.', 'She plays with her mother in the park.'],
                        answer: 2,
                        explain: '文中写她和妈妈去公园、一起玩球，最后说 We are happy，可推出和妈妈一起玩让她开心；另两项文中没有依据。'
                    },
                    {
                        q: 'Who can run fast?',
                        options: ['The small dog.', 'Kitty.', 'Kitty\'s mother.'],
                        answer: 0,
                        explain: '文中 The dog can run fast.（这只小狗能跑得快），主语是小狗，不是 Kitty 或妈妈。'
                    }
                ]
            }
        ],
        finalPool: [
            { q: '“红色”的英文是？', options: ['blue', 'red', 'green'], answer: 1, explain: 'red 是红色；blue 是蓝色，green 是绿色。' },
            { q: '选出不同类：', options: ['book', 'dog', 'pen'], answer: 1, explain: 'book 和 pen 都是文具，dog 是动物。' },
            { q: 'three 是数字几？', options: ['2', '3', '4'], answer: 1, explain: 'three 表示 3；2 是 two，4 是 four。' },
            { q: '— What colour is it?  — ____', options: ['It\'s a cat.', 'I\'m six.', 'It\'s red.'], answer: 2, explain: '问颜色要用颜色词回答：It\'s red.。' },
            { q: '— How many cats?  — ____', options: ['Two cats.', 'It\'s a cat.', 'Yes, please.'], answer: 0, explain: 'How many 问数量，回答数字加名词：Two cats.。' },
            { q: '____ orange', options: ['a', 'an', '不填'], answer: 1, explain: 'orange 以元音音素开头，用 an。' },
            { q: 'I ____ six.', options: ['am', 'is', 'are'], answer: 0, explain: '主语 I 搭配 am。' },
            { q: 'three ____', options: ['book', 'a book', 'books'], answer: 2, explain: 'three 后面可数名词用复数 books。' },
            { q: 'I can ____.', options: ['swim', 'swims', 'swimming'], answer: 0, explain: 'can 后面接动词原形 swim。' },
            { q: '早上见到同学，你说：', options: ['Good night!', 'Good morning!', 'Goodbye!'], answer: 1, explain: '早上问候用 Good morning!。' },
            { q: '别人帮了你，你说：', options: ['Thank you.', 'Sorry.', 'Goodbye.'], answer: 0, explain: '受到帮助要说 Thank you. 表示感谢。' },
            { q: '— What\'s your name?  — ____', options: ['I\'m fine.', 'It\'s a dog.', 'I\'m Amy.'], answer: 2, explain: '问名字要回答自己的姓名：I\'m Amy.。' },
            { q: 'Hello, I ____ Ben.', options: ['am', 'is', 'are'], answer: 0, explain: 'I 后面用 am 自我介绍。' },
            { q: '— Do you like milk?  — Yes, I ____.', options: ['am', 'do', 'is'], answer: 1, explain: 'Do you like... 的肯定回答是 Yes, I do.。' },
            { q: '“妈妈”的英文是？', options: ['father', 'sister', 'mother'], answer: 2, explain: 'mother 是妈妈；father 是爸爸，sister 是姐妹。' }
        ]
    },
    {
        id: 'chinese',
        name: '语文',
        icon: '📖',
        tagline: '沪教版 · 一年级全册',
        color: '#f59e42',
        soft: '#fff5eb',
        levels: [
            {
                name: '拼音王国',
                icon: '🅰️',
                unit: '声母 · 韵母 · 整体认读 · 声调',
                intro: '读准声母、韵母和声调，闯过拼音第一关！',
                passage: null,
                questions: [
                    {
                        q: '下面哪个是整体认读音节？',
                        options: ['yi', 'b', 'a'],
                        answer: 0,
                        explain: 'yi 是整体认读音节，要整体记住、不用拼读；b 是声母，a 是单韵母。'
                    },
                    {
                        q: '“妈”的正确读音是？',
                        options: ['má', 'mǎ', 'mā'],
                        answer: 2,
                        explain: '“妈”读第一声 mā；第二声 má 是“麻”，第三声 mǎ 是“马”，声调不同意思就变了。'
                    },
                    {
                        q: '下面哪个是翘舌音声母？',
                        options: ['zh', 'z', 'c'],
                        answer: 0,
                        explain: 'zh 是翘舌音，舌尖要翘起来；z 和 c 是平舌音，舌尖放平。'
                    },
                    {
                        q: 'x—i—ǎo 拼起来是哪个字？',
                        options: ['早', '小', '好'],
                        answer: 1,
                        explain: 'xiǎo 对应“小”；“早”读 zǎo，“好”读 hǎo，声母不同。'
                    },
                    {
                        q: '下面哪个是前鼻音韵母？',
                        options: ['ang', 'ong', 'an'],
                        answer: 2,
                        explain: 'an 以 n 结尾，是前鼻音；ang 和 ong 以 ng 结尾，是后鼻音。'
                    },
                    {
                        q: 'b—à 拼成的音节是？',
                        options: ['bà', 'dà', 'pà'],
                        answer: 0,
                        explain: '声母 b 和带四声的韵母 à 相拼是 bà（如“爸”）；dà 是“大”，pà 是“怕”。'
                    }
                ]
            },
            {
                name: '识字乐园',
                icon: '🀄',
                unit: '常用字 · 反义词 · 形近字',
                intro: '汉字朋友来报到，认得准、分得清！',
                passage: null,
                questions: [
                    {
                        q: '“太阳”还可以叫作什么？',
                        options: ['月亮', '日', '星星'],
                        answer: 1,
                        explain: '“日”就是太阳，如“日出”“生日”；月亮、星星是别天体。'
                    },
                    {
                        q: '与“大”意思相反的字是？',
                        options: ['小', '多', '高'],
                        answer: 0,
                        explain: '大和小是一对反义词；“多”的反义词是“少”，“高”的反义词是“矮”。'
                    },
                    {
                        q: '下面哪个词语写得对？',
                        options: ['木吗', '木妈', '木马'],
                        answer: 2,
                        explain: '“木马”是正确的词语；“吗”是问话的语气词，“妈”指妈妈，都不能组成这个词。'
                    },
                    {
                        q: '“上”的反义词是？',
                        options: ['左', '下', '后'],
                        answer: 1,
                        explain: '上和下相对；左对右，前对后。'
                    },
                    {
                        q: '“人”字加一笔可以变成哪个字？',
                        options: ['大', '木', '口'],
                        answer: 0,
                        explain: '“人”加一横就是“大”；“口”和“木”都不是“人”加一笔能写成的。'
                    },
                    {
                        q: '哪个字的意思和水有关？',
                        options: ['花', '河', '鸟'],
                        answer: 1,
                        explain: '“河”带三点水，表示水道，与水有关；“花”是植物，“鸟”是动物。'
                    }
                ]
            },
            {
                name: '词句小屋',
                icon: '✏️',
                unit: '量词 · 组词 · 完整句与标点',
                intro: '把词宝宝放进合适的句子里，让句子更通顺！',
                passage: null,
                questions: [
                    {
                        q: '一（ ）小鸟',
                        options: ['只', '条', '本'],
                        answer: 0,
                        explain: '小鸟、小猫等小动物用“只”；“条”多用于鱼、河流，“本”用于书本。'
                    },
                    {
                        q: '一（ ）鱼',
                        options: ['只', '本', '条'],
                        answer: 2,
                        explain: '鱼身体细长，用“条”；“只”常用于鸟、猫等，“本”用于书。'
                    },
                    {
                        q: '“白”可以组成下面哪个词？',
                        options: ['白云', '白狗叫', '白天飞'],
                        answer: 0,
                        explain: '“白云”是规范词语；后两项只是随意拼凑，不是常用词。'
                    },
                    {
                        q: '句号应该写在句子的什么位置？',
                        options: ['开头', '末尾', '词语中间'],
                        answer: 1,
                        explain: '句号表示一句话说完了，要写在句子末尾。'
                    },
                    {
                        q: '下面哪一句是完整的句子？',
                        options: ['红红的苹果', '公园里', '小猫在睡觉。'],
                        answer: 2,
                        explain: '“小猫在睡觉。”有“谁 + 做什么”并加了句号；“红红的苹果”“公园里”只是词组。'
                    },
                    {
                        q: '老师说“你是小朋友”，小朋友该怎么说？',
                        options: ['我是小朋友。', '他是小朋友。', '你是老师。'],
                        answer: 0,
                        explain: '对话时人称要换过来：老师说的“你”就是小朋友自己，所以回答用“我”。'
                    }
                ]
            },
            {
                name: '古诗积累关',
                icon: '🏮',
                unit: '一年级必背古诗 · 日积月累',
                intro: '背过的小古诗，看你还记得几句？',
                passage: null,
                questions: [
                    {
                        q: '《咏鹅》的作者是谁？',
                        options: ['李白', '骆宾王', '白居易'],
                        answer: 1,
                        explain: '《咏鹅》是骆宾王七岁时写的；李白写了《静夜思》，白居易写了《赋得古原草送别》。'
                    },
                    {
                        q: '鹅，鹅，鹅，曲项向（ ）歌。',
                        options: ['天', '地', '水'],
                        answer: 0,
                        explain: '原句是“曲项向天歌”，写大白鹅弯着脖子朝天唱歌；“地”“水”都不是原诗。'
                    },
                    {
                        q: '床前明月光，疑是（ ）。',
                        options: ['天上雪', '地上霜', '水中月'],
                        answer: 1,
                        explain: '出自李白《静夜思》：“疑是地上霜”，把洒在地上的月光比作白霜。'
                    },
                    {
                        q: '举头望明月，（ ）。',
                        options: ['处处闻啼鸟', '春眠不觉晓', '低头思故乡'],
                        answer: 2,
                        explain: '《静夜思》后两句是“举头望明月，低头思故乡”；另两句出自孟浩然《春晓》。'
                    },
                    {
                        q: '春眠不觉晓，处处闻（ ）。',
                        options: ['啼鸟', '清风', '明月'],
                        answer: 0,
                        explain: '出自《春晓》：“处处闻啼鸟”，到处都能听见小鸟的叫声。'
                    },
                    {
                        q: '谁知盘中餐，粒粒皆（ ）。',
                        options: ['香甜', '辛苦', '干净'],
                        answer: 1,
                        explain: '出自李绅《悯农》：“粒粒皆辛苦”，告诉我们粮食来之不易，要爱惜粮食。'
                    }
                ]
            },
            {
                name: '短文阅读关',
                icon: '📚',
                unit: '短文阅读 · 信息与推理',
                intro: '静下心读一遍小短文，答案就藏在里面！',
                passage: '星期天早上，太阳暖暖的。小明和妈妈去公园。公园里有红花和黄花，还有一只小白兔。小白兔爱吃草，跑得很快。小明给小白兔喂了一根胡萝卜。妈妈笑着说：“慢点跑，别摔跤！”小明玩得很开心，回家时还舍不得走。',
                questions: [
                    {
                        q: '小明和谁一起去公园？',
                        options: ['爸爸', '妈妈', '同学'],
                        answer: 1,
                        explain: '文中第二句写“小明和妈妈去公园”，所以是妈妈。'
                    },
                    {
                        q: '小白兔爱吃什么？',
                        options: ['草', '花', '苹果'],
                        answer: 0,
                        explain: '文中写“小白兔爱吃草”；小明喂的胡萝卜是另一件事，不要和“爱吃”混在一起。'
                    },
                    {
                        q: '公园里有什么颜色的花？',
                        options: ['蓝和白', '红和黄', '只有红色'],
                        answer: 1,
                        explain: '文中“公园里有红花和黄花”，所以是红色和黄色两种。'
                    },
                    {
                        q: '推理题：从“回家时还舍不得走”可以看出小明怎样？',
                        options: ['玩得很开心，不想回家', '不认识回家的路', '害怕小白兔'],
                        answer: 0,
                        explain: '“舍不得走”说明还想多玩一会儿，和前文“玩得很开心”相互照应；另两项没有依据。'
                    },
                    {
                        q: '妈妈笑着提醒小白兔什么？',
                        options: ['快去睡觉', '慢点跑，别摔跤', '不要太贪吃'],
                        answer: 1,
                        explain: '文中妈妈笑着说：“慢点跑，别摔跤！”；另两项文中没有提到。'
                    }
                ]
            }
        ],
        finalPool: [
            { q: '“水”的正确拼音是？', options: ['suǐ', 'shuǐ', 'shǔi'], answer: 1, explain: '“水”是翘舌音 shuǐ，韵母是 ui；suǐ 是平舌音，shǔi 的标调位置不对。' },
            { q: '下面是整体认读音节的是？', options: ['zhi', 'z', 'h'], answer: 0, explain: 'zhi 是整体认读音节；z 和 h 是声母。' },
            { q: '“马”读第几声？', options: ['第一声', '第三声', '第四声'], answer: 1, explain: '“马”读 mǎ，是第三声；第一声 mā 是“妈”。' },
            { q: '“多”的反义词是？', options: ['少', '大', '高'], answer: 0, explain: '多对少；大对小，高对矮。' },
            { q: '“左”的反义词是？', options: ['前', '上', '右'], answer: 2, explain: '左和右相对；前对后，上对下。' },
            { q: '一（ ）牛', options: ['头', '只', '条'], answer: 0, explain: '牛用“头”作量词：一头牛。' },
            { q: '一（ ）书', options: ['个', '本', '只'], answer: 1, explain: '书用“本”：一本书。' },
            { q: '“日”指的是什么？', options: ['太阳', '月亮', '星星'], answer: 0, explain: '“日”就是太阳，如“日出”。' },
            { q: '《静夜思》的作者是？', options: ['骆宾王', '孟浩然', '李白'], answer: 2, explain: '《静夜思》是唐代诗人李白的作品。' },
            { q: '“曲项向天歌”写的是哪种动物？', options: ['鹅', '小鸟', '小猫'], answer: 0, explain: '出自骆宾王《咏鹅》，写的是大白鹅。' },
            { q: '“低头思故乡”的上一句是？', options: ['床前明月光', '举头望明月', '疑是地上霜'], answer: 1, explain: '原诗为“举头望明月，低头思故乡”。' },
            { q: '“粒粒皆辛苦”出自哪首诗？', options: ['《春晓》', '《悯农》', '《咏鹅》'], answer: 1, explain: '出自李绅《悯农》，劝我们珍惜粮食。' },
            { q: '下面是韵母的是？', options: ['ao', 'b', 'm'], answer: 0, explain: 'ao 是复韵母；b 和 m 是声母。' },
            { q: '“月”字加一笔可以变成？', options: ['朋', '用', '明'], answer: 1, explain: '“月”中间加一竖变成“用”；“朋”是两个“月”，“明”是“日+月”。' },
            { q: '“我是小学生。”中表示自己的字是？', options: ['我', '是', '生'], answer: 0, explain: '“我”指自己，“是”表示判断，“生”在“学生”里指学习的人。' }
        ]
    },
    {
        id: 'math',
        name: '数学',
        icon: '🔢',
        tagline: '沪教版 · 一年级全册',
        color: '#4a8cff',
        soft: '#eef5ff',
        levels: [
            {
                name: '数的认识',
                icon: '🔢',
                unit: '1–20 的认识 · 比较 · 序数',
                intro: '数一数、比一比，和数字做好朋友！',
                passage: null,
                questions: [
                    {
                        q: '13 里面有（ ）个十和（ ）个一。',
                        options: ['1 个十和 3 个一', '3 个十和 1 个一', '1 个十和 1 个一'],
                        answer: 0,
                        explain: '13 的十位上是 1，个位上是 3，所以 13 = 10 + 3，即 1 个十和 3 个一。'
                    },
                    {
                        q: '比 9 大 1 的数是？',
                        options: ['8', '10', '11'],
                        answer: 1,
                        explain: '9 再往后数 1 就是 10；8 比 9 小，11 比 9 大 2。'
                    },
                    {
                        q: '下面哪个数最大？',
                        options: ['17', '12', '19'],
                        answer: 2,
                        explain: '19 的十位是 1、个位是 9，比 17（个位 7）和 12（个位 2）都大。'
                    },
                    {
                        q: '从左边数：○ ○ ○ ☆ ○，☆ 排在第几个？',
                        options: ['第 3 个', '第 4 个', '第 5 个'],
                        answer: 1,
                        explain: '从左往右数：○(1)、○(2)、○(3)、☆(4)，所以 ☆ 排第 4 个。'
                    },
                    {
                        q: '与 10 相邻的两个数是？',
                        options: ['8 和 9', '9 和 11', '11 和 12'],
                        answer: 1,
                        explain: '相邻就是紧挨着的两个数，10 前面是 9，后面是 11。'
                    },
                    {
                        q: '下面哪个数是双数？',
                        options: ['7', '9', '8'],
                        answer: 2,
                        explain: '8 可以两个两个正好分完（4 组），是双数；7 和 9 都会剩下 1 个，是单数。'
                    }
                ]
            },
            {
                name: '计算小能手',
                icon: '➕',
                unit: '20 以内加减法 · 连加连减',
                intro: '用凑十法、破十法，算得又快又准！',
                passage: null,
                questions: [
                    {
                        q: '8 + 5 = ?',
                        options: ['12', '13', '14'],
                        answer: 1,
                        explain: '凑十法：把 5 分成 2 和 3，8 + 2 = 10，10 + 3 = 13。'
                    },
                    {
                        q: '15 - 7 = ?',
                        options: ['8', '9', '7'],
                        answer: 0,
                        explain: '破十法：15 分成 10 和 5，10 - 7 = 3，3 + 5 = 8；也可想 7 + 8 = 15。'
                    },
                    {
                        q: '9 + 6 - 4 = ?',
                        options: ['10', '12', '11'],
                        answer: 2,
                        explain: '按从左到右的顺序：先算 9 + 6 = 15，再算 15 - 4 = 11。'
                    },
                    {
                        q: '（ ）+ 7 = 12',
                        options: ['4', '5', '6'],
                        answer: 1,
                        explain: '求加数用减法：12 - 7 = 5，所以括号里填 5。'
                    },
                    {
                        q: '6 + 6 = ?',
                        options: ['11', '12', '13'],
                        answer: 1,
                        explain: '6 + 6 是和为 12 的“双倍数”，记住它算题会更快。'
                    },
                    {
                        q: '18 - 9 = ?',
                        options: ['8', '10', '9'],
                        answer: 2,
                        explain: '18 分成 10 和 8，10 - 9 = 1，1 + 8 = 9；也可想 9 + 9 = 18。'
                    }
                ]
            },
            {
                name: '图形与位置',
                icon: '🔺',
                unit: '平面图形 · 立体图形 · 方位',
                intro: '认图形、辨左右，做个空间小侦探！',
                passage: null,
                questions: [
                    {
                        q: '有 3 条边的平面图形是？',
                        options: ['三角形', '正方形', '圆'],
                        answer: 0,
                        explain: '三角形有 3 条边、3 个角；正方形有 4 条边，圆由曲线围成。'
                    },
                    {
                        q: '下面哪个图形没有角？',
                        options: ['正方形', '长方形', '圆'],
                        answer: 2,
                        explain: '圆是一条曲线围成的，没有角；正方形和长方形各有 4 个角。'
                    },
                    {
                        q: '魔方的形状接近哪种立体图形？',
                        options: ['正方体', '球', '圆柱'],
                        answer: 0,
                        explain: '魔方六个面都是大小相同的正方形，是正方体；球会滚动，圆柱上下是圆形。'
                    },
                    {
                        q: '小明站在小红的左边，那么小红在小明的哪一边？',
                        options: ['左边', '右边', '前面'],
                        answer: 1,
                        explain: '左右是相对的：甲在乙的左边，乙就在甲的右边。'
                    },
                    {
                        q: '皮球的形状是？',
                        options: ['球', '正方体', '长方体'],
                        answer: 0,
                        explain: '皮球圆圆的、能向各个方向滚动，形状是球。'
                    },
                    {
                        q: '正方形有几条一样长的边？',
                        options: ['2 条', '3 条', '4 条'],
                        answer: 2,
                        explain: '正方形四条边都相等，四个角都是直角。'
                    }
                ]
            },
            {
                name: '应用与规律',
                icon: '🧩',
                unit: '加减应用 · 找规律 · 分类',
                intro: '读小故事列算式，再找一找重复的规律！',
                passage: null,
                questions: [
                    {
                        q: '盘子里有 7 个苹果，吃掉 3 个，还剩几个？',
                        options: ['3 个', '4 个', '5 个'],
                        answer: 1,
                        explain: '“吃掉”表示变少，用减法：7 - 3 = 4（个）。'
                    },
                    {
                        q: '小红有 5 支铅笔，妈妈又给她 4 支，现在有几支？',
                        options: ['9 支', '8 支', '10 支'],
                        answer: 0,
                        explain: '“又给”表示变多，用加法：5 + 4 = 9（支）。'
                    },
                    {
                        q: '找规律填数：2、4、6、8、（ ）',
                        options: ['9', '10', '11'],
                        answer: 1,
                        explain: '每次都加 2：2→4→6→8→10，所以填 10。'
                    },
                    {
                        q: '找规律：△ ○ △ ○ △ （ ）',
                        options: ['△', '□', '○'],
                        answer: 2,
                        explain: '按“△、○”两个一组重复排列，△ 的后面应该是 ○。'
                    },
                    {
                        q: '下面哪一组都是水果？',
                        options: ['小狗、梨', '苹果、铅笔', '苹果、香蕉'],
                        answer: 2,
                        explain: '苹果和香蕉都是水果；铅笔是文具，小狗是动物。'
                    },
                    {
                        q: '车上有 10 人，先下车 4 人，又上车 2 人，现在有几人？',
                        options: ['6 人', '7 人', '8 人'],
                        answer: 2,
                        explain: '下车用减法、上车用加法：10 - 4 = 6，6 + 2 = 8（人）。'
                    }
                ]
            },
            {
                name: '综合挑战关',
                icon: '🏆',
                unit: '综合应用 · 推理思考',
                intro: '把学过的本领都用上，挑战最后一关！',
                passage: null,
                questions: [
                    {
                        q: '一个数比 12 大、比 14 小，这个数是？',
                        options: ['11', '13', '15'],
                        answer: 1,
                        explain: '12 和 14 中间的数只有 13；11 比 12 小，15 比 14 大。'
                    },
                    {
                        q: '小明排队排第 6，他前面有几人？',
                        options: ['5 人', '6 人', '7 人'],
                        answer: 0,
                        explain: '排第 6 说明他前面是第 1 到第 5 位，共 5 人（不包括他自己）。'
                    },
                    {
                        q: '两个数相加得 10，其中一个数是 4，另一个数是？',
                        options: ['5', '7', '6'],
                        answer: 2,
                        explain: '用和减去已知加数：10 - 4 = 6，检验 4 + 6 = 10。'
                    },
                    {
                        q: '有 3 只小鸡和 2 只小鸭，一共有几条腿？',
                        options: ['8 条', '10 条', '12 条'],
                        answer: 1,
                        explain: '小鸡和小鸭都是 2 条腿：3 只小鸡 6 条，2 只小鸭 4 条，6 + 4 = 10（条）。'
                    },
                    {
                        q: '12 个小朋友排队，小乐前面有 4 人，他后面有几人？',
                        options: ['6 人', '8 人', '7 人'],
                        answer: 2,
                        explain: '前面 4 人加上小乐自己共 5 人，12 - 5 = 7（人）在他后面。'
                    },
                    {
                        q: '妈妈买了 6 个梨，爸爸买的比妈妈多 2 个，爸爸买了几个？',
                        options: ['4 个', '8 个', '9 个'],
                        answer: 1,
                        explain: '“比妈妈多 2 个”用加法：6 + 2 = 8（个）；4 个反而变少了。'
                    }
                ]
            }
        ],
        finalPool: [
            { q: '10 + 4 = ?', options: ['13', '14', '15'], answer: 1, explain: '10 加 4 就是 14。' },
            { q: '16 - 6 = ?', options: ['10', '11', '9'], answer: 0, explain: '个位 6 减 6 得 0，剩下 1 个十，即 10。' },
            { q: '7 + 8 = ?', options: ['14', '16', '15'], answer: 2, explain: '凑十法：7 + 3 = 10，10 + 5 = 15。' },
            { q: '20 里面有（ ）个十。', options: ['1', '2', '3'], answer: 1, explain: '20 = 10 + 10，里面有 2 个十。' },
            { q: '比 15 少 5 的数是？', options: ['10', '11', '20'], answer: 0, explain: '15 - 5 = 10；20 是比 15 多 5。' },
            { q: '9 + 3 - 2 = ?', options: ['10', '11', '12'], answer: 0, explain: '9 + 3 = 12，12 - 2 = 10。' },
            { q: '（ ）+ 6 = 14', options: ['7', '8', '9'], answer: 1, explain: '14 - 6 = 8，所以括号里是 8。' },
            { q: '三角形有几条边？', options: ['2', '4', '3'], answer: 2, explain: '三角形有 3 条边、3 个角。' },
            { q: '圆柱的上下两个面是什么形状？', options: ['圆形', '正方形', '三角形'], answer: 0, explain: '圆柱上下底面都是一样大的圆形。' },
            { q: '找规律：5、10、15、（ ）', options: ['16', '20', '25'], answer: 1, explain: '每次加 5：15 + 5 = 20。' },
            { q: '8 个气球飞走 3 个，还剩几个？', options: ['4', '5', '6'], answer: 1, explain: '飞走用减法：8 - 3 = 5（个）。' },
            { q: '小华有 4 本书，小丽有 7 本，两人共有几本？', options: ['10', '12', '11'], answer: 2, explain: '合起来用加法：4 + 7 = 11（本）。' },
            { q: '15 比 12 多几？', options: ['2', '3', '4'], answer: 1, explain: '求相差多少用减法：15 - 12 = 3。' },
            { q: '下面哪个是单数？', options: ['12', '14', '13'], answer: 2, explain: '13 两个两个分完还剩 1，是单数；12 和 14 是双数。' },
            { q: '从左边数：△ □ ○ ☆，○ 排第几？', options: ['2', '3', '4'], answer: 1, explain: '△(1)、□(2)、○(3)，所以 ○ 排第 3。' }
        ]
    }
];

function getSubject(subjectId) {
    for (var i = 0; i < SUBJECTS.length; i++) {
        if (SUBJECTS[i].id === subjectId) {
            return SUBJECTS[i];
        }
    }
    return null;
}

function getLevel(subjectId, levelIndex) {
    var subject = getSubject(subjectId);
    if (!subject) {
        return null;
    }
    if (levelIndex === 5) {
        return {
            name: '终极快问快答',
            icon: '⚡',
            unit: '15 道综合题 · 60 秒挑战',
            intro: '全册考点大集合，看看你能答对多少题！',
            passage: null,
            questions: subject.finalPool
        };
    }
    if (levelIndex >= 0 && levelIndex < subject.levels.length) {
        return subject.levels[levelIndex];
    }
    return null;
}

function findQuestion(subjectId, levelIndex, qIndex) {
    var level = getLevel(subjectId, levelIndex);
    if (!level || qIndex < 0 || qIndex >= level.questions.length) {
        return null;
    }
    return level.questions[qIndex];
}

module.exports = {
    SUBJECTS: SUBJECTS,
    getSubject: getSubject,
    getLevel: getLevel,
    findQuestion: findQuestion
};
