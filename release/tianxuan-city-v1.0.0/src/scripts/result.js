// ========== 确定性伪随机数生成器（基于答案种子）==========
// 确保相同答案每次产生完全相同的结果
let _seed = 0;
function initSeed(answers) {
    // 根据答案数组生成一个确定性的种子
    _seed = 0;
    for (let i = 0; i < answers.length; i++) {
        const val = Array.isArray(answers[i]) ? answers[i].reduce((a, b) => a + b + 1, 0) : answers[i] + 1;
        _seed = (_seed * 31 + val * (i + 1)) & 0x7FFFFFFF;
    }
    if (_seed === 0) _seed = 1;
}

function seededRandom() {
    _seed = (_seed * 1103515245 + 12345) & 0x7FFFFFFF;
    return (_seed >>> 0) / 0x7FFFFFFF;
}

// ========== 城市数据库 ==========
const cityDatabase = {
    domestic: [
        // ====== 直辖市 ======
        {
            name: '北京', country: '中国',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '权威', keywords: '秩序、格局、天下中枢' },
            traits: '大气、文化底蕴、权力中心',
            element: 'metal', energy: 'authority',
            careerTags: ['政策研究', '文化传媒'],
            frequency: '龙脉之巅',
            direction: '西方', season: '秋天'
        },
        {
            name: '上海', country: '中国',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'XI', name: '正义', meaning: '平衡', keywords: '理性、公正、精密的判断' },
            traits: '精致、国际化、野心勃勃',
            element: 'metal', energy: 'ambition',
            careerTags: ['金融商业', '国际贸易'],
            frequency: '钢铁意志',
            direction: '西方', season: '秋天'
        },
        {
            name: '重庆', country: '中国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '勇气', keywords: '内在力量、热情、不屈' },
            traits: '热辣、魔幻、江湖义气',
            element: 'fire', energy: 'passion',
            careerTags: ['内容创作', '餐饮娱乐'],
            frequency: '山城之魂',
            direction: '南方', season: '夏天'
        },
        {
            name: '天津', country: '中国',
            wuxing: '水', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '多才', keywords: '幽默、变通、市井智慧' },
            traits: '幽默、曲艺、码头文化',
            element: 'water', energy: 'witty',
            careerTags: ['文化演艺', '港口贸易'],
            frequency: '海河笑声',
            direction: '北方', season: '冬天'
        },
        // ====== 华东地区 ======
        {
            name: '杭州', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '潜意识', keywords: '直觉、梦境、未知的深渊' },
            traits: '诗意、浪漫、科技新贵',
            element: 'water', energy: 'creative',
            careerTags: ['利他型职业', '文化创意'],
            frequency: '诗意之泉',
            direction: '北方', season: '冬天'
        },
        {
            name: '南京', country: '中国',
            wuxing: '土', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '涅槃', keywords: '沧桑、坚韧、浴火重生' },
            traits: '六朝古都、文教重镇、沉稳内敛',
            element: 'earth', energy: 'resilience',
            careerTags: ['高等教育', '科学研究'],
            frequency: '金陵叹息',
            direction: '中央', season: '长夏'
        },
        {
            name: '苏州', country: '中国',
            wuxing: '水', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '内省', keywords: '细腻、精工、内在的光' },
            traits: '精致、园林、吴侬软语',
            element: 'water', energy: 'refined',
            careerTags: ['工艺美术', '精密制造'],
            frequency: '流水潺潺',
            direction: '北方', season: '冬天'
        },
        {
            name: '无锡', country: '中国',
            wuxing: '水', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '丰盈', keywords: '富庶、精致、鱼米之乡' },
            traits: '富庶、宜居、灵山秀水',
            element: 'water', energy: 'prosperity',
            careerTags: ['物联网科技', '制造业'],
            frequency: '太湖碧波',
            direction: '北方', season: '冬天'
        },
        {
            name: '南通', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '守护', keywords: '踏实、耕耘、近海之城' },
            traits: '教育之乡、纺织名城、长寿之乡',
            element: 'water', energy: 'diligent',
            careerTags: ['纺织工业', '建筑工程'],
            frequency: '江海交汇',
            direction: '北方', season: '冬天'
        },
        {
            name: '扬州', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '雅致', keywords: '精致、悠然、诗意栖居' },
            traits: '园林之城、美食精致、慢生活',
            element: 'wood', energy: 'elegance',
            careerTags: ['文化旅游', '餐饮美食'],
            frequency: '烟花三月',
            direction: '东方', season: '春天'
        },
        {
            name: '宁波', country: '中国',
            wuxing: '水', zodiac: '摩羯座', tarot: { arcana: 'VII', name: '战车', meaning: '进取', keywords: '务实、坚韧、商海弄潮' },
            traits: '港口经济、务实低调、商业基因',
            element: 'water', energy: 'pragmatic',
            careerTags: ['国际贸易', '港口物流'],
            frequency: '东海潮音',
            direction: '北方', season: '冬天'
        },
        {
            name: '温州', country: '中国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '闯荡', keywords: '敢闯、冒险、天生商人' },
            traits: '商业传奇、敢闯敢拼、遍布全球',
            element: 'fire', energy: 'entrepreneurial',
            careerTags: ['创业经商', '民营经济'],
            frequency: '商海弄潮',
            direction: '南方', season: '夏天'
        },
        {
            name: '绍兴', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'IX', name: '隐士', meaning: '文思', keywords: '书卷、黄酒、水乡记忆' },
            traits: '文人之城、黄酒飘香、鲁迅故里',
            element: 'water', energy: 'literary',
            careerTags: ['文学创作', '传统酿造'],
            frequency: '墨香悠悠',
            direction: '北方', season: '冬天'
        },
        {
            name: '合肥', country: '中国',
            wuxing: '金', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '希望', keywords: '科技、新兴、潜力之城' },
            traits: '科教名城、创新崛起、量子之都',
            element: 'metal', energy: 'innovation',
            careerTags: ['人工智能', '量子科技'],
            frequency: '量子跃迁',
            direction: '西方', season: '秋天'
        },
        {
            name: '济南', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'II', name: '女祭司', meaning: '沉静', keywords: '泉水、温厚、内敛从容' },
            traits: '泉城、厚道、历史名城',
            element: 'water', energy: 'gentle',
            careerTags: ['文化教育', '医疗健康'],
            frequency: '泉水叮咚',
            direction: '北方', season: '冬天'
        },
        {
            name: '青岛', country: '中国',
            wuxing: '水', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '开朗', keywords: '海风、啤酒、红瓦绿树' },
            traits: '海滨浪漫、啤酒文化、欧式风情',
            element: 'water', energy: 'openness',
            careerTags: ['海洋经济', '品牌消费'],
            frequency: '碧海长风',
            direction: '北方', season: '冬天'
        },
        {
            name: '烟台', country: '中国',
            wuxing: '水', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '富饶', keywords: '海鲜、葡萄酒、仙境之城' },
            traits: '仙境海岸、葡萄酒乡、宜居之城',
            element: 'water', energy: 'serene',
            careerTags: ['葡萄酒产业', '海洋渔业'],
            frequency: '仙山海韵',
            direction: '北方', season: '冬天'
        },
        {
            name: '威海', country: '中国',
            wuxing: '水', zodiac: '处女座', tarot: { arcana: 'XVII', name: '星星', meaning: '纯净', keywords: '洁净、海风、天涯尽头' },
            traits: '最宜居城市、海滨花园、精致小城',
            element: 'water', energy: 'purity',
            careerTags: ['生态旅游', '海洋科技'],
            frequency: '碧海晴空',
            direction: '北方', season: '冬天'
        },
        {
            name: '厦门', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '家园', keywords: '温暖、归属、海的柔情' },
            traits: '文艺、海风、小清新',
            element: 'water', energy: 'gentle',
            careerTags: ['文艺创作', '旅游服务'],
            frequency: '海风低语',
            direction: '北方', season: '冬天'
        },
        {
            name: '福州', country: '中国',
            wuxing: '木', zodiac: '巨蟹座', tarot: { arcana: 'II', name: '女祭司', meaning: '智慧', keywords: '榕树、温泉、低调蕴藏' },
            traits: '榕城、温泉之都、闽商摇篮',
            element: 'wood', energy: 'nurturing',
            careerTags: ['互联网经济', '对外贸易'],
            frequency: '榕荫庇护',
            direction: '东方', season: '春天'
        },
        {
            name: '泉州', country: '中国',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'X', name: '命运之轮', meaning: '通达', keywords: '海丝起点、多元、世界之城' },
            traits: '海丝起点、品牌之都、多元信仰',
            element: 'fire', energy: 'adventurous',
            careerTags: ['品牌营销', '国际贸易'],
            frequency: '丝路回响',
            direction: '南方', season: '夏天'
        },
        // ====== 华南地区 ======
        {
            name: '深圳', country: '中国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '征服', keywords: '行动力、突破、无畏前行' },
            traits: '创新、速度、无限可能',
            element: 'fire', energy: 'ambition',
            careerTags: ['科技创新', '创业投资'],
            frequency: '烈焰先锋',
            direction: '南方', season: '夏天'
        },
        {
            name: '广州', country: '中国',
            wuxing: '火', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '变通', keywords: '商贸、包容、千年商都' },
            traits: '千年商都、美食天堂、包容务实',
            element: 'fire', energy: 'commerce',
            careerTags: ['国际贸易', '餐饮美食'],
            frequency: '花城春风',
            direction: '南方', season: '夏天'
        },
        {
            name: '珠海', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '平衡', keywords: '浪漫、宜居、海滨花园' },
            traits: '浪漫之城、宜居花园、特区活力',
            element: 'water', energy: 'romantic',
            careerTags: ['旅游休闲', '会展经济'],
            frequency: '情侣路风',
            direction: '北方', season: '冬天'
        },
        {
            name: '佛山', country: '中国',
            wuxing: '金', zodiac: '金牛座', tarot: { arcana: 'VIII', name: '力量', meaning: '坚韧', keywords: '武术、陶瓷、实业立市' },
            traits: '武术之乡、制造强市、务实低调',
            element: 'metal', energy: 'strength',
            careerTags: ['先进制造', '陶瓷工艺'],
            frequency: '武林正气',
            direction: '西方', season: '秋天'
        },
        {
            name: '东莞', country: '中国',
            wuxing: '金', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '拼搏', keywords: '制造、转型、世界工厂' },
            traits: '世界工厂、制造业重镇、转型升级',
            element: 'metal', energy: 'industrious',
            careerTags: ['智能制造', '电子科技'],
            frequency: '齿轮交响',
            direction: '西方', season: '秋天'
        },
        {
            name: '惠州', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '宜居', keywords: '山水、从容、半城山色' },
            traits: '半城山色半城湖、宜居福地',
            element: 'wood', energy: 'balanced',
            careerTags: ['石化能源', '电子信息'],
            frequency: '西湖映月',
            direction: '东方', season: '春天'
        },
        {
            name: '南宁', country: '中国',
            wuxing: '木', zodiac: '巨蟹座', tarot: { arcana: 'III', name: '女皇', meaning: '滋养', keywords: '绿城、温暖、东盟门户' },
            traits: '绿城、东盟桥头堡、四季常青',
            element: 'wood', energy: 'nurturing',
            careerTags: ['东盟贸易', '绿色经济'],
            frequency: '绿城春风',
            direction: '东方', season: '春天'
        },
        {
            name: '桂林', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVII', name: '星星', meaning: '仙境', keywords: '山水、如画、天赐之美' },
            traits: '山水甲天下、诗意仙境、自然瑰宝',
            element: 'water', energy: 'ethereal',
            careerTags: ['文化旅游', '山水艺术'],
            frequency: '漓江画卷',
            direction: '北方', season: '冬天'
        },
        {
            name: '海口', country: '中国',
            wuxing: '水', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '温暖', keywords: '椰风、自由、热带风情' },
            traits: '椰城、自贸港、热带悠闲',
            element: 'water', energy: 'freedom',
            careerTags: ['自贸经济', '热带旅游'],
            frequency: '椰风海韵',
            direction: '北方', season: '冬天'
        },
        {
            name: '三亚', country: '中国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XIX', name: '太阳', meaning: '光芒', keywords: '阳光、沙滩、极致度假' },
            traits: '热带天堂、国际度假、碧海蓝天',
            element: 'fire', energy: 'radiant',
            careerTags: ['高端旅游', '免税消费'],
            frequency: '天涯海角',
            direction: '南方', season: '夏天'
        },
        // ====== 华中地区 ======
        {
            name: '武汉', country: '中国',
            wuxing: '水', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '重生', keywords: '蜕变、坚韧、浴火重生' },
            traits: '刚毅、码头文化、重生之城',
            element: 'water', energy: 'resilience',
            careerTags: ['科研教育', '生物医药'],
            frequency: '江水奔涌',
            direction: '北方', season: '冬天'
        },
        {
            name: '长沙', country: '中国',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '活力', keywords: '快乐、热情、青春不息' },
            traits: '娱乐之都、夜生活、敢为人先',
            element: 'fire', energy: 'passion',
            careerTags: ['娱乐传媒', '新消费品牌'],
            frequency: '青春烈焰',
            direction: '南方', season: '夏天'
        },
        {
            name: '郑州', country: '中国',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'IV', name: '皇帝', meaning: '中枢', keywords: '枢纽、厚重、天地之中' },
            traits: '交通枢纽、中原文化、厚重包容',
            element: 'earth', energy: 'central',
            careerTags: ['物流枢纽', '食品工业'],
            frequency: '中原厚土',
            direction: '中央', season: '长夏'
        },
        {
            name: '洛阳', country: '中国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '古都', keywords: '牡丹、帝都、千年荣光' },
            traits: '十三朝古都、牡丹花城、历史辉煌',
            element: 'earth', energy: 'glory',
            careerTags: ['文化遗产', '重工业'],
            frequency: '帝都残阳',
            direction: '中央', season: '长夏'
        },
        {
            name: '开封', country: '中国',
            wuxing: '土', zodiac: '双鱼座', tarot: { arcana: 'X', name: '命运之轮', meaning: '轮回', keywords: '盛世、沧桑、黄河畔的旧梦' },
            traits: '八朝古都、宋韵遗风、市井烟火',
            element: 'earth', energy: 'nostalgia',
            careerTags: ['文化旅游', '传统美食'],
            frequency: '汴梁旧梦',
            direction: '中央', season: '长夏'
        },
        {
            name: '宜昌', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '平衡', keywords: '三峡、水利、山水交融' },
            traits: '三峡门户、水电之都、山水宜人',
            element: 'water', energy: 'balanced',
            careerTags: ['水利工程', '生态旅游'],
            frequency: '峡江长歌',
            direction: '北方', season: '冬天'
        },
        {
            name: '岳阳', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '忧思', keywords: '洞庭、忧乐、先天下之忧' },
            traits: '岳阳楼记、洞庭湖畔、忧乐情怀',
            element: 'water', energy: 'contemplative',
            careerTags: ['文化教育', '生态农业'],
            frequency: '洞庭秋月',
            direction: '北方', season: '冬天'
        },
        // ====== 西南地区 ======
        {
            name: '成都', country: '中国',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '丰饶', keywords: '感官享受、自然之美、滋养' },
            traits: '闲适、美食、烟火气',
            element: 'earth', energy: 'comfort',
            careerTags: ['生活方式', '餐饮文创'],
            frequency: '大地之歌',
            direction: '中央', season: '长夏'
        },
        {
            name: '昆明', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '和谐', keywords: '平衡、融合、温和的力量' },
            traits: '四季如春、自然、多元文化',
            element: 'wood', energy: 'growth',
            careerTags: ['生态环保', '文旅产业'],
            frequency: '春日暖阳',
            direction: '东方', season: '春天'
        },
        {
            name: '大理', country: '中国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: '0', name: '愚人', meaning: '自由', keywords: '无拘无束、冒险、纯真' },
            traits: '自由、灵性、远方的呼唤',
            element: 'wood', energy: 'freedom',
            careerTags: ['自由职业', '灵性疗愈'],
            frequency: '风的旅人',
            direction: '东方', season: '春天'
        },
        {
            name: '丽江', country: '中国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '梦幻', keywords: '古城、雪山、遗世独立' },
            traits: '古城浪漫、纳西风情、雪山圣境',
            element: 'wood', energy: 'dreamy',
            careerTags: ['文化旅游', '民宿经营'],
            frequency: '玉龙雪语',
            direction: '东方', season: '春天'
        },
        {
            name: '贵阳', country: '中国',
            wuxing: '木', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '新生', keywords: '大数据、清凉、黔中秘境' },
            traits: '大数据之都、避暑天堂、山地秘境',
            element: 'wood', energy: 'innovation',
            careerTags: ['大数据产业', '生态旅游'],
            frequency: '黔灵之光',
            direction: '东方', season: '春天'
        },
        {
            name: '遵义', country: '中国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'XVI', name: '塔', meaning: '转折', keywords: '红色、转折、历史转折点' },
            traits: '转折之城、红色圣地、酱酒飘香',
            element: 'fire', energy: 'revolutionary',
            careerTags: ['酒业酿造', '红色旅游'],
            frequency: '长征号角',
            direction: '南方', season: '夏天'
        },
        {
            name: '拉萨', country: '中国',
            wuxing: '金', zodiac: '水瓶座', tarot: { arcana: 'XX', name: '审判', meaning: '觉醒', keywords: '信仰、神圣、灵魂净土' },
            traits: '日光之城、信仰圣地、灵魂净化',
            element: 'metal', energy: 'spiritual',
            careerTags: ['藏文化传承', '灵性旅游'],
            frequency: '天籁梵音',
            direction: '西方', season: '秋天'
        },
        {
            name: '西双版纳', country: '中国',
            wuxing: '木', zodiac: '狮子座', tarot: { arcana: 'XIX', name: '太阳', meaning: '生机', keywords: '雨林、大象、生命乐园' },
            traits: '热带雨林、傣族风情、动植物王国',
            element: 'wood', energy: 'vibrant',
            careerTags: ['生态保育', '热带旅游'],
            frequency: '雨林心跳',
            direction: '东方', season: '春天'
        },
        {
            name: '九寨沟', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVII', name: '星星', meaning: '纯净', keywords: '童话、碧水、人间仙境' },
            traits: '童话世界、人间仙境、色彩天堂',
            element: 'water', energy: 'magical',
            careerTags: ['生态旅游', '摄影艺术'],
            frequency: '翠海流光',
            direction: '北方', season: '冬天'
        },
        // ====== 华北地区 ======
        {
            name: '西安', country: '中国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '秩序', keywords: '权威、传统、根基深厚' },
            traits: '古朴、厚重、千年文脉',
            element: 'earth', energy: 'tradition',
            careerTags: ['文化教育', '历史研究'],
            frequency: '远古回响',
            direction: '中央', season: '长夏'
        },
        {
            name: '太原', country: '中国',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'VIII', name: '力量', meaning: '坚守', keywords: '煤炭、醋香、龙城古韵' },
            traits: '龙城、醋都、晋商故里',
            element: 'metal', energy: 'enduring',
            careerTags: ['能源矿业', '传统工艺'],
            frequency: '龙城铁韵',
            direction: '西方', season: '秋天'
        },
        {
            name: '大同', country: '中国',
            wuxing: '土', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '沉寂', keywords: '石窟、边塞、千年佛光' },
            traits: '云冈石窟、煤都转型、边塞文化',
            element: 'earth', energy: 'ancient',
            careerTags: ['文化遗产', '新能源'],
            frequency: '佛光千年',
            direction: '中央', season: '长夏'
        },
        {
            name: '呼和浩特', country: '中国',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: '0', name: '愚人', meaning: '辽阔', keywords: '草原、自由、马背民族' },
            traits: '青城、乳都、草原明珠',
            element: 'wood', energy: 'freedom',
            careerTags: ['乳业品牌', '草原旅游'],
            frequency: '草原牧歌',
            direction: '东方', season: '春天'
        },
        {
            name: '石家庄', country: '中国',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'VIII', name: '力量', meaning: '踏实', keywords: '质朴、奋进、华北枢纽' },
            traits: '华北要冲、医药名城、摇滚之城',
            element: 'earth', energy: 'grounded',
            careerTags: ['生物医药', '现代物流'],
            frequency: '燕赵之风',
            direction: '中央', season: '长夏'
        },
        {
            name: '秦皇岛', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '悠然', keywords: '长城入海、海滨、疗养胜地' },
            traits: '长城入海处、避暑胜地、海滨温柔',
            element: 'water', energy: 'restful',
            careerTags: ['海滨旅游', '康养产业'],
            frequency: '长城海韵',
            direction: '北方', season: '冬天'
        },
        // ====== 东北地区 ======
        {
            name: '哈尔滨', country: '中国',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '璀璨', keywords: '冰雪、浪漫、异域风情' },
            traits: '冰城、音乐之都、欧陆风情',
            element: 'water', energy: 'romantic',
            careerTags: ['冰雪经济', '音乐艺术'],
            frequency: '冰雪交响',
            direction: '北方', season: '冬天'
        },
        {
            name: '沈阳', country: '中国',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '根基', keywords: '重工、故宫、共和国长子' },
            traits: '一朝发祥地、工业重镇、东北中心',
            element: 'metal', energy: 'foundational',
            careerTags: ['装备制造', '航空航天'],
            frequency: '钢铁交响',
            direction: '西方', season: '秋天'
        },
        {
            name: '大连', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XI', name: '正义', meaning: '秩序', keywords: '浪漫、海滨、北方明珠' },
            traits: '浪漫之都、北方明珠、海滨城市',
            element: 'water', energy: 'elegant',
            careerTags: ['船舶工业', '软件服务'],
            frequency: '渤海明珠',
            direction: '北方', season: '冬天'
        },
        {
            name: '长春', country: '中国',
            wuxing: '木', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '创造', keywords: '汽车、电影、北国春城' },
            traits: '汽车城、电影城、北国春城',
            element: 'wood', energy: 'creative',
            careerTags: ['汽车制造', '电影传媒'],
            frequency: '春城映雪',
            direction: '东方', season: '春天'
        },
        {
            name: '延边', country: '中国',
            wuxing: '木', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '融合', keywords: '边陲、多元、朝鲜族风情' },
            traits: '朝鲜族风情、长白天池、边境魅力',
            element: 'wood', energy: 'harmonious',
            careerTags: ['民族文化', '特色农业'],
            frequency: '长白松风',
            direction: '东方', season: '春天'
        },
        // ====== 西北地区 ======
        {
            name: '兰州', country: '中国',
            wuxing: '土', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '穿越', keywords: '丝路、黄河、穿城而过' },
            traits: '黄河穿城、牛肉面、丝路重镇',
            element: 'earth', energy: 'traversing',
            careerTags: ['石化工业', '西部物流'],
            frequency: '黄河咆哮',
            direction: '中央', season: '长夏'
        },
        {
            name: '敦煌', country: '中国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XX', name: '审判', meaning: '永恒', keywords: '飞天、大漠、千年壁画' },
            traits: '丝路明珠、莫高窟、大漠孤烟',
            element: 'fire', energy: 'eternal',
            careerTags: ['文化遗产', '艺术研究'],
            frequency: '飞天回响',
            direction: '南方', season: '夏天'
        },
        {
            name: '西宁', country: '中国',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: '0', name: '愚人', meaning: '纯真', keywords: '高原、净土、天路起点' },
            traits: '夏都、高原明珠、藏传佛教',
            element: 'water', energy: 'pristine',
            careerTags: ['盐湖资源', '高原生态'],
            frequency: '青海湖光',
            direction: '北方', season: '冬天'
        },
        {
            name: '银川', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'II', name: '女祭司', meaning: '静谧', keywords: '贺兰、西夏、塞上江南' },
            traits: '塞上江南、西夏古都、回乡风情',
            element: 'water', energy: 'tranquil',
            careerTags: ['葡萄酒产业', '能源化工'],
            frequency: '贺兰月色',
            direction: '北方', season: '冬天'
        },
        {
            name: '乌鲁木齐', country: '中国',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'VII', name: '战车', meaning: '远征', keywords: '丝路、多元、亚欧心脏' },
            traits: '亚欧大陆中心、多民族交融、丝路要冲',
            element: 'fire', energy: 'adventurous',
            careerTags: ['边境贸易', '能源开发'],
            frequency: '天山长风',
            direction: '南方', season: '夏天'
        },
        {
            name: '喀什', country: '中国',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'X', name: '命运之轮', meaning: '交汇', keywords: '古城、巴扎、文明十字路口' },
            traits: '西域古城、丝路交汇、异域风情',
            element: 'earth', energy: 'exotic',
            careerTags: ['边境贸易', '文化旅游'],
            frequency: '古城驼铃',
            direction: '中央', season: '长夏'
        },
        // ====== 特色城市/景区城市 ======
        {
            name: '张家界', country: '中国',
            wuxing: '木', zodiac: '水瓶座', tarot: { arcana: 'XVI', name: '塔', meaning: '震撼', keywords: '悬浮、奇幻、阿凡达之境' },
            traits: '奇幻山峰、阿凡达取景地、自然奇观',
            element: 'wood', energy: 'awe',
            careerTags: ['生态旅游', '户外探险'],
            frequency: '天门仙境',
            direction: '东方', season: '春天'
        },
        {
            name: '黄山', country: '中国',
            wuxing: '木', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '超脱', keywords: '云海、迎客松、天下奇山' },
            traits: '天下第一奇山、徽州文化、云海仙境',
            element: 'wood', energy: 'transcendent',
            careerTags: ['文化旅游', '茶叶产业'],
            frequency: '云海松涛',
            direction: '东方', season: '春天'
        },
        {
            name: '景德镇', country: '中国',
            wuxing: '火', zodiac: '处女座', tarot: { arcana: 'VIII', name: '力量', meaning: '匠心', keywords: '瓷器、窑火、千年手艺' },
            traits: '瓷都、千年窑火、匠心传承',
            element: 'fire', energy: 'craftsmanship',
            careerTags: ['陶瓷艺术', '文创手工'],
            frequency: '窑火不息',
            direction: '南方', season: '夏天'
        },
        {
            name: '婺源', country: '中国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: 'III', name: '女皇', meaning: '田园', keywords: '油菜花、古村、中国最美乡村' },
            traits: '最美乡村、油菜花海、徽派古村',
            element: 'wood', energy: 'pastoral',
            careerTags: ['乡村旅游', '生态农业'],
            frequency: '花田诗韵',
            direction: '东方', season: '春天'
        },
        {
            name: '凤凰古城', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '幽梦', keywords: '沱江、吊脚楼、边城旧梦' },
            traits: '边城传说、沱江夜色、苗族风情',
            element: 'water', energy: 'mystical',
            careerTags: ['民族旅游', '非遗传承'],
            frequency: '边城烟雨',
            direction: '北方', season: '冬天'
        },
        {
            name: '平遥', country: '中国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '守护', keywords: '古城、票号、晋商传奇' },
            traits: '古城活化石、晋商票号、明清遗韵',
            element: 'earth', energy: 'preservation',
            careerTags: ['文化遗产', '金融历史'],
            frequency: '晋商遗韵',
            direction: '中央', season: '长夏'
        },
        {
            name: '西塘', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '柔情', keywords: '烟雨、长廊、江南水乡' },
            traits: '烟雨长廊、水乡温柔、千年古镇',
            element: 'water', energy: 'tender',
            careerTags: ['文化旅游', '手工艺品'],
            frequency: '水乡摇橹',
            direction: '北方', season: '冬天'
        },
        {
            name: '乌镇', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '融合', keywords: '互联网、古镇、传统与未来' },
            traits: '互联网小镇、古镇典范、东方威尼斯',
            element: 'water', energy: 'fusion',
            careerTags: ['互联网产业', '文化旅游'],
            frequency: '枕水人家',
            direction: '北方', season: '冬天'
        },
        {
            name: '泰山', country: '中国',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'IV', name: '皇帝', meaning: '至尊', keywords: '五岳独尊、封禅、天人合一' },
            traits: '五岳之首、封禅圣地、国泰民安',
            element: 'earth', energy: 'supreme',
            careerTags: ['文化遗产', '登山探险'],
            frequency: '五岳之巅',
            direction: '中央', season: '长夏'
        },
        {
            name: '曲阜', country: '中国',
            wuxing: '木', zodiac: '处女座', tarot: { arcana: 'V', name: '教皇', meaning: '教化', keywords: '孔子、礼教、万世师表' },
            traits: '孔子故里、儒学圣地、礼仪之邦',
            element: 'wood', energy: 'wisdom',
            careerTags: ['文化教育', '国学研究'],
            frequency: '杏坛书声',
            direction: '东方', season: '春天'
        },
        {
            name: '洱海', country: '中国',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XVII', name: '星星', meaning: '希望', keywords: '苍山、白族、风花雪月' },
            traits: '风花雪月、苍洱之间、白族风情',
            element: 'water', energy: 'poetic',
            careerTags: ['生态旅游', '民宿经济'],
            frequency: '苍山雪月',
            direction: '北方', season: '冬天'
        },
        {
            name: '稻城亚丁', country: '中国',
            wuxing: '木', zodiac: '水瓶座', tarot: { arcana: 'XX', name: '审判', meaning: '净化', keywords: '神山、圣湖、蓝色星球最后一片净土' },
            traits: '最后的香格里拉、三神山、纯净天堂',
            element: 'wood', energy: 'sacred',
            careerTags: ['高原旅游', '生态摄影'],
            frequency: '神山圣光',
            direction: '东方', season: '春天'
        },
        {
            name: '腾冲', country: '中国',
            wuxing: '火', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '温暖', keywords: '温泉、火山、翡翠之城' },
            traits: '极边第一城、温泉火山、翡翠之乡',
            element: 'fire', energy: 'warmth',
            careerTags: ['温泉康养', '珠宝玉石'],
            frequency: '火山温泉',
            direction: '南方', season: '夏天'
        },
        {
            name: '香格里拉', country: '中国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: '0', name: '愚人', meaning: '理想', keywords: '净土、雪山、消失的地平线' },
            traits: '人间天堂、藏传佛教、世外桃源',
            element: 'wood', energy: 'utopian',
            careerTags: ['文化旅游', '生态保护'],
            frequency: '梵音净土',
            direction: '东方', season: '春天'
        },
        // ====== 沿海经济城市 ======
        {
            name: '汕头', country: '中国',
            wuxing: '水', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '精明', keywords: '潮商、美食、海上丝路' },
            traits: '潮汕美食、特区老城、潮商精神',
            element: 'water', energy: 'shrewd',
            careerTags: ['玩具制造', '潮汕美食'],
            frequency: '潮声阵阵',
            direction: '北方', season: '冬天'
        },
        {
            name: '中山', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XI', name: '正义', meaning: '博爱', keywords: '伟人故里、宜居、博爱之城' },
            traits: '伟人故里、博爱之城、宜居花城',
            element: 'wood', energy: 'benevolent',
            careerTags: ['灯饰产业', '健康医药'],
            frequency: '博爱长风',
            direction: '东方', season: '春天'
        },
        {
            name: '潮州', country: '中国',
            wuxing: '水', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '精工', keywords: '工夫茶、陶瓷、千年潮文化' },
            traits: '工夫茶之乡、陶瓷名城、潮文化瑰宝',
            element: 'water', energy: 'meticulous',
            careerTags: ['陶瓷工艺', '茶文化'],
            frequency: '工夫茶韵',
            direction: '北方', season: '冬天'
        },
        {
            name: '湛江', country: '中国',
            wuxing: '水', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '奔放', keywords: '南海、钢铁、热带海港' },
            traits: '南海明珠、钢铁基地、热带海滨',
            element: 'water', energy: 'bold',
            careerTags: ['海洋经济', '钢铁工业'],
            frequency: '南海涛声',
            direction: '北方', season: '冬天'
        },
        {
            name: '连云港', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'X', name: '命运之轮', meaning: '起点', keywords: '西游、海港、新亚欧大陆桥' },
            traits: '西游记故乡、新丝路起点、山海港城',
            element: 'water', energy: 'origin',
            careerTags: ['港口物流', '医药化工'],
            frequency: '花果山风',
            direction: '北方', season: '冬天'
        },
        // ====== 新一线/准一线城市 ======
        {
            name: '台州', country: '中国',
            wuxing: '水', zodiac: '金牛座', tarot: { arcana: 'VIII', name: '力量', meaning: '坚毅', keywords: '民营、海洋、台州精神' },
            traits: '民营经济摇篮、海洋渔业、制造强市',
            element: 'water', energy: 'determined',
            careerTags: ['医药化工', '汽摩配件'],
            frequency: '东海渔歌',
            direction: '北方', season: '冬天'
        },
        {
            name: '常州', country: '中国',
            wuxing: '金', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '巧思', keywords: '恐龙、智造、江南新秀' },
            traits: '恐龙城、智能制造、江南名城',
            element: 'metal', energy: 'inventive',
            careerTags: ['新能源产业', '智能制造'],
            frequency: '龙城智造',
            direction: '西方', season: '秋天'
        },
        {
            name: '徐州', country: '中国',
            wuxing: '土', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '雄壮', keywords: '兵家必争、刘邦故里、豪迈彭城' },
            traits: '兵家重地、彭城豪气、南北交融',
            element: 'earth', energy: 'heroic',
            careerTags: ['工程机械', '矿业能源'],
            frequency: '彭城战鼓',
            direction: '中央', season: '长夏'
        },
        {
            name: '南昌', country: '中国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'XVI', name: '塔', meaning: '起义', keywords: '英雄城、第一枪、红色起点' },
            traits: '英雄城、红色起点、赣江之畔',
            element: 'fire', energy: 'pioneering',
            careerTags: ['航空制造', 'VR产业'],
            frequency: '英雄号角',
            direction: '南方', season: '夏天'
        },
        {
            name: '赣州', country: '中国',
            wuxing: '土', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '乡情', keywords: '客家、脐橙、红色故土' },
            traits: '客家摇篮、脐橙之乡、红色故都',
            element: 'earth', energy: 'homeland',
            careerTags: ['稀土产业', '农业品牌'],
            frequency: '客家乡音',
            direction: '中央', season: '长夏'
        },
        {
            name: '芜湖', country: '中国',
            wuxing: '水', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '活力', keywords: '方特、汽车、江城新秀' },
            traits: '欢乐之城、方特乐园、汽车新城',
            element: 'water', energy: 'playful',
            careerTags: ['主题乐园', '汽车制造'],
            frequency: '江城欢歌',
            direction: '北方', season: '冬天'
        },
        {
            name: '昆山', country: '中国',
            wuxing: '金', zodiac: '处女座', tarot: { arcana: 'III', name: '女皇', meaning: '丰裕', keywords: '昆曲、百强、小城传奇' },
            traits: '百强之首、昆曲发源、台资高地',
            element: 'metal', energy: 'prosperous',
            careerTags: ['电子制造', '国际贸易'],
            frequency: '昆曲水磨',
            direction: '西方', season: '秋天'
        },
        {
            name: '义乌', country: '中国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '征途', keywords: '小商品、全球、鸡毛飞上天' },
            traits: '全球小商品之都、创业精神、国际贸易',
            element: 'fire', energy: 'enterprising',
            careerTags: ['国际贸易', '电商物流'],
            frequency: '万商云集',
            direction: '南方', season: '夏天'
        },
        // ====== 边境/少数民族特色城市 ======
        {
            name: '满洲里', country: '中国',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'X', name: '命运之轮', meaning: '交汇', keywords: '国门、草原、欧亚桥头' },
            traits: '东亚之窗、中俄边境、套娃广场',
            element: 'water', energy: 'gateway',
            careerTags: ['边境贸易', '文化旅游'],
            frequency: '国门长风',
            direction: '北方', season: '冬天'
        },
        {
            name: '漠河', country: '中国',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '极光', keywords: '北极、极光、中国最北' },
            traits: '中国最北、极光之城、冰雪秘境',
            element: 'water', energy: 'extreme',
            careerTags: ['极地旅游', '生态科考'],
            frequency: '北极星光',
            direction: '北方', season: '冬天'
        },
        {
            name: '伊犁', country: '中国',
            wuxing: '木', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '丰美', keywords: '花海、牧场、塞外江南' },
            traits: '塞外江南、薰衣草之乡、天马故乡',
            element: 'wood', energy: 'abundant',
            careerTags: ['特色农业', '文化旅游'],
            frequency: '伊犁花海',
            direction: '东方', season: '春天'
        },
        {
            name: '日喀则', country: '中国',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'XX', name: '审判', meaning: '神圣', keywords: '珠峰、扎什伦布、世界之巅' },
            traits: '珠峰大本营、扎什伦布寺、后藏中心',
            element: 'metal', energy: 'sacred',
            careerTags: ['登山探险', '藏文化研究'],
            frequency: '珠峰风雪',
            direction: '西方', season: '秋天'
        },
        {
            name: '阿里', country: '中国',
            wuxing: '金', zodiac: '水瓶座', tarot: { arcana: 'XXI', name: '世界', meaning: '圆满', keywords: '冈仁波齐、神山圣湖、天上之境' },
            traits: '世界屋脊、神山圣湖、荒原圣境',
            element: 'metal', energy: 'cosmic',
            careerTags: ['高原科考', '灵性朝圣'],
            frequency: '冈仁波齐',
            direction: '西方', season: '秋天'
        },
        {
            name: '格尔木', country: '中国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'VIII', name: '力量', meaning: '坚毅', keywords: '盐湖、戈壁、青藏公路中枢' },
            traits: '盐湖之城、青藏门户、戈壁绿洲',
            element: 'earth', energy: 'tenacious',
            careerTags: ['盐化工业', '新能源'],
            frequency: '盐湖晶光',
            direction: '中央', season: '长夏'
        },
        // ====== 更多省会及重要城市 ======
        {
            name: '贵港', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '温情', keywords: '荷花、西江、荷城温柔' },
            traits: '荷城、西江明珠、鱼米之乡',
            element: 'water', energy: 'warm',
            careerTags: ['内河航运', '农产品加工'],
            frequency: '荷塘月色',
            direction: '北方', season: '冬天'
        },
        {
            name: '柳州', country: '中国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '刚柔', keywords: '螺蛳粉、工业、紫荆花城' },
            traits: '螺蛳粉之都、工业名城、紫荆花海',
            element: 'fire', energy: 'robust',
            careerTags: ['汽车制造', '食品产业'],
            frequency: '螺蛳飘香',
            direction: '南方', season: '夏天'
        },
        {
            name: '北海', country: '中国',
            wuxing: '水', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '灿烂', keywords: '银滩、老街、南珠故郡' },
            traits: '银滩天下、南珠故郡、北部湾畔',
            element: 'water', energy: 'bright',
            careerTags: ['滨海旅游', '珍珠产业'],
            frequency: '银滩碧波',
            direction: '北方', season: '冬天'
        },
        {
            name: '襄阳', country: '中国',
            wuxing: '土', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '守卫', keywords: '古城、三国、兵家要地' },
            traits: '铁打的襄阳、三国名城、诸葛隐居地',
            element: 'earth', energy: 'defensive',
            careerTags: ['汽车产业', '军事文化'],
            frequency: '铁壁雄关',
            direction: '中央', season: '长夏'
        },
        {
            name: '泸州', country: '中国',
            wuxing: '水', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '醇厚', keywords: '老窖、长江、酒城飘香' },
            traits: '中国酒城、长江之畔、酱酒飘香',
            element: 'water', energy: 'mellow',
            careerTags: ['白酒酿造', '化工产业'],
            frequency: '酒城醇香',
            direction: '北方', season: '冬天'
        },
        {
            name: '绵阳', country: '中国',
            wuxing: '金', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '智慧', keywords: '科技城、李白故里、国防科工' },
            traits: '中国科技城、李白故里、国防重镇',
            element: 'metal', energy: 'intellectual',
            careerTags: ['国防科技', '电子信息'],
            frequency: '蜀道星光',
            direction: '西方', season: '秋天'
        },
        {
            name: '乐山', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'V', name: '教皇', meaning: '庇佑', keywords: '大佛、峨眉、佛光普照' },
            traits: '大佛佑城、峨眉山下、美食之城',
            element: 'water', energy: 'blessed',
            careerTags: ['佛教文化', '旅游餐饮'],
            frequency: '大佛慈光',
            direction: '北方', season: '冬天'
        },
        {
            name: '南充', country: '中国',
            wuxing: '土', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '柔情', keywords: '丝绸、嘉陵、川北重镇' },
            traits: '丝绸之城、嘉陵江畔、三国文化',
            element: 'earth', energy: 'tender',
            careerTags: ['丝绸纺织', '石油化工'],
            frequency: '嘉陵柔波',
            direction: '中央', season: '长夏'
        },
        {
            name: '信阳', country: '中国',
            wuxing: '木', zodiac: '巨蟹座', tarot: { arcana: 'VI', name: '恋人', meaning: '温柔', keywords: '毛尖、山水、豫南秀美' },
            traits: '毛尖之都、北国江南、茶韵悠长',
            element: 'wood', energy: 'gentle',
            careerTags: ['茶叶产业', '生态农业'],
            frequency: '茶山晨雾',
            direction: '东方', season: '春天'
        },
        {
            name: '许昌', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '宜居', keywords: '花木、三国、宜居花城' },
            traits: '花木之乡、三国故地、宜居典范',
            element: 'wood', energy: 'livable',
            careerTags: ['花木园艺', '假发产业'],
            frequency: '花木春风',
            direction: '东方', season: '春天'
        },
        {
            name: '邯郸', country: '中国',
            wuxing: '土', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '蜕变', keywords: '成语之都、赵国故都、涅槃转型' },
            traits: '成语之都、赵国故都、太极发源地',
            element: 'earth', energy: 'transformative',
            careerTags: ['钢铁工业', '传统文化'],
            frequency: '赵都古韵',
            direction: '中央', season: '长夏'
        },
        {
            name: '保定', country: '中国',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'VIII', name: '力量', meaning: '稳固', keywords: '直隶、学府、京畿重地' },
            traits: '直隶总督府、大学城、京津后花园',
            element: 'earth', energy: 'stable',
            careerTags: ['汽车制造', '新能源'],
            frequency: '直隶稳风',
            direction: '中央', season: '长夏'
        },
        {
            name: '唐山', country: '中国',
            wuxing: '金', zodiac: '天蝎座', tarot: { arcana: 'XVI', name: '塔', meaning: '重建', keywords: '凤凰涅槃、钢铁、浴火重生' },
            traits: '凤凰城、评剧故乡、浴火重生',
            element: 'metal', energy: 'rebirth',
            careerTags: ['钢铁产业', '陶瓷工艺'],
            frequency: '凤凰涅槃',
            direction: '西方', season: '秋天'
        },
        {
            name: '承德', country: '中国',
            wuxing: '木', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '避暑', keywords: '皇家园林、避暑、山庄秋色' },
            traits: '皇家避暑山庄、外八庙、塞外名城',
            element: 'wood', energy: 'refreshing',
            careerTags: ['皇家旅游', '生态康养'],
            frequency: '山庄清风',
            direction: '东方', season: '春天'
        },
        {
            name: '吉林市', country: '中国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVII', name: '星星', meaning: '晶莹', keywords: '雾凇、松花江、冰雪仙境' },
            traits: '雾凇之都、化工名城、冰雪奇观',
            element: 'water', energy: 'crystalline',
            careerTags: ['冰雪旅游', '化学工业'],
            frequency: '雾凇晶光',
            direction: '北方', season: '冬天'
        },
        {
            name: '牡丹江', country: '中国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'II', name: '女祭司', meaning: '深邃', keywords: '镜泊湖、雪乡、北国秘境' },
            traits: '雪城、镜泊湖畔、中国雪乡',
            element: 'water', energy: 'mysterious',
            careerTags: ['冰雪旅游', '对俄贸易'],
            frequency: '镜泊飞瀑',
            direction: '北方', season: '冬天'
        }
    ],
    international: [
        // ====== 亚洲 ======
        {
            name: '东京', country: '日本',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '秩序中的力量', keywords: '精密、创新、极致美学' },
            traits: '秩序、创新、极致美学',
            element: 'fire', energy: 'precision',
            careerTags: ['设计美学', '技术创新'],
            frequency: '霓虹脉冲',
            direction: '南方', season: '夏天'
        },
        {
            name: '大阪', country: '日本',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '欢乐', keywords: '热情、美食、人情味' },
            traits: '热情、美食、庶民文化',
            element: 'fire', energy: 'passion',
            careerTags: ['餐饮文化', '娱乐创意'],
            frequency: '浪花之歌',
            direction: '南方', season: '夏天'
        },
        {
            name: '京都', country: '日本',
            wuxing: '木', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '内观', keywords: '传统、禅意、千年古都' },
            traits: '禅意、传统、千年美学',
            element: 'wood', energy: 'tradition',
            careerTags: ['传统工艺', '文化保护'],
            frequency: '古寺禅音',
            direction: '东方', season: '春天'
        },
        {
            name: '首尔', country: '韩国',
            wuxing: '火', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '创造', keywords: '潮流、速度、文化输出' },
            traits: '潮流、活力、K-culture策源地',
            element: 'fire', energy: 'trendy',
            careerTags: ['娱乐传媒', '美妆时尚'],
            frequency: '韩流脉动',
            direction: '南方', season: '夏天'
        },
        {
            name: '釜山', country: '韩国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '海之呼唤', keywords: '海港、电影、热情海风' },
            traits: '海港风情、电影之都、海鲜天堂',
            element: 'water', energy: 'passion',
            careerTags: ['影视制作', '海洋文旅'],
            frequency: '海港汽笛',
            direction: '北方', season: '冬天'
        },
        {
            name: '新加坡', country: '新加坡',
            wuxing: '水', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '智慧', keywords: '效率、多元、花园城市' },
            traits: '高效、多元、花园城市',
            element: 'water', energy: 'precision',
            careerTags: ['金融科技', '国际贸易'],
            frequency: '热带节拍',
            direction: '北方', season: '冬天'
        },
        {
            name: '曼谷', country: '泰国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XI', name: '正义', meaning: '信仰与活力', keywords: '佛寺、夜市、热带狂欢' },
            traits: '热带活力、佛系与狂欢共存',
            element: 'fire', energy: 'passion',
            careerTags: ['旅游餐饮', '数字游民'],
            frequency: '暹罗之心',
            direction: '南方', season: '夏天'
        },
        {
            name: '清迈', country: '泰国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: '0', name: '愚人', meaning: '自由', keywords: '慢生活、灵性、数字游民天堂' },
            traits: '慢生活、灵性、手工艺之城',
            element: 'wood', energy: 'freedom',
            careerTags: ['数字游民', '手工艺创作'],
            frequency: '古庙钟声',
            direction: '东方', season: '春天'
        },
        {
            name: '吉隆坡', country: '马来西亚',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '突破', keywords: '多元、发展、热带都市' },
            traits: '多元文化、高速发展、美食天堂',
            element: 'fire', energy: 'growth',
            careerTags: ['国际商务', '清真经济'],
            frequency: '双塔之光',
            direction: '南方', season: '夏天'
        },
        {
            name: '河内', country: '越南',
            wuxing: '木', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '历史沉淀', keywords: '古朴、坚韧、东方神韵' },
            traits: '古朴、坚韧、摩托车交响曲',
            element: 'wood', energy: 'resilience',
            careerTags: ['文化体验', '新兴投资'],
            frequency: '红河悠歌',
            direction: '东方', season: '春天'
        },
        {
            name: '胡志明市', country: '越南',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'XVI', name: '塔', meaning: '重建', keywords: '活力、变革、青春之城' },
            traits: '朝气蓬勃、咖啡文化、年轻活力',
            element: 'fire', energy: 'growth',
            careerTags: ['创业投资', '数字经济'],
            frequency: '西贡脉动',
            direction: '南方', season: '夏天'
        },
        {
            name: '巴厘岛', country: '印度尼西亚',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: 'XVII', name: '星星', meaning: '疗愈', keywords: '灵性、自然、心灵净土' },
            traits: '灵性之岛、瑜伽圣地、热带天堂',
            element: 'wood', energy: 'gentle',
            careerTags: ['灵性疗愈', '生态旅游'],
            frequency: '海神之息',
            direction: '东方', season: '春天'
        },
        {
            name: '雅加达', country: '印度尼西亚',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'IV', name: '皇帝', meaning: '根基', keywords: '庞大、活力、千岛之都' },
            traits: '万岛之都、多元融合、活力奔涌',
            element: 'earth', energy: 'growth',
            careerTags: ['新兴市场', '数字经济'],
            frequency: '千岛之声',
            direction: '中央', season: '长夏'
        },
        {
            name: '马尼拉', country: '菲律宾',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '热情', keywords: '乐观、音乐、海岛情怀' },
            traits: '热情奔放、音乐之都、海岛气质',
            element: 'fire', energy: 'passion',
            careerTags: ['服务外包', '创意传媒'],
            frequency: '太平洋之歌',
            direction: '南方', season: '夏天'
        },
        {
            name: '迪拜', country: '阿联酋',
            wuxing: '金', zodiac: '狮子座', tarot: { arcana: 'IV', name: '皇帝', meaning: '权力与财富', keywords: '奢华、野心、沙漠奇迹' },
            traits: '奢华、未来感、沙漠奇迹',
            element: 'metal', energy: 'ambition',
            careerTags: ['奢侈品商业', '金融投资'],
            frequency: '沙漠星辰',
            direction: '西方', season: '秋天'
        },
        {
            name: '特拉维夫', country: '以色列',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'XVI', name: '塔', meaning: '创新颠覆', keywords: '科技、创业、不破不立' },
            traits: '创业之国、科技前沿、海滨活力',
            element: 'fire', energy: 'innovation',
            careerTags: ['科技创业', '网络安全'],
            frequency: '地中海火种',
            direction: '南方', season: '夏天'
        },
        {
            name: '伊斯坦布尔', country: '土耳其',
            wuxing: '土', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '东西交汇', keywords: '深邃、交融、千面之城' },
            traits: '东西交汇、千年文明、层次丰富',
            element: 'earth', energy: 'tradition',
            careerTags: ['文化外交', '艺术策展'],
            frequency: '博斯普鲁斯之声',
            direction: '中央', season: '长夏'
        },
        {
            name: '孟买', country: '印度',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'X', name: '命运之轮', meaning: '梦想', keywords: '宝莱坞、金融、命运翻转' },
            traits: '梦想之都、宝莱坞、极致对比',
            element: 'fire', energy: 'ambition',
            careerTags: ['影视娱乐', '金融科技'],
            frequency: '宝莱坞节拍',
            direction: '南方', season: '夏天'
        },
        // ====== 欧洲 ======
        {
            name: '巴黎', country: '法国',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'VI', name: '恋人', meaning: '爱与选择', keywords: '美、浪漫、艺术之魂' },
            traits: '浪漫、艺术、时尚之都',
            element: 'metal', energy: 'artistic',
            careerTags: ['艺术设计', '奢侈品牌'],
            frequency: '塞纳河畔',
            direction: '西方', season: '秋天'
        },
        {
            name: '伦敦', country: '英国',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '传统与变革', keywords: '深沉、多元、帝国余晖' },
            traits: '古典、多元、深沉底蕴',
            element: 'water', energy: 'tradition',
            careerTags: ['金融法律', '学术研究'],
            frequency: '泰晤士迷雾',
            direction: '北方', season: '冬天'
        },
        {
            name: '柏林', country: '德国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '重建', keywords: '自由、地下文化、重生之城' },
            traits: '自由、地下文化、创意之都',
            element: 'earth', energy: 'creative',
            careerTags: ['艺术创作', '独立音乐'],
            frequency: '柏林回声',
            direction: '中央', season: '长夏'
        },
        {
            name: '慕尼黑', country: '德国',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '丰饶', keywords: '啤酒、工业、品质生活' },
            traits: '精工品质、啤酒花园、巴伐利亚风情',
            element: 'earth', energy: 'comfort',
            careerTags: ['汽车工业', '精密制造'],
            frequency: '阿尔卑斯回响',
            direction: '中央', season: '长夏'
        },
        {
            name: '罗马', country: '意大利',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'V', name: '教皇', meaning: '传承', keywords: '永恒、权威、文明之源' },
            traits: '永恒之城、文艺复兴、历史厚重',
            element: 'earth', energy: 'tradition',
            careerTags: ['文化遗产', '时装设计'],
            frequency: '罗马假日',
            direction: '中央', season: '长夏'
        },
        {
            name: '米兰', country: '意大利',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'VI', name: '恋人', meaning: '时尚品味', keywords: '设计、时尚、极致美感' },
            traits: '时尚之都、设计殿堂、优雅精致',
            element: 'metal', energy: 'artistic',
            careerTags: ['时尚设计', '奢侈品管理'],
            frequency: '米兰旋律',
            direction: '西方', season: '秋天'
        },
        {
            name: '佛罗伦萨', country: '意大利',
            wuxing: '金', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '文艺之光', keywords: '文艺复兴、匠心、永恒之美' },
            traits: '文艺复兴摇篮、匠人精神、艺术殿堂',
            element: 'metal', energy: 'refined',
            careerTags: ['艺术修复', '手工奢品'],
            frequency: '百花圣殿',
            direction: '西方', season: '秋天'
        },
        {
            name: '巴塞罗那', country: '西班牙',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '热情与自由', keywords: '高迪、海滩、加泰精神' },
            traits: '高迪之城、海滩文化、自由奔放',
            element: 'fire', energy: 'creative',
            careerTags: ['建筑设计', '体育文化'],
            frequency: '地中海火焰',
            direction: '南方', season: '夏天'
        },
        {
            name: '马德里', country: '西班牙',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '征服热情', keywords: '斗牛、弗拉门戈、王者之城' },
            traits: '热情似火、艺术瑰宝、不夜之都',
            element: 'fire', energy: 'passion',
            careerTags: ['体育管理', '文化传播'],
            frequency: '弗拉门戈之魂',
            direction: '南方', season: '夏天'
        },
        {
            name: '里斯本', country: '葡萄牙',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'X', name: '命运之轮', meaning: '转折', keywords: '探索、怀旧、大航海精神' },
            traits: '怀旧、文艺、大航海的浪漫',
            element: 'metal', energy: 'artistic',
            careerTags: ['文化旅游', '创意写作'],
            frequency: '法朵悲歌',
            direction: '西方', season: '秋天'
        },
        {
            name: '阿姆斯特丹', country: '荷兰',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '自由与开放', keywords: '包容、运河、自由之风' },
            traits: '包容、运河之城、自由先锋',
            element: 'water', energy: 'freedom',
            careerTags: ['创意产业', '可持续能源'],
            frequency: '运河涟漪',
            direction: '北方', season: '冬天'
        },
        {
            name: '哥本哈根', country: '丹麦',
            wuxing: '木', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '希望', keywords: '未来、可持续、北欧之光' },
            traits: '设计、幸福、可持续未来',
            element: 'wood', energy: 'innovation',
            careerTags: ['可持续设计', '社会创新'],
            frequency: '北极星光',
            direction: '东方', season: '春天'
        },
        {
            name: '斯德哥尔摩', country: '瑞典',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '创新之光', keywords: '科技、诺贝尔、北欧极简' },
            traits: '科技创新、诺贝尔之城、极简美学',
            element: 'water', energy: 'innovation',
            careerTags: ['科技创业', '游戏开发'],
            frequency: '极光之歌',
            direction: '北方', season: '冬天'
        },
        {
            name: '赫尔辛基', country: '芬兰',
            wuxing: '水', zodiac: '摩羯座', tarot: { arcana: 'IX', name: '隐士', meaning: '极致宁静', keywords: '桑拿、设计、冰雪之美' },
            traits: '极简设计、桑拿文化、幸福国度',
            element: 'water', energy: 'refined',
            careerTags: ['教育创新', '游戏设计'],
            frequency: '芬兰湖光',
            direction: '北方', season: '冬天'
        },
        {
            name: '奥斯陆', country: '挪威',
            wuxing: '水', zodiac: '摩羯座', tarot: { arcana: 'XIV', name: '节制', meaning: '自然平衡', keywords: '峡湾、极光、生态典范' },
            traits: '峡湾之城、极光守望、自然与城市共生',
            element: 'water', energy: 'gentle',
            careerTags: ['能源科技', '海洋经济'],
            frequency: '峡湾之息',
            direction: '北方', season: '冬天'
        },
        {
            name: '维也纳', country: '奥地利',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'XI', name: '正义', meaning: '和谐', keywords: '音乐、咖啡、帝国余韵' },
            traits: '音乐之都、咖啡文化、优雅帝都',
            element: 'metal', energy: 'refined',
            careerTags: ['古典音乐', '国际外交'],
            frequency: '华尔兹旋律',
            direction: '西方', season: '秋天'
        },
        {
            name: '布拉格', country: '捷克',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '梦幻', keywords: '童话、波西米亚、文学之城' },
            traits: '童话之城、波西米亚精神、文学浪漫',
            element: 'water', energy: 'artistic',
            careerTags: ['文学创作', '独立电影'],
            frequency: '伏尔塔瓦河之歌',
            direction: '北方', season: '冬天'
        },
        {
            name: '布达佩斯', country: '匈牙利',
            wuxing: '水', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '重生之美', keywords: '温泉、废墟酒吧、双城传奇' },
            traits: '多瑙河明珠、温泉之都、忧郁浪漫',
            element: 'water', energy: 'resilience',
            careerTags: ['文化旅游', '温泉疗养'],
            frequency: '多瑙河之叹',
            direction: '北方', season: '冬天'
        },
        {
            name: '华沙', country: '波兰',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'XVI', name: '塔', meaning: '浴火重生', keywords: '坚韧、复兴、凤凰涅槃' },
            traits: '凤凰涅槃、科技新秀、坚韧不屈',
            element: 'fire', energy: 'resilience',
            careerTags: ['游戏开发', 'IT外包'],
            frequency: '华沙凤鸣',
            direction: '南方', season: '夏天'
        },
        {
            name: '苏黎世', country: '瑞士',
            wuxing: '金', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '财富智慧', keywords: '精密、富裕、湖光山色' },
            traits: '金融之都、精密钟表、湖光山色',
            element: 'metal', energy: 'precision',
            careerTags: ['金融投资', '精密工业'],
            frequency: '瑞士钟摆',
            direction: '西方', season: '秋天'
        },
        {
            name: '日内瓦', country: '瑞士',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'XIV', name: '节制', meaning: '和平', keywords: '外交、和平、中立之城' },
            traits: '国际之都、和平使者、湖畔优雅',
            element: 'water', energy: 'refined',
            careerTags: ['国际组织', '外交事务'],
            frequency: '日内瓦湖光',
            direction: '北方', season: '冬天'
        },
        {
            name: '爱丁堡', country: '英国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'V', name: '教皇', meaning: '传统与知识', keywords: '城堡、文学、苏格兰之魂' },
            traits: '文学之城、古堡幽梦、苏格兰之魂',
            element: 'earth', energy: 'tradition',
            careerTags: ['文学出版', '节庆策划'],
            frequency: '风笛回响',
            direction: '中央', season: '长夏'
        },
        {
            name: '都柏林', country: '爱尔兰',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: '0', name: '愚人', meaning: '自由灵魂', keywords: '文学、酒馆、凯尔特精神' },
            traits: '文学之岛、酒馆文化、凯尔特之魂',
            element: 'wood', energy: 'creative',
            careerTags: ['科技总部', '文学创作'],
            frequency: '凯尔特之风',
            direction: '东方', season: '春天'
        },
        {
            name: '雅典', country: '希腊',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'V', name: '教皇', meaning: '文明之源', keywords: '民主、哲学、众神殿堂' },
            traits: '文明摇篮、哲学之城、地中海灵魂',
            element: 'earth', energy: 'tradition',
            careerTags: ['哲学研究', '考古学'],
            frequency: '奥林匹斯之光',
            direction: '中央', season: '长夏'
        },
        {
            name: '圣托里尼', country: '希腊',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'VI', name: '恋人', meaning: '爱情圣地', keywords: '蓝白、日落、爱琴海之梦' },
            traits: '蓝白天堂、爱琴海之梦、浪漫极致',
            element: 'water', energy: 'gentle',
            careerTags: ['旅游运营', '摄影艺术'],
            frequency: '爱琴海之梦',
            direction: '北方', season: '冬天'
        },
        {
            name: '莫斯科', country: '俄罗斯',
            wuxing: '水', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '深邃力量', keywords: '帝国、文学、冰雪深邃' },
            traits: '帝国之都、文学深邃、冰与火之城',
            element: 'water', energy: 'resilience',
            careerTags: ['航天工程', '古典艺术'],
            frequency: '克里姆林之钟',
            direction: '北方', season: '冬天'
        },
        // ====== 北美洲 ======
        {
            name: '纽约', country: '美国',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '征服', keywords: '野心、速度、永不停歇' },
            traits: '野心、多元、永不眠之城',
            element: 'fire', energy: 'ambition',
            careerTags: ['商业金融', '创业投资'],
            frequency: '都市心跳',
            direction: '南方', season: '夏天'
        },
        {
            name: '洛杉矶', country: '美国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XIX', name: '太阳', meaning: '星光灿烂', keywords: '好莱坞、阳光、造梦工厂' },
            traits: '造梦工厂、阳光海岸、娱乐帝国',
            element: 'fire', energy: 'creative',
            careerTags: ['影视娱乐', '科技创业'],
            frequency: '好莱坞之光',
            direction: '南方', season: '夏天'
        },
        {
            name: '旧金山', country: '美国',
            wuxing: '木', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '创新', keywords: '硅谷、自由、科技乌托邦' },
            traits: '硅谷精神、嬉皮文化、科技前沿',
            element: 'wood', energy: 'innovation',
            careerTags: ['科技创业', '风险投资'],
            frequency: '金门之风',
            direction: '东方', season: '春天'
        },
        {
            name: '西雅图', country: '美国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '创意之雨', keywords: '咖啡、科技、雨城之魂' },
            traits: '咖啡之城、科技巨头、翡翠之城',
            element: 'water', energy: 'creative',
            careerTags: ['云计算', '咖啡文化'],
            frequency: '太平洋雨声',
            direction: '北方', season: '冬天'
        },
        {
            name: '芝加哥', country: '美国',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '建筑丰碑', keywords: '摩天楼、爵士、风城力量' },
            traits: '建筑之都、爵士乐摇篮、风城',
            element: 'earth', energy: 'tradition',
            careerTags: ['建筑设计', '金融期货'],
            frequency: '风城蓝调',
            direction: '中央', season: '长夏'
        },
        {
            name: '迈阿密', country: '美国',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XIX', name: '太阳', meaning: '热情阳光', keywords: '海滩、派对、拉丁热浪' },
            traits: '拉丁热浪、Art Deco、阳光派对',
            element: 'fire', energy: 'passion',
            careerTags: ['艺术市场', '地产投资'],
            frequency: '迈阿密热浪',
            direction: '南方', season: '夏天'
        },
        {
            name: '波士顿', country: '美国',
            wuxing: '水', zodiac: '处女座', tarot: { arcana: 'IX', name: '隐士', meaning: '学术之光', keywords: '哈佛、MIT、知识殿堂' },
            traits: '学术圣地、历史底蕴、创新温床',
            element: 'water', energy: 'refined',
            careerTags: ['学术研究', '生物医药'],
            frequency: '学府钟声',
            direction: '北方', season: '冬天'
        },
        {
            name: '奥斯汀', country: '美国',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: '0', name: '愚人', meaning: '保持怪异', keywords: '音乐、科技、Keep Austin Weird' },
            traits: '现场音乐之都、科技新贵、保持怪异',
            element: 'wood', energy: 'freedom',
            careerTags: ['音乐产业', '科技创业'],
            frequency: '德州蓝调',
            direction: '东方', season: '春天'
        },
        {
            name: '温哥华', country: '加拿大',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XIV', name: '节制', meaning: '平衡', keywords: '自然、包容、心灵港湾' },
            traits: '自然、多元文化、宜居天堂',
            element: 'water', energy: 'gentle',
            careerTags: ['环保科技', '影视制作'],
            frequency: '雨林清泉',
            direction: '北方', season: '冬天'
        },
        {
            name: '多伦多', country: '加拿大',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XIV', name: '节制', meaning: '多元融合', keywords: '包容、金融、文化熔炉' },
            traits: '多元文化之都、金融中心、包容之城',
            element: 'water', energy: 'comfort',
            careerTags: ['金融服务', '人工智能'],
            frequency: '枫叶之语',
            direction: '北方', season: '冬天'
        },
        {
            name: '蒙特利尔', country: '加拿大',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'VI', name: '恋人', meaning: '双语之美', keywords: '法语、艺术、爵士之都' },
            traits: '法式优雅、爵士之都、双语之城',
            element: 'metal', energy: 'artistic',
            careerTags: ['游戏开发', '航空工程'],
            frequency: '法兰西回响',
            direction: '西方', season: '秋天'
        },
        {
            name: '墨西哥城', country: '墨西哥',
            wuxing: '土', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '亡灵之花', keywords: '壁画、金字塔、生死交融' },
            traits: '壁画之城、亡灵节、前哥伦布文明',
            element: 'earth', energy: 'creative',
            careerTags: ['当代艺术', '美食文化'],
            frequency: '阿兹特克之心',
            direction: '中央', season: '长夏'
        },
        // ====== 南美洲 ======
        {
            name: '布宜诺斯艾利斯', country: '阿根廷',
            wuxing: '火', zodiac: '天蝎座', tarot: { arcana: 'XIII', name: '死神', meaning: '探戈之魂', keywords: '探戈、牛排、忧郁浪漫' },
            traits: '探戈之都、欧式优雅、激情忧郁',
            element: 'fire', energy: 'passion',
            careerTags: ['舞蹈艺术', '葡萄酒业'],
            frequency: '探戈心跳',
            direction: '南方', season: '夏天'
        },
        {
            name: '里约热内卢', country: '巴西',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'XIX', name: '太阳', meaning: '狂欢', keywords: '桑巴、基督像、热带狂欢' },
            traits: '桑巴之城、热带天堂、狂欢不息',
            element: 'fire', energy: 'passion',
            careerTags: ['体育产业', '音乐文化'],
            frequency: '桑巴节拍',
            direction: '南方', season: '夏天'
        },
        {
            name: '圣保罗', country: '巴西',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '经济引擎', keywords: '商业、艺术、南美心脏' },
            traits: '南美经济引擎、艺术重镇、多元混搭',
            element: 'fire', energy: 'ambition',
            careerTags: ['商业金融', '当代艺术'],
            frequency: '南美心跳',
            direction: '南方', season: '夏天'
        },
        {
            name: '麦德林', country: '哥伦比亚',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: 'XVI', name: '塔', meaning: '涅槃重生', keywords: '重生、创新、春城奇迹' },
            traits: '永恒之春、城市转型奇迹、数字游民天堂',
            element: 'wood', energy: 'growth',
            careerTags: ['城市规划', '社会创新'],
            frequency: '安第斯春风',
            direction: '东方', season: '春天'
        },
        {
            name: '波哥大', country: '哥伦比亚',
            wuxing: '土', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '高原之城', keywords: '咖啡、街头艺术、安第斯之都' },
            traits: '云端之都、咖啡文化、街头艺术',
            element: 'earth', energy: 'creative',
            careerTags: ['咖啡产业', '街头艺术'],
            frequency: '云端之声',
            direction: '中央', season: '长夏'
        },
        {
            name: '利马', country: '秘鲁',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '美食之源', keywords: '印加、美食、太平洋海风' },
            traits: '美食之都、印加文明、太平洋海岸',
            element: 'earth', energy: 'comfort',
            careerTags: ['美食文化', '考古旅游'],
            frequency: '印加之声',
            direction: '中央', season: '长夏'
        },
        {
            name: '圣地亚哥', country: '智利',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '安第斯守望', keywords: '葡萄酒、雪山、南美瑞士' },
            traits: '安第斯脚下、葡萄酒乡、南美瑞士',
            element: 'metal', energy: 'precision',
            careerTags: ['葡萄酒业', '矿业科技'],
            frequency: '安第斯之风',
            direction: '西方', season: '秋天'
        },
        // ====== 大洋洲 ======
        {
            name: '悉尼', country: '澳大利亚',
            wuxing: '金', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '光明', keywords: '自由、阳光、冒险精神' },
            traits: '阳光、自由、冒险乐园',
            element: 'metal', energy: 'freedom',
            careerTags: ['户外运动', '海洋科学'],
            frequency: '南太阳光',
            direction: '西方', season: '秋天'
        },
        {
            name: '墨尔本', country: '澳大利亚',
            wuxing: '金', zodiac: '天秤座', tarot: { arcana: 'XI', name: '正义', meaning: '文化平衡', keywords: '咖啡、涂鸦、文化之都' },
            traits: '咖啡之都、街头艺术、最宜居城市',
            element: 'metal', energy: 'artistic',
            careerTags: ['咖啡文化', '独立艺术'],
            frequency: '南半球之韵',
            direction: '西方', season: '秋天'
        },
        {
            name: '奥克兰', country: '新西兰',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: '0', name: '愚人', meaning: '纯净冒险', keywords: '帆船、火山、纯净之地' },
            traits: '帆船之都、火山之城、纯净自然',
            element: 'wood', energy: 'freedom',
            careerTags: ['户外探险', '影视制作'],
            frequency: '南太平洋之风',
            direction: '东方', season: '春天'
        },
        // ====== 非洲 ======
        {
            name: '开普敦', country: '南非',
            wuxing: '木', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '彩虹之国', keywords: '桌山、海角、彩虹之梦' },
            traits: '桌山雄姿、海角风光、彩虹之国',
            element: 'wood', energy: 'freedom',
            careerTags: ['生态旅游', '葡萄酒业'],
            frequency: '好望角之风',
            direction: '东方', season: '春天'
        },
        {
            name: '马拉喀什', country: '摩洛哥',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '沙漠之力', keywords: '市集、沙漠、千年古城' },
            traits: '红色之城、千年市集、沙漠之门',
            element: 'earth', energy: 'tradition',
            careerTags: ['手工艺品', '文化旅游'],
            frequency: '撒哈拉之声',
            direction: '中央', season: '长夏'
        },
        {
            name: '内罗毕', country: '肯尼亚',
            wuxing: '木', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '非洲崛起', keywords: '草原、科技、非洲硅谷' },
            traits: '非洲硅谷、野生动物之都、创业热土',
            element: 'wood', energy: 'growth',
            careerTags: ['移动支付', '野生动物保护'],
            frequency: '草原之心',
            direction: '东方', season: '春天'
        },
        {
            name: '卡萨布兰卡', country: '摩洛哥',
            wuxing: '水', zodiac: '天秤座', tarot: { arcana: 'X', name: '命运之轮', meaning: '命运交汇', keywords: '白色之城、电影、大西洋之风' },
            traits: '白色之城、电影传奇、大西洋海风',
            element: 'water', energy: 'artistic',
            careerTags: ['影视文化', '国际贸易'],
            frequency: '卡萨布兰卡之夜',
            direction: '北方', season: '冬天'
        },
        {
            name: '开罗', country: '埃及',
            wuxing: '土', zodiac: '狮子座', tarot: { arcana: 'V', name: '教皇', meaning: '文明永恒', keywords: '金字塔、尼罗河、法老之城' },
            traits: '金字塔之城、尼罗河文明、千年不朽',
            element: 'earth', energy: 'tradition',
            careerTags: ['考古学', '文化遗产'],
            frequency: '法老之语',
            direction: '中央', season: '长夏'
        },
        {
            name: '拉各斯', country: '尼日利亚',
            wuxing: '火', zodiac: '白羊座', tarot: { arcana: 'VII', name: '战车', meaning: '非洲之心', keywords: '音乐、科技、活力爆棚' },
            traits: '非洲巨人、Afrobeats发源地、创业之城',
            element: 'fire', energy: 'growth',
            careerTags: ['金融科技', '音乐产业'],
            frequency: '非洲节拍',
            direction: '南方', season: '夏天'
        },
        // ====== 中东 ======
        {
            name: '阿布扎比', country: '阿联酋',
            wuxing: '金', zodiac: '摩羯座', tarot: { arcana: 'IV', name: '皇帝', meaning: '沙漠帝国', keywords: '文化岛、石油、未来之城' },
            traits: '文化绿洲、卢浮宫分馆、沙漠中的未来',
            element: 'metal', energy: 'precision',
            careerTags: ['能源产业', '文化投资'],
            frequency: '沙漠绿洲',
            direction: '西方', season: '秋天'
        },
        {
            name: '多哈', country: '卡塔尔',
            wuxing: '金', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '沙漠雄心', keywords: '世界杯、博物馆、沙漠野心' },
            traits: '世界杯之城、中东新星、文化野心',
            element: 'metal', energy: 'ambition',
            careerTags: ['体育经济', '能源投资'],
            frequency: '波斯湾之光',
            direction: '西方', season: '秋天'
        },
        // ====== 更多亚洲城市 ======
        {
            name: '台北', country: '中国台湾',
            wuxing: '水', zodiac: '巨蟹座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '温暖归属', keywords: '夜市、温情、小确幸' },
            traits: '小确幸、夜市文化、温暖人情',
            element: 'water', energy: 'comfort',
            careerTags: ['文创产业', '半导体科技'],
            frequency: '宝岛温情',
            direction: '北方', season: '冬天'
        },
        {
            name: '香港', country: '中国香港',
            wuxing: '金', zodiac: '双子座', tarot: { arcana: 'I', name: '魔术师', meaning: '东西交汇', keywords: '速度、商业、港式精神' },
            traits: '东方之珠、速度与效率、中西交融',
            element: 'metal', energy: 'ambition',
            careerTags: ['金融商业', '影视文化'],
            frequency: '维港夜曲',
            direction: '西方', season: '秋天'
        },
        {
            name: '澳门', country: '中国澳门',
            wuxing: '金', zodiac: '射手座', tarot: { arcana: 'X', name: '命运之轮', meaning: '幸运之城', keywords: '娱乐、美食、中葡融合' },
            traits: '东方拉斯维加斯、美食之都、中葡交融',
            element: 'metal', energy: 'passion',
            careerTags: ['博彩旅游', '美食文化'],
            frequency: '莲花之城',
            direction: '西方', season: '秋天'
        },
        // ====== 更多欧洲城市补充 ======
        {
            name: '尼斯', country: '法国',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVII', name: '星星', meaning: '蔚蓝之梦', keywords: '蔚蓝海岸、阳光、法式悠闲' },
            traits: '蔚蓝海岸、地中海之梦、悠闲优雅',
            element: 'water', energy: 'gentle',
            careerTags: ['旅游度假', '艺术创作'],
            frequency: '蔚蓝海岸',
            direction: '北方', season: '冬天'
        },
        {
            name: '圣彼得堡', country: '俄罗斯',
            wuxing: '水', zodiac: '双鱼座', tarot: { arcana: 'XVIII', name: '月亮', meaning: '白夜之梦', keywords: '冬宫、白夜、文学之城' },
            traits: '白夜之城、艺术殿堂、帝国残梦',
            element: 'water', energy: 'artistic',
            careerTags: ['古典艺术', '文学研究'],
            frequency: '涅瓦河之梦',
            direction: '北方', season: '冬天'
        },
        {
            name: '克拉科夫', country: '波兰',
            wuxing: '土', zodiac: '金牛座', tarot: { arcana: 'III', name: '女皇', meaning: '历史之心', keywords: '中世纪、大学、波兰之魂' },
            traits: '中世纪瑰宝、波兰文化之都、学术之城',
            element: 'earth', energy: 'tradition',
            careerTags: ['文化保护', '学术研究'],
            frequency: '中世纪钟声',
            direction: '中央', season: '长夏'
        },
        // ====== 更多特色城市 ======
        {
            name: '冰岛雷克雅未克', country: '冰岛',
            wuxing: '水', zodiac: '水瓶座', tarot: { arcana: 'XVII', name: '星星', meaning: '极地之光', keywords: '极光、温泉、冰与火之歌' },
            traits: '极光之都、冰与火之歌、世界尽头的温柔',
            element: 'water', energy: 'freedom',
            careerTags: ['可再生能源', '创意产业'],
            frequency: '极光之舞',
            direction: '北方', season: '冬天'
        },
        {
            name: '瓦伦西亚', country: '西班牙',
            wuxing: '火', zodiac: '射手座', tarot: { arcana: 'XIX', name: '太阳', meaning: '地中海之光', keywords: '海鲜饭、科学城、阳光海岸' },
            traits: '海鲜饭之乡、未来科学城、地中海宝石',
            element: 'fire', energy: 'comfort',
            careerTags: ['科学教育', '美食文化'],
            frequency: '地中海阳光',
            direction: '南方', season: '夏天'
        },
        {
            name: '檀香山', country: '美国',
            wuxing: '木', zodiac: '双鱼座', tarot: { arcana: '0', name: '愚人', meaning: '太平洋之心', keywords: '冲浪、花环、阿罗哈精神' },
            traits: '阿罗哈精神、冲浪天堂、太平洋明珠',
            element: 'wood', energy: 'gentle',
            careerTags: ['海洋生态', '旅游度假'],
            frequency: '夏威夷之风',
            direction: '东方', season: '春天'
        },
        {
            name: '哈瓦那', country: '古巴',
            wuxing: '火', zodiac: '狮子座', tarot: { arcana: 'VIII', name: '力量', meaning: '时光凝固', keywords: '老爷车、雪茄、加勒比之魂' },
            traits: '时光胶囊、老爷车之城、加勒比灵魂',
            element: 'fire', energy: 'passion',
            careerTags: ['音乐文化', '摄影纪实'],
            frequency: '古巴伦巴',
            direction: '南方', season: '夏天'
        }
    ]
};

