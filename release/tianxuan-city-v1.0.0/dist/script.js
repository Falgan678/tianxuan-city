// 城市数据
const citiesData = [
    { name: '上海', country: '中国', tags: '金行 · 天秤座 · 正义', match: '95.9%' },
    { name: '温哥华', country: '加拿大', tags: '水行 · 双鱼座 · 节制', match: '97.9%' },
    { name: '哥本哈根', country: '丹麦', tags: '木行 · 水瓶座 · 星星', match: '97.7%' },
    { name: '成都', country: '中国', tags: '土行 · 金牛座 · 女皇', match: '96.6%' },
    { name: '武汉', country: '中国', tags: '水行 · 天蝎座 · 死神', match: '96.3%' },
    { name: '昆明', country: '中国', tags: '木行 · 天秤座 · 节制', match: '95.3%' },
    { name: '东京', country: '日本', tags: '火行 · 狮子座 · 力量', match: '94.8%' },
    { name: '巴黎', country: '法国', tags: '金行 · 天秤座 · 恋人', match: '93.5%' },
    { name: '纽约', country: '美国', tags: '火行 · 白羊座 · 战车', match: '92.1%' },
    { name: '伦敦', country: '英国', tags: '水行 · 巨蟹座 · 月亮', match: '91.7%' },
    { name: '悉尼', country: '澳大利亚', tags: '金行 · 射手座 · 太阳', match: '90.5%' },
    { name: '新加坡', country: '新加坡', tags: '水行 · 处女座 · 隐士', match: '89.9%' },
    { name: '首尔', country: '韩国', tags: '火行 · 双子座 · 魔术师', match: '88.6%' },
    { name: '柏林', country: '德国', tags: '土行 · 摩羯座 · 皇帝', match: '87.3%' },
    { name: '阿姆斯特丹', country: '荷兰', tags: '水行 · 双鱼座 · 命运之轮', match: '86.8%' },
    { name: '曼谷', country: '泰国', tags: '火行 · 狮子座 · 愚人', match: '85.4%' },
    { name: '迪拜', country: '阿联酋', tags: '金行 · 狮子座 · 世界', match: '84.2%' },
    { name: '墨尔本', country: '澳大利亚', tags: '木行 · 天秤座 · 审判', match: '83.7%' },
];

