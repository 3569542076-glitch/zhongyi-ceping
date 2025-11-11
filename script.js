// 页面切换函数
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showWelcome() {
    showScreen('welcome-screen');
}

function showRules() {
    showScreen('rules-screen');
}

// 测评数据
const questions = [
    { text: "您平时容易感到疲劳吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易出汗吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时手脚容易发凉吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到口干舌燥吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易失眠吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到胸闷气短吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到腹胀吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到头晕吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到腰膝酸软吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到烦躁易怒吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到怕冷吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到怕热吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到口苦吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到皮肤干燥吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到眼睛干涩吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到大便干燥吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到大便稀溏吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到小便清长吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到小便短黄吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到食欲不振吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到消化不良吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到心悸吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到健忘吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到注意力不集中吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到情绪低落吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到焦虑不安吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到多梦吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到关节疼痛吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您平时容易感到肌肉酸痛吗？", options: ["从不", "很少", "有时", "经常", "总是"] },
    { text: "您容易感到身体沉重吗？", options: ["从不", "很少", "有时", "经常", "总是"] }
];

// 测评状态
let currentQuestionIndex = 0;
let answers = [];

// 开始测评
function startTest() {
    currentQuestionIndex = 0;
    answers = [];
    showScreen('test-screen');
    displayQuestion();
}

// 显示当前题目
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById('question-num').textContent = currentQuestionIndex + 1;
    document.getElementById('question-text').textContent = question.text;
    
    // 更新进度
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-number').textContent = `${currentQuestionIndex + 1}/${questions.length}`;
    
    // 生成选项
    const optionsSection = document.getElementById('options-section');
    optionsSection.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';
        if (answers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        optionDiv.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        optionDiv.onclick = () => selectOption(index);
        optionsSection.appendChild(optionDiv);
    });
    
    // 更新导航按钮
    updateNavigationButtons();
}

// 选择选项
function selectOption(optionIndex) {
    answers[currentQuestionIndex] = optionIndex;
    
    // 更新选项样式
    document.querySelectorAll('.option-item').forEach((item, index) => {
        if (index === optionIndex) {
            item.classList.add('selected');
        } else {
            item.classList.remove('selected');
        }
    });
    
    // 更新导航按钮
    updateNavigationButtons();
}

// 更新导航按钮
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // 上一题按钮
    if (currentQuestionIndex > 0) {
        prevBtn.style.display = 'block';
    } else {
        prevBtn.style.display = 'none';
    }
    
    // 下一题/提交按钮
    if (answers[currentQuestionIndex] !== undefined) {
        if (currentQuestionIndex < questions.length - 1) {
            nextBtn.style.display = 'block';
            submitBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'block';
        }
    } else {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'none';
    }
}

// 上一题
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// 下一题
function nextQuestion() {
    if (answers[currentQuestionIndex] !== undefined && currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

// 提交测评
function submitTest() {
    if (answers.length !== questions.length) {
        alert('请完成所有题目后再提交！');
        return;
    }
    
    // 计算体质类型
    const result = calculateConstitution();
    showResult(result);
}

// 计算体质类型
function calculateConstitution() {
    // 根据答案计算各体质类型的得分
    const scores = {
        '阳虚质': 0,
        '阴虚质': 0,
        '气虚质': 0,
        '痰湿质': 0,
        '湿热质': 0,
        '血瘀质': 0,
        '气郁质': 0,
        '特禀质': 0,
        '平和质': 0
    };
    
    // 简化的评分逻辑（实际应根据中医理论设计）
    answers.forEach((answer, index) => {
        const score = answer; // 0-4对应从不-总是
        
        // 根据题目类型分配分数
        if (index % 9 === 0) scores['气虚质'] += score;
        if (index % 9 === 1) scores['阳虚质'] += score;
        if (index % 9 === 2) scores['阴虚质'] += score;
        if (index % 9 === 3) scores['痰湿质'] += score;
        if (index % 9 === 4) scores['湿热质'] += score;
        if (index % 9 === 5) scores['血瘀质'] += score;
        if (index % 9 === 6) scores['气郁质'] += score;
        if (index % 9 === 7) scores['特禀质'] += score;
        if (index % 9 === 8) scores['平和质'] += (4 - score); // 反向计分
    });
    
    // 找出得分最高的体质类型
    let maxScore = 0;
    let constitutionType = '平和质';
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            constitutionType = type;
        }
    }
    
    return constitutionType;
}