// ========== 元素映射 ==========
const elementMap = {
    water: {
        name: '深海之灵',
        wuxingName: '水',
        icon: '💧',
        core: '你的灵魂深处流淌着无尽的水。水元素定义了你的能量本质——你拥有超强的直觉力、同理心和适应性。你像水一样，看似柔弱，实则能穿透最坚硬的岩石。',
        light: '你最大的天赋是「感知」。你能在别人还没开口之前就感受到他们的情绪，能在趋势尚未成型之前就预知到变化。你的直觉几乎从不出错。',
        dark: '水的流动性也带来了边界感的缺失。你有时会过度吸收他人的情绪，让自己变成一块能量海绵。学会设立情感屏障，是你保护自身能量完整性的关键。',
        cityConnect: '你需要一座有水的城市，或者至少是一座拥有深邃文化底蕴的城市。表面的繁华不会打动你，你需要的是一种能触及灵魂深处的共鸣。'
    },
    fire: {
        name: '烈焰使者',
        wuxingName: '火',
        icon: '🔥',
        core: '你的灵魂燃烧着永不熄灭的火焰。火元素赋予你无与伦比的行动力、热情和领导气质。你是人群中最耀眼的存在，像太阳一样照亮周围的一切。',
        light: '你最大的天赋是「点燃」。你能激发他人的斗志，能在绝望中看到希望，能把不可能变为可能。你的热情是会传染的，所到之处都充满活力。',
        dark: '火的特性也意味着你容易急躁和冲动。你有时会因为太过急切而烧伤身边的人。学会控制火候，让你的热情成为温暖而非灼伤的力量。',
        cityConnect: '你需要一座充满活力和机遇的城市。安静的小镇会让你窒息，你需要一座能与你的能量共振的大都市——节奏快、机会多、永远在创造新的可能。'
    },
    wood: {
        name: '森林守望者',
        wuxingName: '木',
        icon: '🌿',
        core: '你的灵魂扎根于大地，向着天空无限生长。木元素赋予你旺盛的生命力、包容心和永不停歇的成长欲望。你像一棵参天大树，在风雨中依然挺拔。',
        light: '你最大的天赋是「成长」。无论环境多么恶劣，你都能找到向上的力量。你的韧性和适应力让你在任何土壤里都能生根发芽。',
        dark: '木的生长也可能变成执着和固执。你有时会因为太过执着于自己的方向而忽略周围的声音。学会弯曲而不折断，是木元素最高的智慧。',
        cityConnect: '你需要一座有自然气息的城市——绿树成荫、花开四季。或者一座正在蓬勃发展的新兴城市，让你的生长能量与城市的发展节奏同步。'
    },
    metal: {
        name: '金石之心',
        wuxingName: '金',
        icon: '⚔️',
        core: '你的灵魂有着金属般的质地——坚硬、锋利、永远闪耀。金元素赋予你极强的决断力、审美品味和对完美的追求。你是一把磨砺后的利剑，锋芒毕露。',
        light: '你最大的天赋是「精准」。你的判断力极为出色，能在复杂的局面中一针见血地找到核心问题。你的审美品味也是天生的，对美有着极致的追求。',
        dark: '金的锋利也意味着你容易过于苛刻。你对自己和他人都有极高的标准，这有时会让关系变得紧张。学会包容不完美，是金元素需要修炼的课题。',
        cityConnect: '你需要一座有品味、有格调的城市。粗糙和混乱会让你不安，你需要一座城市能满足你对美和秩序的追求——建筑精美、文化深厚、生活品质高。'
    },
    earth: {
        name: '大地之子',
        wuxingName: '土',
        icon: '🌍',
        core: '你的灵魂与大地紧密相连——厚重、稳定、包容万物。土元素赋予你极强的安全感、同理心和滋养他人的能力。你是众人的依靠，像大地一样承载一切。',
        light: '你最大的天赋是「滋养」。你能让身边的人感到安心和被接纳。你的存在本身就是一种安慰，你的稳定性是团队中不可或缺的锚点。',
        dark: '土的厚重也可能变成过度保守和抗拒改变。你有时会因为太过追求安全感而错过冒险的机会。学会松动一些，让自己偶尔在风中飞一会。',
        cityConnect: '你需要一座有厚重历史感和人情味的城市。高楼大厦不会打动你，你更在意的是城市的温度——邻里关系、美食文化、生活的烟火气。'
    }
};