// 邀请码哈希列表（SHA-256），前端不存储明文邀请码，共100个
const validCodeHashes = [
    '88107d375c93b59a8526923c49bd8f0bfb55f7abe70c2dfacb3252e9459c9cd2',
    'bd0bddb54c99666339334ea29fef04235f62e512a79b4dfb5b42a46010b755b1',
    '1ab21543b6c18dec8821c4206000977eb45f29929082a83682a57bbe04109ebf',
    'f71b587ce1d91e8f783894f1707d4f1724456116e886fd04404512797c266ffb',
    'ffaee8ea0215bba5efdffbf3ee96aad067b09f91c7932693f08634f2b28d8742',
    '92fbb890d59f1727b68325a43116ff0a665ed4fa9364ab14478c4b17b75bfaa1',
    '66a46a4acea931f5a38c06d6ab8dc7715a2230846a565375b3f9c4380f7278a3',
    '5ea3d9837dcc37bc6a9dbbfb69aa98a1bbddcb58643378e293abfeed5372c8a8',
    '1ca8b155742883f39c63b1c7d872702c93cce8bb7d5dcba54e1e0a2b17e87afe',
    '032e908276379f1ec58894ddfadc64c05d70a50e3542d084453e394876582ef7',
    '37200363767bd95fa010842cf0b6b45e7e37faa395c9376089427b48a683dc49',
    '0619ce1aeec0f2157ae62aa26bbe0d7a7b73e33eb88b29a4849f589d8598199b',
    'd963be65463a8213e77c8afd6c68679980b906897fc7a5796f137c27cf79678c',
    '76e0a82843d43aa5e4d27a347202008ba821841a937685a12bc1ac8a51aec535',
    '8fc1896e469235e6b959337b1217f70454b424c3dd651b25b4614ae407a6bb08',
    '4d30b33b3e66f61f3d64791c8a4b920349484672b5090c3adc803e12bc179cba',
    '56e3787d7ebd09d113febd3c96316e37cdb221968b7a2f5cd26994c87388423b',
    '712a2c208209900dd13a61950dbd5a7093f6ca33d8fc7199075c4aa3a8db7ff5',
    '8625a62e62c38dfe505cbb4a9cc889621f67f3d13fad5c7696796f4e76d4c56a',
    'a3478a7ca24d783861e6ded24636c656f07602bfeaa557350d24686fb5e45a9f',
    '5f025605dc3624b75b19c5ef35173f838fe737d793f13efda512d8dcd79abe13',
    '5b3088336c3bc163cdc503556856b1708d67981001880d58231f48600ef217cb',
    '4d1e13af86e57c7d37843e548694945ae96e1d54a7e05c5d3d277edd3d068971',
    'b745d55d78e15cbf59e2bf0362ec9ca31e624b1549d5a04fe13ff512f8f36564',
    '63fb52e5f4260d209c650952d9bd6c7f1201d71f638cda2d003043bf65a4a69f',
    '3f77c6478f10b40dfd4ad16d07821d2a37b13a58a7c81f6509334e81ff12aa45',
    '5544387fa4fa078eadc1177178b65ca6609480a2f368cd953ea140e7c297513c',
    '8695904a263d586de1d0f9a1057a59c463089d289cfdfd68f7a4730d9fe80b8f',
    'b288f1e92fb52701113892ce05206be0693840859798723dbe7108cf36901b53',
    '82582235cbed24ee5bbab679a59fbddda4e26174f3dce7a177b06b8e15ae04e4',
    '93e99bc6eb0eb9f2e65f61cbbc0484063cfbfa0fd6bfa2fc31ed8ffc18c22772',
    'cbdd0f502099ef6e4fcefa580dbae0c55d106d1d55ec8594bf3a89fa711fc283',
    'eb248c820a0c487350287881df3c43b9720666ed66cb585e87e19424f3e2df05',
    'c5b6ff042569cbdc25604a00ccd48e222340d7ae7195fc3fc156e21216651ba9',
    '8b398528d045040739567412645815de6f1a1a19890b1f5a7ae0feee358e6a66',
    'e77c9d2e63235a7edcb2dc926b879f306991cfa38b6079e7f47e57a4187852b7',
    '1df510bf6db97a566183faada5895f91a2a3bd2fc669b98aade298659cb03b38',
    '9f5eef0f7317eab1604d123869c41749274b9a199a52a180c64fd8f9fa2e4868',
    '672ba654a9bb2c6fefc42a11edcbcb84a0e5cdca4010f94a8154b2c0e766d966',
    '62ed6ac9672af27d245aa365f4fd66d54c256bed47d7d23e3fcf5a52b79a0b26',
    '9352ab729a06490d533e925b255c5b116b0aa9339abfa4a3437a06f736b501fe',
    'cf93d15c00584070b80d78e898aaed09de30946d92849457db73fe7758c87976',
    '6828fac48bbc3934b48a0f24035e502c43aae855616f35afdffd50cfc8a0754a',
    '590cf51ce5464dae866a814fc20fa870dea16afde6a3dc43ca6349c09541dded',
    '3bd4413cc6b58502639786b27fd1cbe153ca6c4c187bc70ee1f71282b8182d9c',
    'daa18ff63eedc562c5455a474f0f9c4006835df301281ccec6f599600fe9c8f7',
    'a71d843b486678e248ef0f2bba0a47b8b870bb7c719a32ef47faa3ad63fc8677',
    'c50b5688a3c854669a4c96517e86742989dfd5e6def01979bda367177fc930aa',
    'f92530b0511f629e6d88baddbca7d514e33d68d6e30b11adbf3d8c35ffb5fadf',
    '4fa1072a8de2a4c6a302facb858a55eaa436b5cc5b1157cdd7599ea412dd5ace',
    '6dfe0dffd02dece11671c475842908455bf930c5fcb068e058f0bd31f683c810',
    '4a621b9943b79a904df905320eb46f0efaea0c53dfbcceb200cd98d2031d27fc',
    '56af10fb3df9f8562be5ac3b4c92d6b49f0bcdc69ab58aece90122d03bbe0143',
    '7d912ec433f07f4999cee5b141d7561774e771c0f5e0e69c191b645393033fee',
    'cc25143726f98a9d90d4bb012736a0e01aa0544ecb9499ae1ff58778fa234945',
    'cad524d435b9ebe938f78f5286f1e0158930dce30f07377e9bef939982654c74',
    'a1100353905c49a43ec8383f4d2c75e37856587bebb11c81d3391d966cbfff95',
    'f60292556ec28d6546e85e9b321d4de6c2026bf9d6c375a8712f4b613ef01b92',
    '9aa7de05113c5232628f584724eb44e8d9718f73fd79029c426bd950ba0da42f',
    '7c305398a29c4e3a0f456b221f25046110068dbb091415efd8a8f48fd674e4e6',
    '59ebbe7882ca178b63ec29de3a62ba4ae282954b0a4c65e04179ca67bb084418',
    '1e6c657944b8cb467fce3472775a172d5200db052b83d0beb8f14294b71ce56a',
    'cf4bdfe3b962036d24ee2bc42d484b0f47896989ab200dc9545cef72729cabc1',
    '144cb9649c0dabc189fbe004b476f93ad241c0579114924bdc71105b9ea2b798',
    'f512297cc7d96113f2282d4aa03118772979aa1495e6a0e61686ff48ab2e39b3',
    '20d2e6a8b708c54d4ce71a4eadf1f0448cf8faa8881a4a4152dfe72cdfed930d',
    '9fbc642e3f3f2adff7ada1ac99708af645817d527ecafc94b4c6ac08541afa93',
    '8e45b41d8d82515575f1aff1efdcbded88b5a52c9c3b796eb3ae0059f8bc85ab',
    '2f3924e2e5679c1fa264c80d337a9ea55cd60c2ef9642102183100c4e3c8a0c5',
    '76283f0f75b3c4cbaa071a4f1acb736257b9031ed59e8a294d8823779ee7d010',
    '2efe70351b4599e1adb1450aff800755fb1c9d968f5c3cae14d9765947984c50',
    '01523ab3131f40140c9fef9ae1be21fa313f638248fa7b571404fdfab4e5b805',
    'fe04fb4e16db244c80f9985cc63fe16f6c75aa94e6f7929776eae2c55359e4f0',
    '5b8e54630ceb7c5d5f265b43b148b4a3751fe8848b09261f2a439d5fe1f80fc5',
    '226402a60ef2b89f328d0f4a38806fe26f041fd1c06d0abc3b0545d6538aaaad',
    '2c02b36a62eeae05ded2751111954cb7b25b6bd084a3d203ae8f17008448c62a',
    '5bcdcd2afddea97268ab31a2f0f444a4597cca1fe24f92d7672052ab8232a08b',
    '3ea00d2cfb2bb81e12e5c4d00aac40c98437c2aefea5cf64afa12b3769c9c1b7',
    'f946374f6dc207b25a875304650e2bd4766fce22b8dff04299cb58a56c70d7e2',
    '7eb53d497be779f12993829705c643c77ef0620b2cd2252ccf614f2a020e4d77',
    '8ad112a522b0a4ccca3858f12f980f96d28a2706e3cd6fae1c4447144bcb045d',
    '834755b9794717cd266329378876e365e188eb370057cd31b5bcb9d6fbcc9171',
    '11cbb8fe10df0f83b5a20020d67376da522e9e2b16a6c7cfc82b685068403c44',
    '5e8d3415256bf89b5dbc6d82889d7896d7c42cc6adb39fac7f1bdcacd3c3f958',
    'e31775ba5201bb04e0747c9bc5c3f65acf7df951d97cfcb84dd63065b3c025cc',
    '17df8ff59523d3f40696648eb67a9845042c3a1a9ba484f7e1ce6746b8b271ff',
    '8eed4f258cc0976adcf2dfc1ef7f523f28a932492debacae16b74cd7c27d888d',
    '671e554e2dec0479f1b12110f85c0bb794dc976c5dcbca60e9c733f6ed1bd5dd',
    '7b7cde62efb181eff1035bcecd189b9d14db1af780f95566ddc081aa59b3322f',
    'c39c7cda83a8421d476a51251d87be418dbd436f07911032b499d5ebbbe520dd',
    'f105b62e234c9027dc3b1f20c76431ded7c6e7c6fe6311123c2f7795fa7b8fa1',
    'fdbd498f6d4b50c0620bb217d3c0e814963682cd1ce42479e63a3a9e6c82490c',
    '903e65c4a231961c98793802408f8938cbcd5c209286e6cc3d920167ac10641b',
    '5aa0de6a0ac51a4883a02001678012499390b6801fedd5a8120feb8f274b823a',
    '5162144080369ea1fc1ad666e850678ce5510860f3bfb1ce4131c8655e018159',
    '5249851e81604a31088e3e4e64d3d3fb0a8a1f429b55234c1ce36d657584ef5d',
    '05b412236ef5dd7b96c9213ae17b5d413af8c9e8657778dbbdf9ad5b05651237',
    'fb0e656cbe7436a5668228dce699bfb999e717a6a1b384bab8ca293884e7795e',
    '5b263fde1831418be3e4b38a61e600d5ab9a122a0a8cc78934e4e2e4dd999594',
    '51fd08f46461c378fd317518a68a18ef080d15a816ce4732405a1d3829f73a35'
];

