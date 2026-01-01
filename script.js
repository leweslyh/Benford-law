/**
 * 本福特定律 - 教学辅助网页交互脚本
 * 包含数据分析和交互演示功能
 */

// 理论概率分布
const BENFORD_THEORETICAL = {
    1: 30.1,
    2: 17.6,
    3: 12.5,
    4: 9.7,
    5: 7.9,
    6: 6.7,
    7: 5.8,
    8: 5.1,
    9: 4.6
};

// 示例数据集
const SAMPLE_DATASETS = {
    fibonacci: [
        1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610,
        987, 1597, 2584, 4181, 6765, 10946, 17711, 28657, 46368,
        75025, 121393, 196418, 317811, 514229, 832040, 1346269,
        2178309, 3524578, 5702887, 9227465, 14930352, 24157817,
        39088169, 63245986, 102334155, 165580141, 267914296,
        433494437, 701408733, 1134903170, 1836311903, 2971215073
    ],
    powers: [
        2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192,
        16384, 32768, 65536, 131072, 262144, 524288, 1048576,
        2097152, 4194304, 8388608, 16777216, 33554432, 67108864,
        134217728, 268435456, 536870912, 1073741824, 2147483648,
        4294967296, 8589934592, 17179869184, 34359738368,
        68719476736, 137438953472, 274877906944, 549755813888,
        1099511627776, 2199023255552, 4398046511104, 8796093022208,
        17592186044416, 35184372088832, 70368744177664,
        140737488355328, 281474976710656, 562949953421312
    ],
    population: [
        38332521, 26448193, 19552860, 13927034, 12801989, 10077331,
        9899485, 9260490, 9170923, 8537673, 8008294, 7673104,
        7288000, 7094667, 6915300, 6248446, 6165919, 5883529,
        5773552, 5667199, 5483051, 5355863, 5289424, 5124618,
        5043414, 5020858, 4781191, 4723115, 4652582, 4624364,
        4560273, 4477332, 4410931, 4382909, 4303853, 4258009,
        4165083, 4154479, 4100812, 4051478, 3960043, 3913578,
        3894408, 3842146, 3813173, 3798904, 3749194, 3713413,
        3707984, 3696167, 3687052
    ],
    stock: [
        152.34, 148.92, 156.78, 162.45, 159.23, 165.89, 171.34,
        168.92, 175.67, 182.45, 179.23, 185.67, 192.34, 189.56,
        196.78, 201.45, 198.23, 205.89, 211.34, 208.92, 215.67,
        222.45, 219.23, 225.67, 231.45, 228.92, 235.67, 242.89,
        239.56, 246.78, 251.45, 248.23, 255.89, 261.34, 258.92,
        265.67, 272.45, 269.23, 275.67, 281.34, 278.92, 285.67,
        292.45, 289.23, 295.67, 301.45, 298.92, 305.67, 312.89,
        309.56, 316.78, 321.45
    ]
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeScrollAnimations();
    initializeSmoothScroll();
    initializeNavigation();
    initializeBarChart();
    initializeDemoSection();
});

/**
 * 初始化滚动动画
 */
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 初始化平滑滚动
 */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 60;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 初始化导航栏交互
 */
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * 初始化首页柱状图动画
 */
function initializeBarChart() {
    const bars = document.querySelectorAll('#benfordChart .bar');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateBars(bars);
            }
        });
    }, { threshold: 0.5 });
    
    const chartContainer = document.getElementById('benfordChart');
    if (chartContainer) {
        observer.observe(chartContainer);
    }
}

/**
 * 动画显示柱状图
 */
function animateBars(bars) {
    bars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.transform = 'scaleY(1)';
            bar.style.opacity = '1';
        }, index * 100);
    });
}

/**
 * 初始化演示区域
 */
function initializeDemoSection() {
    // 初始化默认数据集
    loadDataset('fibonacci');
}

/**
 * 加载示例数据集
 */
function loadDataset(datasetName) {
    const textarea = document.getElementById('dataInput');
    const buttons = document.querySelectorAll('.dataset-btn');
    
    // 更新按钮状态
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(getDatasetChineseName(datasetName))) {
            btn.classList.add('active');
        }
    });
    
    // 加载数据
    if (SAMPLE_DATASETS[datasetName]) {
        textarea.value = SAMPLE_DATASETS[datasetName].join('\n');
        
        // 自动分析
        analyzeData();
    }
}

/**
 * 获取数据集中文名称
 */
function getDatasetChineseName(datasetName) {
    const names = {
        fibonacci: '斐波那契',
        powers: '2的幂次方',
        population: '城市人口',
        stock: '股票价格'
    };
    return names[datasetName] || datasetName;
}

/**
 * 分析数据
 */
