/**
 * 上海小学二年级语数英闯关题库
 * PREVIEW（预习）：二年级上册新知前置，帮助孩子提前熟悉新学期重点
 * REVIEW（复习）：二年级上下册综合巩固，含阅读、语法与两步应用
 * 依据牛津上海版英语（2A/2B）、部编版语文（二上/二下）、沪教版数学（二上/二下）常见考点编写。
 * 每科 5 关（每关 5 题）+ 1 个终极快问快答题库（12 题），每题 3 个选项并附解析。
 */

var PREVIEW = {
    label: '二年级 · 预习新知',
    subtitle: '二年级上册新知前置 · 牛津上海版 2A / 语文二上 / 沪教版数学二上',
    subjects: [
        {
            id: 'english',
            name: '英语',
            icon: '🔤',
            tagline: '牛津上海版 2A · 上册预习',
            color: '#f26d7d',
            soft: '#fff0f2',
            levels: [
                {
                    name: '问候小天使',
                    icon: '👋',
                    unit: '2A Module 1 · 问候与自我介绍',
                    intro: '早上、下午怎么打招呼？先来预习新学期第一模块！',
                    passage: null,
                    questions: [
                        { q: '早上到校见到老师，应该说：', options: ['Good night.', 'Good morning.', 'Goodbye.'], answer: 1, explain: '早上问候用 Good morning；Good night 是睡前道晚安，Goodbye 是告别。' },
                        { q: '— How are you?  — ____', options: ['I\'m fine, thank you.', 'It\'s a cat.', 'I\'m seven.'], answer: 0, explain: 'How are you 问身体状况，答 I\'m fine, thank you.；I\'m seven 是回答年龄。' },
                        { q: '— What\'s your name?  — ____', options: ['Yes, I am.', 'It\'s blue.', 'I\'m Alice.'], answer: 2, explain: '问名字要报姓名：I\'m Alice.；Yes, I am 用于一般疑问句，It\'s blue 回答颜色。' },
                        { q: '下午见面时，应该问候：', options: ['Good afternoon.', 'Good night.', 'Goodbye.'], answer: 0, explain: '中午到傍晚用 Good afternoon；Good morning 只用于早上。' },
                        { q: '— Hello, I\'m Ben.  — ____', options: ['Thank you.', 'Hi, I\'m Kitty.', 'Sorry.'], answer: 1, explain: '对方打招呼并自我介绍，也要打招呼并介绍自己：Hi, I\'m Kitty.' }
                    ]
                },
                {
                    name: '家人与朋友',
                    icon: '👨‍👩‍👧',
                    unit: '2A Module 2 · 家庭成员与同学',
                    intro: '学会用 Who is he/she? 介绍家人和新同学。',
                    passage: null,
                    questions: [
                        { q: '单词 dad 和 father 的关系是？', options: ['意思相同，都指爸爸', '一个指爷爷，一个指爸爸', '一个指妈妈，一个指爸爸'], answer: 0, explain: 'dad 是口语说法，father 是正式说法，都表示“爸爸”；爷爷是 grandfather。' },
                        { q: '— Who is he?  — ____', options: ['She is my mother.', 'It is a dog.', 'He is my father.'], answer: 2, explain: 'he 指男性，回答也要用 He is...；She 指女性，It 指动物或物品。' },
                        { q: '选出不同类的单词：', options: ['brother', 'sister', 'teacher'], answer: 2, explain: 'brother 和 sister 都是家庭成员；teacher 是职业，不属于家人称呼。' },
                        { q: '— Who is she?  — She is my ____.', options: ['sister', 'brother', 'grandfather'], answer: 0, explain: 'she 指女性，sister（姐妹）是女性；brother 和 grandfather 都是男性，要用 he。' },
                        { q: 'a new classmate 的意思是？', options: ['一位新老师', '一位新同学', '一个新书包'], answer: 1, explain: 'classmate 由 class（班级）+ mate（伙伴）组成，指同班同学；老师是 teacher。' }
                    ]
                },
                {
                    name: '颜色与数字',
                    icon: '🎨',
                    unit: '2A · 颜色与 1–20 数字',
                    intro: ' thirteen、twenty 这些大一点的数字，你分得清吗？',
                    passage: null,
                    questions: [
                        { q: 'thirteen 表示数字几？', options: ['30', '3', '13'], answer: 2, explain: '13–19 多以 -teen 结尾：thirteen 是 13；30 是 thirty，3 是 three。' },
                        { q: '— What colour is the grass?（草地）  — ____', options: ['It\'s green.', 'It\'s red.', 'It\'s blue.'], answer: 0, explain: '草地通常是绿色 green；问颜色用 What colour，答 It\'s + 颜色词。' },
                        { q: 'twenty 表示数字几？', options: ['12', '20', '2'], answer: 1, explain: 'twenty 是 20；12 是 twelve，2 是 two，注意不要把 -teen 和 -ty 混淆。' },
                        { q: '— How many apples?  — ____', options: ['It\'s an apple.', 'Yes, I do.', 'Fourteen apples.'], answer: 2, explain: 'How many 问数量，要回答数字加名词：Fourteen apples.（14 个苹果）。' },
                        { q: '下面表示 12 的英文单词是？', options: ['twelve', 'twenty', 'two'], answer: 0, explain: 'twelve = 12，twenty = 20，two = 2，三个词读音相近要记牢。' }
                    ]
                },
                {
                    name: '动物与场所',
                    icon: '🦁',
                    unit: '2A Module 3/4 · 动物园、公园与农场',
                    intro: '去动物园和农场看一看，用 I can see... 说说看到了什么！',
                    passage: null,
                    questions: [
                        { q: '“动物园”的英文是？', options: ['park', 'zoo', 'farm'], answer: 1, explain: 'zoo 是动物园；park 是公园，farm 是农场。' },
                        { q: '— What can you see in the zoo?  — ____', options: ['I can see a tiger.', 'I\'m fine.', 'It\'s sunny.'], answer: 0, explain: 'What can you see 问“你能看见什么”，用 I can see... 回答；tiger 是老虎。' },
                        { q: '选出不同类的单词：', options: ['panda', 'monkey', 'banana'], answer: 2, explain: 'panda（熊猫）和 monkey（猴子）都是动物；banana（香蕉）是水果。' },
                        { q: '“农场”的英文是？', options: ['farm', 'zoo', 'garden'], answer: 0, explain: 'farm 是农场，常看到 cow（牛）、pig（猪）、duck（鸭）；garden 是花园。' },
                        { q: '— Where is the rabbit?  — It\'s ____ the box.（在盒子里面）', options: ['on', 'under', 'in'], answer: 2, explain: '“在……里面”用 in；on 是在上面，under 是在下面。' }
                    ]
                },
                {
                    name: '能力与喜好',
                    icon: '⭐',
                    unit: '2A · can 与 Do you like...?',
                    intro: '会做什么、喜欢什么，用英语大方说出来！',
                    passage: null,
                    questions: [
                        { q: '— Can you swim?  — ____', options: ['Yes, I can.', 'Yes, I do.', 'It\'s a swim.'], answer: 0, explain: 'Can you...? 用 Yes, I can. / No, I can\'t. 回答；Do you...? 才用 do 回答。' },
                        { q: 'I can ____ a kite.', options: ['flies', 'fly', 'flying'], answer: 1, explain: 'can 后面必须接动词原形 fly；flies 是三单形式，flying 是现在分词。' },
                        { q: '— Do you like milk?  — No, I ____.', options: ['can\'t', 'am not', 'don\'t'], answer: 2, explain: 'Do you like...? 的否定回答是 No, I don\'t.；can\'t 用来回答 Can you...?' },
                        { q: 'He ____ ride a bicycle.', options: ['can', 'is', 'are'], answer: 0, explain: 'ride 是动词原形，前面用情态动词 can；is/are 后面不能直接接动词原形。' },
                        { q: '— Can your sister sing?  — Yes, ____ can.', options: ['he', 'she', 'it'], answer: 1, explain: 'sister 是女性，用 she 指代；he 指男性，it 指动物或物品。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '2A 上册核心词汇与句型大集合，看看能答对多少！',
            finalPool: [
                { q: 'Good ____!（下午好）', options: ['morning', 'afternoon', 'night'], answer: 1, explain: '下午好用 Good afternoon；早上是 Good morning，晚安是 Good night.' },
                { q: '— How are you?  — ____', options: ['I\'m fine.', 'I\'m ten.', 'It\'s red.'], answer: 0, explain: 'How are you 问近况，答 I\'m fine.；I\'m ten 是年龄。' },
                { q: 'sixteen 是数字几？', options: ['6', '60', '16'], answer: 2, explain: 'sixteen = 16；6 是 six，60 是 sixty。' },
                { q: '选出不同类：', options: ['father', 'mother', 'teacher'], answer: 2, explain: 'father 和 mother 是家庭成员，teacher 是职业。' },
                { q: '— Who is he?  — ____', options: ['He is my grandfather.', 'She is my sister.', 'It\'s a cat.'], answer: 0, explain: 'he 指男性，用 He is... 回答；she 指女性，it 指动物。' },
                { q: '“熊猫”的英文是？', options: ['tiger', 'panda', 'monkey'], answer: 1, explain: 'panda 是熊猫，tiger 是老虎，monkey 是猴子。' },
                { q: '— What colour is the bag?（蓝色）  — ____', options: ['It\'s a blue bag.', 'It\'s blue.', 'It\'s six.'], answer: 1, explain: 'What colour 只问颜色，直接答 It\'s blue. 即可。' },
                { q: 'I can ____.', options: ['running', 'runs', 'run'], answer: 2, explain: 'can 后接动词原形 run。' },
                { q: '— Can you draw?  — No, I ____.', options: ['can\'t', 'don\'t', 'am not'], answer: 0, explain: 'Can you...? 的否定回答用 No, I can\'t.' },
                { q: '— Do you like apples?  — Yes, I ____.', options: ['can', 'do', 'am'], answer: 1, explain: 'Do you like...? 的肯定回答是 Yes, I do.' },
                { q: '“农场”的英文是？', options: ['garden', 'park', 'farm'], answer: 2, explain: 'farm 是农场；garden 是花园，park 是公园。' },
                { q: '— Where is the ball?  — It\'s ____ the desk.（在桌子下面）', options: ['under', 'in', 'on'], answer: 0, explain: '“在……下面”用 under；in 是在里面，on 是在上面。' }
            ]
        },
        {
            id: 'chinese',
            name: '语文',
            icon: '📖',
            tagline: '部编版 · 二年级上册预习',
            color: '#f59e42',
            soft: '#fff5eb',
            levels: [
                {
                    name: '偏旁与识字',
                    icon: '🀄',
                    unit: '二上 · 偏旁部首与形近字',
                    intro: '看偏旁就能猜意思，汉字的小秘密等你发现！',
                    passage: null,
                    questions: [
                        { q: '“猫、狗、猴”都有的偏旁是？', options: ['犭（反犬旁）', '扌（提手旁）', '艹（草字头）'], answer: 0, explain: '反犬旁“犭”多与动物有关，猫、狗、猴都是动物。' },
                        { q: '“打、拍、拉”都带有哪个偏旁？', options: ['讠', '扌', '氵'], answer: 1, explain: '提手旁“扌”多与手部动作有关，打、拍、拉都要用手。' },
                        { q: '“清、晴、请”中，与水有关的是？', options: ['清', '晴', '请'], answer: 0, explain: '“清”带三点水，与水有关（清水）；“晴”带日字旁与太阳有关，“请”带言字旁与说话有关。' },
                        { q: '下面哪一组是形近字？', options: ['天和夫', '猫和狗', '日和月'], answer: 0, explain: '“天”和“夫”字形只差一横长短，是形近字；猫和狗、日和月是不同类事物，不算形近字。' },
                        { q: '“休”字由哪两部分组成？', options: ['亻和木', '木和木', '人和火'], answer: 0, explain: '“休”= 单人旁“亻”+“木”，像人靠着树木休息，是会意字。' }
                    ]
                },
                {
                    name: '量词与词语',
                    icon: '🧩',
                    unit: '二上 · 量词、近义词与词语积累',
                    intro: '量词用得准，词语配得好，句子才漂亮！',
                    passage: null,
                    questions: [
                        { q: '一（ ）大树', options: ['棵', '条', '朵'], answer: 0, explain: '树木用“棵”：一棵大树；“条”多用于鱼、河，“朵”用于花、云。' },
                        { q: '一（ ）小鱼', options: ['座', '条', '头'], answer: 1, explain: '鱼用“条”：一条小鱼；“头”多用于牛、猪等大动物，“座”用于山、桥。' },
                        { q: '“美丽”的近义词是？', options: ['漂亮', '丑陋', '安静'], answer: 0, explain: '近义词是意思相近的词，“美丽”和“漂亮”意思相近；“丑陋”是反义词。' },
                        { q: '“高兴”的反义词是？', options: ['开心', '难过', '喜欢'], answer: 1, explain: '“高兴”和“难过”意思相反；“开心”是近义词。' },
                        { q: '下面哪个是 AABB 式词语？', options: ['高高兴兴', '又大又圆', '雪白雪白'], answer: 0, explain: '“高高兴兴”是 AABB 式；“又大又圆”是“又A又B”式，“雪白雪白”是 ABAB 式。' }
                    ]
                },
                {
                    name: '句子与标点',
                    icon: '✏️',
                    unit: '二上 · 标点、把字句与被字句',
                    intro: '问句用问号、感叹用叹号，再把句子换个说法！',
                    passage: null,
                    questions: [
                        { q: '“你去过公园吗（ ）”括号里应填？', options: ['。', '！', '？'], answer: 2, explain: '表示提问的句子末尾用问号“？”；“吗”也是问句的标志词。' },
                        { q: '“太美了（ ）”表示赞叹，应填？', options: ['！', '？', '，'], answer: 0, explain: '表达强烈喜爱、赞叹的语气用感叹号“！”。' },
                        { q: '“我把门关上了。”改成被字句是？', options: ['门被我关上了。', '我被门关上了。', '门把我关上了。'], answer: 0, explain: '把字句改被字句时，把“我”和“门”交换位置，“把”换成“被”：门被我关上了。' },
                        { q: '下面哪一句用了“一边……一边……”？', options: ['我一边走路，一边唱歌。', '我唱歌很好听。', '公园里有很多花。'], answer: 0, explain: '“一边……一边……”表示两件事同时进行，走路和唱歌可以同时做。' },
                        { q: '“小蝌蚪游过去。”这句话写的是谁？', options: ['青蛙妈妈', '小蝌蚪', '鲤鱼阿姨'], answer: 1, explain: '句子的“谁”是主语“小蝌蚪”，“游过去”是它做的动作。' }
                    ]
                },
                {
                    name: '古诗启蒙关',
                    icon: '🏮',
                    unit: '二上 · 必背古诗',
                    intro: '预习二年级必背古诗，感受诗里的辽阔风景！',
                    passage: null,
                    questions: [
                        { q: '白日依山尽，（ ）。', options: ['黄河入海流', '疑是地上霜', '处处闻啼鸟'], answer: 0, explain: '出自王之涣《登鹳雀楼》前两句：“白日依山尽，黄河入海流。”' },
                        { q: '欲穷千里目，（ ）。', options: ['低头思故乡', '更上一层楼', '手可摘星辰'], answer: 1, explain: '《登鹳雀楼》后两句：“欲穷千里目，更上一层楼。”寓意站得高看得远。' },
                        { q: '《望庐山瀑布》的作者是？', options: ['杜甫', '白居易', '李白'], answer: 2, explain: '《望庐山瀑布》是唐代诗人李白的名作，他还写了《静夜思》《赠汪伦》。' },
                        { q: '飞流直下三千尺，（ ）。', options: ['一行白鹭上青天', '疑是银河落九天', '霜叶红于二月花'], answer: 1, explain: '李白用“疑是银河落九天”把瀑布比作从天上倾泻下来的银河，想象奇特。' },
                        { q: '“天似穹庐，笼盖四野”出自？', options: ['《登鹳雀楼》', '《咏鹅》', '《敕勒歌》'], answer: 2, explain: '出自北朝民歌《敕勒歌》，“穹庐”指游牧民住的圆顶帐篷（蒙古包）。' }
                    ]
                },
                {
                    name: '课文与阅读',
                    icon: '📚',
                    unit: '二上课文 · 短文阅读与推理',
                    intro: '读一读《小蝌蚪找妈妈》的故事，找出藏在文中的线索！',
                    passage: '夏天到了，池塘里来了许多小蝌蚪。它们甩着长长的尾巴，快活地游来游去。小蝌蚪先长出两条后腿，又长出两条前腿，尾巴慢慢变短了。过了几天，它们变成小青蛙，跟着妈妈去捉害虫。青蛙是保护庄稼的小卫士，我们要爱护它。',
                    questions: [
                        { q: '小蝌蚪先长出的是什么？', options: ['两条前腿', '两条后腿', '一对翅膀'], answer: 1, explain: '文中写“先长出两条后腿，又长出两条前腿”，顺序不要记反。' },
                        { q: '变成小青蛙后，它跟着妈妈去做什么？', options: ['捉害虫', '采花蜜', '搬新家'], answer: 0, explain: '文中写“跟着妈妈去捉害虫”；采蜜是蜜蜂的事。' },
                        { q: '文中说小蝌蚪的尾巴发生了什么变化？', options: ['越来越长', '慢慢变短', '没有变化'], answer: 1, explain: '文中“尾巴慢慢变短了”，最后完全消失变成青蛙。' },
                        { q: '推理题：为什么我们要爱护青蛙？', options: ['因为它会捉害虫、保护庄稼', '因为它游得很远', '因为它声音很响'], answer: 0, explain: '文中说青蛙捉害虫、是保护庄稼的小卫士，这是要爱护它的原因；另两项没有依据。' },
                        { q: '哪个词写出了小蝌蚪游来游去的心情？', options: ['难过', '快活', '着急'], answer: 1, explain: '“快活地游来游去”中的“快活”直接写出了小蝌蚪高兴、自在的心情。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '二上识字、词语、古诗与阅读综合小测！',
            finalPool: [
                { q: '“河、海、湖”的共同偏旁是？', options: ['艹', '氵', '扌'], answer: 1, explain: '三点水“氵”多与水有关，河、海、湖都带三点水。' },
                { q: '一（ ）白云', options: ['朵', '条', '头'], answer: 0, explain: '云朵用“朵”：一朵白云。' },
                { q: '“安静”的反义词是？', options: ['平静', '热闹', '认真'], answer: 1, explain: '“安静”与“热闹”意思相反；“平静”是近义词。' },
                { q: '“你去哪儿呀（ ）”应填的标点是？', options: ['。', '？', '！'], answer: 1, explain: '这是问句，末尾用问号。' },
                { q: '《登鹳雀楼》的作者是？', options: ['王之涣', '李白', '孟浩然'], answer: 0, explain: '《登鹳雀楼》是唐代诗人王之涣的作品。' },
                { q: '“更上一层楼”的上一句是？', options: ['白日依山尽', '黄河入海流', '欲穷千里目'], answer: 2, explain: '原诗为“欲穷千里目，更上一层楼”。' },
                { q: '“疑是银河落九天”描写的是？', options: ['雪花', '瀑布', '月亮'], answer: 1, explain: '出自《望庐山瀑布》，把飞流而下的瀑布比作银河。' },
                { q: '“我把作业写完了。”改成被字句是？', options: ['作业被我写完了。', '我被作业写完了。', '作业把我写完了。'], answer: 0, explain: '把“我”和“作业”换位，“把”改成“被”：作业被我写完了。' },
                { q: '“又高又大”属于哪种构词方式？', options: ['AABB', 'ABAB', '又A又B'], answer: 2, explain: '“又A又B”式词语还有又白又胖、又香又甜等。' },
                { q: '“休”字的意思是？', options: ['人靠在树旁休息', '木头着火了', '两个人打架'], answer: 0, explain: '“亻”表示人，“木”表示树，人靠树休息就是“休”。' },
                { q: '“天似穹庐”把天空比作？', options: ['大海', '帐篷（蒙古包）', '山峰'], answer: 1, explain: '“穹庐”是圆顶帐篷，这句把辽阔的天空比作大帐篷罩着四方。' },
                { q: '下面哪一句是完整的句子？', options: ['蓝蓝的天空', '在操场上', '小青蛙在池塘里唱歌。'], answer: 2, explain: '完整句子要有“谁 + 做什么”并加标点；另两项只是词组。' }
            ]
        },
        {
            id: 'math',
            name: '数学',
            icon: '🔢',
            tagline: '沪教版 · 二年级上册预习',
            color: '#4a8cff',
            soft: '#eef5ff',
            levels: [
                {
                    name: '百以内数的认识',
                    icon: '🔢',
                    unit: '二上 · 100 以内数的组成与比较',
                    intro: '从 20 以内扩展到 100 以内，先弄清十位和个位！',
                    passage: null,
                    questions: [
                        { q: '68 里面有（ ）个十和（ ）个一。', options: ['6 个十和 8 个一', '8 个十和 6 个一', '6 个十和 6 个一'], answer: 0, explain: '68 的十位是 6、个位是 8，所以 68 = 60 + 8 = 6 个十和 8 个一。' },
                        { q: '下面哪个数最大？', options: ['79', '97', '89'], answer: 1, explain: '先比十位：97 的十位是 9，比 79（7）和 89（8）都大。' },
                        { q: '与 80 相邻的两个数是？', options: ['78 和 79', '79 和 81', '81 和 82'], answer: 1, explain: '相邻数是紧挨着的前一个和后一个：80 - 1 = 79，80 + 1 = 81。' },
                        { q: '5 个十和 3 个一合起来是？', options: ['35', '53', '50'], answer: 1, explain: '5 个十是 50，再加 3 个一是 53；注意十位和个位的位置不要写反。' },
                        { q: '下面的数中，个位上是 6 的是？', options: ['62', '76', '60'], answer: 1, explain: '76 的右起第一位（个位）是 6；62 的个位是 2，60 的个位是 0。' }
                    ]
                },
                {
                    name: '进位加与退位减',
                    icon: '➕',
                    unit: '二上 · 100 以内加减法',
                    intro: '满十进一、退一当十，竖式计算要细心！',
                    passage: null,
                    questions: [
                        { q: '38 + 25 = ?', options: ['53', '63', '73'], answer: 1, explain: '个位 8 + 5 = 13，写 3 进 1；十位 3 + 2 + 1 = 6，结果是 63。' },
                        { q: '71 - 36 = ?', options: ['35', '45', '37'], answer: 0, explain: '个位 1 不够减 6，向十位借 1 当 10：11 - 6 = 5；十位 6 - 3 = 3，得 35。' },
                        { q: '46 + 28 - 19 = ?', options: ['54', '55', '45'], answer: 1, explain: '从左到右算：46 + 28 = 74，74 - 19 = 55。' },
                        { q: '（ ）+ 27 = 60', options: ['23', '33', '43'], answer: 1, explain: '求一个加数用减法：60 - 27 = 33，检验 33 + 27 = 60。' },
                        { q: '50 - 18 = ?', options: ['22', '42', '32'], answer: 2, explain: '个位 0 不够减 8，借位后 10 - 8 = 2；十位 4 - 1 = 3，得 32。' }
                    ]
                },
                {
                    name: '乘法初体验',
                    icon: '✖️',
                    unit: '二上 · 几个几与乘法口诀',
                    intro: '相同加数连加可以写成乘法，又快又方便！',
                    passage: null,
                    questions: [
                        { q: '3 + 3 + 3 + 3 改写成乘法算式是？', options: ['3 × 4', '3 + 4', '4 × 4'], answer: 0, explain: '这是 4 个 3 相加，写作 3 × 4（或 4 × 3），表示 4 个 3。' },
                        { q: '4 × 5 读作？', options: ['4 加 5', '4 乘 5', '5 除以 4'], answer: 1, explain: '“×”是乘号，读作“乘”，所以 4 × 5 读作“4 乘 5”。' },
                        { q: '口诀“三五十五”可以算出？', options: ['3 × 5 = 15', '3 + 5 = 15', '5 - 3 = 15'], answer: 0, explain: '乘法口诀用于求积：3 × 5 = 15；而 3 + 5 = 8，不是 15。' },
                        { q: '每只小船坐 3 人，4 只小船一共坐几人？', options: ['7 人', '12 人', '9 人'], answer: 1, explain: '求 4 个 3 是多少，用乘法：3 × 4 = 12（人）；7 人是误用了加法 3 + 4。' },
                        { q: '2 × 6 = ?', options: ['10', '14', '12'], answer: 2, explain: '口诀“二六十二”，所以 2 × 6 = 12。' }
                    ]
                },
                {
                    name: '图形与角',
                    icon: '📐',
                    unit: '二上 · 平面图形与直角、锐角、钝角',
                    intro: '认识三种角，会用三角尺比一比！',
                    passage: null,
                    questions: [
                        { q: '长方形有几条边、几个角？', options: ['3 条边 3 个角', '4 条边 4 个角', '4 条边 2 个角'], answer: 1, explain: '长方形有 4 条边、4 个角，且 4 个角都是直角，对边相等。' },
                        { q: '三角尺上最大的角是？', options: ['直角', '锐角', '钝角'], answer: 0, explain: '常用三角尺有一个直角和两个锐角，直角是其中最大的角。' },
                        { q: '比直角小的角叫？', options: ['钝角', '锐角', '平角'], answer: 1, explain: '锐角 < 直角 < 钝角；比直角小的是锐角。' },
                        { q: '比直角大的角叫？', options: ['锐角', '直角', '钝角'], answer: 2, explain: '钝角比直角大、比平角小；可以用三角尺的直角去比一比。' },
                        { q: '正方形和长方形相同的地方是？', options: ['四条边都一样长', '都有 4 个直角', '都是圆形'], answer: 1, explain: '两者都有 4 条边、4 个直角；只有正方形的四条边才都一样长。' }
                    ]
                },
                {
                    name: '时间与应用',
                    icon: '⏰',
                    unit: '二上 · 几时几分与两步应用',
                    intro: '会看钟面、会算时间，还能解决生活中的小问题！',
                    passage: null,
                    questions: [
                        { q: '钟面上分针指着 12，时针指着 8，是？', options: ['8 时', '12 时 8 分', '8 时 12 分'], answer: 0, explain: '分针指 12 表示整时，时针指 8 就是 8 时（8:00）。' },
                        { q: '1 时 = （ ）分', options: ['10 分', '60 分', '100 分'], answer: 1, explain: '钟面一圈有 60 小格，分针走一圈是 60 分，正好时针走 1 大格（1 时）。' },
                        { q: '小明 8 时 30 分到校，9 时上课，还有多久上课？', options: ['20 分', '30 分', '40 分'], answer: 1, explain: '从 8:30 到 9:00 经过 30 分钟，即半小时。' },
                        { q: '一本书 80 页，第一天看 26 页，第二天看 34 页，两天共看几页？', options: ['50 页', '54 页', '60 页'], answer: 2, explain: '求“共看”用加法：26 + 34 = 60（页）；80 页是全书页数，本题用不上。' },
                        { q: '30 分也可以说成？', options: ['半小时', '一刻钟', '1 小时'], answer: 0, explain: '1 时 = 60 分，30 分正好是 60 分的一半，即半小时；一刻钟是 15 分。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '二上数与运算、乘法、图形与时间综合挑战！',
            finalPool: [
                { q: '90 里面有（ ）个十。', options: ['8', '9', '10'], answer: 1, explain: '90 = 9 × 10，里面有 9 个十。' },
                { q: '45 + 38 = ?', options: ['73', '83', '93'], answer: 1, explain: '个位 5 + 8 = 13 进 1，十位 4 + 3 + 1 = 8，得 83。' },
                { q: '82 - 47 = ?', options: ['35', '45', '25'], answer: 0, explain: '个位借位 12 - 7 = 5，十位 7 - 4 = 3，得 35。' },
                { q: '5 × 4 = ?', options: ['9', '24', '20'], answer: 2, explain: '口诀“四五二十”，5 × 4 = 20。' },
                { q: '6 + 6 + 6 改写成乘法是？', options: ['6 × 3', '6 × 6', '3 + 6'], answer: 0, explain: '这是 3 个 6 相加，写作 6 × 3。' },
                { q: '“二八十六”可以算出？', options: ['2 + 8 = 16', '8 ÷ 2 = 16', '8 × 2 = 16'], answer: 2, explain: '乘法口诀给出乘法算式的积：8 × 2 = 16。' },
                { q: '直角、锐角、钝角中最小的是？', options: ['直角', '锐角', '钝角'], answer: 1, explain: '锐角 < 直角 < 钝角，最小的是锐角。' },
                { q: '半小时 = （ ）分', options: ['15', '30', '60'], answer: 1, explain: '1 时 = 60 分，半小时就是 30 分。' },
                { q: '钟面上时针指着 3，分针指着 12，是？', options: ['3 时', '12 时 3 分', '3 时 12 分'], answer: 0, explain: '分针指 12 是整时，时针指 3 就是 3 时。' },
                { q: '一辆车限坐 4 人，3 辆车最多坐几人？', options: ['7 人', '12 人', '9 人'], answer: 1, explain: '求 3 个 4 是多少：4 × 3 = 12（人）。' },
                { q: '商店有 65 个苹果，卖出 28 个，还剩几个？', options: ['37 个', '47 个', '43 个'], answer: 0, explain: '卖出用减法：65 - 28 = 37（个）。' },
                { q: '找规律：10、20、30、（ ）、50', options: ['35', '40', '45'], answer: 1, explain: '每次增加 10，30 + 10 = 40。' }
            ]
        }
    ]
};

var REVIEW = {
    label: '二年级 · 综合复习',
    subtitle: '二年级上下册巩固 · 牛津上海版 2A+2B / 语文二上二下 / 沪教版数学二上二下',
    subjects: [
        {
            id: 'english',
            name: '英语',
            icon: '🔤',
            tagline: '牛津上海版 2A+2B · 综合复习',
            color: '#f26d7d',
            soft: '#fff0f2',
            levels: [
                {
                    name: '五官与感觉',
                    icon: '👀',
                    unit: '2B Module 1 · 感官与形容词',
                    intro: '用 see、hear、touch、taste 说说你感受到的世界！',
                    passage: null,
                    questions: [
                        { q: '— How does the apple taste?（尝起来）  — ____', options: ['It\'s sweet.', 'It\'s soft.', 'It\'s blue.'], answer: 0, explain: 'taste 问味道，苹果尝起来是甜的 sweet；soft（软）是摸起来的感觉。' },
                        { q: '“摸起来硬的”英文是？', options: ['soft', 'hard', 'smooth'], answer: 1, explain: 'hard 是硬的，soft 是软的，smooth 是光滑的，都是描述触感的词。' },
                        { q: '选出不同类的单词：', options: ['sweet', 'sour', 'elephant'], answer: 2, explain: 'sweet（甜的）和 sour（酸的）都是味道；elephant（大象）是动物。' },
                        { q: '— What can you hear?  — ____', options: ['I can hear a bird.', 'I can see a bird.', 'It\'s hard.'], answer: 0, explain: 'hear 是“听见”，用 I can hear... 回答；see 是“看见”，不能混用。' },
                        { q: '柠檬尝起来通常是？', options: ['sour', 'sweet', 'salty'], answer: 0, explain: '柠檬是酸的 sour；sweet 是甜，salty 是咸。' }
                    ]
                },
                {
                    name: '玩具与衣物',
                    icon: '🧸',
                    unit: '2B Module 2 · 玩具、衣服与物主',
                    intro: '会问 Whose...? 会用 They are... 描述衣物！',
                    passage: null,
                    questions: [
                        { q: '— Whose T-shirt is it?  — ____', options: ['It\'s my T-shirt.', 'It\'s red.', 'Yes, I do.'], answer: 0, explain: 'Whose 问“是谁的”，要用物主回答：It\'s my T-shirt.；It\'s red 答的是颜色。' },
                        { q: '“毛衣”的英文是？', options: ['coat', 'sweater', 'skirt'], answer: 1, explain: 'sweater 是毛衣；coat 是外套，skirt 是短裙。' },
                        { q: '选出不同类的单词：', options: ['kite', 'robot', 'apple'], answer: 2, explain: 'kite（风筝）和 robot（机器人）都是玩具；apple 是水果。' },
                        { q: '— What colour are your shoes?  — ____', options: ['It\'s blue.', 'They are black.', 'I\'m fine.'], answer: 1, explain: 'shoes 是复数，要用 They are... 回答；It\'s 只用于单数。' },
                        { q: '天冷下雨出门，最适合穿？', options: ['T-shirt', 'coat', 'skirt'], answer: 1, explain: 'coat 是外套，能防风挡雨；T-shirt 和 skirt 较薄，不适合冷天。' }
                    ]
                },
                {
                    name: '季节与天气',
                    icon: '🌦️',
                    unit: '2B Module 3 · 四季与天气',
                    intro: '四季轮转， weather 怎么说？一起复习！',
                    passage: null,
                    questions: [
                        { q: '树叶变黄、天气变凉的季节是？', options: ['spring', 'autumn', 'summer'], answer: 1, explain: 'autumn 是秋天，树叶变黄落下、天气转凉；spring 是春天，summer 是夏天。' },
                        { q: '— How is the weather?（正在下雨）  — ____', options: ['It\'s rainy.', 'It\'s spring.', 'It\'s a dog.'], answer: 0, explain: 'How is the weather 问天气，用 It\'s + 天气词回答：It\'s rainy.' },
                        { q: '冬天很冷，我们可以？', options: ['fly a kite', 'make a snowman', 'swim in the sea'], answer: 1, explain: '下雪的冬天可以堆雪人 make a snowman；放风筝多在春秋，游泳多在夏天。' },
                        { q: '选出不同类的单词：', options: ['spring', 'summer', 'sunny'], answer: 2, explain: 'spring 和 summer 是季节；sunny（晴朗的）是天气形容词。' },
                        { q: '— What season is it?（春天）  — ____', options: ['It\'s spring.', 'It\'s sunny.', 'It\'s a flower.'], answer: 0, explain: 'What season 问季节，答 It\'s spring.；How is the weather 才答 It\'s sunny.' }
                    ]
                },
                {
                    name: '句型小诊所',
                    icon: '📐',
                    unit: '2A+2B · be 动词、can 与介词',
                    intro: '单复数、人称和方位介词，是二年级语法的重点！',
                    passage: null,
                    questions: [
                        { q: 'The books ____ on the desk.', options: ['is', 'am', 'are'], answer: 2, explain: 'books 是复数，be 动词用 are；is 配单数，am 只配 I。' },
                        { q: '— Can your brother ride a bike?  — Yes, ____ can.', options: ['she', 'he', 'it'], answer: 1, explain: 'brother 是男性，用 he 指代；she 指女性，it 指物品或动物。' },
                        { q: 'The cat is ____ the chair.（在椅子下面）', options: ['under', 'on', 'in'], answer: 0, explain: '“在……下面”用 under；on 是在上面，in 是在里面。' },
                        { q: '— ____ does the lemon taste?  — It\'s sour.', options: ['What', 'How', 'Who'], answer: 1, explain: '问“尝起来怎么样”用 How does... taste?；回答是味道形容词 sour。' },
                        { q: 'I ____ a new friend at school.', options: ['have', 'has', 'am'], answer: 0, explain: '主语 I 搭配 have；has 用于 he/she/it；am 后面不能直接接 a new friend 表示“有”。' }
                    ]
                },
                {
                    name: '阅读小读者',
                    icon: '📖',
                    unit: '2A+2B 综合短文 · 细节与推理',
                    intro: '读一读 Danny 的星期天，找找文中的小线索！',
                    passage: 'Hello, I am Danny. I am eight years old. Today is Sunday. It is sunny and warm. I go to the park with my father. I can see a red kite in the sky. The kite is high. I can hear a little bird in the tree. My father has a new ball. It is soft and white. We play with the ball. I am very happy.',
                    questions: [
                        { q: 'How old is Danny?', options: ['Seven.', 'Eight.', 'Nine.'], answer: 1, explain: '文中 I am eight years old 说明 Danny 八岁。' },
                        { q: 'What colour is the kite?', options: ['Red.', 'White.', 'Blue.'], answer: 0, explain: '文中 a red kite 说明风筝是红色的；white 是球的白色，别看混。' },
                        { q: 'How does the ball feel?', options: ['Hard.', 'Soft.', 'Rough.'], answer: 1, explain: '文中 It is soft and white，说明球摸起来软软的。' },
                        { q: '推理题：Why is Danny happy?', options: ['He plays with his father in the park.', 'He is at school.', 'He has no toys.'], answer: 0, explain: '文中写他和爸爸去公园、一起玩球，最后说 I am very happy，可推出原因；另两项与文中矛盾。' },
                        { q: 'What can Danny hear?', options: ['A car.', 'A bird.', 'A cat.'], answer: 1, explain: '文中 I can hear a little bird in the tree，听见的是小鸟。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '2A+2B 词汇、句型、语法与阅读全面检测！',
            finalPool: [
                { q: '“硬的”英文是？', options: ['soft', 'hard', 'smooth'], answer: 1, explain: 'hard 是硬的；soft 是软的，smooth 是光滑的。' },
                { q: '— How does the soup taste?（咸）  — ____', options: ['It\'s salty.', 'It\'s sour.', 'It\'s hard.'], answer: 0, explain: 'salty 是咸的；sour 是酸的，hard 描述触感不是味道。' },
                { q: '“袜子”的英文是？', options: ['shoes', 'socks', 'shirt'], answer: 1, explain: 'socks 是袜子（常以复数出现）；shoes 是鞋，shirt 是衬衫。' },
                { q: '选出不同类：', options: ['winter', 'rainy', 'spring'], answer: 1, explain: 'winter 和 spring 是季节；rainy 是天气词。' },
                { q: 'It ____ cold in winter.', options: ['is', 'are', 'am'], answer: 0, explain: 'It 是第三人称单数，be 动词用 is。' },
                { q: '— Whose ball is it?  — ____', options: ['It\'s Tom.', 'It\'s Tom\'s ball.', 'He is Tom.'], answer: 1, explain: 'Whose 问归属，要回答“某人的”：It\'s Tom\'s ball.。' },
                { q: '— What season is it?（夏天）  — ____', options: ['It\'s summer.', 'It\'s windy.', 'It\'s a sun.'], answer: 0, explain: 'What season 问季节，答 It\'s summer.；windy 是天气。' },
                { q: 'I can ____ in summer.', options: ['swim', 'swims', 'swimming'], answer: 0, explain: 'can 后接动词原形 swim。' },
                { q: 'The pencil is ____ the pencil-box.（在铅笔盒里）', options: ['on', 'in', 'under'], answer: 1, explain: '“在……里面”用 in。' },
                { q: '“晴朗的”英文是？', options: ['rainy', 'cloudy', 'sunny'], answer: 2, explain: 'sunny 是晴朗的；rainy 下雨的，cloudy 多云的。' },
                { q: '— How many shoes?（两只）  — ____', options: ['Two shoes.', 'It\'s a shoe.', 'Yes, I do.'], answer: 0, explain: 'How many 问数量，答“数字 + 复数名词”：Two shoes.' },
                { q: '“又甜又软”怎么说？', options: ['sweet and soft', 'sour and hard', 'salty and rough'], answer: 0, explain: 'sweet（甜的）+ soft（软的）正好对应“又甜又软”。' }
            ]
        },
        {
            id: 'chinese',
            name: '语文',
            icon: '📖',
            tagline: '部编版 · 二年级上下册复习',
            color: '#f59e42',
            soft: '#fff5eb',
            levels: [
                {
                    name: '字词积累关',
                    icon: '🔤',
                    unit: '二上二下 · 多音字、近反义词与成语',
                    intro: '多音字读准、成语懂义，字词基本功大复习！',
                    passage: null,
                    questions: [
                        { q: '“长”在“长大”中读什么？', options: ['cháng', 'zhǎng', '两个读音都可以'], answer: 1, explain: '表示“生长、成长”读 zhǎng（长大、长高）；表示长度读 cháng（长短）。' },
                        { q: '“著名”的近义词是？', options: ['有名', '普通', '陌生'], answer: 0, explain: '“著名”和“有名”都表示名气大；“普通”“陌生”不是近义词。' },
                        { q: '成语“亡羊补牢”告诉我们？', options: ['出了问题及时补救还不晚', '羊丢了就不用管了', '要多养几只羊'], answer: 0, explain: '羊丢了及时修羊圈，还能避免再丢，比喻出错后及时补救为时不晚。' },
                        { q: '“考虑、思考”中的“虑”是什么意思？', options: ['担心、思索', '空心、不真实', '老虎'], answer: 0, explain: '“虑”带心字底，与心里思索、担忧有关；“虚”是空，“虎”是动物。' },
                        { q: '“自言自语”属于哪种构词方式？', options: ['AABB', 'ABAC', 'ABAB'], answer: 1, explain: '第 1、3 字都是“自”，是 ABAC 式；同类还有自作自受、无边无际。' }
                    ]
                },
                {
                    name: '句子运用关',
                    icon: '✏️',
                    unit: '二下 · 修辞、关联词与语病',
                    intro: '比喻、拟人和关联词，用对了句子更生动！',
                    passage: null,
                    questions: [
                        { q: '“弯弯的月亮像小船。”用了什么修辞？', options: ['比喻', '拟人', '夸张'], answer: 0, explain: '把月亮比作小船，有本体、喻体和比喻词“像”，是比喻句。' },
                        { q: '“小鸟在枝头唱歌。”用了什么修辞？', options: ['比喻', '拟人', '排比'], answer: 1, explain: '“唱歌”本是人的行为，这里赋予小鸟，是拟人；句中没有“像”等比喻词。' },
                        { q: '（ ）天下雨了，（ ）我们还是按时到校了。', options: ['因为……所以……', '虽然……但是……', '一边……一边……'], answer: 1, explain: '前后意思转折（下雨本会影响到校，但还是到了），用“虽然……但是……”。' },
                        { q: '“他一会儿看书，一会儿写字”中“一会儿……一会儿……”表示？', options: ['两件事交替进行', '事情已经结束', '还没开始做'], answer: 0, explain: '这个关联词表示动作轮换、交替发生。' },
                        { q: '下面句子没有语病的是？', options: ['我看见了动听的歌声。', '我听见了动听的歌声。', '我唱了动听的歌声。'], answer: 1, explain: '“歌声”要用耳朵“听见”；“看见”搭配不当，“唱了歌声”也不通顺。' }
                    ]
                },
                {
                    name: '古诗积累关',
                    icon: '🏮',
                    unit: '二上二下 · 必背古诗',
                    intro: '春景、夏荷、秋思，二年级古诗一起背起来！',
                    passage: null,
                    questions: [
                        { q: '草长莺飞二月天，（ ）。', options: ['拂堤杨柳醉春烟', '忙趁东风放纸鸢', '一行白鹭上青天'], answer: 0, explain: '出自高鼎《村居》首两句：“草长莺飞二月天，拂堤杨柳醉春烟。”' },
                        { q: '儿童散学归来早，（ ）。', options: ['拂堤杨柳醉春烟', '忙趁东风放纸鸢', '二月春风似剪刀'], answer: 1, explain: '《村居》后两句：“儿童散学归来早，忙趁东风放纸鸢。”纸鸢就是风筝。' },
                        { q: '不知细叶谁裁出，（ ）。', options: ['二月春风似剪刀', '万条垂下绿丝绦', '碧玉妆成一树高'], answer: 0, explain: '出自贺知章《咏柳》，把春风比作剪刀，裁出了细细的柳叶。' },
                        { q: '接天莲叶无穷碧，（ ）。', options: ['映日荷花别样红', '窗含西岭千秋雪', '门泊东吴万里船'], answer: 0, explain: '出自杨万里《晓出净慈寺送林子方》，描写六月西湖的荷花。' },
                        { q: '“窗含西岭千秋雪”的下一句是？', options: ['两个黄鹂鸣翠柳', '门泊东吴万里船', '一行白鹭上青天'], answer: 1, explain: '出自杜甫《绝句》：“窗含西岭千秋雪，门泊东吴万里船。”' }
                    ]
                },
                {
                    name: '课文回顾关',
                    icon: '📚',
                    unit: '二上二下 · 课文内容与寓意',
                    intro: '经典课文里藏着不少智慧，你还记得吗？',
                    passage: null,
                    questions: [
                        { q: '《曹冲称象》中，曹冲用什么办法称出大象的重量？', options: ['造一杆很大的秤', '用船和石头分批替换', '把大象分成几块'], answer: 1, explain: '先把大象赶上船画线，再换装石头到同一吃水线，分批称石头相加，既聪明又不伤害大象。' },
                        { q: '《坐井观天》告诉我们？', options: ['看问题要开阔眼界，不能目光短浅', '井里的水很凉', '青蛙不该和小鸟说话'], answer: 0, explain: '青蛙坐在井里只看见井口大的天，比喻眼界狭小、见识有限。' },
                        { q: '《狐假虎威》中，老虎被谁蒙住了？', options: ['小兔子', '狐狸', '小松鼠'], answer: 1, explain: '狐狸借着老虎的威风吓跑百兽，老虎却以为是百兽怕狐狸，这就是“狐假虎威”。' },
                        { q: '《小马过河》中，小马最后怎样才知道河水深浅？', options: ['只听老牛的话就直接过', '自己亲自试着过河', '干脆不去了'], answer: 1, explain: '老牛说浅、松鼠说深，因为各自身高不同；小马亲自尝试，发现河水既不像老牛说的那么浅，也不像松鼠说的那么深。' },
                        { q: '《植物妈妈有办法》中，蒲公英靠什么传播种子？', options: ['风', '水流', '太阳晒'], answer: 0, explain: '蒲公英种子有轻盈的绒毛，风一吹就乘着风出发；苍耳靠动物带，豌豆靠太阳晒弹射。' }
                    ]
                },
                {
                    name: '短文阅读关',
                    icon: '🍂',
                    unit: '综合阅读 · 细节、词句与推理',
                    intro: '读一读秋天的果园，看看谁能答对推理题！',
                    passage: '秋天来了，果园里热闹起来。苹果穿上了红衣裳，梨子挂满了枝头，一串串葡萄像紫色的珍珠。小松鼠在树上忙着摘松果，它把松果埋进土里，准备过冬。小青蛙也不闲着，它加紧挖洞，打算好好睡一个冬天。大家都在为冬天做准备呢！',
                    questions: [
                        { q: '文中把葡萄比作什么？', options: ['红衣裳', '紫色的珍珠', '小灯笼'], answer: 1, explain: '“一串串葡萄像紫色的珍珠”用了比喻，把葡萄比作紫珍珠。' },
                        { q: '小松鼠把松果埋进土里是为了？', options: ['给朋友送礼物', '准备过冬的食物', '种出苹果树'], answer: 1, explain: '文中写它埋松果“准备过冬”，这是松鼠贮存食物的习性。' },
                        { q: '小青蛙打算做什么？', options: ['挖洞冬眠', '去远方旅行', '帮松鼠摘松果'], answer: 0, explain: '文中“小青蛙加紧挖洞，打算好好睡一个冬天”，说的就是冬眠。' },
                        { q: '推理题：最后一句“大家都在为冬天做准备”中的“大家”主要指？', options: ['果园里所有的水果', '小松鼠和小青蛙等小动物', '只有小松鼠'], answer: 1, explain: '前文分别写松鼠存粮、青蛙挖洞，都是动物为过冬做准备；“大家”指这些小动物。' },
                        { q: '“热闹起来”在文中形容果园怎样的景象？', options: ['果子成熟、生机勃勃', '很多人在争吵', '天气特别寒冷'], answer: 0, explain: '结合后文果子成熟、动物忙碌，可知“热闹”写的是丰收忙碌、充满生机的景象。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '字词、句子、古诗、课文与阅读综合检测！',
            finalPool: [
                { q: '“重”在“重复”中读什么？', options: ['zhòng', 'chóng', 'zhōng'], answer: 1, explain: '表示“再、又一次”读 chóng（重复、重来）；表示重量读 zhòng。' },
                { q: '“漂亮”的反义词是？', options: ['好看', '丑陋', '干净'], answer: 1, explain: '“漂亮”与“丑陋”意思相反；“好看”是近义词。' },
                { q: '成语“画蛇添足”比喻？', options: ['多此一举，反而不好', '画得又快又好', '把脚画得太大'], answer: 0, explain: '蛇本来没有脚，给蛇添上脚反而输了，比喻做了多余的事把事情弄糟。' },
                { q: '“湖面平静得像一面镜子。”是？', options: ['拟人句', '比喻句', '问句'], answer: 1, explain: '把平静的湖面比作镜子，有比喻词“像”，是比喻句。' },
                { q: '虽然……（ ）……', options: ['但是', '所以', '而且'], answer: 0, explain: '“虽然……但是……”表示转折关系；“因为……所以……”表示因果。' },
                { q: '草长莺飞二月天，拂堤杨柳醉（ ）。', options: ['春烟', '春风雨', '春风'], answer: 0, explain: '出自高鼎《村居》，“拂堤杨柳醉春烟”写杨柳在春日雾气中轻轻摇摆。' },
                { q: '《咏柳》的作者是？', options: ['杨万里', '贺知章', '高鼎'], answer: 1, explain: '《咏柳》是唐代诗人贺知章的作品。' },
                { q: '“映日荷花别样红”的上一句是？', options: ['接天莲叶无穷碧', '窗含西岭千秋雪', '儿童散学归来早'], answer: 0, explain: '出自杨万里《晓出净慈寺送林子方》。' },
                { q: '《坐井观天》里，青蛙认为天？', options: ['无边无际', '只有井口那么大', '全是乌云'], answer: 1, explain: '青蛙坐在井底，抬头只看到井口那么大的天，小鸟才告诉它天无边无际。' },
                { q: '《狐假虎威》中，百兽真正害怕的是？', options: ['狐狸', '老虎', '小鹿'], answer: 1, explain: '百兽怕的是跟在狐狸身后的老虎；狐狸只是借老虎的威风吓唬大家。' },
                { q: '“自言自语”中第 1 和第 3 个字都是？', options: ['自', '言', '语'], answer: 0, explain: '“自言自语”是 ABAC 式：自己跟自己说话。' },
                { q: '“他跑得真快呀（ ）”应填？', options: ['。', '？', '！'], answer: 2, explain: '“真……呀”表达赞叹语气，末尾用感叹号。' }
            ]
        },
        {
            id: 'math',
            name: '数学',
            icon: '🔢',
            tagline: '沪教版 · 二年级上下册复习',
            color: '#4a8cff',
            soft: '#eef5ff',
            levels: [
                {
                    name: '有余数的除法',
                    icon: '➗',
                    unit: '二下 · 有余数除法与验算',
                    intro: '分完还剩几个？记住“余数一定要比除数小”！',
                    passage: null,
                    questions: [
                        { q: '17 ÷ 5 = 3 ……（ ）', options: ['1', '2', '3'], answer: 1, explain: '5 × 3 = 15，17 - 15 = 2，所以余数是 2，且 2 < 5。' },
                        { q: '在有余数的除法里，余数必须？', options: ['比除数大', '比除数小', '和除数相等'], answer: 1, explain: '如果余数大于或等于除数，就还能再分一次，说明商小了；所以余数 < 除数。' },
                        { q: '23 个苹果每 4 个装一袋，最多装满几袋？', options: ['5 袋', '6 袋', '4 袋'], answer: 0, explain: '23 ÷ 4 = 5（袋）……3（个），剩下的 3 个不够装满一袋，所以最多 5 袋。' },
                        { q: '□ ÷ 6 = 4 …… 3，被除数是？', options: ['24', '27', '21'], answer: 1, explain: '被除数 = 除数 × 商 + 余数 = 6 × 4 + 3 = 27。' },
                        { q: '26 ÷ 4 = 6 …… 2，验算正确的是？', options: ['4 × 6 + 2 = 26', '4 × 6 - 2 = 26', '4 + 6 + 2 = 26'], answer: 0, explain: '验算有余数除法：除数 × 商 + 余数 = 被除数，即 4 × 6 + 2 = 26。' }
                    ]
                },
                {
                    name: '乘除法口诀',
                    icon: '✖️',
                    unit: '二上二下 · 2–9 乘法口诀与除法',
                    intro: '口诀背得熟，乘除法算得又快又准！',
                    passage: null,
                    questions: [
                        { q: '7 × 8 = ?', options: ['54', '56', '64'], answer: 1, explain: '口诀“七八五十六”，所以 7 × 8 = 56。' },
                        { q: '63 ÷ 9 = ?', options: ['6', '8', '7'], answer: 2, explain: '想口诀“七九六十三”：9 × 7 = 63，所以 63 ÷ 9 = 7。' },
                        { q: '（ ）× 6 = 42', options: ['7', '8', '6'], answer: 0, explain: '用积除以已知因数：42 ÷ 6 = 7，所以括号里填 7（六七四十二）。' },
                        { q: '72 ÷ 8 = ?', options: ['9', '8', '7'], answer: 0, explain: '口诀“八九七十二”：8 × 9 = 72，所以 72 ÷ 8 = 9。' },
                        { q: '9 × 9 = ?', options: ['72', '81', '18'], answer: 1, explain: '口诀“九九八十一”，9 × 9 = 81；别和“八九七十二”记混。' }
                    ]
                },
                {
                    name: '万以内数加减',
                    icon: '🔢',
                    unit: '二下 · 三位数认识与加减法',
                    intro: '数位对齐、从个位算起，满十进一、退一当十！',
                    passage: null,
                    questions: [
                        { q: '读作“四百零六”的数是？', options: ['460', '406', '4006'], answer: 1, explain: '四百零六：百位 4、十位 0、个位 6，写作 406；中间有 0 时要读“零”。' },
                        { q: '下面哪个数最接近 500？', options: ['498', '520', '450'], answer: 0, explain: '498 与 500 只差 2；520 差 20，450 差 50，所以 498 最接近。' },
                        { q: '345 + 218 = ?', options: ['553', '563', '453'], answer: 1, explain: '个位 5 + 8 = 13 写 3 进 1；十位 4 + 1 + 1 = 6；百位 3 + 2 = 5，得 563。' },
                        { q: '600 - 247 = ?', options: ['353', '363', '453'], answer: 0, explain: '连续退位：个位 10 - 7 = 3，十位 9 - 4 = 5，百位 5 - 2 = 3，得 353。' },
                        { q: '一个数百位是 7、十位是 0、个位是 9，这个数是？', options: ['790', '709', '970'], answer: 1, explain: '按百、十、个位依次写 7、0、9，即 709；十位是 0 不能漏写。' }
                    ]
                },
                {
                    name: '单位与换算',
                    icon: '📏',
                    unit: '二下 · 长度、质量与时间单位',
                    intro: '米和厘米、千克和克、分和秒，用对了才准确！',
                    passage: null,
                    questions: [
                        { q: '1 米 = （ ）厘米', options: ['10', '100', '60'], answer: 1, explain: '1 米 = 100 厘米；10 厘米是 1 分米。' },
                        { q: '1 千克 = （ ）克', options: ['100', '1000', '10'], answer: 1, explain: '“千”克就是一千克，等于 1000 克。' },
                        { q: '数学课本的长边大约长？', options: ['20 厘米', '2 米', '20 米'], answer: 0, explain: '课本长边约二十多厘米；2 米、20 米都太长，不符合实际。' },
                        { q: '1 分 = （ ）秒', options: ['30', '60', '100'], answer: 1, explain: '1 时 = 60 分，1 分 = 60 秒，都是六十进制。' },
                        { q: '一个鸡蛋大约重？', options: ['50 克', '50 千克', '5 千克'], answer: 0, explain: '一个鸡蛋约 50 克；50 千克差不多是一个小朋友的体重，明显太重。' }
                    ]
                },
                {
                    name: '倍与应用',
                    icon: '🧩',
                    unit: '二上二下 · 倍的认识、规律与两步应用',
                    intro: '找准“一份数”，理清两步应用题的数量关系！',
                    passage: null,
                    questions: [
                        { q: '红花 4 朵，黄花是红花的 3 倍，黄花有几朵？', options: ['7 朵', '12 朵', '9 朵'], answer: 1, explain: '“3 倍”表示 3 个 4：4 × 3 = 12（朵）；4 + 3 = 7 是把倍数当成多几，不对。' },
                        { q: '找规律填数：1、4、7、10、（ ）', options: ['12', '13', '14'], answer: 1, explain: '每次加 3：10 + 3 = 13。' },
                        { q: '小明 8 张卡片，小红比小明多 5 张，两人共几张？', options: ['13 张', '21 张', '16 张'], answer: 1, explain: '两步计算：小红 8 + 5 = 13（张），两人共 8 + 13 = 21（张）；13 只是小红的张数。' },
                        { q: '故事书 95 页，已看 48 页，还剩多少页？', options: ['47 页', '53 页', '43 页'], answer: 0, explain: '用总页数减去已看页数：95 - 48 = 47（页）。' },
                        { q: '3 个小朋友平均分 12 块糖，每人分几块？', options: ['3 块', '4 块', '5 块'], answer: 1, explain: '平均分用除法：12 ÷ 3 = 4（块），验算 4 × 3 = 12。' }
                    ]
                }
            ],
            finalUnit: '12 道综合题 · 60 秒挑战',
            finalIntro: '二年级上下册计算、单位、倍数与应用综合挑战！',
            finalPool: [
                { q: '29 ÷ 6 = 4 ……（ ）', options: ['4', '5', '3'], answer: 1, explain: '6 × 4 = 24，29 - 24 = 5，余数 5 小于除数 6。' },
                { q: '余数不能等于或超过？', options: ['被除数', '除数', '商'], answer: 1, explain: '余数必须比除数小，否则还能继续分。' },
                { q: '8 × 7 = ?', options: ['54', '56', '63'], answer: 1, explain: '口诀“七八五十六”，8 × 7 = 56。' },
                { q: '48 ÷ 6 = ?', options: ['7', '9', '8'], answer: 2, explain: '口诀“六八四十八”，48 ÷ 6 = 8。' },
                { q: '508 读作？', options: ['五百零八', '五百八十', '五千零八'], answer: 0, explain: '十位为 0 要读“零”，读作五百零八；五百八十写作 580。' },
                { q: '432 + 189 = ?', options: ['621', '611', '521'], answer: 0, explain: '个位 2 + 9 = 11 进 1，十位 3 + 8 + 1 = 12 进 1，百位 4 + 1 + 1 = 6，得 621。' },
                { q: '1000 - 356 = ?', options: ['654', '644', '744'], answer: 1, explain: '连续退位：1000 - 356 = 644，验算 644 + 356 = 1000。' },
                { q: '2 米 = （ ）厘米', options: ['20', '200', '100'], answer: 1, explain: '1 米 = 100 厘米，2 米 = 200 厘米。' },
                { q: '4 千克 = （ ）克', options: ['400', '4000', '40'], answer: 1, explain: '1 千克 = 1000 克，4 千克 = 4000 克。' },
                { q: '小兔 5 只，小鸡的只数是小兔的 4 倍，小鸡有几只？', options: ['9 只', '20 只', '15 只'], answer: 1, explain: '求 4 个 5：5 × 4 = 20（只）。' },
                { q: '运来 6 箱牛奶每箱 8 盒，卖出 20 盒，还剩几盒？', options: ['28 盒', '30 盒', '26 盒'], answer: 0, explain: '先求总数 6 × 8 = 48（盒），再减卖出的：48 - 20 = 28（盒）。' },
                { q: '找规律：○ △ △ ○ △ △ ○ （ ）', options: ['○', '△', '□'], answer: 1, explain: '按“○、△、△”三个一组重复，○ 后面接着是 △、△，所以填 △。' }
            ]
        }
    ]
};

module.exports = {
    PREVIEW: PREVIEW,
    REVIEW: REVIEW
};