// SHA-256 哈希函数
async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ========== 已使用邀请码管理 ==========
// localStorage中存储格式: usedCodes = { "哈希值": { answers: [...], usedTime: timestamp } }
function getUsedCodes() {
    try {
        const data = localStorage.getItem('usedInviteCodes');
        return data ? JSON.parse(data) : {};
    } catch (e) {
        return {};
    }
}

function markCodeAsUsed(codeHash) {
    const usedCodes = getUsedCodes();
    usedCodes[codeHash] = { usedTime: Date.now(), answers: null }; // answers在答题完成后更新
    localStorage.setItem('usedInviteCodes', JSON.stringify(usedCodes));
}

function saveAnswersForCode(codeHash, answers) {
    const usedCodes = getUsedCodes();
    if (usedCodes[codeHash]) {
        usedCodes[codeHash].answers = answers;
        localStorage.setItem('usedInviteCodes', JSON.stringify(usedCodes));
    }
}

function isCodeUsed(codeHash) {
    const usedCodes = getUsedCodes();
    return usedCodes[codeHash] && usedCodes[codeHash].answers !== null;
}

function getUsedCodeAnswers(codeHash) {
    const usedCodes = getUsedCodes();
    if (usedCodes[codeHash] && usedCodes[codeHash].answers) {
        return usedCodes[codeHash].answers;
    }
    return null;
}