// ========== 星座数据 ==========
const zodiacMap = {
    '双鱼座': { planet: '海王星', house: '变动宫', keyword: '梦幻与慈悲' },
    '白羊座': { planet: '火星', house: '开创宫', keyword: '勇气与开拓' },
    '金牛座': { planet: '金星', house: '固定宫', keyword: '感官与稳定' },
    '双子座': { planet: '水星', house: '变动宫', keyword: '沟通与好奇' },
    '巨蟹座': { planet: '月亮', house: '开创宫', keyword: '情感与归属' },
    '狮子座': { planet: '太阳', house: '固定宫', keyword: '创造与荣耀' },
    '处女座': { planet: '水星', house: '变动宫', keyword: '精密与服务' },
    '天秤座': { planet: '金星', house: '开创宫', keyword: '平衡与和谐' },
    '天蝎座': { planet: '冥王星', house: '固定宫', keyword: '蜕变与深度' },
    '射手座': { planet: '木星', house: '变动宫', keyword: '探索与自由' },
    '摩羯座': { planet: '土星', house: '开创宫', keyword: '秩序与权威' },
    '水瓶座': { planet: '天王星', house: '固定宫', keyword: '革新与人道' }
};

// ========== 能量维度数据 ==========
const energyDimensions = [
    { name: '生长能量', icon: '🌿', key: 'growth' },
    { name: '水流能量', icon: '💧', key: 'water' },
    { name: '灵性觉知', icon: '🔮', key: 'spiritual' },
    { name: '风之能量', icon: '🌊', key: 'wind' },
    { name: '美学感知', icon: '🌸', key: 'aesthetic' },
    { name: '冒险指数', icon: '🧭', key: 'adventure' },
    { name: '野心驱力', icon: '👑', key: 'ambition' },
    { name: '火焰能量', icon: '🔥', key: 'fire' },
    { name: '大地能量', icon: '🌍', key: 'earth' },
    { name: '金属能量', icon: '⚔️', key: 'metal' }
];