// 体质类型数据
const constitutionData = {
    '阳虚质': {
        icon: '❄️',
        name: '阳虚质',
        description: '您属于阳虚体质，主要表现为畏寒怕冷、手足不温、喜热饮食、精神不振等特征。',
        personality: '您就像冬日里的暖阳，虽然外表可能显得安静内敛，但内心温暖善良。您喜欢稳定的生活节奏，做事谨慎细致，是一个值得信赖的朋友。您可能不太喜欢冒险，但一旦决定做某件事，就会坚持到底。',
        characteristics: [
            '畏寒怕冷，手足不温',
            '喜热饮食，不耐受寒凉',
            '精神不振，容易疲劳',
            '面色偏白，舌淡胖嫩',
            '大便稀溏，小便清长'
        ],
        suggestions: [
            '饮食调养：多食温阳食物，如羊肉、牛肉、韭菜、桂圆、核桃等，少食生冷寒凉之品',
            '运动调养：选择温和的运动方式，如散步、太极拳、八段锦等，避免剧烈运动',
            '起居调养：注意保暖，尤其是腰腹部和足部，避免熬夜，保证充足睡眠',
            '情志调养：保持心情愉悦，多与朋友交流，培养兴趣爱好',
            '药物调养：可在医生指导下服用温阳补气的中药，如四君子汤、右归丸等'
        ]
    },
    '阴虚质': {
        icon: '🔥',
        name: '阴虚质',
        description: '您属于阴虚体质，主要表现为手足心热、口燥咽干、喜冷饮、大便干燥等特征。',
        personality: '您就像夏日里的清泉，充满活力和创造力。您思维敏捷，富有想象力，喜欢追求新鲜事物。您可能比较敏感，对美有独特的感知力，是一个充满艺术气息的人。',
        characteristics: [
            '手足心热，口燥咽干',
            '喜冷饮，不耐受燥热',
            '皮肤干燥，眼睛干涩',
            '失眠多梦，容易烦躁',
            '大便干燥，小便短黄'
        ],
        suggestions: [
            '饮食调养：多食滋阴润燥食物，如银耳、百合、梨、蜂蜜、鸭肉等，少食辛辣燥热之品',
            '运动调养：选择柔和的运动方式，如瑜伽、慢跑、游泳等，避免过度出汗',
            '起居调养：保证充足睡眠，避免熬夜，保持室内空气湿润',
            '情志调养：保持心情平静，避免过度思虑，可进行冥想、听音乐等活动',
            '药物调养：可在医生指导下服用滋阴润燥的中药，如六味地黄丸、左归丸等'
        ]
    },
    '气虚质': {
        icon: '🌬️',
        name: '气虚质',
        description: '您属于气虚体质，主要表现为容易疲劳、气短懒言、自汗、易感冒等特征。',
        personality: '您就像和煦的春风，温和而包容。您性格随和，待人友善，是一个很好的倾听者。您可能不太喜欢争强好胜，更愿意在平静中享受生活。您做事认真负责，但有时会因为过于谨慎而错失机会。',
        characteristics: [
            '容易疲劳，气短懒言',
            '自汗，容易感冒',
            '面色偏白，语声低微',
            '食欲不振，大便稀溏',
            '舌淡红，边有齿痕'
        ],
        suggestions: [
            '饮食调养：多食补气食物，如山药、大枣、黄芪、党参、鸡肉等，少食耗气之品',
            '运动调养：选择缓和的运动方式，如散步、太极拳、气功等，循序渐进',
            '起居调养：保证充足睡眠，避免过度劳累，注意防寒保暖',
            '情志调养：保持心情愉悦，避免过度思虑，培养乐观积极的心态',
            '药物调养：可在医生指导下服用补气健脾的中药，如四君子汤、补中益气丸等'
        ]
    },
    '痰湿质': {
        icon: '☁️',
        name: '痰湿质',
        description: '您属于痰湿体质，主要表现为形体肥胖、腹部肥满、胸闷、痰多等特征。',
        personality: '您就像厚重的云层，沉稳而包容。您性格温和，待人宽厚，是一个很好的协调者。您可能比较随遇而安，不太喜欢变化，更愿意在熟悉的环境中生活。您做事踏实，但有时会因为过于保守而缺乏创新。',
        characteristics: [
            '形体肥胖，腹部肥满',
            '胸闷，痰多',
            '口黏腻，喜食肥甘',
            '身重不爽，容易困倦',
            '大便正常或不实，小便不多'
        ],
        suggestions: [
            '饮食调养：多食健脾祛湿食物，如薏米、冬瓜、赤小豆、白扁豆等，少食肥甘厚味',
            '运动调养：选择有氧运动，如快走、慢跑、游泳等，坚持运动以消耗多余脂肪',
            '起居调养：保持居室干燥通风，避免潮湿环境，保证充足睡眠',
            '情志调养：保持心情舒畅，避免过度思虑，培养积极向上的心态',
            '药物调养：可在医生指导下服用健脾祛湿的中药，如二陈汤、参苓白术散等'
        ]
    },
    '湿热质': {
        icon: '🌧️',
        name: '湿热质',
        description: '您属于湿热体质，主要表现为面垢油腻、易长痤疮、口苦、大便黏滞等特征。',
        personality: '您就像夏日的雷雨，充满激情和活力。您性格直率，做事果断，是一个行动派。您可能比较急躁，但做事效率很高。您喜欢挑战，不喜欢一成不变的生活。',
        characteristics: [
            '面垢油腻，易长痤疮',
            '口苦，口臭',
            '大便黏滞不爽，小便短黄',
            '身重困倦，容易烦躁',
            '舌质偏红，苔黄腻'
        ],
        suggestions: [
            '饮食调养：多食清热祛湿食物，如绿豆、苦瓜、冬瓜、薏米等，少食辛辣油腻之品',
            '运动调养：选择强度适中的运动，如游泳、慢跑、球类运动等，有助于排汗祛湿',
            '起居调养：保持居室通风干燥，避免潮湿环境，保证充足睡眠',
            '情志调养：保持心情平静，避免过度急躁，可进行冥想、深呼吸等活动',
            '药物调养：可在医生指导下服用清热祛湿的中药，如三仁汤、龙胆泻肝汤等'
        ]
    },
    '血瘀质': {
        icon: '💎',
        name: '血瘀质',
        description: '您属于血瘀体质，主要表现为肤色晦暗、容易出现瘀斑、口唇暗淡等特征。',
        personality: '您就像深埋的宝石，内敛而珍贵。您性格坚韧，做事有毅力，是一个值得信赖的人。您可能比较固执，但一旦认定目标就会坚持到底。您喜欢深度思考，不喜欢表面的浮华。',
        characteristics: [
            '肤色晦暗，容易出现瘀斑',
            '口唇暗淡，舌质紫暗',
            '容易健忘，注意力不集中',
            '身体某部位疼痛，痛处固定',
            '女性可能出现痛经、经血有块'
        ],
        suggestions: [
            '饮食调养：多食活血化瘀食物，如山楂、黑豆、玫瑰花、红花等，少食寒凉之品',
            '运动调养：选择有氧运动，如快走、慢跑、舞蹈等，促进血液循环',
            '起居调养：保证充足睡眠，避免久坐不动，注意保暖',
            '情志调养：保持心情舒畅，避免过度压抑，培养乐观积极的心态',
            '药物调养：可在医生指导下服用活血化瘀的中药，如血府逐瘀汤、桃红四物汤等'
        ]
    },
    '气郁质': {
        icon: '🌙',
        name: '气郁质',
        description: '您属于气郁体质，主要表现为情绪不稳定、容易抑郁、胸闷、喜欢叹气等特征。',
        personality: '您就像夜空的月亮，敏感而细腻。您情感丰富，富有同情心，是一个很好的倾听者。您可能比较敏感，容易受到外界影响，但这也让您对美有独特的感知力。',
        characteristics: [
            '情绪不稳定，容易抑郁',
            '胸闷，喜欢叹气',
            '容易焦虑，多愁善感',
            '咽喉部有异物感',
            '女性可能出现乳房胀痛、月经不调'
        ],
        suggestions: [
            '饮食调养：多食疏肝理气食物，如玫瑰花、茉莉花、陈皮、佛手等，少食收敛之品',
            '运动调养：选择轻松愉快的运动，如散步、瑜伽、舞蹈等，有助于放松心情',
            '起居调养：保证充足睡眠，避免熬夜，保持规律作息',
            '情志调养：保持心情舒畅，多与朋友交流，培养兴趣爱好，避免过度思虑',
            '药物调养：可在医生指导下服用疏肝理气的中药，如逍遥散、柴胡疏肝散等'
        ]
    },
    '特禀质': {
        icon: '🌸',
        name: '特禀质',
        description: '您属于特禀体质，主要表现为容易过敏、对某些物质敏感等特征。',
        personality: '您就像春天的花朵，美丽而敏感。您对周围环境有敏锐的感知力，是一个细心的人。您可能比较谨慎，但这也让您能够避免很多不必要的麻烦。',
        characteristics: [
            '容易过敏，对某些物质敏感',
            '容易出现荨麻疹、哮喘等',
            '适应能力较差',
            '对外界环境变化敏感',
            '可能有家族过敏史'
        ],
        suggestions: [
            '饮食调养：避免食用已知的过敏原，多食清淡食物，少食海鲜、辛辣之品',
            '运动调养：选择温和的运动方式，如散步、太极拳等，避免剧烈运动',
            '起居调养：保持居室清洁，避免接触过敏原，注意防寒保暖',
            '情志调养：保持心情平静，避免过度紧张，培养乐观积极的心态',
            '药物调养：可在医生指导下服用调理体质的中药，如玉屏风散等'
        ]
    },
    '平和质': {
        icon: '☀️',
        name: '平和质',
        description: '恭喜您！您属于平和体质，这是最理想的体质类型，表现为身体健康、精力充沛、适应能力强。',
        personality: '您就像正午的阳光，温暖而明亮。您性格开朗，待人友善，是一个充满正能量的人。您做事有条理，能够很好地平衡工作和生活。您喜欢尝试新事物，但也会保持理性思考。',
        characteristics: [
            '身体健康，精力充沛',
            '适应能力强，不易生病',
            '睡眠良好，食欲正常',
            '面色红润，头发有光泽',
            '大小便正常，舌淡红，苔薄白'
        ],
        suggestions: [
            '饮食调养：保持均衡饮食，不偏食，不暴饮暴食，多食新鲜蔬果',
            '运动调养：坚持适量运动，如散步、慢跑、游泳等，保持身体健康',
            '起居调养：保持规律作息，保证充足睡眠，避免过度劳累',
            '情志调养：保持心情愉悦，培养兴趣爱好，多与朋友交流',
            '药物调养：一般不需要特殊药物调养，保持良好生活习惯即可'
        ]
    }
};

// 显示结果
function showResult(constitutionType) {
    const data = constitutionData[constitutionType] || constitutionData['平和质'];
    
    document.getElementById('result-icon').textContent = data.icon;
    document.getElementById('constitution-type-name').textContent = data.name;
    document.getElementById('constitution-type-desc').textContent = data.description;
    document.getElementById('personality-content').textContent = data.personality;
    
    // 显示特征列表
    const characteristicsList = document.getElementById('characteristics-list');
    characteristicsList.innerHTML = '';
    data.characteristics.forEach(char => {
        const li = document.createElement('li');
        li.textContent = char;
        characteristicsList.appendChild(li);
    });
    
    // 显示建议列表
    const suggestionsList = document.getElementById('suggestions-list');
    suggestionsList.innerHTML = '';
    data.suggestions.forEach(suggestion => {
        const li = document.createElement('li');
        li.textContent = suggestion;
        suggestionsList.appendChild(li);
    });
    
    showScreen('result-screen');
}

// 重新测评
function restartTest() {
    currentQuestionIndex = 0;
    answers = [];
    showWelcome();
}