// 状态管理
let errorCount = 0;
let isLocked = false;
let lockEndTime = null;
const MAX_ERRORS = 3;
const LOCK_DURATION = 2 * 60 * 1000; // 2分钟锁定时间

// DOM元素
const inviteInput = document.getElementById('inviteCode');
const submitBtn = document.getElementById('submitBtn');
const errorMessage = document.getElementById('errorMessage');
const cityList = document.getElementById('cityList');
const refreshBtn = document.getElementById('refreshBtn');
const shareLink = document.getElementById('shareLink');
const shareModal = document.getElementById('shareModal');
const modalClose = document.getElementById('modalClose');
const shareLinkInput = document.getElementById('shareLinkInput');
const shareLinkBtn = document.getElementById('shareLinkBtn');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    try {
        loadState();
        renderCityList();
        checkLockStatus();
        // 从 URL 参数自动填充邀请码（如 ?code=ABC123XYZ456）
        autoFillCodeFromURL();
    } catch (e) {
        console.error('[init] 初始化异常:', e);
    }
    // 隐藏加载遮罩
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }
});

// 从 URL 查询参数中读取邀请码并自动填充
function autoFillCodeFromURL() {
    try {
        const params = new URLSearchParams(window.location.search);
        const code = (params.get('code') || params.get('c') || '').trim();
        if (code && /^[A-Z0-9]{12}$/.test(code) && inviteInput) {
            inviteInput.value = code;
            // 视觉提示：高亮一下输入框
            inviteInput.classList.add('auto-filled');
            setTimeout(() => inviteInput.classList.remove('auto-filled'), 1500);
            // 移除 URL 上的参数避免被分享时重复使用
            if (window.history && window.history.replaceState) {
                const cleanUrl = window.location.pathname + window.location.hash;
                window.history.replaceState({}, document.title, cleanUrl);
            }
        }
    } catch (e) {
        // 静默失败
    }
}