// ========== 答案解析映射 ==========

// 根据答题结果计算能量分布
function calculateEnergy(answers) {
    const energy = {
        growth: 25, water: 25, spiritual: 25, wind: 25,
        aesthetic: 25, adventure: 25, ambition: 25,
        fire: 25, earth: 25, metal: 25
    };

    // 第3题 - 元素亲和（自然意象）
    if (answers[2] === 0) { energy.fire += 16; energy.ambition += 8; }        // 篝火
    else if (answers[2] === 1) { energy.water += 16; energy.spiritual += 8; }  // 深湖
    else if (answers[2] === 2) { energy.wind += 16; energy.adventure += 8; }   // 山顶的风
    else if (answers[2] === 3) { energy.earth += 16; energy.growth += 8; }     // 厚实的土地

    // 第4题 - 五行感应（灵魂材质）
    if (answers[3] === 0) { energy.metal += 16; energy.ambition += 6; }    // 精钢
    else if (answers[3] === 1) { energy.growth += 16; energy.earth += 6; } // 古木
    else if (answers[3] === 2) { energy.water += 16; energy.wind += 6; }   // 活水
    else if (answers[3] === 3) { energy.fire += 16; energy.adventure += 6; } // 烈焰

    // 第5题 - 生活方式（周末早晨）
    if (answers[4] === 0) { energy.fire += 8; energy.adventure += 10; }     // 热闹市集
    else if (answers[4] === 1) { energy.aesthetic += 12; energy.spiritual += 8; } // 书店美术馆
    else if (answers[4] === 2) { energy.growth += 10; energy.wind += 10; }  // 大自然徒步
    else if (answers[4] === 3) { energy.water += 10; energy.earth += 8; }   // 阳台喝咖啡

    // 第6题 - 能量频率（超能力）
    if (answers[5] === 0) { energy.ambition += 12; energy.metal += 6; }      // 时间操控
    else if (answers[5] === 1) { energy.spiritual += 12; energy.water += 6; } // 共情感应
    else if (answers[5] === 2) { energy.adventure += 12; energy.wind += 6; }  // 空间穿梭
    else if (answers[5] === 3) { energy.growth += 8; energy.earth += 8; }     // 万物操控

    // 第7题 - 职业发展
    if (answers[6] === 0) { energy.adventure += 12; energy.wind += 6; }       // 探险家
    else if (answers[6] === 1) { energy.aesthetic += 12; energy.metal += 6; } // 艺术策展人
    else if (answers[6] === 2) { energy.ambition += 12; energy.fire += 6; }   // 科技创始人
    else if (answers[6] === 3) { energy.spiritual += 12; energy.water += 6; } // 疗愈师

    // 第8题 - 五行感应（直觉亲近）
    if (answers[7] === 0) { energy.metal += 14; }  // 金
    else if (answers[7] === 1) { energy.growth += 14; } // 木
    else if (answers[7] === 2) { energy.water += 14; }  // 水
    else if (answers[7] === 3) { energy.fire += 14; }   // 火

    // 第9题 - 元素亲和（天气）
    if (answers[8] === 0) { energy.wind += 10; energy.spiritual += 6; }     // 暴风雨前
    else if (answers[8] === 1) { energy.water += 10; energy.aesthetic += 6; } // 雪后初晴
    else if (answers[8] === 2) { energy.fire += 10; energy.adventure += 6; }  // 夏日午后
    else if (answers[8] === 3) { energy.earth += 8; energy.aesthetic += 8; }  // 秋日黄昏

    // 第10题 - 生活方式（食物哲学）
    if (answers[9] === 0) { energy.fire += 8; energy.earth += 6; }          // 街头小吃
    else if (answers[9] === 1) { energy.aesthetic += 10; energy.metal += 6; } // 精致料理
    else if (answers[9] === 2) { energy.growth += 10; energy.earth += 6; }    // 在地食材
    else if (answers[9] === 3) { energy.adventure += 10; energy.wind += 6; }  // 异国美食

    // 第11题 - 能量频率（音乐）
    if (answers[10] === 0) { energy.ambition += 8; energy.fire += 6; }         // 电子
    else if (answers[10] === 1) { energy.aesthetic += 10; energy.water += 6; }  // 爵士古典
    else if (answers[10] === 2) { energy.growth += 8; energy.earth += 6; }     // 民谣
    else if (answers[10] === 3) { energy.fire += 10; energy.adventure += 6; }  // 摇滚

    // 第12题 - 五行感应（需补充能量）
    if (answers[11] === 0) { energy.fire += 10; }        // 火
    else if (answers[11] === 1) { energy.water += 10; }   // 水
    else if (answers[11] === 2) { energy.growth += 10; }   // 木
    else if (answers[11] === 3) { energy.metal += 10; }    // 金

    // 第13题 - 生活方式（居住空间）
    if (answers[12] === 0) { energy.ambition += 10; energy.metal += 4; }       // 高层公寓
    else if (answers[12] === 1) { energy.aesthetic += 8; energy.earth += 6; }   // 老城区
    else if (answers[12] === 2) { energy.growth += 10; energy.earth += 4; }     // 郊外小屋
    else if (answers[12] === 3) { energy.water += 10; energy.spiritual += 4; }  // 海边湖畔

    // 第14题 - 能量频率（颜色）
    if (answers[13] === 0) { energy.fire += 10; energy.ambition += 4; }        // 深红
    else if (answers[13] === 1) { energy.water += 10; energy.spiritual += 4; } // 深蓝
    else if (answers[13] === 2) { energy.metal += 8; energy.earth += 6; }      // 金色
    else if (answers[13] === 3) { energy.growth += 10; energy.wind += 4; }     // 翡翠绿

    // 第15题 - 职业态度（卷vs躺平）
    if (answers[14] === 0) { energy.ambition += 12; energy.fire += 4; }        // 卷王
    else if (answers[14] === 1) { energy.earth += 8; energy.water += 6; }      // 躺平
    else if (answers[14] === 2) { energy.aesthetic += 6; energy.growth += 6; }  // 半躺
    else if (answers[14] === 3) { energy.wind += 8; energy.adventure += 6; }   // 自己的路

    // 第16题 - 职业态度（工作状态）
    if (answers[15] === 0) { energy.ambition += 10; energy.fire += 6; }          // 带团队
    else if (answers[15] === 1) { energy.aesthetic += 10; energy.earth += 6; }    // 手艺活
    else if (answers[15] === 2) { energy.adventure += 10; energy.wind += 6; }     // 数字游民
    else if (answers[15] === 3) { energy.spiritual += 8; energy.water += 6; }     // 什么都不做

    // 第17题 - 职业态度（工作选择）
    if (answers[16] === 0) { energy.adventure += 8; energy.fire += 6; }            // 选挑战
    else if (answers[16] === 1) { energy.earth += 8; energy.water += 6; }          // 钱多事少
    else if (answers[16] === 2) { energy.spiritual += 6; energy.growth += 6; }     // 取决于热爱
    else if (answers[16] === 3) { energy.ambition += 6; energy.adventure += 6; }   // 第三条路

    return energy;
}

