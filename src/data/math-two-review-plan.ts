// Manually classified from the corresponding Math II paper questions.
// A composite problem is assigned its primary review topic; unknown manual additions stay unclassified.
const topicLabels = {
  limit: { subject: '高等数学', topic: '极限、无穷小与数列' },
  continuity: { subject: '高等数学', topic: '连续、间断与可导' },
  derivative: { subject: '高等数学', topic: '导数与微分计算' },
  extrema: { subject: '高等数学', topic: '单调性、极值与凹凸' },
  geometry: { subject: '高等数学', topic: '切线、曲率与渐近线' },
  proof: { subject: '高等数学', topic: '中值定理与不等式证明' },
  integral: { subject: '高等数学', topic: '不定积分、定积分与变上限积分' },
  improper: { subject: '高等数学', topic: '反常积分' },
  applications: { subject: '高等数学', topic: '面积、体积、弧长与定积分应用' },
  multi: { subject: '高等数学', topic: '多元偏导、全微分与可微' },
  multiExtrema: { subject: '高等数学', topic: '多元函数极值与最值' },
  double: { subject: '高等数学', topic: '二重积分' },
  ode: { subject: '高等数学', topic: '常微分方程' },
  det: { subject: '线性代数', topic: '行列式' },
  matrix: { subject: '线性代数', topic: '矩阵运算与伴随矩阵' },
  rank: { subject: '线性代数', topic: '矩阵的秩' },
  vector: { subject: '线性代数', topic: '向量组与线性相关' },
  linear: { subject: '线性代数', topic: '线性方程组' },
  eigen: { subject: '线性代数', topic: '特征值、特征向量与相似' },
  quadratic: { subject: '线性代数', topic: '二次型、合同与正定性' },
} as const;

type TopicCode = keyof typeof topicLabels;
export type MathTwoReviewTopic = { subject: string; topic: string };

const topicAssignments: Readonly<Record<string, TopicCode>> = {
  '2005-14': 'matrix',
  '2011-3': 'extrema', '2011-6': 'integral', '2011-9': 'limit', '2011-13': 'double', '2011-16': 'extrema', '2011-18': 'ode', '2011-19': 'proof', '2011-20': 'applications', '2011-22': 'vector',
  '2012-2': 'derivative', '2012-3': 'limit', '2012-12': 'ode', '2012-13': 'geometry', '2012-14': 'det', '2012-18': 'double', '2012-19': 'ode', '2012-20': 'proof', '2012-21': 'limit', '2012-22': 'linear',
  '2013-3': 'integral', '2013-10': 'derivative', '2013-13': 'ode', '2013-14': 'det', '2013-18': 'proof', '2013-19': 'multiExtrema', '2013-20': 'limit', '2013-21': 'applications', '2013-22': 'matrix', '2013-23': 'quadratic',
  '2014-4': 'geometry', '2014-7': 'det', '2014-8': 'vector', '2014-10': 'integral', '2014-12': 'geometry', '2014-13': 'applications', '2014-14': 'quadratic', '2014-16': 'ode', '2014-17': 'double', '2014-18': 'multi', '2014-20': 'limit', '2014-21': 'applications',
  '2015-2': 'continuity', '2015-3': 'continuity', '2015-12': 'ode', '2015-14': 'eigen', '2015-18': 'double', '2015-19': 'extrema', '2015-20': 'ode', '2015-21': 'proof', '2015-22': 'matrix', '2015-23': 'eigen',
  '2016-3': 'improper', '2016-5': 'geometry', '2016-9': 'geometry', '2016-11': 'ode', '2016-13': 'derivative', '2016-16': 'integral', '2016-18': 'double', '2016-19': 'ode', '2016-21': 'proof', '2016-23': 'eigen',
  '2017-19': 'proof',
  '2019-10': 'geometry', '2019-15': 'extrema', '2019-19': 'applications', '2019-20': 'multi', '2019-22': 'vector', '2019-23': 'eigen',
  '2020-2': 'continuity', '2020-5': 'multi', '2020-6': 'proof', '2020-15': 'geometry', '2020-18': 'applications', '2020-19': 'double', '2020-20': 'proof', '2020-21': 'ode', '2020-22': 'quadratic',
  '2021-1': 'limit', '2021-3': 'derivative', '2021-4': 'extrema', '2021-6': 'multi', '2021-9': 'linear', '2021-11': 'improper', '2021-13': 'multi', '2021-14': 'double', '2021-15': 'ode', '2021-16': 'det', '2021-18': 'geometry', '2021-19': 'applications', '2021-20': 'ode', '2021-21': 'double',
  '2022-1': 'limit', '2022-3': 'extrema', '2022-12': 'derivative', '2022-13': 'integral', '2022-18': 'ode', '2022-19': 'double', '2022-20': 'multiExtrema', '2022-21': 'proof',
  '2023-3': 'limit', '2023-12': 'applications', '2023-15': 'integral', '2023-18': 'multiExtrema',
  '2024-1': 'continuity', '2024-4': 'limit', '2024-5': 'multi', '2024-7': 'improper', '2024-9': 'rank', '2024-10': 'eigen', '2024-11': 'geometry', '2024-14': 'derivative', '2024-15': 'applications', '2024-16': 'vector', '2024-18': 'ode', '2024-20': 'multi', '2024-21': 'proof',
  '2025-7': 'continuity', '2025-13': 'integral', '2025-15': 'ode', '2025-20': 'double', '2025-21': 'proof', '2025-22': 'quadratic',
  '2026-3': 'multi', '2026-4': 'applications', '2026-5': 'extrema', '2026-7': 'double', '2026-10': 'eigen', '2026-13': 'geometry', '2026-16': 'quadratic', '2026-18': 'integral', '2026-19': 'multiExtrema', '2026-20': 'applications', '2026-21': 'ode', '2026-22': 'vector',
};