// 从localStorage加载状态
function loadState() {
    const savedErrorCount = localStorage.getItem('inviteErrorCount');
    const savedLockEndTime = localStorage.getItem('inviteLockEndTime');
    
    if (savedErrorCount) {
        errorCount = parseInt(savedErrorCount);
    }
    
    if (savedLockEndTime) {
        lockEndTime = parseInt(savedLockEndTime);
        if (Date.now() < lockEndTime) {
            isLocked = true;
        } else {
            // 锁定已过期，重置状态
            resetLockState();
        }
    }
}

// 保存状态到localStorage
function saveState() {
    localStorage.setItem('inviteErrorCount', errorCount.toString());
    if (lockEndTime) {
        localStorage.setItem('inviteLockEndTime', lockEndTime.toString());
    }
}

// 重置锁定状态
function resetLockState() {
    errorCount = 0;
    isLocked = false;
    lockEndTime = null;
    localStorage.removeItem('inviteErrorCount');
    localStorage.removeItem('inviteLockEndTime');
}

// 检查锁定状态
function checkLockStatus() {
    if (isLocked && lockEndTime) {
        const remainingTime = lockEndTime - Date.now();
        if (remainingTime > 0) {
            updateLockUI(remainingTime);
            // 设置定时器检查
            setTimeout(() => {
                checkLockStatus();
            }, 1000);
        } else {
            resetLockState();
            hideError();
            enableInput();
        }
    }
}

// 更新锁定UI
function updateLockUI(remainingTime) {
    const minutes = Math.ceil(remainingTime / 60000);
    showError(`邀请码不存在，连续错误过多，请等待 ${minutes} 分钟后重试`, true);
    disableInput();
}

// 显示错误信息
function showError(message, locked = false) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    if (locked) {
        errorMessage.classList.add('locked');
    } else {
        errorMessage.classList.remove('locked');
    }
    inviteInput.classList.add('error');
}

// 隐藏错误信息
function hideError() {
    errorMessage.classList.remove('show', 'locked');
    inviteInput.classList.remove('error');
}

// 禁用输入
function disableInput() {
    inviteInput.disabled = true;
    submitBtn.disabled = true;
}

// 启用输入
function enableInput() {
    inviteInput.disabled = false;
    submitBtn.disabled = false;
}

// 验证邀请码（异步哈希比对）
async function validateInviteCode(code) {
    // 检查是否被锁定
    if (isLocked) {
        return false;
    }
    
    // 检查邀请码格式（12位，区分大小写）
    if (!code || code.length !== 12) {
        return false;
    }
    
    // 计算输入码的哈希并比对
    const inputHash = await sha256(code);
    return validCodeHashes.includes(inputHash);
}

// 处理提交
async function handleSubmit() {
    const code = inviteInput.value.trim();
    
    // 检查是否被锁定
    if (isLocked) {
        const remainingTime = lockEndTime - Date.now();
        if (remainingTime > 0) {
            const minutes = Math.ceil(remainingTime / 60000);
            showError(`邀请码不存在，连续错误过多，请等待 ${minutes} 分钟后重试`, true);
            shakeInput();
            return;
        } else {
            resetLockState();
        }
    }
    
    // 检查输入是否为空
    if (!code) {
        showError('请输入邀请码');
        shakeInput();
        return;
    }
    
    // 检查长度
    if (code.length !== 12) {
        handleError();
        return;
    }
    
    // 禁用按钮防止重复提交
    submitBtn.disabled = true;
    submitBtn.textContent = '验证中...';
    
    // 计算哈希
    const inputHash = await sha256(code);
    
    // 检查是否是有效邀请码
    if (!validCodeHashes.includes(inputHash)) {
        submitBtn.disabled = false;
        submitBtn.textContent = '开启灵魂匹配';
        handleError();
        return;
    }
    
    // 有效邀请码 —— 检查是否已使用过
    hideError();
    resetLockState();
    
    if (isCodeUsed(inputHash)) {
        // 邀请码已使用过，加载历史答案并直接跳转结果页
        const historicAnswers = getUsedCodeAnswers(inputHash);
        localStorage.setItem('quizAnswers', JSON.stringify(historicAnswers));
        sessionStorage.setItem('quizCompleted', 'true');
        sessionStorage.setItem('quizCompletedTime', Date.now().toString());
        // 标记为回看模式
        sessionStorage.setItem('resultMode', 'replay');
        
        submitBtn.textContent = '加载历史结果...';
        setTimeout(() => {
            navigateWithTransition('result.html');
        }, 500);
    } else {
        // 首次使用，标记邀请码已开始使用（答案在答题完成后保存）
        markCodeAsUsed(inputHash);
        sessionStorage.setItem('quizAuth', 'verified');
        sessionStorage.setItem('quizAuthTime', Date.now().toString());
        // 保存当前使用的邀请码哈希，答题完成后绑定答案
        sessionStorage.setItem('currentCodeHash', inputHash);
        navigateWithTransition('quiz.html');
    }
}