// 根据能量分布确定主元素
function getDominantElement(energy) {
    const elementScores = {
        water: energy.water + energy.spiritual * 0.5,
        fire: energy.fire + energy.ambition * 0.5,
        wood: energy.growth + energy.wind * 0.3,
        metal: energy.metal + energy.aesthetic * 0.3,
        earth: energy.earth + energy.growth * 0.2
    };

    let maxElement = 'water';
    let maxScore = 0;
    for (const [element, score] of Object.entries(elementScores)) {
        if (score > maxScore) {
            maxScore = score;
            maxElement = element;
        }
    }
    return maxElement;
}

// 匹配最佳城市
function matchCity(answers, energy) {
    const scope = answers[0]; // 0: 国内, 1: 国外, 2: 不限, 3: 全部都要
    const dominantElement = getDominantElement(energy);

    let cityPool;
    if (scope === 0) {
        cityPool = cityDatabase.domestic;
    } else if (scope === 1) {
        cityPool = cityDatabase.international;
    } else {
        cityPool = [...cityDatabase.domestic, ...cityDatabase.international];
    }

    // 为每个城市打分
    const scored = cityPool.map(city => {
        let score = 0;

        // 元素匹配
        if (city.element === dominantElement) score += 30;

        // 五行匹配（第8题）
        const wuxingChoice = answers[7];
        const wuxingMap = ['metal', 'wood', 'water', 'fire'];
        if (wuxingChoice !== null && city.element === wuxingMap[wuxingChoice]) score += 15;

        // 能量类型匹配
        const sortedEnergy = Object.entries(energy).sort((a, b) => b[1] - a[1]);
        const topEnergies = sortedEnergy.slice(0, 3).map(e => e[0]);

        // 城市能量与用户能量的综合匹配
        if (city.energy === 'creative' && (topEnergies.includes('aesthetic') || topEnergies.includes('spiritual'))) score += 12;
        if (city.energy === 'comfort' && (topEnergies.includes('earth') || topEnergies.includes('water'))) score += 12;
        if (city.energy === 'ambition' && (topEnergies.includes('ambition') || topEnergies.includes('fire'))) score += 12;
        if (city.energy === 'growth' && (topEnergies.includes('growth') || topEnergies.includes('wind'))) score += 12;
        if (city.energy === 'gentle' && (topEnergies.includes('water') || topEnergies.includes('spiritual'))) score += 12;
        if (city.energy === 'freedom' && (topEnergies.includes('adventure') || topEnergies.includes('wind'))) score += 12;
        if (city.energy === 'passion' && (topEnergies.includes('fire') || topEnergies.includes('adventure'))) score += 12;
        if (city.energy === 'tradition' && (topEnergies.includes('earth') || topEnergies.includes('metal'))) score += 12;
        if (city.energy === 'refined' && (topEnergies.includes('aesthetic') || topEnergies.includes('metal'))) score += 12;
        if (city.energy === 'artistic' && (topEnergies.includes('aesthetic') || topEnergies.includes('spiritual'))) score += 12;
        if (city.energy === 'precision' && (topEnergies.includes('metal') || topEnergies.includes('ambition'))) score += 12;
        if (city.energy === 'innovation' && (topEnergies.includes('growth') || topEnergies.includes('adventure'))) score += 12;
        if (city.energy === 'resilience' && (topEnergies.includes('water') || topEnergies.includes('fire'))) score += 12;
        if (city.energy === 'trendy' && (topEnergies.includes('fire') || topEnergies.includes('aesthetic'))) score += 12;

        // 生活方式匹配（第5题）
        if (answers[4] === 0 && ['fire', 'earth'].includes(city.element)) score += 8; // 热闹市集
        if (answers[4] === 1 && ['water', 'metal'].includes(city.element)) score += 8; // 书店
        if (answers[4] === 2 && ['wood', 'earth'].includes(city.element)) score += 8;  // 大自然
        if (answers[4] === 3 && ['water', 'wood'].includes(city.element)) score += 8;  // 咖啡

        // 居住偏好匹配（第13题）
        if (answers[12] === 0 && city.energy === 'ambition') score += 8;     // 高层
        if (answers[12] === 1 && city.energy === 'tradition') score += 8;     // 老城区
        if (answers[12] === 2 && city.energy === 'growth') score += 8;        // 郊外
        if (answers[12] === 3 && ['gentle', 'creative'].includes(city.energy)) score += 8; // 海边

        // 职业态度匹配（第15题）
        if (answers[14] === 0 && city.energy === 'ambition') score += 6;
        if (answers[14] === 1 && ['comfort', 'gentle'].includes(city.energy)) score += 6;
        if (answers[14] === 3 && city.energy === 'freedom') score += 6;

        // 添加确定性扰动让结果更自然（基于城市名hash）
        const cityHash = city.name.split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) & 0xFFFF, 0);
        score += (cityHash % 50) / 10;

        return { city, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored;
}

// ========== 生成命运总览文案 ==========
function generateFateOverview(city, dominantElement, score) {
    const elementInfo = elementMap[dominantElement];
    const zodiacInfo = zodiacMap[city.zodiac];

    const templates = [
        `在浩瀚的宇宙版图中，${city.name}是为你量身编织的命运坐标。你的灵魂以${elementInfo.name}的姿态存在于这个世界，而${city.zodiac}的星辰能量精准地锁定了你的频率。塔罗大阿卡纳第${city.tarot.arcana}张「${city.tarot.name}」牌在你的命运牌阵中翻开，揭示了「${city.tarot.meaning}」的核心主题——这正是你与${city.name}之间缘分的密钥。五行属${elementInfo.wuxingName}，${elementInfo.wuxingName}主${elementInfo.wuxingName === '水' ? '智' : elementInfo.wuxingName === '火' ? '礼' : elementInfo.wuxingName === '木' ? '仁' : elementInfo.wuxingName === '金' ? '义' : '信'}，与你灵魂深处${city.season}的能量完美呼应。${score}%的灵魂共振指数意味着，你们之间的连接已经超越了统计学的范畴——这是命运本身在说话。`,
        `命运的齿轮在你诞生那一刻便开始转动，而${city.name}就是它最终指向的终点。作为${elementInfo.name}，你天生携带着${elementInfo.wuxingName}的基因密码。${city.zodiac}的${zodiacInfo.planet}能量在你的星盘中熠熠生辉，而「${city.tarot.name}」牌的出现更是印证了这段命中注定的缘分。${score}%的共振指数不是巧合，而是宇宙用了千年时间为你计算出的答案。`,
        `在无数可能性的交汇处，${city.name}以${score}%的灵魂共振指数向你发出了召唤。你的${elementInfo.name}本质让你与这座城市产生了深层的能量连接。${city.zodiac}赐予你${zodiacInfo.keyword}的天赋，而塔罗「${city.tarot.name}」牌揭示了你生命的核心课题——${city.tarot.meaning}。五行${elementInfo.wuxingName}的能量在${city.name}的每一条街道上流淌，等待着与你灵魂中的同频能量产生共鸣。`
    ];

    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 生成星座解析文案 ==========
function generateZodiacText(city) {
    const zodiacInfo = zodiacMap[city.zodiac];
    const templates = [
        `${city.zodiac}的${zodiacInfo.planet}能量让你的灵魂与整个宇宙共振。你的天选城市必须有一种${zodiacInfo.keyword.split('与')[0]}的气质——它可能临水而建，可能弥漫着艺术气息，但一定会让你的灵魂感到被温柔地托举。`,
        `作为${city.zodiac}，${zodiacInfo.planet}赐予你非凡的感知力。你的灵魂深处渴望${zodiacInfo.keyword}，而${city.name}恰恰是能满足这份渴望的地方。在这座城市里，你会感受到一种久违的归属感。`,
        `${zodiacInfo.planet}是你的守护星，赋予了你${zodiacInfo.keyword}的核心能量。${city.name}的每一寸空气都与你的星座频率同步——这不是偶然，而是星辰早已为你写好的剧本。`
    ];
    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 生成塔罗解析文案 ==========
function generateTarotText(city) {
    const templates = [
        `「${city.tarot.name}」牌将你引入天选城市的${city.tarot.meaning}深处。在这里，你的梦境会变得异常清晰，你的直觉会被成倍放大。月光下的这座城市会展现出白天看不到的面貌——那才是它最真实、最动人的一面。不要害怕未知，${city.tarot.name.replace(/[「」]/g, '')}为你照亮了前路。`,
        `在你的命运牌阵中，「${city.tarot.name}」以${city.tarot.meaning}的姿态出现，预示着你与${city.name}之间存在着超越时空的链接。${city.tarot.keywords}——这些关键词不仅描述了这张牌的含义，也精准地刻画了你在${city.name}将会经历的心灵蜕变。`,
        `塔罗第${city.tarot.arcana}号大阿卡纳「${city.tarot.name}」为你揭示了与${city.name}的深层缘分。这张牌象征着${city.tarot.meaning}，而你的灵魂正需要${city.name}来完成这场关于${city.tarot.keywords.split('、')[0]}的旅程。`
    ];
    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 生成五行解析 ==========
function generateWuxingText(dominantElement, city) {
    const elementInfo = elementMap[dominantElement];
    const essenceMap = {
        water: '水主智，代表流动、智慧和变通',
        fire: '火主礼，代表热情、行动和光明',
        wood: '木主仁，代表生长、仁爱和蓬勃',
        metal: '金主义，代表收敛、决断和锋芒',
        earth: '土主信，代表厚重、稳定和包容'
    };

    const personalityMap = {
        water: `你的五行属水，灵魂镌刻着「智」的密码。水型人深不可测，外表可能随和淡然，内心却有着常人无法企及的深度。你的思维如同水流——看似无形，实则无坚不摧。你的智慧不是学来的，而是天生的直觉。`,
        fire: `你的五行属火，灵魂燃烧着「礼」的火种。火型人热情似火，天生具有感染力和领导魅力。你的存在就像太阳——温暖、明亮、让人无法忽视。你的行动力是你最大的武器。`,
        wood: `你的五行属木，灵魂扎根于「仁」的土壤。木型人生机盎然，永远向上生长。你有着树木般的韧性——风雨中弯曲但绝不折断。你的仁爱之心让你成为最好的倾听者和支持者。`,
        metal: `你的五行属金，灵魂铸造着「义」的锋芒。金型人锋利而精准，天生对美有着极致追求。你的判断力如同利剑——一击即中，从不犹豫。你对原则的坚守让你值得被信赖。`,
        earth: `你的五行属土，灵魂承载着「信」的厚重。土型人稳重踏实，像大地一样承载万物。你的可靠性是团队中不可或缺的基石，你的包容心让每个人都能在你身边找到安全感。`
    };

    const cityMatchMap = {
        water: `水属性的灵魂需要一座有深度的城市。表面的繁华不会打动你，你需要一座有故事、有层次、值得你「潜入」探索的城市。最好是临水而建的城市——那里的水会与你灵魂中的水产生共振。`,
        fire: `火属性的灵魂需要一座充满活力的城市。安静的小镇会让你窒息，你需要快节奏、多机遇、永远在创新的大都会。这座城市的夜晚必须和白天一样精彩。`,
        wood: `木属性的灵魂需要一座有自然气息的城市。钢筋水泥的丛林会让你枯萎，你需要绿意盎然、四季分明、能感受到生命脉动的地方。一座正在成长中的城市会与你的能量完美共振。`,
        metal: `金属性的灵魂需要一座有品质的城市。粗糙和混乱会消耗你的能量，你需要建筑精美、秩序井然、文化底蕴深厚的城市。它的每一个细节都应该经得起你挑剔的审视。`,
        earth: `土属性的灵魂需要一座有温度的城市。高楼大厦不是重点，你在意的是这座城市的人情味——邻里关系、街头美食、悠闲的生活节奏。一座有根的城市才能安放你的灵魂。`
    };

    return {
        essence: essenceMap[dominantElement],
        personality: personalityMap[dominantElement],
        cityMatch: cityMatchMap[dominantElement]
    };
}

// ========== 生成能量频率文案 ==========
function generateFrequencyText(city) {
    const templates = [
        `你的灵魂沐浴在「${city.frequency}」中——美、柔软和感性是你的能量来源。你的天选城市有一种诗意的气质，它可能临水而建，可能弥漫着艺术气息。在这里，你的灵魂会变得像水一样柔软，像诗一样美丽。`,
        `「${city.frequency}」是你灵魂深处的共振频率。这不是你选择的，而是宇宙为你设定的基调。${city.name}的每一条街道都在以这个频率震动，等待着与你产生共鸣。当你踏上这片土地的那一刻，你会感受到一种前所未有的归属感。`,
        `你的能量频率是「${city.frequency}」——这意味着你的灵魂需要一个能让你完全放松、回归本真的空间。${city.name}就是这样一个地方，它不会要求你变成别人，只会让你更加成为自己。`
    ];
    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 生成职业发展文案 ==========
function generateCareerText(city, dominantElement) {
    const elementInfo = elementMap[dominantElement];
    const templates = [
        `你的灵性觉知极为敏锐，${city.name}为你提供了精神成长的沃土。${city.careerTags.join('、')}或任何需要深度共情能力的职业，都是你在这座城市中的天选赛道。${elementInfo.wuxingName}元素与美学感知的交融，让你在${city.name}的文化创意领域如鱼得水。你对美的敏感度和情感的深度是许多人梦寐以求的天赋。`,
        `在${city.name}，你的职业发展将与这座城市的灵魂产生深度共振。${city.careerTags.join('和')}是最适合你能量频率的领域。你的${elementInfo.name}本质赋予你独特的洞察力，让你在职场中总能找到别人看不到的机会。`,
        `${city.name}的职业生态与你的能量图谱高度契合。作为${elementInfo.name}，你在${city.careerTags.join('、')}等领域有着天然的优势。这座城市会放大你的天赋，让你的每一份努力都得到应有的回报。`
    ];
    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 生成城市灵魂档案文案 ==========
function generateSoulText(city, dominantElement) {
    const elementInfo = elementMap[dominantElement];
    const zodiacInfo = zodiacMap[city.zodiac];

    const templates = [
        `${city.name}是${elementInfo.wuxingName}元素最具${city.traits.split('、')[0]}的化身。${city.zodiac}的浪漫与直觉在这座城市的每个角落都得到无限放大，「${city.tarot.name.replace(/[「」]/g, '')}」牌照耀着这座城——表面宁静，内里暗流涌动。五行属${elementInfo.wuxingName}，智慧与感性兼具。你是那种在理性的外壳下藏着一颗诗人之心的人，${city.name}会让你两面都找到归属。白天在互联网的浪潮中乘风破浪，夜晚在这座城市的角落里与月亮对话。`,
        `如果说每座城市都有灵魂，那么${city.name}的灵魂一定是由${city.traits}编织而成的。这座城市的气质与你的能量图谱惊人地一致——你们共享着对${zodiacInfo.keyword}的追求，共同拥有${elementInfo.wuxingName}元素的深邃与力量。在${city.name}，你不是过客，而是归人。`,
        `${city.name}的城市基因中流淌着${elementInfo.wuxingName}的力量。${city.traits}——这些关键词不仅描述了这座城市，也精准地描绘了你灵魂深处的渴望。当一个人的灵魂频率与一座城市完全同步时，奇迹就会发生。而你与${city.name}之间，正在酝酿这样的奇迹。`
    ];
    return templates[Math.floor(seededRandom() * templates.length)];
}

// ========== 主函数：生成结果 ==========
function generateResult() {
    // ===== 检查是否是通过分享链接访问 =====
    const urlParams = new URLSearchParams(window.location.search);
    const sharedAnswersParam = urlParams.get('a');
    let isSharedView = false;
    let answers;

    if (sharedAnswersParam) {
        // 从URL参数解码答案（分享链接场景）
        try {
            answers = decodeAnswers(decodeURIComponent(sharedAnswersParam));
            if (Array.isArray(answers) && answers.length === 17) {
                isSharedView = true;
            } else {
                answers = null;
            }
        } catch (e) {
            answers = null;
        }
    }

    if (!isSharedView) {
        // ===== 常规访问：从本地存储读取 =====
        const quizCompleted = sessionStorage.getItem('quizCompleted');
        const quizCompletedTime = sessionStorage.getItem('quizCompletedTime');
        const MAX_RESULT_AGE = 60 * 60 * 1000; // 1小时有效期
        
        // 检查是否通过答题页面完成答题
        if (quizCompleted !== 'true' || !quizCompletedTime || (Date.now() - parseInt(quizCompletedTime)) > MAX_RESULT_AGE) {
            // 检查是否有答案数据（兼容刷新场景）
            const hasAnswers = localStorage.getItem('quizAnswers');
            if (!hasAnswers) {
                window.location.replace('index.html');
                return;
            }
            // 有答案但无完成标记：允许查看（刷新场景），但重新设置标记
            sessionStorage.setItem('quizCompleted', 'true');
            sessionStorage.setItem('quizCompletedTime', Date.now().toString());
        }

        // ===== 答案数据校验 =====
        const answersStr = localStorage.getItem('quizAnswers');
        if (!answersStr) {
            window.location.replace('index.html');
            return;
        }

        try {
            answers = JSON.parse(answersStr);
        } catch (e) {
            // JSON解析失败，数据被篡改
            localStorage.removeItem('quizAnswers');
            window.location.replace('index.html');
            return;
        }
    }

    // 校验答案格式：必须是长度为17的数组
    if (!Array.isArray(answers) || answers.length !== 17) {
        localStorage.removeItem('quizAnswers');
        window.location.replace('index.html');
        return;
    }

    // 校验每个答案的合法性
    for (let i = 0; i < answers.length; i++) {
        const ans = answers[i];
        if (i === 1) {
            // 第2题是多选，应为数组，且每个值在 0-3 范围内
            if (!Array.isArray(ans) || ans.length === 0 || ans.some(v => typeof v !== 'number' || v < 0 || v > 3)) {
                localStorage.removeItem('quizAnswers');
                window.location.replace('index.html');
                return;
            }
        } else {
            // 其他题为单选，应为 0-3 的整数
            if (typeof ans !== 'number' || ans < 0 || ans > 3 || !Number.isInteger(ans)) {
                localStorage.removeItem('quizAnswers');
                window.location.replace('index.html');
                return;
            }
        }
    }

    // 初始化确定性随机种子（确保相同答案产生相同结果）
    initSeed(answers);

    // 计算能量分布
    const energy = calculateEnergy(answers);

    // 确定主元素
    const dominantElement = getDominantElement(energy);
    const elementInfo = elementMap[dominantElement];

    // 匹配城市
    const rankedCities = matchCity(answers, energy);
    const bestCity = rankedCities[0].city;
    const bestScore = rankedCities[0].score;

    // 计算灵魂共振指数（归一化到 88-98 之间）
    const maxPossible = 80;
    const rawPercent = (bestScore / maxPossible) * 100;
    const resonanceScore = Math.min(98, Math.max(88, Math.round(rawPercent * 0.15 + 82)));

    // ========== 渲染页面 ==========

    // 城市名和国家
    document.getElementById('cityName').textContent = bestCity.name;
    document.getElementById('cityCountry').textContent = bestCity.country;

    // 共振分数
    document.getElementById('scoreNumber').textContent = resonanceScore;

    // 标签
    const tagListEl = document.getElementById('tagList');
    tagListEl.innerHTML = `
        <span class="tag-item wuxing">${elementInfo.wuxingName}行 · ${elementInfo.wuxingName}</span>
        <span class="tag-item zodiac">🏛 ${bestCity.zodiac}</span>
        <span class="tag-item tarot">☰ ${bestCity.tarot.name.replace(/[「」]/g, '')}</span>
        <span class="tag-item frequency">✦ ${bestCity.frequency}</span>
    `;

    // 命运总览
    document.getElementById('fateText').textContent = generateFateOverview(bestCity, dominantElement, resonanceScore);

    // 灵魂能量画像
    renderEnergyProfile(energy);

    // 元素属性解析
    document.getElementById('elementIdentity').textContent = `你是${elementInfo.name}`;
    document.getElementById('elementCore').textContent = elementInfo.core;
    document.getElementById('elementLight').textContent = elementInfo.light;
    document.getElementById('elementDark').textContent = elementInfo.dark;
    document.getElementById('elementCity').textContent = elementInfo.cityConnect;

    // 星座能量解析
    const zodiacInfo = zodiacMap[bestCity.zodiac];
    document.getElementById('zodiacTags').innerHTML = `
        <span class="zodiac-tag sign">${bestCity.zodiac}</span>
        <span class="zodiac-tag planet">守护星: ${zodiacInfo.planet}</span>
        <span class="zodiac-tag house">${zodiacInfo.house}</span>
        <span class="zodiac-tag keyword">关键词: ${zodiacInfo.keyword}</span>
    `;
    document.getElementById('zodiacText').textContent = generateZodiacText(bestCity);

    // 塔罗牌解读
    document.getElementById('tarotArcana').textContent = `ARCANA ${bestCity.tarot.arcana}`;
    document.getElementById('tarotName').textContent = `「${bestCity.tarot.name.replace(/[「」]/g, '')}」`;
    document.getElementById('tarotMeaning').textContent = bestCity.tarot.meaning;
    document.getElementById('tarotKeywords').textContent = bestCity.tarot.keywords;
    document.getElementById('tarotText').textContent = generateTarotText(bestCity);

    // 五行命理解析
    const wuxingData = generateWuxingText(dominantElement, bestCity);
    document.getElementById('wuxingTags').innerHTML = `
        <span class="wuxing-tag element">五行属${elementInfo.wuxingName}</span>
        <span class="wuxing-tag direction">方位: ${bestCity.direction}</span>
        <span class="wuxing-tag season">时令: ${bestCity.season}</span>
    `;
    document.getElementById('wuxingEssence').textContent = wuxingData.essence;
    document.getElementById('wuxingPersonality').textContent = wuxingData.personality;
    document.getElementById('wuxingCity').textContent = wuxingData.cityMatch;

    // 能量频率解读
    document.getElementById('frequencyName').textContent = bestCity.frequency;
    document.getElementById('frequencyText').textContent = generateFrequencyText(bestCity);

    // 职业发展指引
    document.getElementById('careerTags').innerHTML = bestCity.careerTags
        .map(t => `<span class="career-tag">${t}</span>`).join('');
    document.getElementById('careerText').textContent = generateCareerText(bestCity, dominantElement);

    // 城市灵魂档案
    document.getElementById('soulTraits').textContent = bestCity.traits;
    document.getElementById('soulText').textContent = generateSoulText(bestCity, dominantElement);

    // 其他缘分城市（取第2-4名）
    renderOtherCities(rankedCities.slice(1, 4), resonanceScore);

    // 绑定事件
    bindEvents();

    // 渲染城市标志性图片/插画
    renderCityImage(bestCity);

    // 检查是否为回看模式（已使用邀请码再次查看）
    const resultMode = sessionStorage.getItem('resultMode');
    if (resultMode === 'replay') {
        showReplayBanner();
        sessionStorage.removeItem('resultMode');
    }

    // 隐藏加载遮罩
    const loader = document.getElementById('pageLoader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 500);
        }, 300);
    }

    // 保存截图卡片需要的数据
    window._resultData = {
        city: bestCity,
        resonanceScore,
        dominantElement,
        elementInfo,
        traits: bestCity.traits
    };
}

// ========== 显示回看模式横幅 ==========
function showReplayBanner() {
    const banner = document.createElement('div');
    banner.className = 'replay-banner';
    banner.innerHTML = `
        <div class="replay-banner-content">
            <span class="replay-icon">🔄</span>
            <span class="replay-text">此邀请码已使用，正在展示您上次的测试结果</span>
        </div>
    `;
    document.body.insertBefore(banner, document.body.firstChild);
    
    // 5秒后自动收起
    setTimeout(() => {
        banner.classList.add('fade-out');
        setTimeout(() => banner.remove(), 500);
    }, 5000);
}

// ========== 渲染能量画像 ==========
function renderEnergyProfile(energy) {
    // 排序
    const sorted = energyDimensions.map(dim => ({
        ...dim,
        value: energy[dim.key]
    })).sort((a, b) => b.value - a.value);

    // 归一化到最大50
    const maxVal = sorted[0].value;
    const normalized = sorted.map(item => ({
        ...item,
        displayValue: Math.round(item.value / maxVal * 50)
    }));

    // 渲染Top3
    const top3El = document.getElementById('energyTop3');
    top3El.innerHTML = normalized.slice(0, 3).map((item, idx) => `
        <div class="energy-top-item${idx === 0 ? ' first' : ''}">
            <div class="energy-top-icon">${item.icon}</div>
            <div class="energy-top-value">${item.displayValue}%</div>
            <div class="energy-top-name">${item.name}</div>
        </div>
    `).join('');

    // 渲染能量条
    const barsEl = document.getElementById('energyBars');
    barsEl.innerHTML = normalized.map(item => `
        <div class="energy-bar-item">
            <span class="energy-bar-icon">${item.icon}</span>
            <span class="energy-bar-name">${item.name}</span>
            <div class="energy-bar-track">
                <div class="energy-bar-fill" style="width: 0%;" data-width="${item.displayValue}%"></div>
            </div>
            <span class="energy-bar-value">${item.displayValue}</span>
        </div>
    `).join('');

    // 动画延迟
    setTimeout(() => {
        document.querySelectorAll('.energy-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.width;
        });
    }, 500);
}

// ========== 渲染其他缘分城市 ==========
function renderOtherCities(cities, topScore) {
    const otherEl = document.getElementById('otherCities');
    otherEl.innerHTML = cities.map((item, idx) => {
        const offset = (idx + 1) * 0.3 + seededRandom() * 0.5;
        const matchScore = (topScore - offset).toFixed(1);
        return `
            <div class="other-city-item">
                <div class="other-city-info">
                    <span class="other-city-name">${item.city.name}</span>
                    <span class="other-city-country">${item.city.country}</span>
                </div>
                <span class="other-city-match">${matchScore}%</span>
            </div>
        `;
    }).join('');
}

// ========== 绑定事件 ==========
function bindEvents() {
    // 返回首页按钮带过渡动画
    const backHomeBtn = document.getElementById('backHomeBtn');
    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.classList.add('page-leaving');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 300);
        });
    }

    // 截图分享
    document.getElementById('screenshotBtn').addEventListener('click', () => {
        generateScreenshotCard();
    });

    // 关闭截图预览
    document.getElementById('shareCloseBtn').addEventListener('click', () => {
        document.getElementById('shareCardContainer').classList.remove('show');
    });

    document.getElementById('shareCardContainer').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            e.currentTarget.classList.remove('show');
        }
    });

    // 保存截图
    document.getElementById('shareSaveBtn').addEventListener('click', () => {
        const img = document.querySelector('#shareCardPreview img');
        if (img) {
            const link = document.createElement('a');
            link.download = '我的天选城市.png';
            link.href = img.src;
            link.click();
        }
    });

    // 复制分享链接
    document.getElementById('copyBtn').addEventListener('click', () => {
        // 从 localStorage 或 URL 参数中获取答案，生成带答案的分享链接
        let shareAnswers;
        const urlParams = new URLSearchParams(window.location.search);
        const sharedParam = urlParams.get('a');
        if (sharedParam) {
            // 已经是分享链接，直接复制当前URL
            shareAnswers = null;
        } else {
            try {
                shareAnswers = JSON.parse(localStorage.getItem('quizAnswers'));
            } catch (e) {
                shareAnswers = null;
            }
        }
        
        const shareUrl = shareAnswers ? generateShareUrl(shareAnswers) : window.location.href;
        
        navigator.clipboard.writeText(shareUrl).then(() => {
            showToast('链接已复制到剪贴板');
        }).catch(() => {
            // 降级方案
            const textarea = document.createElement('textarea');
            textarea.value = shareUrl;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('链接已复制到剪贴板');
        });
    });

    // 新的测试
    document.getElementById('restartBtn').addEventListener('click', () => {
        localStorage.removeItem('quizAnswers');
        document.body.classList.add('page-leaving');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 300);
    });

    // 滚动触发渐入动画
    initScrollAnimations();
}