export const mathTwoReviewNotes: Readonly<Record<string, string>> = {
  '2011-9': '幂指极限先取对数，注意展开阶数。',
  '2011-6': '先比较对数函数的正负和大小，再比较积分。',
  '2011-16': '参数方程二阶导数要再除一次 x'(t)。',
  '2011-19': '第二问：利用单调有界证明数列收敛。',
  '2011-20': '抽水做功与旋转体体积公式分开，注意实际提升高度。',
  '2012-18': '极坐标积分最后一层计算曾出错。',
  '2014-12': '极坐标切线先化为参数方程，不能把 y/x 当斜率。',
  '2014-17': '利用积分域对称与交换 x、y 后相加。',
  '2014-18': '二阶链式法则漏项，微分方程未解完。',
  '2014-21': '绕 y=-1 旋转时注意旋转半径。',
  '2017-19': '第二问先对 f 使用罗尔定理，再构造 ff'。',
  '2019-10': '切线截距计算漏写 π。',
  '2019-15': '极值结论漏写极大值。',
  '2019-19': '绝对面积分段后用等比数列求和。',
  '2019-20': '二阶乘积求导时，交叉项系数不能漏掉 2。',
  '2019-22': '重点复盘：向量组等价与线性表示（具体失分待核对）。',
  '2019-23': '重点复盘：矩阵相似与求可逆变换矩阵（具体失分待核对）。',
  '2020-15': '斜渐近线斜率与截距分别求，泰勒展开保留下一阶。',
  '2020-19': '二重积分的最后数值计算曾出错。',
  '2021-18': '分段判断凹凸性，分别检查两端斜渐近线。',
  '2021-19': '弧长与旋转曲面面积公式区别。',
  '2021-20': '一阶线性微分方程还原时漏常数项。',
  '2022-19': '画出边界后重新核对所选积分区域。',
  '2022-20': '第二问换元后要还原到原变量。',
  '2023-3': '递推数列极限与无穷小阶数。',
  '2023-12': '弧长计算先明确函数定义域和积分区间。',
  '2023-15': '定积分区间可加性与平移。',
  '2023-18': '驻点按奇偶分组，分别判断极值。',
  '2025-20': '两圆交域利用对称性，检查最终数值。',
  '2025-21': '充分必要条件的证明不能漏掉一个方向。',
  '2026-20': '旋转体体积漏掉线段 OM 下方的圆锥。',
  '2026-21': '先降阶，再用倒数换元并还原原变量。',
};

export function getMathTwoReviewTopic(year: number, question: number): MathTwoReviewTopic {
  const key = year + '-' + question;
  const code = topicAssignments[key];
  if (code) return topicLabels[code];
  if (!Number.isInteger(question) || question < 1 || year < 2009 || year > 2026) {
    return { subject: '待分类', topic: '待分类' };
  }
  const linear = year >= 2021 ? [9, 10, 16, 22] : [7, 8, 14, 22, 23];
  if (question > (year >= 2021 ? 22 : 23)) return { subject: '待分类', topic: '待分类' };
  return { subject: linear.includes(question) ? '线性代数' : '高等数学', topic: '待分类' };
}