function analyzeData() {
    const input = document.getElementById('dataInput').value;
    const resultContainer = document.getElementById('resultContainer');
    
    // 解析数据
    const data = parseInputData(input);
    
    if (data.length === 0) {
        showError('请输入有效的数据');
        return;
    }
    
    if (data.length < 10) {
        showError(`数据量太少（${data.length}条），建议至少输入10个数据以获得有意义的结果`);
        return;
    }
    
    // 计算首位数字分布
    const distribution = calculateDistribution(data);
    
    // 计算统计数据
    const stats = calculateStatistics(data, distribution);
    
    // 显示结果
    displayResults(distribution, stats);
}

/**
 * 解析输入数据
 */
function parseInputData(input) {
    const lines = input.split('\n');
    const data = [];
    
    lines.forEach(line => {
        // 移除空白字符
        const trimmed = line.trim();
        
        if (trimmed === '') return;
        
        // 尝试解析数字
        const num = parseFloat(trimmed);
        
        if (!isNaN(num) && isFinite(num) && num !== 0) {
            data.push(Math.abs(num));
        }
    });
    
    return data;
}

/**
 * 计算首位数字分布
 */
function calculateDistribution(data) {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    const total = data.length;
    
    data.forEach(num => {
        const firstDigit = getFirstDigit(num);
        if (firstDigit >= 1 && firstDigit <= 9) {
            distribution[firstDigit]++;
        }
    });
    
    // 转换为百分比
    const percentages = {};
    for (let d = 1; d <= 9; d++) {
        percentages[d] = ((distribution[d] / total) * 100).toFixed(1);
    }
    
    return {
        counts: distribution,
        percentages: percentages,
        total: total
    };
}

/**
 * 获取数字的首位数字
 */
function getFirstDigit(num) {
    // 处理数字
    num = Math.abs(num);
    
    // 转换为字符串
    let str = num.toString();
    
    // 移除前导零
    str = str.replace(/^0+/, '');
    
    // 返回第一个非零数字
    for (let char of str) {
        if (char >= '1' && char <= '9') {
            return parseInt(char);
        }
    }
    
    return 1; // 默认返回1
}

/**
 * 计算统计数据
 */
function calculateStatistics(data, distribution) {
    const total = distribution.total;
    
    // 计算卡方检验统计量
    let chiSquare = 0;
    for (let d = 1; d <= 9; d++) {
        const observed = distribution.counts[d];
        const expected = total * (BENFORD_THEORETICAL[d] / 100);
        chiSquare += Math.pow(observed - expected, 2) / expected;
    }
    
    // 计算均方根误差
    let rmse = 0;
    for (let d = 1; d <= 9; d++) {
        const actual = parseFloat(distribution.percentages[d]);
        const expected = BENFORD_THEORETICAL[d];
        rmse += Math.pow(actual - expected, 2);
    }
    rmse = Math.sqrt(rmse / 9);
    
    // 判断是否符合本福特定律
    const isConformant = chiSquare < 15.09; // 自由度为8，显著性水平0.05的临界值
    
    return {
        chiSquare: chiSquare.toFixed(2),
        rmse: rmse.toFixed(2),
        isConformant: isConformant,
        total: total
    };
}

/**
 * 显示分析结果
 */
function displayResults(distribution, stats) {
    const resultContainer = document.getElementById('resultContainer');
    
    let html = `
        <div class="result-chart">
            <div class="benford-chart" style="height: 200px;">
                ${generateComparisonChart(distribution)}
            </div>
            <p style="text-align: center; margin-top: var(--spacing-sm); font-size: 12px; color: var(--color-dark-gray);">
                蓝色为实际分布，灰色虚线为理论分布
            </p>
        </div>
        
        <div class="result-stats">
            <div class="stat-item">
                <div class="stat-value">${stats.total}</div>
                <div class="stat-label">数据总量</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${stats.chiSquare}</div>
                <div class="stat-label">卡方值</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${stats.rmse}%</div>
                <div class="stat-label">均方根误差</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" style="color: ${stats.isConformant ? 'var(--color-success)' : 'var(--color-warning)'}">
                    ${stats.isConformant ? '符合' : '偏离'}
                </div>
                <div class="stat-label">检测结果</div>
            </div>
        </div>
        
        <div class="result-explanation">
            <h4>
                <span class="status-icon ${stats.isConformant ? 'status-match' : 'status-mismatch'}">
                    ${stats.isConformant ? '✓' : '!'}
                </span>
                ${stats.isConformant ? '数据符合本福特定律' : '数据偏离本福特定律'}
            </h4>
            <p style="margin-top: var(--spacing-sm); color: var(--color-dark-gray);">
                ${getExplanation(stats, distribution)}
            </p>
        </div>
        
        <div style="margin-top: var(--spacing-lg);">
            <h4 style="margin-bottom: var(--spacing-sm);">详细分布数据</h4>
            <table class="probability-table" style="font-size: 14px;">
                <thead>
                    <tr>
                        <th>首位</th>
                        <th>实际</th>
                        <th>理论</th>
                        <th>偏差</th>
                    </tr>
                </thead>
                <tbody>
                    ${generateDetailTable(distribution)}
                </tbody>
            </table>
        </div>
    `;
    
    resultContainer.innerHTML = html;
    
    // 添加动画
    const chartBars = resultContainer.querySelectorAll('.bar');
    chartBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.transform = 'scaleY(1)';
        }, index * 50);
    });
}