// ========== 滚动触发渐入动画 ==========
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.report-card, .other-cities-section, .share-section, .bottom-actions');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    } else {
        // 降级：直接显示
        animatedElements.forEach(el => el.classList.add('visible'));
    }
}

// ========== Toast 提示 ==========
function showToast(msg) {
    let toast = document.querySelector('.copy-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'copy-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// ========== 答案编码/解码工具 ==========
// 将答案数组编码为短字符串（用于URL分享）
function encodeAnswers(answers) {
    // 格式：每个答案用单字符表示，多选用括号包裹
    // 单选：0-3 -> '0','1','2','3'
    // 多选：[0,2] -> '(02)'
    return answers.map(ans => {
        if (Array.isArray(ans)) {
            return '(' + ans.sort().join('') + ')';
        }
        return String(ans);
    }).join('');
}

// 从短字符串解码为答案数组
function decodeAnswers(str) {
    const answers = [];
    let i = 0;
    while (i < str.length) {
        if (str[i] === '(') {
            // 多选
            i++; // skip '('
            const multi = [];
            while (i < str.length && str[i] !== ')') {
                const num = parseInt(str[i]);
                if (!isNaN(num) && num >= 0 && num <= 3) {
                    multi.push(num);
                }
                i++;
            }
            i++; // skip ')'
            answers.push(multi);
        } else {
            // 单选
            const num = parseInt(str[i]);
            if (!isNaN(num) && num >= 0 && num <= 3) {
                answers.push(num);
            }
            i++;
        }
    }
    return answers;
}

// 生成带答案参数的分享链接
function generateShareUrl(answers) {
    const encoded = encodeAnswers(answers);
    const baseUrl = window.location.origin + window.location.pathname;
    return baseUrl + '?a=' + encodeURIComponent(encoded);
}

// ========== 城市标志性图标/emoji 映射 ==========
const cityIconMap = {
    // 国内
    '北京': { icon: '🏛️', bg: 'linear-gradient(135deg, #c62828 0%, #4a148c 100%)' },
    '上海': { icon: '🌃', bg: 'linear-gradient(135deg, #1565c0 0%, #6a1b9a 100%)' },
    '重庆': { icon: '🌶️', bg: 'linear-gradient(135deg, #d84315 0%, #ff6f00 100%)' },
    '天津': { icon: '🎭', bg: 'linear-gradient(135deg, #00695c 0%, #1b5e20 100%)' },
    '杭州': { icon: '🌸', bg: 'linear-gradient(135deg, #ad1457 0%, #6a1b9a 100%)' },
    '南京': { icon: '🍂', bg: 'linear-gradient(135deg, #4e342e 0%, #bf360c 100%)' },
    '苏州': { icon: '🏯', bg: 'linear-gradient(135deg, #1b5e20 0%, #004d40 100%)' },
    '成都': { icon: '🐼', bg: 'linear-gradient(135deg, #2e7d32 0%, #558b2f 100%)' },
    '武汉': { icon: '🌊', bg: 'linear-gradient(135deg, #0d47a1 0%, #1a237e 100%)' },
    '昆明': { icon: '🌺', bg: 'linear-gradient(135deg, #e65100 0%, #ff6d00 100%)' },
    '深圳': { icon: '💡', bg: 'linear-gradient(135deg, #0097a7 0%, #00695c 100%)' },
    '广州': { icon: '🌿', bg: 'linear-gradient(135deg, #388e3c 0%, #1b5e20 100%)' },
    '长沙': { icon: '🔥', bg: 'linear-gradient(135deg, #e65100 0%, #bf360c 100%)' },
    '西安': { icon: '🏰', bg: 'linear-gradient(135deg, #5d4037 0%, #3e2723 100%)' },
    '厦门': { icon: '🏖️', bg: 'linear-gradient(135deg, #00838f 0%, #006064 100%)' },
    '大理': { icon: '🏔️', bg: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)' },
    '丽江': { icon: '🏮', bg: 'linear-gradient(135deg, #c62828 0%, #b71c1c 100%)' },
    '拉萨': { icon: '🙏', bg: 'linear-gradient(135deg, #283593 0%, #1a237e 100%)' },
    '三亚': { icon: '🌴', bg: 'linear-gradient(135deg, #00897b 0%, #00695c 100%)' },
    '青岛': { icon: '🍺', bg: 'linear-gradient(135deg, #0277bd 0%, #01579b 100%)' },
    '哈尔滨': { icon: '❄️', bg: 'linear-gradient(135deg, #4fc3f7 0%, #0288d1 100%)' },
    // 国外
    '东京': { icon: '🗼', bg: 'linear-gradient(135deg, #c62828 0%, #d84315 100%)' },
    '巴黎': { icon: '🗼', bg: 'linear-gradient(135deg, #283593 0%, #4a148c 100%)' },
    '纽约': { icon: '🗽', bg: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)' },
    '伦敦': { icon: '🎡', bg: 'linear-gradient(135deg, #37474f 0%, #263238 100%)' },
    '悉尼': { icon: '🦘', bg: 'linear-gradient(135deg, #e65100 0%, #ff6f00 100%)' },
    '温哥华': { icon: '🍁', bg: 'linear-gradient(135deg, #c62828 0%, #4e342e 100%)' },
    '新加坡': { icon: '🦁', bg: 'linear-gradient(135deg, #c62828 0%, #f57f17 100%)' },
    '首尔': { icon: '🎶', bg: 'linear-gradient(135deg, #1565c0 0%, #c62828 100%)' },
    '柏林': { icon: '🏗️', bg: 'linear-gradient(135deg, #37474f 0%, #455a64 100%)' },
    '阿姆斯特丹': { icon: '🌷', bg: 'linear-gradient(135deg, #e65100 0%, #2e7d32 100%)' },
    '曼谷': { icon: '🛕', bg: 'linear-gradient(135deg, #f9a825 0%, #e65100 100%)' },
    '迪拜': { icon: '🏙️', bg: 'linear-gradient(135deg, #f9a825 0%, #ff6f00 100%)' },
    '墨尔本': { icon: '☕', bg: 'linear-gradient(135deg, #4e342e 0%, #3e2723 100%)' },
    '哥本哈根': { icon: '🚲', bg: 'linear-gradient(135deg, #0277bd 0%, #01579b 100%)' },
    '巴塞罗那': { icon: '⛪', bg: 'linear-gradient(135deg, #c62828 0%, #f9a825 100%)' },
    '维也纳': { icon: '🎵', bg: 'linear-gradient(135deg, #4a148c 0%, #6a1b9a 100%)' },
    '布拉格': { icon: '🏰', bg: 'linear-gradient(135deg, #1b5e20 0%, #4e342e 100%)' },
    '里斯本': { icon: '🚃', bg: 'linear-gradient(135deg, #e65100 0%, #f57f17 100%)' },
    '开普敦': { icon: '🌍', bg: 'linear-gradient(135deg, #2e7d32 0%, #00695c 100%)' },
    '清迈': { icon: '🛕', bg: 'linear-gradient(135deg, #ff6f00 0%, #e65100 100%)' },
    '京都': { icon: '⛩️', bg: 'linear-gradient(135deg, #c62828 0%, #880e4f 100%)' },
    '佛罗伦萨': { icon: '🎨', bg: 'linear-gradient(135deg, #bf360c 0%, #4e342e 100%)' },
    '伊斯坦布尔': { icon: '🕌', bg: 'linear-gradient(135deg, #00838f 0%, #006064 100%)' },
    '雷克雅未克': { icon: '🌋', bg: 'linear-gradient(135deg, #37474f 0%, #0d47a1 100%)' },
    '蒙特利尔': { icon: '🎪', bg: 'linear-gradient(135deg, #283593 0%, #c62828 100%)' },
    '布宜诺斯艾利斯': { icon: '💃', bg: 'linear-gradient(135deg, #00838f 0%, #f9a825 100%)' },
};

// 默认图标
const defaultCityIcon = { icon: '✦', bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' };

// ========== 渲染城市标志性图片 ==========
function renderCityImage(city) {
    const section = document.getElementById('cityImageSection');
    if (!section) return;
    const info = cityIconMap[city.name] || defaultCityIcon;
    
    section.innerHTML = `
        <div class="city-image-placeholder" style="background: ${info.bg};">
            <span class="city-icon">${info.icon}</span>
            <span class="city-label">${city.name} · ${city.country}</span>
        </div>
        <div class="city-image-overlay"></div>
    `;
}

// ========== 截图分享功能 ==========
function generateScreenshotCard() {
    const data = window._resultData;
    if (!data || !data.city) {
        showToast('数据未加载完成，请稍后重试');
        return;
    }

    const btn = document.getElementById('screenshotBtn');
    btn.textContent = '⏳ 生成中...';
    btn.disabled = true;

    // 安全获取数据
    const cityName = data.city.name || '未知城市';
    const cityCountry = data.city.country || '';
    const score = data.resonanceScore || 0;
    const wuxingName = (data.elementInfo && data.elementInfo.wuxingName) || '?';
    const zodiac = data.city.zodiac || '';
    const tarotName = (data.city.tarot && data.city.tarot.name) ? data.city.tarot.name.replace(/[「」]/g, '') : '';
    const frequency = data.city.frequency || '';
    const traits = data.traits || '';

    // 创建截图卡片 DOM
    const card = document.createElement('div');
    card.className = 'screenshot-card';
    card.id = 'screenshotCard';
    
    const cityInfo = cityIconMap[cityName] || defaultCityIcon;
    
    card.innerHTML = `
        <div style="text-align:center;font-size:48px;margin-bottom:16px;">${cityInfo.icon}</div>
        <p class="sc-label">YOUR DESTINY CITY</p>
        <h1 class="sc-city">${cityName}</h1>
        <p class="sc-country">${cityCountry}</p>
        <div class="sc-score-wrap">
            <span class="sc-score">${score}</span>
            <span class="sc-score-unit">%</span>
            <p class="sc-score-label">灵魂共振指数</p>
        </div>
        <div class="sc-tags">
            <span class="sc-tag">${wuxingName}行</span>
            <span class="sc-tag">${zodiac}</span>
            <span class="sc-tag">${tarotName}</span>
            <span class="sc-tag">${frequency}</span>
        </div>
        <div class="sc-divider"></div>
        <div class="sc-traits">
            <p class="sc-traits-label">城市气质</p>
            <p class="sc-traits-value">${traits}</p>
        </div>
        <div class="sc-footer">
            <p class="sc-footer-text">✦ 你的天选城市 ✦</p>
            <p class="sc-qr-hint">长按保存图片 · 分享给好友测测 TA 的天选城市</p>
        </div>
    `;

    document.body.appendChild(card);

    // 等待 DOM 渲染完成后再截图
    requestAnimationFrame(() => {
        setTimeout(() => {
            // 截图前临时让卡片可见（html2canvas 需要元素可见）
            card.style.opacity = '1';
            card.style.zIndex = '1';
            card.style.pointerEvents = 'auto';

            // 使用 html2canvas 截图
            if (typeof html2canvas !== 'undefined') {
                html2canvas(card, {
                    scale: 2,
                    backgroundColor: '#0a0a0f',
                    useCORS: true,
                    allowTaint: true,
                    width: 375,
                    height: card.scrollHeight,
                    logging: false,
                    onclone: function(clonedDoc) {
                        const clonedCard = clonedDoc.getElementById('screenshotCard');
                        if (clonedCard) {
                            clonedCard.style.position = 'static';
                            clonedCard.style.opacity = '1';
                            clonedCard.style.zIndex = 'auto';
                            clonedCard.style.pointerEvents = 'auto';
                        }
                    }
                }).then(canvas => {
                    const imgUrl = canvas.toDataURL('image/png');
                    const preview = document.getElementById('shareCardPreview');
                    preview.innerHTML = `<img src="${imgUrl}" alt="分享卡片">`;
                    document.getElementById('shareCardContainer').classList.add('show');
                    
                    // 清理
                    card.remove();
                    btn.textContent = '📸 生成分享卡片';
                    btn.disabled = false;
                }).catch((err) => {
                    console.error('html2canvas error:', err);
                    card.remove();
                    btn.textContent = '📸 生成分享卡片';
                    btn.disabled = false;
                    showToast('生成失败，请重试');
                });
            } else {
                card.remove();
                btn.textContent = '📸 生成分享卡片';
                btn.disabled = false;
                showToast('截图组件加载失败，请检查网络');
            }
        }, 100);
    });
}

// ========== 页面初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    try {
        generateResult();
    } catch (err) {
        console.error('[result] 生成报告失败:', err);
        showFatalError(err);
    }
});

