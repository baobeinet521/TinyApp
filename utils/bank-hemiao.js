/**
 * 「英语禾苗」课外拓展闯关题库
 * 依据用户提供的《英语禾苗》学习资料总结编写（Review: Welcome-1 / Welcome-2 / Unit1–7）
 * 覆盖：星期与情绪、感官与职业场所、食物与服装、动作与房间、时间表达与
 *       It is time to + 动词短语 / It is time for + 名词 的用法区别。
 * 5 关（每关 7 题）+ 终极快问快答（15 题），共 50 题，每题 3 个选项并附解析。
 */

var HEMIAO = {
    label: '英语禾苗 · 课外拓展',
    subtitle: '课外英语专题 · Welcome-1/2 + Unit1–7 词汇、句型与重点语法',
    subjects: [
        {
            id: 'hemiao',
            name: '英语禾苗',
            icon: '🌱',
            tagline: '课外拓展 · 词汇 + 句型 + It is time to/for',
            color: '#f28b3c',
            soft: '#fff5ea',
            levels: [
                {
                    name: '星期与心情',
                    icon: '📅',
                    unit: 'Welcome-1/2 · 星期与情绪形容词',
                    intro: 'Monday 到 Sunday，还有 Happy、Sad、Tired… 用 Are you / Is he 问心情。',
                    passage: null,
                    questions: [
                        { q: '「星期四」的英文是？', options: ['Tuesday', 'Thursday', 'Saturday'], answer: 1, explain: 'Thursday 是星期四；Tuesday 是星期二，Saturday 是星期六。' },
                        { q: '一周的最后一天「星期日」是？', options: ['Monday', 'Friday', 'Sunday'], answer: 2, explain: 'Sunday 是星期日；Monday 是星期一，Friday 是星期五。' },
                        { q: '「口渴的」英文是？', options: ['Thirsty', 'Hungry', 'Tired'], answer: 0, explain: 'Thirsty 表示口渴，Hungry 是饿，Tired 是累。' },
                        { q: '「兴奋的」英文是？', options: ['Bored', 'Excited', 'Sick'], answer: 1, explain: 'Excited 是兴奋的；Bored 是无聊的，Sick 是生病的。' },
                        { q: '— Are you cold?  — ____', options: ['Yes, I am.', 'No, I\'m not. I\'m tired.', 'No, he isn\'t.'], answer: 1, explain: '资料原句：Are you cold? No, I\'m not, I\'m tired. 问「你」，要用 I 来回答。' },
                        { q: '— Is she thirsty?  — ____', options: ['No, she isn\'t. She is bored.', 'Yes, he is.', 'No, I\'m not.'], answer: 0, explain: '资料原句：Is she thirsty? No, she isn\'t. She is bored. 主语是 she，答句也要用 she。' },
                        { q: '— Is he excited?  — ____', options: ['Yes, I am.', 'Yes, he is.', 'No, she isn\'t.'], answer: 1, explain: 'Is he...? 的肯定回答是 Yes, he is.；Yes, I am 用于回答 Are you...?。' }
                    ]
                },
                {
                    name: '感官·职业·场所',
                    icon: '👩‍⚕️',
                    unit: 'Unit1–2 · 五官感觉、职业与工作地点',
                    intro: 'See、Hear、Smell、Taste、Touch，还有医生、护士、厨师和他们的工作场所。',
                    passage: null,
                    questions: [
                        { q: '「闻、嗅」对应的感官动词是？', options: ['See', 'Smell', 'Taste'], answer: 1, explain: 'Smell 是用鼻子闻；See 是看，Taste 是尝。' },
                        { q: '「摸、触碰」对应的感官动词是？', options: ['Touch', 'Hear', 'Smell'], answer: 0, explain: 'Touch 是用手触摸；Hear 是听见，Smell 是闻到。' },
                        { q: '「消防员」的英文是？', options: ['firefighter', 'pilot', 'bus driver'], answer: 0, explain: 'firefighter 是消防员；pilot 是飞行员，bus driver 是公交司机。' },
                        { q: '「公交司机」的英文是？', options: ['soccer player', 'bus driver', 'police officer'], answer: 1, explain: 'bus driver 是公交司机；soccer player 是足球运动员，police officer 是警察。' },
                        { q: '— Is he a pilot?  — ____', options: ['Yes, she is.', 'Yes, he is.', 'No, I\'m not.'], answer: 1, explain: '资料原句：Is he a pilot? Yes, he is. 问 he 就答 he。' },
                        { q: '— Where is the cook?  — ____', options: ['He\'s / She\'s at the restaurant.', 'He\'s at the hospital.', 'She\'s at school.'], answer: 0, explain: '资料原句：Where is the cook? He\'s / She\'s at the restaurant. 厨师在餐厅。' },
                        { q: 'He\'s a doctor. He ____ a teacher.', options: ['is', 'isn\'t', 'aren\'t'], answer: 1, explain: '资料原句：He isn\'t a teacher. 主语 He 搭配 is / isn\'t，表示「他不是老师」。' }
                    ]
                },
                {
                    name: '食物·服装·穿着',
                    icon: '🍎',
                    unit: 'Unit3–4 · 点餐、喜好与穿着表达',
                    intro: 'I want soup. What are you wearing? 学会说想吃什么、喜欢什么、穿什么。',
                    passage: null,
                    questions: [
                        { q: '「意大利面」的英文是？', options: ['Spaghetti', 'Salad', 'Steak'], answer: 0, explain: 'Spaghetti 是意大利面；Salad 是沙拉，Steak 是牛排。' },
                        { q: '「酸奶」的英文是？', options: ['Butter', 'Yogurt', 'Cheese'], answer: 1, explain: 'Yogurt 是酸奶；Butter 是黄油，Cheese 是奶酪。' },
                        { q: '「运动鞋」的英文是？', options: ['Socks', 'Sneakers', 'Boots'], answer: 1, explain: 'Sneakers 是运动鞋；Socks 是袜子，Boots 是靴子。' },
                        { q: '— What does she want?  — ____', options: ['I want soup.', 'He wants soup.', 'She wants salad.'], answer: 2, explain: '资料原句：What does she want? She wants salad. 第三人称单数 she 后动词加 s。' },
                        { q: 'He ____ want salad.', options: ['don\'t', 'doesn\'t', 'isn\'t'], answer: 1, explain: '资料原句：He doesn\'t want salad. 实义动词 want 的否定，第三人称单数用 doesn\'t。' },
                        { q: '— Does Matt like milk?  — ____', options: ['Yes, he does.', 'Yes, he is.', 'No, she doesn\'t.'], answer: 0, explain: '资料原句：Does Matt like milk? Yes, he does. Does 提问就用 does 回答。' },
                        { q: '— What\'s he wearing?  — ____', options: ['He is eating.', 'He is wearing a yellow shirt and black pants.', 'She is wearing a pink T-shirt.'], answer: 1, explain: '资料原句：He is wearing a yellow shirt and black pants. wearing 问穿着，要用 be wearing 回答。' }
                    ]
                },
                {
                    name: '动作·房间·正在进行',
                    icon: '🛏️',
                    unit: 'Unit5–6 · 现在进行时与 There be 方位',
                    intro: 'What are you doing? I am eating. 还有 There is a bed next to the bookshelf.',
                    passage: null,
                    questions: [
                        { q: '「弹吉他」的英文短语是？', options: ['Play the guitar', 'Watch TV', 'Do homework'], answer: 0, explain: 'Play the guitar 是弹吉他，乐器前要加 the；Watch TV 是看电视，Do homework 是做作业。' },
                        { q: '「客厅」的英文是？', options: ['Bathroom', 'Living room', 'Bedroom'], answer: 1, explain: 'Living room 是客厅；Bathroom 是浴室，Bedroom 是卧室。' },
                        { q: '「书架」的英文是？', options: ['Bookshelf', 'Sofa', 'Clock'], answer: 0, explain: 'Bookshelf 是书架；Sofa 是沙发，Clock 是时钟。' },
                        { q: '— What are they doing?  — ____', options: ['He is sleeping.', 'She is drinking.', 'They are playing.'], answer: 2, explain: '资料原句：What are they doing? They are playing. 问 they，答句主语也用 they。' },
                        { q: '— Are they listening to music?  — ____', options: ['No, they aren\'t.', 'Yes, he is.', 'Yes, I am.'], answer: 0, explain: '资料原句：Are they listening to music? No, they aren\'t. Are they 提问用 they are / aren\'t 回答。' },
                        { q: '「在……前面」的英文介词短语是？', options: ['behind', 'in front of', 'next to'], answer: 1, explain: '资料原句：There is a sofa in front of the table. in front of 是在前面，behind 是在后面，next to 是在旁边。' },
                        { q: '— How many pencils are there in the box?  — ____', options: ['There are 24 pencils.', 'There are 64 crayons.', 'It is one o\'clock.'], answer: 0, explain: '资料原句：There are 24 pencils. How many 问数量，用 There are + 数字 + 名词回答。' }
                    ]
                },
                {
                    name: '时间·问答·重点语法',
                    icon: '⏰',
                    unit: 'Unit7 · 时间表达与 It is time to / for',
                    intro: 'What time is it? When do you eat breakfast? 重点区分 It is time to + 动词、It is time for + 名词。',
                    passage: null,
                    questions: [
                        { q: '— What time is it?  — It is ____.', options: ['one o\'clock', 'Monday', 'hungry'], answer: 0, explain: '资料原句：What time is it? It is one o\'clock. 问时间要用具体钟点回答。' },
                        { q: '「三点四十五分」按资料应说：', options: ['It is 3:15.', 'It is 3:45.', 'It is four o\'clock.'], answer: 1, explain: '资料原句：What time is it? It is 3:45. 直接读出数字 3:45 即可。' },
                        { q: '— When does she eat breakfast?  — ____', options: ['I eat breakfast at seven o\'clock.', 'She eats breakfast at seven o\'clock in the morning.', 'She is eating breakfast.'], answer: 1, explain: '资料原句：When does she / he eat breakfast? She / he eats breakfast at seven o\'clock in the morning. 注意 she 后动词用 eats。' },
                        { q: 'It is time ____ go to bed.', options: ['to', 'for', 'at'], answer: 0, explain: '重点语法：It is time to + 动词短语。go to bed 是动词短语，所以填 to。' },
                        { q: 'It is time ____ breakfast.', options: ['for', 'to', 'in'], answer: 0, explain: '重点语法：It is time for + 名词。breakfast 是名词，所以填 for。' },
                        { q: '下面哪一句符合「It is time to / for」的用法？', options: ['It is time for do homework.', 'It is time to homework.', 'It is time to do homework.'], answer: 2, explain: 'do homework 是动词短语，要用 It is time to do homework.；homework 是名词则说 It is time for homework.。' },
                        { q: '— What\'s wrong?  — ____', options: ['I can\'t find my mother.', 'It\'s 555-0182.', 'I want soup.'], answer: 0, explain: '资料原句：What\'s wrong? I can\'t find my mother. What\'s wrong 用来问「怎么了、出什么事了」。' }
                    ]
                }
            ],
            finalUnit: '15 道综合题 · 60 秒挑战',
            finalIntro: '英语禾苗全册词汇、句型与 It is time to/for 大集合，来挑战一下！',
            finalPool: [
                { q: '「星期三」的英文是？', options: ['Wednesday', 'Thursday', 'Tuesday'], answer: 0, explain: 'Wednesday 是星期三，注意中间有个 d 不发音。' },
                { q: '「生病的」英文是？', options: ['Tired', 'Sick', 'Sad'], answer: 1, explain: 'Sick 是生病的；Tired 是累的，Sad 是伤心的。' },
                { q: '「听见」对应的感官动词是？', options: ['Hear', 'Taste', 'Touch'], answer: 0, explain: 'Hear 是用耳朵听见；Taste 是尝，Touch 是摸。' },
                { q: '「护士」的英文是？', options: ['Nurse', 'Doctor', 'Teacher'], answer: 0, explain: 'Nurse 是护士；Doctor 是医生，Teacher 是老师。' },
                { q: '— Where is the teacher?  — ____', options: ['He\'s at the hospital.', 'He\'s / She\'s at school.', 'She\'s at the restaurant.'], answer: 1, explain: '资料原句：Where is the teacher? He\'s / She\'s at school. 老师在学校。' },
                { q: '「牛排」的英文是？', options: ['Soup', 'Steak', 'Eggs'], answer: 1, explain: 'Steak 是牛排；Soup 是汤，Eggs 是鸡蛋。' },
                { q: '— Does Jenny like cheese?  — ____', options: ['No, she doesn\'t.', 'Yes, he does.', 'No, she isn\'t.'], answer: 0, explain: '资料原句：Does Jenny like cheese? No, she doesn\'t. Does 提问用 does/doesn\'t 回答。' },
                { q: '「外套、大衣」的英文是？', options: ['Cap', 'Coat', 'Sweater'], answer: 1, explain: 'Coat 是外套；Cap 是鸭舌帽，Sweater 是毛衣。' },
                { q: '— Is he / she wearing a blue shirt?  — ____', options: ['Yes, he is. / No, she isn\'t.', 'Yes, they are.', 'No, I\'m not.'], answer: 0, explain: '资料原句：Is he / she wearing a blue shirt? Yes, he is. No, she isn\'t. 现在进行时一般疑问句用 be 动词回答。' },
                { q: '— What is she doing?  — ____', options: ['She is drinking.', 'He is sleeping.', 'They are playing.'], answer: 0, explain: '资料原句：What is she doing? She is drinking. 问 she 用 She is + 动词-ing 回答。' },
                { q: '— Is he doing homework?  — ____', options: ['Yes, he is.', 'Yes, she is.', 'No, they aren\'t.'], answer: 0, explain: '资料原句：Is he doing homework? Yes, he is. 主语 he 对应 he is。' },
                { q: 'There is a bed ____ the bookshelf.', options: ['next to', 'are', 'am'], answer: 0, explain: '资料原句：There is a bed next to the bookshelf. next to 表示「紧挨着」，There is 后接方位介词短语。' },
                { q: '— When do you eat breakfast?  — ____', options: ['I eat breakfast at seven o\'clock.', 'She eats breakfast at seven o\'clock.', 'It is time for breakfast.'], answer: 0, explain: '资料原句：When do you eat breakfast? I eat breakfast at seven o\'clock. 问 you 用 I 回答。' },
                { q: '— What\'s her phone number?  — ____', options: ['It\'s 555-0182.', 'She is at home.', 'She is bored.'], answer: 0, explain: '资料原句：What\'s her phone number? It\'s 555-0182. 问电话号码用 It\'s + 号码。' },
                { q: 'It is time ____ lunch.', options: ['for', 'to', 'of'], answer: 0, explain: 'lunch 是名词，按重点语法用 It is time for + 名词；若是动词短语则说 It is time to have lunch.。' }
            ]
        }
    ]
};

module.exports = {
    HEMIAO: HEMIAO,
    label: HEMIAO.label,
    subtitle: HEMIAO.subtitle,
    subjects: HEMIAO.subjects
};