/**
 * 生成对比图表
 */
function generateComparisonChart(distribution) {
    let html = '';
    
    for (let d = 1; d <= 9; d++) {
        const actual = parseFloat(distribution.percentages[d]);
        const theoretical = BENFORD_THEORETICAL[d];
        const maxHeight = 100;
        const actualHeight = (actual / 30) * maxHeight;
        
        html += `
            <div class="bar-container" style="position: relative;">
                <div style="position: absolute; bottom: ${actualHeight + 30}px; left: 50%; transform: translateX(-50%); font-size: 10px; color: var(--color-blue); font-weight: 600;">
                    ${actual}%
                </div>
                <div class="bar" data-value="${actual}" style="height: ${actualHeight}%; background: linear-gradient(180deg, var(--color-blue), var(--color-accent));"></div>
                <div style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); width: 2px; height: ${(theoretical / 30) * maxHeight}px; background: rgba(0,0,0,0.3); border: 1px dashed rgba(0,0,0,0.5);"></div>
                <span class="bar-label">${d}</span>
                <span class="bar-value" style="font-size: 10px;">${theoretical}%</span>
            </div>
        `;
    }
    
    return html;
}

/**
 * 获取解释文本
 */
function getExplanation(stats, distribution) {
    if (stats.isConformant) {
        return `数据的首位数字分布与本福特定律高度吻合（卡方值=${stats.chiSquare}）。这表明数据来源于自然产生的过程，符合统计规律。`;
    } else {
        let abnormalDigits = [];
        for (let d = 1; d <= 9; d++) {
            const actual = parseFloat(distribution.percentages[d]);
            const theoretical = BENFORD_THEORETICAL[d];
            if (Math.abs(actual - theoretical) > 5) {
                abnormalDigits.push(d);
            }
        }
        
        if (abnormalDigits.length > 0) {
            return `数据偏离本福特定律（卡方值=${stats.chiSquare}）。首位数字${abnormalDigits.join('、')}的分布与预期差异较大。这可能是因为：1）数据量不够大；2）数据被人为构造或筛选过；3）数据来源不符合自然规律。`;
        }
        
        return `数据轻微偏离本福特定律（卡方值=${stats.chiSquare}）。建议增加数据量或检查数据来源是否符合定律适用条件。`;
    }
}

/**
 * 生成详细表格
 */
function generateDetailTable(distribution) {
    let html = '';
    
    for (let d = 1; d <= 9; d++) {
        const actual = parseFloat(distribution.percentages[d]);
        const theoretical = BENFORD_THEORETICAL[d];
        const deviation = actual - theoretical;
        const deviationClass = Math.abs(deviation) > 5 ? 'color: #ff3b30;' : (Math.abs(deviation) > 3 ? 'color: var(--color-warning);' : 'color: var(--color-success);');
        
        html += `
            <tr>
                <td><strong>${d}</strong></td>
                <td>${actual}%</td>
                <td>${theoretical}%</td>
                <td style="${deviationClass}">${deviation > 0 ? '+' : ''}${deviation.toFixed(1)}%</td>
            </tr>
        `;
    }
    
    return html;
}

/**
 * 清空输入
 */
function clearInput() {
    document.getElementById('dataInput').value = '';
    
    document.getElementById('resultContainer').innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M3 9h18"/>
                <path d="M9 21V9"/>
            </svg>
            <h3>等待数据输入</h3>
            <p>请输入数据或选择示例数据集进行分析</p>
        </div>
    `;
    
    // 重置数据集按钮
    document.querySelectorAll('.dataset-btn').forEach(btn => {
        btn.classList.remove('active');
    });
}

/**
 * 显示错误
 */
function showError(message) {
    const resultContainer = document.getElementById('resultContainer');
    
    resultContainer.innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ff3b30" stroke-width="1.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <h3 style="color: #ff3b30;">分析失败</h3>
            <p>${message}</p>
        </div>
    `;
}

/**
 * 工具函数：格式化数字
 */
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

/**
 * 添加页面滚动效果
 */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

/**
 * 添加加载完成动画
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // 触发首页柱状图动画
    setTimeout(() => {
        const bars = document.querySelectorAll('#benfordChart .bar');
        if (bars.length > 0) {
            animateBars(bars);
        }
    }, 500);
});

/**
 * 控制台欢迎信息
 */
console.log('%c本福特定律教学平台', 'font-size: 24px; font-weight: bold; color: #0071e3;');
console.log('%c了解数据背后的规律，探索统计之美', 'font-size: 14px; color: #86868b;');
