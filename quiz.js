// ========== 访问权限校验 ==========
(function checkAccess() {
    const auth = sessionStorage.getItem('quizAuth');
    const authTime = sessionStorage.getItem('quizAuthTime');
    // 验证是否通过邀请码页面进入，且30分钟内有效
    const MAX_AUTH_AGE = 30 * 60 * 1000; // 30分钟
    if (auth !== 'verified' || !authTime || (Date.now() - parseInt(authTime)) > MAX_AUTH_AGE) {
        // 未授权访问，跳转回首页
        window.location.replace('index.html');
        return;
    }
})();

// ========== 17道题目数据 ==========
const quizData = [
    // 第1题 - 城市范围（单选，有描述）
    {
        id: 1,
        category: '城市范围',
        question: '你希望探索哪个范围的天选城市？',
        hint: '这将影响最终的匹配结果',
        type: 'single',
        options: [
            { text: '国内城市', desc: '探索中国境内的天选城市，贴近生活、更有共鸣' },
            { text: '国外城市', desc: '放眼全球，寻找远方的灵魂归属地' },
            { text: '不限范围', desc: '让命运在全世界为你寻找最佳匹配' },
            { text: '全部都要', desc: '国内国外各来一个，双城命运更有趣' }
        ],
        backText: '',
        nextText: '下一步'
    },
    // 第2题 - 预测体系（多选，有emoji和描述）
    {
        id: 2,
        category: '预测体系',
        question: '你感兴趣的维度有哪些？',
        hint: '可多选，我们会综合你的选择呈现不同风格的题目',
        type: 'multi',
        options: [
            { text: '生辰八字 / 五行', desc: '东方传统命理体系，基于阴阳五行相生相克', icon: '🌙' },
            { text: '塔罗 / 星座', desc: '西方神秘学体系，基于塔罗牌与星座能量', icon: '🔮' },
            { text: '科学务实派', desc: '关注就业、医疗、教育、住房等现实指标', icon: '📊' },
            { text: '不迷信，图一乐', desc: '不信这些，但好奇自己和哪座城市最有缘', icon: '🤡' }
        ],
        backText: '返回范围选择',
        nextText: '开始答题'
    },
    // 第3题 - 元素亲和
    {
        id: 3,
        category: '元素亲和',
        question: '闭上眼睛，深呼吸。你感受到的第一个自然意象是什么？',
        hint: '',
        type: 'single',
        options: [
            { text: '一团跳跃的篝火，噼啪作响' },
            { text: '一片平静的深湖，倒映着月光' },
            { text: '山顶的风，吹动你的衣角' },
            { text: '一片厚实的土地，长满了苔藓' }
        ],
        backText: '返回体系选择',
        nextText: '下一题'
    },
    // 第4题 - 五行感应
    {
        id: 4,
        category: '五行感应',
        question: '如果你的灵魂有一种材质，它会是什么？',
        hint: '',
        type: 'single',
        options: [
            { text: '精钢——锋利、坚定、永不生锈' },
            { text: '古木——温润、有年轮、越老越有味道' },
            { text: '活水——灵动、适应、无孔不入' },
            { text: '烈焰——炽热、无畏、照亮一切' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第5题 - 生活方式
    {
        id: 5,
        category: '生活方式',
        question: '你理想中的周末早晨是怎样的？',
        hint: '',
        type: 'single',
        options: [
            { text: '在热闹的市集中穿梭，尝遍各种小吃' },
            { text: '在安静的书店或美术馆中度过整个上午' },
            { text: '在大自然中徒步，感受风和阳光' },
            { text: '睡到自然醒，然后在阳台上慢悠悠地喝咖啡' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第6题 - 能量频率
    {
        id: 6,
        category: '能量频率',
        question: '如果你能拥有一种超能力，你会选择？',
        hint: '',
        type: 'single',
        options: [
            { text: '时间操控——暂停、快进、倒带人生' },
            { text: '共情感应——读懂所有生命的情感' },
            { text: '空间穿梭——瞬间到达世界任何角落' },
            { text: '万物操控——与自然元素对话' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第7题 - 职业发展
    {
        id: 7,
        category: '职业发展',
        question: '在平行宇宙中，你最可能从事的职业是？',
        hint: '',
        type: 'single',
        options: [
            { text: '探险家/旅行纪录片导演' },
            { text: '艺术策展人/古典音乐家' },
            { text: '科技公司创始人/未来学家' },
            { text: '疗愈师/冥想导师/心理咨询师' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第8题 - 五行感应
    {
        id: 8,
        category: '五行感应',
        question: '五行之中，你直觉最亲近的是？',
        hint: '',
        type: 'single',
        options: [
            { text: '金——收敛、决断、秋天的肃杀之美' },
            { text: '木——生长、仁爱、春天的蓬勃生机' },
            { text: '水——智慧、流动、冬天的深沉蓄力' },
            { text: '火——热情、礼仪、夏天的灿烂绽放' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第9题 - 元素亲和
    {
        id: 9,
        category: '元素亲和',
        question: '你最喜欢的天气氛围是？',
        hint: '',
        type: 'single',
        options: [
            { text: '暴风雨前的宁静——空气中充满电荷和期待' },
            { text: '雪后初晴——万物覆盖白雪，纯净而寂静' },
            { text: '夏日午后——阳光炙热，蝉鸣阵阵' },
            { text: '秋日黄昏——金色落叶飘落，温柔而伤感' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第10题 - 生活方式
    {
        id: 10,
        category: '生活方式',
        question: '以下哪种食物哲学最打动你？',
        hint: '',
        type: 'single',
        options: [
            { text: '街头小吃——最真实的城市味道藏在路边摊里' },
            { text: '精致料理——食物是一门艺术，值得用心品味' },
            { text: '在地食材——与土地和季节同频的饮食方式' },
            { text: '异国美食——用舌尖环游世界，越陌生越兴奋' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第11题 - 能量频率
    {
        id: 11,
        category: '能量频率',
        question: '当你独处时，哪种音乐最能让你进入心流状态？',
        hint: '',
        type: 'single',
        options: [
            { text: '电子/合成器——未来感的脉冲节拍' },
            { text: '爵士/古典——优雅而富有层次的旋律' },
            { text: '民谣/世界音乐——来自大地的声音' },
            { text: '摇滚/朋克——释放所有压抑的能量' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第12题 - 五行感应
    {
        id: 12,
        category: '五行感应',
        question: '你觉得自己目前最需要补充的能量是？',
        hint: '',
        type: 'single',
        options: [
            { text: '火的能量——行动力、热情、勇气' },
            { text: '水的能量——智慧、柔韧、情感流动' },
            { text: '木的能量——成长、包容、生命力' },
            { text: '金的能量——决断力、聚焦、收获' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第13题 - 生活方式
    {
        id: 13,
        category: '生活方式',
        question: '你最向往的居住空间是？',
        hint: '',
        type: 'single',
        options: [
            { text: '市中心的高层公寓——俯瞰城市天际线' },
            { text: '老城区的改造公寓——有历史感的街区' },
            { text: '郊外的独栋小屋——有院子，远离喧嚣' },
            { text: '海边或湖畔的民宿——每天醒来看到水' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第14题 - 能量频率
    {
        id: 14,
        category: '能量频率',
        question: '相信你的直觉。以下四种颜色，你被哪种深深吸引？',
        hint: '',
        type: 'single',
        options: [
            { text: '深红色——血液与火焰的颜色' },
            { text: '深蓝色——深海与夜空的颜色' },
            { text: '金色——阳光与丰收的颜色' },
            { text: '翡翠绿——森林与生命的颜色' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第15题 - 职业态度
    {
        id: 15,
        category: '职业态度',
        question: '关于「卷」和「躺平」，你内心真实的声音是？',
        hint: '',
        type: 'single',
        options: [
            { text: '我就是卷王本王，不拼命我会焦虑' },
            { text: '躺平是一种智慧，人生何必那么累' },
            { text: '我选择「半躺」——该拼的时候拼，该享受的时候享受' },
            { text: '我不想被别人定义的赛道绑架，我要走自己的路' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第16题 - 职业态度
    {
        id: 16,
        category: '职业态度',
        question: '如果不考虑收入，你最想过哪种工作状态？',
        hint: '',
        type: 'single',
        options: [
            { text: '带领一个团队攻克难关，改变一个行业' },
            { text: '在一个安静的地方做手艺活，慢慢打磨作品' },
            { text: '今天在巴厘岛写代码，明天在清迈画画——数字游民' },
            { text: '什么都不做也行，发呆、散步、看云，活着本身就够了' }
        ],
        backText: '上一题',
        nextText: '下一题'
    },
    // 第17题 - 职业态度（最后一题）
    {
        id: 17,
        category: '职业态度',
        question: '面对一份「钱多事少离家近」和一份「有挑战但可能改变世界」的工作，你会？',
        hint: '',
        type: 'single',
        options: [
            { text: '毫不犹豫选挑战——人生就是要折腾' },
            { text: '钱多事少离家近，这才是人间清醒' },
            { text: '取决于那份挑战是否是我真正热爱的方向' },
            { text: '两个都不选，我要自己创造第三条路' }
        ],
        backText: '上一题',
        nextText: '你的天选城市'
    }
];

// ========== 状态管理 ==========
let currentQuestion = 0; // 当前题目索引（从0开始）
const answers = new Array(quizData.length).fill(null); // 存储答案，多选为数组，单选为索引

// ========== 答题进度保存/恢复 ==========
function saveQuizProgress() {
    const progress = {
        currentQuestion,
        answers,
        timestamp: Date.now()
    };
    localStorage.setItem('quizProgress', JSON.stringify(progress));
}

function loadQuizProgress() {
    try {
        const data = localStorage.getItem('quizProgress');
        if (!data) return false;
        const progress = JSON.parse(data);
        // 检查是否过期（24小时）
        if (Date.now() - progress.timestamp > 24 * 60 * 60 * 1000) {
            localStorage.removeItem('quizProgress');
            return false;
        }
        if (Array.isArray(progress.answers) && progress.answers.length === quizData.length) {
            currentQuestion = progress.currentQuestion || 0;
            for (let i = 0; i < progress.answers.length; i++) {
                answers[i] = progress.answers[i];
            }
            return true;
        }
    } catch (e) {
        // 静默失败
    }
    return false;
}

function clearQuizProgress() {
    localStorage.removeItem('quizProgress');
}

// ========== DOM 元素 ==========
let quizContent, currentNumEl, totalNumEl, categoryNameEl, progressFill;
let backBtn, backTextEl, nextBtn, nextTextEl, calculatingOverlay;
let progressDotsContainer;

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    try {
    quizContent = document.getElementById('quizContent');
    currentNumEl = document.getElementById('currentNum');
    totalNumEl = document.getElementById('totalNum');
    categoryNameEl = document.getElementById('categoryName');
    progressFill = document.getElementById('progressFill');
    backBtn = document.getElementById('backBtn');
    backTextEl = document.getElementById('backText');
    nextBtn = document.getElementById('nextBtn');
    nextTextEl = document.getElementById('nextText');
    calculatingOverlay = document.getElementById('calculatingOverlay');
    progressDotsContainer = document.getElementById('progressDots');

    // 尝试恢复答题进度
    const hasProgress = loadQuizProgress();

    renderProgressDots();
    renderQuestion();
    bindNavEvents();

    // 返回首页按钮带过渡动画
    const backHomeBtn = document.getElementById('backHomeBtn');
    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // 保存当前进度再离开
            saveQuizProgress();
            document.body.classList.add('page-leaving');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 300);
        });
    }

    // 隐藏加载遮罩
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }

    // 如果恢复了进度，显示提示
    if (hasProgress && currentQuestion > 0) {
        showProgressRestoredHint();
    }
    } catch (err) {
        console.error('[quiz] 初始化失败:', err);
        // 答题页初始化异常时回到首页
        setTimeout(() => {
            alert('页面加载异常，将返回首页重试');
            window.location.replace('index.html');
        }, 100);
    }
});

// 全局错误兜底
window.addEventListener('error', (e) => {
    console.error('[global error]', e.message);
});

// 显示进度恢复提示
function showProgressRestoredHint() {
    const hint = document.createElement('div');
    hint.style.cssText = 'position:fixed;top:16px;right:16px;z-index:200;background:rgba(34,197,94,0.9);color:#fff;padding:10px 18px;border-radius:8px;font-size:13px;font-weight:500;opacity:1;transition:opacity 0.5s ease;pointer-events:none;';
    hint.textContent = `已恢复到第 ${currentQuestion + 1} 题`;
    document.body.appendChild(hint);
    setTimeout(() => {
        hint.style.opacity = '0';
        setTimeout(() => hint.remove(), 500);
    }, 2500);
}

// ========== 渲染题目 ==========
function renderQuestion(animClass) {
    const q = quizData[currentQuestion];
    const num = String(currentQuestion + 1).padStart(2, '0');

    // 更新进度
    currentNumEl.textContent = num;
    totalNumEl.textContent = quizData.length;
    categoryNameEl.textContent = q.category;
    progressFill.style.width = ((currentQuestion + 1) / quizData.length * 100) + '%';

    // 更新底部导航
    updateNavButtons(q);

    // 渲染题目内容
    const isMulti = q.type === 'multi';
    const savedAnswer = answers[currentQuestion];

    let optionsHTML = q.options.map((opt, idx) => {
        let selected = false;
        if (isMulti) {
            selected = Array.isArray(savedAnswer) && savedAnswer.includes(idx);
        } else {
            selected = savedAnswer === idx;
        }

        const selectorType = isMulti ? 'option-checkbox' : 'option-radio';
        const iconHTML = opt.icon ? `<span class="option-icon">${opt.icon}</span>` : '';
        const descHTML = opt.desc ? `<div class="option-desc">${opt.desc}</div>` : '';

        return `
            <div class="option-item${selected ? ' selected' : ''}" data-index="${idx}">
                <div class="${selectorType}"></div>
                <div class="option-content">
                    <div class="option-title">${iconHTML}${opt.text}</div>
                    ${descHTML}
                </div>
            </div>
        `;
    }).join('');

    const hintHTML = q.hint ? `<p class="question-hint">${q.hint}</p>` : '';

    quizContent.innerHTML = `
        <div class="question-container ${animClass || ''}">
            <div class="question-card">
                <div class="question-tag">${q.category}</div>
                <h2 class="question-text">${q.question}</h2>
                ${hintHTML}
            </div>
            <div class="options-list">
                ${optionsHTML}
            </div>
        </div>
    `;

    // 绑定选项点击事件
    bindOptionEvents();
    // 更新下一步按钮状态
    updateNextBtnState();
    // 更新进度圆点
    updateProgressDots();
}

// ========== 绑定选项事件 ==========
function bindOptionEvents() {
    const optionItems = document.querySelectorAll('.option-item');
    const q = quizData[currentQuestion];
    const isMulti = q.type === 'multi';

    optionItems.forEach(item => {
        item.addEventListener('click', () => {
            const idx = parseInt(item.dataset.index);

            if (isMulti) {
                // 多选逻辑
                if (!Array.isArray(answers[currentQuestion])) {
                    answers[currentQuestion] = [];
                }
                const arr = answers[currentQuestion];
                const pos = arr.indexOf(idx);
                if (pos > -1) {
                    arr.splice(pos, 1);
                    item.classList.remove('selected');
                } else {
                    arr.push(idx);
                    item.classList.add('selected');
                }
            } else {
                // 单选逻辑
                optionItems.forEach(el => el.classList.remove('selected'));
                item.classList.add('selected');
                answers[currentQuestion] = idx;

                // 单选自动跳转到下一题（延迟400ms给用户看到选中效果）
                if (currentQuestion < quizData.length - 1 && !isTransitioning) {
                    setTimeout(() => {
                        goNext();
                    }, 400);
                }
            }

            updateNextBtnState();
            // 自动保存答题进度
            saveQuizProgress();
        });
    });
}

// ========== 导航按钮 ==========
function updateNavButtons(q) {
    // 返回按钮
    if (currentQuestion === 0) {
        backBtn.classList.add('hidden');
    } else {
        backBtn.classList.remove('hidden');
        backTextEl.textContent = q.backText || '上一题';
    }

    // 下一步按钮
    nextTextEl.textContent = q.nextText || '下一题';

    // 最后一题特殊样式
    if (currentQuestion === quizData.length - 1) {
        nextBtn.classList.add('submit-final');
    } else {
        nextBtn.classList.remove('submit-final');
    }
}

function updateNextBtnState() {
    const q = quizData[currentQuestion];
    const savedAnswer = answers[currentQuestion];
    let hasAnswer = false;

    if (q.type === 'multi') {
        hasAnswer = Array.isArray(savedAnswer) && savedAnswer.length > 0;
    } else {
        hasAnswer = savedAnswer !== null && savedAnswer !== undefined;
    }

    nextBtn.disabled = !hasAnswer;
}

function bindNavEvents() {
    backBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', goNext);
}

// ========== 进度圆点导航 ==========
function renderProgressDots() {
    if (!progressDotsContainer) return;
    progressDotsContainer.innerHTML = quizData.map((q, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `<button class="progress-dot" data-index="${idx}" data-label="${num} ${q.category}" title="第${idx+1}题: ${q.category}"></button>`;
    }).join('');
    
    // 绑定点击事件
    progressDotsContainer.querySelectorAll('.progress-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const targetIdx = parseInt(dot.dataset.index);
            if (isTransitioning) return;
            // 只能跳转到已答过的题或当前题
            if (targetIdx === currentQuestion) return;
            if (targetIdx < currentQuestion || answers[targetIdx] !== null) {
                const direction = targetIdx > currentQuestion ? 'next' : 'prev';
                animateTransition(direction, () => {
                    currentQuestion = targetIdx;
                    renderQuestion(direction === 'next' ? 'slide-in-left' : 'slide-in-right');
                    if (quizContent && quizContent.scrollTop > 0) {
                        quizContent.scrollTop = 0;
                    }
                });
            }
        });
    });
}

function updateProgressDots() {
    if (!progressDotsContainer) return;
    const dots = progressDotsContainer.querySelectorAll('.progress-dot');
    dots.forEach((dot, idx) => {
        dot.classList.remove('answered', 'current', 'future');
        if (idx === currentQuestion) {
            dot.classList.add('current');
        } else if (answers[idx] !== null) {
            dot.classList.add('answered');
        } else {
            dot.classList.add('future');
        }
    });
}

// ========== 前进 / 后退（带方向动画）==========
let isTransitioning = false;

function goNext() {
    if (nextBtn.disabled || isTransitioning) return;

    if (currentQuestion < quizData.length - 1) {
        animateTransition('next', () => {
            currentQuestion++;
            renderQuestion('slide-in-left');
            // 平滑滚动到顶部（仅在内容溢出时）
            if (quizContent && quizContent.scrollTop > 0) {
                quizContent.scrollTop = 0;
            }
        });
    } else {
        // 最后一题，提交答案
        submitQuiz();
    }
}

function goPrev() {
    if (currentQuestion > 0 && !isTransitioning) {
        animateTransition('prev', () => {
            currentQuestion--;
            renderQuestion('slide-in-right');
            if (quizContent && quizContent.scrollTop > 0) {
                quizContent.scrollTop = 0;
            }
        });
    }
}

function animateTransition(direction, callback) {
    isTransitioning = true;
    const container = document.querySelector('.question-container');
    if (!container) {
        callback();
        isTransitioning = false;
        return;
    }
    const outClass = direction === 'next' ? 'slide-left' : 'slide-right';
    container.classList.add(outClass);
    
    // 出场动画完成后立即执行入场动画，缩短间隔让过渡更平滑
    setTimeout(() => {
        callback();
        isTransitioning = false;
    }, 230);
}

// ========== 提交答题 ==========
function submitQuiz() {
    // 显示计算中遮罩
    calculatingOverlay.classList.add('show');

    // 清除答题进度（已完成答题）
    clearQuizProgress();

    // 存储答案到 localStorage
    localStorage.setItem('quizAnswers', JSON.stringify(answers));
    // 标记答题完成，供结果页校验
    sessionStorage.setItem('quizCompleted', 'true');
    sessionStorage.setItem('quizCompletedTime', Date.now().toString());

    // 将答案与邀请码哈希绑定保存（一次性使用机制）
    const currentCodeHash = sessionStorage.getItem('currentCodeHash');
    if (currentCodeHash) {
        // 读取已使用邀请码记录并更新答案
        try {
            const usedCodesStr = localStorage.getItem('usedInviteCodes');
            const usedCodes = usedCodesStr ? JSON.parse(usedCodesStr) : {};
            if (usedCodes[currentCodeHash]) {
                usedCodes[currentCodeHash].answers = answers;
                localStorage.setItem('usedInviteCodes', JSON.stringify(usedCodes));
            }
        } catch (e) {
            // 静默失败
        }
    }

    // 模拟计算，3秒后跳转到结果页
    setTimeout(() => {
        document.body.classList.add('page-leaving');
        setTimeout(() => {
            window.location.href = 'result.html';
        }, 300);
    }, 3000);
}