// 全局未捕获异常兜底
window.addEventListener('error', (e) => {
    console.error('[global error]', e.message);
});
window.addEventListener('unhandledrejection', (e) => {
    console.error('[promise rejection]', e.reason);
});

// 致命错误友好提示页（避免白屏）
function showFatalError(err) {
    const loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('hidden');
    const container = document.querySelector('.app-container') || document.body;
    const tip = document.createElement('div');
    tip.style.cssText = 'max-width:380px;margin:60px auto;padding:32px 24px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;text-align:center;color:#fff;font-family:-apple-system,sans-serif;';
    tip.innerHTML = `
        <div style="font-size:48px;margin-bottom:16px;">✦</div>
        <h2 style="font-size:20px;margin-bottom:12px;color:#f093fb;">星辰连接受到干扰</h2>
        <p style="font-size:14px;color:#9ca3af;line-height:1.7;margin-bottom:24px;">报告生成时遇到了一点小问题。<br>请尝试重新测试，如反复出现请清理浏览器缓存。</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button onclick="location.reload()" style="padding:10px 20px;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer;">重新加载</button>
            <button onclick="location.href='index.html'" style="padding:10px 20px;background:transparent;color:#9ca3af;border:1px solid rgba(255,255,255,0.2);border-radius:8px;font-size:14px;cursor:pointer;">返回首页</button>
        </div>
    `;
    container.innerHTML = '';
    container.appendChild(tip);
}