// ========== 带过渡动画的页面跳转 ==========
function navigateWithTransition(url) {
    document.body.classList.add('page-leaving');
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// 处理错误
function handleError() {
    errorCount++;
    saveState();
    
    const remainingAttempts = MAX_ERRORS - errorCount;
    
    if (errorCount >= MAX_ERRORS) {
        // 锁定账户
        isLocked = true;
        lockEndTime = Date.now() + LOCK_DURATION;
        saveState();
        
        const minutes = Math.ceil(LOCK_DURATION / 60000);
        showError(`邀请码不存在，连续错误过多，请等待 ${minutes} 分钟后重试`, true);
        disableInput();
        
        // 开始倒计时检查
        checkLockStatus();
    } else {
        showError(`邀请码不存在，还可尝试 ${remainingAttempts} 次`);
    }
    
    shakeInput();
}

// 抖动输入框
function shakeInput() {
    inviteInput.classList.add('shake');
    setTimeout(() => {
        inviteInput.classList.remove('shake');
    }, 500);
}

// 渲染城市列表
function renderCityList() {
    // 随机选择6个城市
    const shuffled = [...citiesData].sort(() => Math.random() - 0.5);
    const selectedCities = shuffled.slice(0, 6);
    
    cityList.innerHTML = selectedCities.map(city => `
        <div class="city-card">
            <div class="city-info">
                <div class="city-name">
                    ${city.name}<span class="country">${city.country}</span>
                </div>
                <div class="city-tags">${city.tags}</div>
            </div>
            <div class="city-match">${city.match}</div>
        </div>
    `).join('');
}

// 刷新城市列表
function refreshCities() {
    // 添加淡出效果
    cityList.style.opacity = '0';
    cityList.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        renderCityList();
        cityList.style.opacity = '1';
        cityList.style.transform = 'translateY(0)';
    }, 200);
}

// 显示分享弹窗
function showShareModal() {
    shareModal.classList.add('show');
}

// 隐藏分享弹窗
function hideShareModal() {
    shareModal.classList.remove('show');
    shareLinkInput.value = '';
}

// 处理分享链接
function handleShareLink() {
    const link = shareLinkInput.value.trim();
    if (!link) return;
    
    // 检查链接是否包含答案参数
    try {
        const url = new URL(link);
        const answersParam = url.searchParams.get('a');
        if (answersParam && url.pathname.includes('result.html')) {
            // 有效的分享链接，直接跳转
            window.location.href = link;
            return;
        }
    } catch (e) {
        // 可能不是完整的URL，尝试拼接
        if (link.includes('result.html') && link.includes('a=')) {
            window.location.href = link;
            return;
        }
    }
    
    alert('分享链接无效，请确认链接是否完整');
}

// 事件监听
submitBtn.addEventListener('click', handleSubmit);

inviteInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSubmit();
    }
});

inviteInput.addEventListener('input', () => {
    // 清除错误状态（当用户开始输入时）
    if (!isLocked) {
        hideError();
    }
});

refreshBtn.addEventListener('click', refreshCities);

// ========== 「点击获取邀请码」智能跳转闲鱼 ==========
// 优先尝试唤起闲鱼 App，失败则降级到 H5 页面
(function bindGetCodeLink() {
    const getCodeLink = document.getElementById('getCodeLink');
    if (!getCodeLink) return;

    // 闲鱼商品分享 H5 链接（用户点击时浏览器/微信会自动唤起闲鱼App，否则展示H5）
    const TAOBAO_H5_URL = 'https://m.tb.cn/h.RXyMjw3?tk=NKGT5G7FXib';
    // 闲鱼 App 唤起协议（仅在已安装闲鱼App时生效）
    const FLEAMARKET_SCHEME = 'fleamarket://m.tb.cn/h.RXyMjw3?tk=NKGT5G7FXib';

    getCodeLink.addEventListener('click', (e) => {
        const ua = navigator.userAgent.toLowerCase();
        const isMobile = /android|iphone|ipad|ipod|harmonyos/i.test(ua);
        const isWeChat = /micromessenger/i.test(ua);

        // 微信内打开 / 桌面端：直接走 H5 链接（闲鱼 H5 自带智能唤起）
        if (isWeChat || !isMobile) {
            // 走默认 a 标签跳转，新窗口打开
            return;
        }

        // 移动端浏览器：尝试唤起闲鱼 App，失败再走 H5
        e.preventDefault();
        const startTime = Date.now();
        let appOpened = false;

        // 监听页面失焦（说明 App 被唤起）
        const onBlur = () => { appOpened = true; };
        window.addEventListener('blur', onBlur);

        // 尝试唤起 App
        const iframe = document.createElement('iframe');
        iframe.style.cssText = 'display:none;width:0;height:0;border:0;';
        iframe.src = FLEAMARKET_SCHEME;
        document.body.appendChild(iframe);

        // 1.5 秒后判断是否成功唤起
        setTimeout(() => {
            window.removeEventListener('blur', onBlur);
            iframe.remove();
            // 没唤起 App 且页面仍可见 → 降级跳转到 H5
            if (!appOpened && Date.now() - startTime < 2000 && !document.hidden) {
                window.open(TAOBAO_H5_URL, '_blank');
            }
        }, 1500);
    });
})();


shareLink.addEventListener('click', (e) => {
    e.preventDefault();
    showShareModal();
});

modalClose.addEventListener('click', hideShareModal);

shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        hideShareModal();
    }
});

shareLinkBtn.addEventListener('click', handleShareLink);

shareLinkInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleShareLink();
    }
});

// 添加CSS过渡效果
cityList.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

// ========== 星空粒子背景（120颗闪烁星星 + 随机流星）==========
(function initStarCanvas() {
    const canvas = document.getElementById('starCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let stars = [];
    let meteors = [];
    const STAR_COUNT = 120;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createStars() {
        stars = [];
        for (let i = 0; i < STAR_COUNT; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2
            });
        }
    }
    
    function createMeteor() {
        if (meteors.length >= 3) return; // 最多同时3颗流星
        meteors.push({
            x: Math.random() * canvas.width,
            y: 0,
            length: Math.random() * 80 + 40,
            speed: Math.random() * 4 + 3,
            opacity: Math.random() * 0.6 + 0.4,
            angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3 // 大约45度角
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制星星
        stars.forEach(star => {
            star.twinklePhase += star.twinkleSpeed;
            const flicker = Math.sin(star.twinklePhase) * 0.3 + 0.7;
            const alpha = star.opacity * flicker;
            
            // 星星主体（白色/浅蓝色）
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.fill();
            
            // 星星光晕（淡蓝紫色）
            if (star.size > 1.2) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(167, 139, 250, ${alpha * 0.15})`;
                ctx.fill();
            }
        });
        
        // 绘制流星
        meteors.forEach((meteor, index) => {
            const dx = Math.cos(meteor.angle) * meteor.speed;
            const dy = Math.sin(meteor.angle) * meteor.speed;
            meteor.x += dx;
            meteor.y += dy;
            
            // 流星尾巴
            const tailX = meteor.x - Math.cos(meteor.angle) * meteor.length;
            const tailY = meteor.y - Math.sin(meteor.angle) * meteor.length;
            
            const gradient = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
            gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
            gradient.addColorStop(0.6, `rgba(167, 139, 250, ${meteor.opacity * 0.4})`);
            gradient.addColorStop(1, `rgba(240, 147, 251, ${meteor.opacity})`);
            
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(meteor.x, meteor.y);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            // 流星头部光点
            ctx.beginPath();
            ctx.arc(meteor.x, meteor.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${meteor.opacity})`;
            ctx.fill();
            
            // 移出画面则移除
            if (meteor.x > canvas.width + 100 || meteor.y > canvas.height + 100) {
                meteors.splice(index, 1);
            }
        });
        
        // 随机生成流星
        if (Math.random() < 0.005) {
            createMeteor();
        }
        
        requestAnimationFrame(draw);
    }
    
    resize();
    createStars();
    draw();
    
    window.addEventListener('resize', () => {
        resize();
        createStars();
    });
})();
