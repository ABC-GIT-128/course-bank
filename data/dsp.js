/* 课程数据：数字信号处理
 * 2026 秋期末复习：选择填空 96 题（《数字信号处理测试题》）、大题 16 题（《焚诀》各章及 PPT 作业）、
 * 核心知识点 26 条（《数字信号处理核心知识点复习提纲》）。公式为可读文本，出处见每题 ref。
 */
window.OC = {
  "course": {
    "id": "dsp",
    "title": "数字信号处理",
    "subtitle": "期末复习 · 选择填空 / 大题 / 核心知识点",
    "college": "专业基础课",
    "teacher": "",
    "terms": [
      "2026-autumn"
    ],
    "termLabels": {
      "2026-autumn": "2026 秋"
    },
    "updatedAt": "2026-12-19",
    "license": "仅限课程学习使用，请勿外传",
    "chapterNames": {
      "1": "选择填空",
      "2": "大题",
      "3": "核心知识点"
    },
    "keywords": [
      "数字信号处理",
      "DSP",
      "DTFT",
      "Z变换",
      "卷积",
      "圆周卷积",
      "采样定理",
      "FFT",
      "FIR",
      "IIR",
      "巴特沃斯",
      "窗函数",
      "期末复习"
    ],
    "sources": [
      {
        "id": "dsp-test",
        "kind": "doc",
        "format": "word",
        "name": "数字信号处理测试题",
        "year": "2026-autumn"
      },
      {
        "id": "dsp-big",
        "kind": "doc",
        "format": "word",
        "name": "焚诀 各章及PPT作业习题",
        "year": "2026-autumn"
      },
      {
        "id": "dsp-kp",
        "kind": "doc",
        "format": "word",
        "name": "数字信号处理核心知识点复习提纲",
        "year": "2026-autumn"
      }
    ],
    "files": [
      {
        "name": "数字信号处理测试题.docx",
        "path": "files/dsp/数字信号处理测试题.docx",
        "size": 31802,
        "kind": "docx",
        "addedAt": "2026-12-19",
        "note": "五套章测：选择 50 + 填空 46，附参考答案"
      },
      {
        "name": "数字信号处理核心知识点复习提纲.docx",
        "path": "files/dsp/数字信号处理核心知识点复习提纲.docx",
        "size": 270743,
        "kind": "docx",
        "addedAt": "2026-12-19",
        "note": "26 条核心知识点 + 系统结构流图"
      },
      {
        "name": "焚诀-各章及PPT作业习题.docx",
        "path": "files/dsp/焚诀-各章及PPT作业习题.docx",
        "size": 177901,
        "kind": "docx",
        "addedAt": "2026-12-19",
        "note": "各章典型例题与 PPT 作业解答"
      },
      {
        "name": "I 类 FIR 系统结构.png",
        "path": "files/dsp/system-I-FIR.png",
        "size": 69267,
        "kind": "file",
        "addedAt": "2026-12-19",
        "note": "线性相位 FIR 流图（偶对称、奇数长度）"
      },
      {
        "name": "II 类 FIR 系统结构.png",
        "path": "files/dsp/system-II-FIR.png",
        "size": 38814,
        "kind": "file",
        "addedAt": "2026-12-19",
        "note": "线性相位 FIR 流图（偶对称、偶数长度）"
      },
      {
        "name": "III 类 FIR 系统结构.png",
        "path": "files/dsp/system-III-FIR.png",
        "size": 41785,
        "kind": "file",
        "addedAt": "2026-12-19",
        "note": "线性相位 FIR 流图（奇对称、奇数长度）"
      },
      {
        "name": "IV 类 FIR 系统结构.png",
        "path": "files/dsp/system-IV-FIR.png",
        "size": 40700,
        "kind": "file",
        "addedAt": "2026-12-19",
        "note": "线性相位 FIR 流图（奇对称、偶数长度）"
      },
      {
        "name": "基本二阶节转置.png",
        "path": "files/dsp/biquad-transpose.png",
        "size": 36039,
        "kind": "file",
        "addedAt": "2026-12-19",
        "note": "基本二阶节原型与转置后流图"
      }
    ]
  },
  "questions": [
    {
      "id": "dsp-c01",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统 y[n]=2x[n] 的线性性与时不变性分别为（ ）",
      "opts": [
        "线性、时不变",
        "线性、时变",
        "非线性、时不变",
        "非线性、时变"
      ],
      "ans": 0,
      "exp": "<p>输出是输入的常数倍，满足齐次性与叠加性，是线性系统；系统参数不随时间变化，输入延迟 n<sub>0</sub> 时输出同样延迟 n<sub>0</sub>，是时不变系统。因此选 A。</p>",
      "ref": "第二章 选择题 第1题"
    },
    {
      "id": "dsp-c02",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统 y[n]=x[n]+b（b 为非零常数），该系统是（ ）",
      "opts": [
        "线性系统",
        "非线性系统",
        "时变系统",
        "非因果系统"
      ],
      "ans": 1,
      "exp": "<p>因为常数 b≠0，叠加性不成立：T[x<sub>1</sub>]+T[x<sub>2</sub>]=ax<sub>1</sub>+ax<sub>2</sub>+2b，而 T[x<sub>1</sub>+x<sub>2</sub>]=ax<sub>1</sub>+ax<sub>2</sub>+b，两者不等；零输入时输出也不为零，故为非线性系统，选 B。</p>",
      "ref": "第二章 选择题 第2题"
    },
    {
      "id": "dsp-c03",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统 y[n]=x[6n] 的时变性判断，下列正确的是（ ）",
      "opts": [
        "时不变",
        "时变",
        "非线性",
        "非因果"
      ],
      "ans": 1,
      "exp": "<p>令输入 x<sub>1</sub>(n)=x(n-n<sub>0</sub>)，则 T[x<sub>1</sub>(n)]=x(6n-n<sub>0</sub>)，而 y(n-n<sub>0</sub>)=x[6(n-n<sub>0</sub>)]=x(6n-6n<sub>0</sub>)，两者不相等，说明系统是时变的（抽取/压缩运算一般都有时变性），选 B。</p>",
      "ref": "第二章 选择题 第3题"
    },
    {
      "id": "dsp-c04",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统 y[n]=n⋅x[n] 是（ ）",
      "opts": [
        "时不变系统",
        "时变系统",
        "非线性系统",
        "稳定系统"
      ],
      "ans": 1,
      "exp": "<p>系统含变系数 n：T[x(n-n<sub>0</sub>)]=n·x(n-n<sub>0</sub>)，而 y(n-n<sub>0</sub>)=(n-n<sub>0</sub>)x(n-n<sub>0</sub>)，二者不等，故为时变系统，选 B。它仍是线性系统。</p>",
      "ref": "第二章 选择题 第4题"
    },
    {
      "id": "dsp-c05",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "离散正弦信号 x[n]=2cos(3πn)，其周期为（ ）",
      "opts": [
        "2",
        "3",
        "2/3",
        "6"
      ],
      "ans": 0,
      "exp": "<p>离散正弦序列 x(n)=2cos(3πn) 的周期要求 N 为正整数且 3πN=2πm，即 N=2m/3，取最小 m=3 得 N=2。验证：cos(3π(n+2))=cos(3πn+6π)=cos(3πn)。选 A。</p>",
      "ref": "第二章 选择题 第5题"
    },
    {
      "id": "dsp-c06",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "离散时间系统因果性的时域充要条件是（ ）",
      "opts": [
        "h[n]=0 (n<0)",
        "h[n]=0 (n>0)",
        "∑<sub>n=-∞</sub><sup>∞</sup> |h[n]|<∞",
        "h[n] 为有限长序列"
      ],
      "ans": 0,
      "exp": "<p>因果系统的时域充要条件：单位冲激响应 h(n)=0（n&lt;0），即输出只与当前及过去的输入有关。选 A。</p>",
      "ref": "第二章 选择题 第6题"
    },
    {
      "id": "dsp-c07",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "离散时间系统稳定性的时域充要条件是（ ）",
      "opts": [
        "h[n]=0 (n<0)",
        "∑<sub>n=-∞</sub><sup>∞</sup> |h[n]|<∞",
        "h[n] 为有限长序列",
        "h[n] 有界"
      ],
      "ans": 1,
      "exp": "<p>稳定（BIBO）系统的时域充要条件：单位冲激响应绝对可和，即 ∑|h(n)|&lt;∞。选 B。注意「h(n) 有界」只是必要条件，不是充要条件。</p>",
      "ref": "第二章 选择题 第7题"
    },
    {
      "id": "dsp-c08",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知 x[n]={1,2,1,1}、h[n]={1,-1}（均从 n=0 开始），线性卷积 y[n]=x[n]*h[n] 的值 y[0] 为（ ）",
      "opts": [
        "1",
        "-1",
        "2",
        "0"
      ],
      "ans": 0,
      "exp": "<p>y(0)=∑x(k)h(0-k)，因两序列均从 n=0 开始且非负下标，只有 k=0 一项：y(0)=x(0)h(0)=1×1=1。选 A。</p>",
      "ref": "第二章 选择题 第8题"
    },
    {
      "id": "dsp-c09",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "卷积运算满足的运算律不包括（ ）",
      "opts": [
        "交换律",
        "结合律",
        "分配律",
        "消去律"
      ],
      "ans": 3,
      "exp": "<p>线性卷积满足交换律、结合律、分配律；卷积没有一般意义下的消去律（x*h<sub>1</sub>=x*h<sub>2</sub> 不能推出 h<sub>1</sub>=h<sub>2</sub>）。选 D。</p>",
      "ref": "第二章 选择题 第9题"
    },
    {
      "id": "dsp-c10",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统 y[n]=x[n]-x[n-1] 是（ ）",
      "opts": [
        "线性时不变因果系统",
        "非线性系统",
        "时变系统",
        "非因果系统"
      ],
      "ans": 0,
      "exp": "<p>y(n)=x(n)-x(n-1)：是输入的线性组合（线性）；系数不随 n 变（时不变）；只用到当前和过去输入（因果）。所以是线性时不变因果系统，选 A。</p>",
      "ref": "第二章 选择题 第10题"
    },
    {
      "id": "dsp-f01",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "离散线性时不变系统的输出 y[n] 与输入 x[n]、单位冲激响应 h[n] 的关系是 y[n]= ＿＿＿。",
      "blanks": [
        [
          "x[n]*h[n]",
          "x[n]＊h[n]",
          "x[n]卷积h[n]"
        ]
      ],
      "exp": "<p>线性时不变系统的输出等于输入与单位冲激响应的线性卷积：y(n)=x(n)*h(n)。</p>",
      "ref": "第二章 填空题 第1题"
    },
    {
      "id": "dsp-f02",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "系统 y[n]=x<sup>2</sup>[n] 是＿＿＿系统（填“线性/非线性”）。",
      "blanks": [
        [
          "非线性"
        ]
      ],
      "exp": "<p>y(n)=x<sup>2</sup>(n) 含平方运算，T[ax]=a<sup>2</sup>x<sup>2</sup>≠aT[x]，不满足齐次性，故为非线性系统。</p>",
      "ref": "第二章 填空题 第2题"
    },
    {
      "id": "dsp-f03",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "系统 y[n]=x[5n] 是＿＿＿系统（填“时不变/时变”）。",
      "blanks": [
        [
          "时变"
        ]
      ],
      "exp": "<p>y(n)=x(5n) 是时域压缩（抽取），T[x(n-n<sub>0</sub>)]=x(5n-n<sub>0</sub>)≠y(n-n<sub>0</sub>)=x(5n-5n<sub>0</sub>)，故为时变系统。</p>",
      "ref": "第二章 填空题 第3题"
    },
    {
      "id": "dsp-f04",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "离散正弦信号 x[n]=Acos(ω<sub>0</sub>n+φ)，当 2π/(ω<sub>0</sub>) 为＿＿＿时，该信号为周期信号。",
      "blanks": [
        [
          "有理数"
        ]
      ],
      "exp": "<p>离散余弦 x(n)=Acos(ω<sub>0</sub>n+φ) 为周期序列的条件是 ω<sub>0</sub>/(2π) 为有理数（即 2π/ω<sub>0</sub> 为有理数）。</p>",
      "ref": "第二章 填空题 第4题"
    },
    {
      "id": "dsp-f05",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "因果系统的单位冲激响应满足 h[n]=0（＿＿＿）。",
      "blanks": [
        [
          "n<0",
          "n＜0",
          "n<0时",
          "n<0时h[n]=0"
        ]
      ],
      "exp": "<p>因果系统的单位冲激响应在 n&lt;0 时恒为零：h(n)=0（n&lt;0）。</p>",
      "ref": "第二章 填空题 第5题"
    },
    {
      "id": "dsp-f06",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "稳定系统的单位冲激响应满足 ∑<sub>n=-∞</sub><sup>∞</sup> |h[n]| ＿＿＿。",
      "blanks": [
        [
          "<∞",
          "＜∞",
          "小于∞",
          "∞"
        ]
      ],
      "exp": "<p>稳定系统充要条件：∑|h(n)|&lt;∞，即 h(n) 绝对可和。</p>",
      "ref": "第二章 填空题 第6题"
    },
    {
      "id": "dsp-f07",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "序列 x[n]={1,2,1,1} 与 h[n]={1,-1}（均从 n=0 开始）的线性卷积结果 y[0]= ＿＿＿。",
      "blanks": [
        [
          "1"
        ]
      ],
      "exp": "<p>两序列从 n=0 开始，y(0)=x(0)h(0)=1×1=1。</p>",
      "ref": "第二章 填空题 第7题"
    },
    {
      "id": "dsp-f08",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "离散时间卷积的计算步骤依次为：翻折、＿＿＿、相乘、求和。",
      "blanks": [
        [
          "移位"
        ]
      ],
      "exp": "<p>离散卷积四步：翻折（h(k)→h(-k)）、移位、相乘、求和。</p>",
      "ref": "第二章 填空题 第8题"
    },
    {
      "id": "dsp-f09",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "系统 y[n]=3x[n]+6（b≠0 为常数）是＿＿＿系统（填“线性/非线性”）。",
      "blanks": [
        [
          "非线性"
        ]
      ],
      "exp": "<p>y(n)=3x(n)+6 含非零常数 6，零输入时输出不为零，不满足线性，是非线性系统。</p>",
      "ref": "第二章 填空题 第9题"
    },
    {
      "id": "dsp-f10",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "若系统的输出 y[n] 仅与当前及过去的输入有关，则称该系统为＿＿＿系统。",
      "blanks": [
        [
          "因果"
        ]
      ],
      "exp": "<p>输出只取决于当前及过去输入（不依赖未来输入）的系统称为因果系统。</p>",
      "ref": "第二章 填空题 第10题"
    },
    {
      "id": "dsp-c11",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "离散时间傅里叶变换（DTFT）的正变换定义式为（ ）",
      "opts": [
        "X(e<sup>jω</sup>)=∑<sub>n=-∞</sub><sup>∞</sup> x[n]e<sup>jωn</sup>",
        "X(e<sup>jω</sup>)=∑<sub>n=-∞</sub><sup>∞</sup> x[n]e<sup>-jωn</sup>",
        "X(z)=∑<sub>n=-∞</sub><sup>∞</sup> x[n]z<sup>-n</sup>",
        "X(k)=∑<sub>n=0</sub><sup>N-1</sup> x[n]e<sup>-j(2π/N)kn</sup>"
      ],
      "ans": 1,
      "exp": "<p>DTFT 正变换定义：X(e<sup>jω</sup>)=∑<sub>n=-∞</sub><sup>∞</sup> x(n)e<sup>-jωn</sup>，指数为负号，选 B。A 指数符号错，C 是 Z 变换，D 是 DFT。</p>",
      "ref": "第三章 选择题 第1题"
    },
    {
      "id": "dsp-c12",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "序列 δ[n] 的 DTFT 为（ ）",
      "opts": [
        "2πδ(ω)",
        "e<sup>-jω</sup>",
        "1",
        "1/(1-e<sup>-jω</sup>)"
      ],
      "ans": 2,
      "exp": "<p>δ(n) 只在 n=0 处为 1，代入定义：X(e<sup>jω</sup>)=∑δ(n)e<sup>-jωn</sup>=e<sup>0</sup>=1。选 C。</p>",
      "ref": "第三章 选择题 第2题"
    },
    {
      "id": "dsp-c13",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "序列 a<sup>n</sup>u[n]（|a|<1）的 DTFT 为（ ）",
      "opts": [
        "1/(1+ae<sup>-jω</sup>)",
        "a/(1-ae<sup>-jω</sup>)",
        "1/(1-ae<sup>jω</sup>)",
        "1/(1-ae<sup>-jω</sup>)"
      ],
      "ans": 3,
      "exp": "<p>常用变换对：a<sup>n</sup>u(n) ↔ 1/(1-ae<sup>-jω</sup>)，|a|&lt;1（保证绝对可和）。选 D。</p>",
      "ref": "第三章 选择题 第3题"
    },
    {
      "id": "dsp-c14",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知 x[n] 的 DTFT 为 X(e<sup>jω</sup>)，则 x[n-n<sub>0</sub>] 的 DTFT 为（ ）",
      "opts": [
        "e<sup>jωn<sub>0</sub></sup>X(e<sup>jω</sup>)",
        "X(e<sup>j(ω-n<sub>0</sub>)</sup>)",
        "e<sup>-jωn<sub>0</sub></sup>X(e<sup>jω</sup>)",
        "X(e<sup>jω</sup>)"
      ],
      "ans": 2,
      "exp": "<p>时移性质：若 x(n)↔X(e<sup>jω</sup>)，则 x(n-n<sub>0</sub>)↔e<sup>-jωn<sub>0</sub></sup>X(e<sup>jω</sup>)。选 C。</p>",
      "ref": "第三章 选择题 第4题"
    },
    {
      "id": "dsp-c15",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知 x[n]={2,0,2,1,0,2}（-1≤n≤4），则其 DTFT 在 ω=0 处的值 X(e<sup>j0</sup>) 为（ ）",
      "opts": [
        "6",
        "7",
        "5",
        "8"
      ],
      "ans": 1,
      "exp": "<p>X(e<sup>jω</sup>)=∑x(n)e<sup>-jωn</sup>；令 ω=0 得 X(e<sup>j0</sup>)=∑x(n)=2+0+2+1+0+2=7。选 B。</p>",
      "ref": "第三章 选择题 第5题"
    },
    {
      "id": "dsp-c16",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "Z 变换定义 X(z)=∑<sub>n=-∞</sub><sup>∞</sup> x[n]z<sup>-n</sup>，其中 z 为（ ）",
      "opts": [
        "实变量",
        "角频率",
        "复变量 z=re<sup>jω</sup>",
        "纯虚变量"
      ],
      "ans": 2,
      "exp": "<p>Z 变换中的 z 是复变量：z=re<sup>jω</sup>。Z 变换把序列映射到 z 平面（复平面）上分析。选 C。</p>",
      "ref": "第三章 选择题 第6题"
    },
    {
      "id": "dsp-c17",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "因果序列 a<sup>n</sup>u[n] 的 Z 变换为 1/(1-az<sup>-1</sup>)，其收敛域为（ ）",
      "opts": [
        "|z|<|a|",
        "|z|>|a|",
        "0<|z|<∞",
        "|z|=|a|"
      ],
      "ans": 1,
      "exp": "<p>因果序列 a<sup>n</sup>u(n) 的 Z 变换为 1/(1-az<sup>-1</sup>)，收敛条件是 |az<sup>-1</sup>|&lt;1，即 |z|&gt;|a|。选 B。</p>",
      "ref": "第三章 选择题 第7题"
    },
    {
      "id": "dsp-c18",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "反因果序列 -a<sup>n</sup>u[-n-1] 的 Z 变换为 1/(1-az<sup>-1</sup>)，其收敛域为（ ）",
      "opts": [
        "|z|<|a|",
        "|z|>|a|",
        "0<|z|<∞",
        "|z|=|a|"
      ],
      "ans": 0,
      "exp": "<p>反因果序列 -a<sup>n</sup>u(-n-1) 的 Z 变换同样为 1/(1-az<sup>-1</sup>)，但收敛条件为 |az<sup>-1</sup>|&gt;1，即 |z|&lt;|a|。同一表达式因 ROC 不同对应不同序列。选 A。</p>",
      "ref": "第三章 选择题 第8题"
    },
    {
      "id": "dsp-c19",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知 x[n] 的 DTFT 为 X(e<sup>jω</sup>)，则频移性质下 x[n]e<sup>jω<sub>0</sub>n</sup> 的 DTFT 为（ ）",
      "opts": [
        "X(e<sup>j(ω+ω<sub>0</sub>)</sup>)",
        "X(e<sup>jω</sup>)e<sup>jω<sub>0</sub></sup>",
        "X(e<sup>j(ω-ω<sub>0</sub>)</sup>)",
        "X(e<sup>jω-ω<sub>0</sub></sup>)"
      ],
      "ans": 2,
      "exp": "<p>频移性质：x(n)e<sup>jω<sub>0</sub>n</sup> ↔ X(e<sup>j(ω-ω<sub>0</sub>)</sup>)，频谱沿频率轴右移 ω<sub>0</sub>。选 C。</p>",
      "ref": "第三章 选择题 第9题"
    },
    {
      "id": "dsp-c20",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知 X(z)=1/(1-5z<sup>-1</sup>)，|z|>|5|，则其逆 Z 变换 x[n] 为（ ）",
      "opts": [
        "-5<sup>n</sup>u[-n-1]",
        "5<sup>-n</sup>u[n]",
        "n5<sup>n</sup>u[n]",
        "5<sup>n</sup>u[n]"
      ],
      "ans": 3,
      "exp": "<p>X(z)=1/(1-5z<sup>-1</sup>)，|z|&gt;5 为因果（右边）序列，对应 5<sup>n</sup>u(n)。选 D。</p>",
      "ref": "第三章 选择题 第10题"
    },
    {
      "id": "dsp-f11",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "序列 δ[n] 的 Z 变换为＿＿＿。",
      "blanks": [
        [
          "1"
        ]
      ],
      "exp": "<p>δ(n) 的 Z 变换为 ∑δ(n)z<sup>-n</sup>=1。</p>",
      "ref": "第三章 填空题 第1题"
    },
    {
      "id": "dsp-f12",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "序列 9<sup>n</sup>u[n] 的 Z 变换为＿＿＿，收敛域为＿＿＿。",
      "blanks": [
        [
          "1/(1-9z^-1)",
          "1/(1-9z⁻¹)",
          "1/(1-9z^(-1))"
        ],
        [
          "|z|>9",
          "|z|>|9|",
          "|z|>9"
        ]
      ],
      "exp": "<p>9<sup>n</sup>u(n) 为因果序列，Z 变换为 1/(1-9z<sup>-1</sup>)，ROC 为 |z|&gt;9（或写 |z|&gt;|9|）。</p>",
      "ref": "第三章 填空题 第2题"
    },
    {
      "id": "dsp-f13",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "若 x[n] 的 DTFT 为 X(e<sup>jω</sup>)，则 x[n]e<sup>jω<sub>0</sub>n</sup> 的 DTFT 为＿＿＿（频移性质）。",
      "blanks": [
        [
          "X(e^j(ω-ω0))",
          "X(e^(j(ω-ω0)))",
          "X(e^j(ω-ω₀))",
          "X(e^j(w-w0))",
          "X(e^j(w-w₀))"
        ]
      ],
      "exp": "<p>频移性质：DTFT[x(n)e<sup>jω<sub>0</sub>n</sup>]=X(e<sup>j(ω-ω<sub>0</sub>)</sup>)。</p>",
      "ref": "第三章 填空题 第3题"
    },
    {
      "id": "dsp-f14",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "DTFT 存在的三个条件为：＿＿＿、＿＿＿、＿＿＿。",
      "blanks": [
        [
          "一致收敛"
        ],
        [
          "均方收敛"
        ],
        [
          "冲激函数表示",
          "冲激函数"
        ]
      ],
      "exp": "<p>DTFT 存在的三个条件：一致收敛、均方收敛、冲激函数表示（允许含冲激的广义 DTFT）。</p>",
      "ref": "第三章 填空题 第4题"
    },
    {
      "id": "dsp-f15",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "时域卷积性质：DTFT{x[n]*h[n]}= ＿＿＿。",
      "blanks": [
        [
          "X(e^jω)H(e^jω)",
          "X(e^jω)*H(e^jω)",
          "X(e^jω)H(e^jω)",
          "X(e^jω) · H(e^jω)"
        ]
      ],
      "exp": "<p>时域卷积对应频域相乘：DTFT[x(n)*h(n)]=X(e<sup>jω</sup>)H(e<sup>jω</sup>)。</p>",
      "ref": "第三章 填空题 第5题"
    },
    {
      "id": "dsp-f16",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "有限长序列的 Z 变换收敛域为＿＿＿（除可能的 z=0 或 z=∞）。",
      "blanks": [
        [
          "0<|z|<∞",
          "0<|z|<∞（整个z平面）",
          "0<|z|<∞(整个z平面)",
          "整个z平面"
        ]
      ],
      "exp": "<p>有限长序列的 ROC 为整个 z 平面（除可能不含 z=0 或 z=∞），即 0&lt;|z|&lt;∞。</p>",
      "ref": "第三章 填空题 第6题"
    },
    {
      "id": "dsp-c21",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "离散时间最小相位系统的定义为：因果稳定 LTI 系统，且其（ ）也因果稳定。",
      "opts": [
        "共轭系统",
        "逆系统",
        "转置系统",
        "延迟系统"
      ],
      "ans": 1,
      "exp": "<p>最小相位系统的定义：因果稳定的 LTI 系统，其逆系统也因果稳定。选 B。</p>",
      "ref": "第四章 选择题 第1题"
    },
    {
      "id": "dsp-c22",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "最小相位系统的等价条件是：极点全部位于单位圆内，且零点全部位于（ ）",
      "opts": [
        "单位圆外",
        "单位圆上",
        "单位圆内",
        "原点"
      ],
      "ans": 2,
      "exp": "<p>最小相位系统的极点、零点全部位于单位圆内（逆系统的极点就是原系统的零点，所以零点也必须在单位圆内）。选 C。</p>",
      "ref": "第四章 选择题 第2题"
    },
    {
      "id": "dsp-c23",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "因果稳定离散系统的极点必须全部位于（ ）",
      "opts": [
        "单位圆外",
        "单位圆上",
        "左半平面",
        "单位圆内"
      ],
      "ans": 3,
      "exp": "<p>因果稳定离散系统的极点必须全部位于单位圆内（|p<sub>k</sub>|&lt;1），否则系统不稳定。选 D。</p>",
      "ref": "第四章 选择题 第3题"
    },
    {
      "id": "dsp-c24",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "全通系统的频率响应幅度满足（ ）",
      "opts": [
        "随频率线性变化",
        "恒为常数",
        "随频率平方变化",
        "恒为零"
      ],
      "ans": 1,
      "exp": "<p>全通系统的幅频响应恒为常数：|H(e<sup>jω</sup>)|=K（K 为非零常数），它只改变相位。选 B。</p>",
      "ref": "第四章 选择题 第4题"
    },
    {
      "id": "dsp-c25",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "全通系统的零极点关系：若系统有一个零点 z=z<sub>0</sub>，则必存在一个极点 z=（ ）",
      "opts": [
        "z<sub>0</sub><sup>*</sup>",
        "-z<sub>0</sub>",
        "1/(z<sub>0</sub><sup>*</sup>)",
        "1/(z<sub>0</sub>)"
      ],
      "ans": 2,
      "exp": "<p>全通系统零点与极点成共轭倒数对：零点 z=z<sub>0</sub> 对应极点 z=1/z<sub>0</sub><sup>*</sup>。选 C。</p>",
      "ref": "第四章 选择题 第5题"
    },
    {
      "id": "dsp-c26",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "全通系统的极点与零点关于（ ）共轭对称分布。",
      "opts": [
        "虚轴",
        "单位圆",
        "实轴",
        "原点"
      ],
      "ans": 1,
      "exp": "<p>有理函数型全通系统的极点与零点关于单位圆共轭对称（镜像共轭），保证全频段幅度恒定。选 B。</p>",
      "ref": "第四章 选择题 第6题"
    },
    {
      "id": "dsp-c27",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "系统函数 H(z) 的收敛域包含单位圆，是系统（ ）的 Z 域条件。",
      "opts": [
        "因果",
        "线性",
        "稳定",
        "时不变"
      ],
      "ans": 2,
      "exp": "<p>系统函数 H(z) 的 ROC 包含单位圆是系统稳定的 Z 域充要条件（因果系统的 ROC 是某圆外区域，再包含单位圆即 |z|&gt;r&lt;1，所有极点在单位圆内）。选 C。</p>",
      "ref": "第四章 选择题 第7题"
    },
    {
      "id": "dsp-c28",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "由系统函数 H(z) 求频率响应 H(e<sup>jω</sup>) 的方法为（ ）",
      "opts": [
        "H(e<sup>jω</sup>)=H(z)|<sub>z=jω</sub>",
        "H(e<sup>jω</sup>)=H(z)|<sub>z=1</sub>",
        "H(e<sup>jω</sup>)=H(z)|<sub>z=e<sup>jω</sup></sub>",
        "H(e<sup>jω</sup>)=H(jω)"
      ],
      "ans": 2,
      "exp": "<p>频率响应是单位圆上的系统函数：H(e<sup>jω</sup>)=H(z)|<sub>z=e<sup>jω</sup></sub>（要求 ROC 包含单位圆）。选 C。</p>",
      "ref": "第四章 选择题 第8题"
    },
    {
      "id": "dsp-c29",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "任意因果稳定 LTI 系统的系统函数 H(z) 可分解为（ ）",
      "opts": [
        "两个全通系统的级联",
        "最小相位系统与全通系统的并联",
        "两个最小相位系统的级联",
        "最小相位系统与全通系统的级联"
      ],
      "ans": 3,
      "exp": "<p>任意因果稳定 LTI 系统的系统函数可分解为「最小相位系统 × 全通系统」的级联：H(z)=H<sub>min</sub>(z)H<sub>ap</sub>(z)。选 D。</p>",
      "ref": "第四章 选择题 第9题"
    },
    {
      "id": "dsp-c30",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "已知系统 H(z) 的零点为 z=2（位于单位圆外），则该系统是（ ）",
      "opts": [
        "最小相位系统",
        "全通系统",
        "稳定系统",
        "非最小相位系统"
      ],
      "ans": 3,
      "exp": "<p>最小相位系统要求零点全部在单位圆内；零点 z=2 在单位圆外，故为非最小相位系统。选 D。</p>",
      "ref": "第四章 选择题 第10题"
    },
    {
      "id": "dsp-f17",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "最小相位系统的零点和极点均位于＿＿＿内。",
      "blanks": [
        [
          "单位圆"
        ]
      ],
      "exp": "<p>最小相位系统的零点和极点全部位于单位圆内。</p>",
      "ref": "第四章 填空题 第1题"
    },
    {
      "id": "dsp-f18",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "全通系统的频率响应幅度 |H(e<sup>jω</sup>)|= ＿＿＿（K 为非零常数）。",
      "blanks": [
        [
          "K"
        ]
      ],
      "exp": "<p>全通系统幅频特性恒为常数 K：|H(e<sup>jω</sup>)|=K（K 为非零常数）。</p>",
      "ref": "第四章 填空题 第2题"
    },
    {
      "id": "dsp-f19",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "全通系统若有一零点 z=z<sub>0</sub>，则对应极点为 z= ＿＿＿。",
      "blanks": [
        [
          "1/z0*",
          "1/(z0*)",
          "1/z0^*",
          "1/z0*"
        ]
      ],
      "exp": "<p>全通系统零点 z<sub>0</sub> 与极点成共轭倒数对：对应极点 z=1/z<sub>0</sub><sup>*</sup>。</p>",
      "ref": "第四章 填空题 第3题"
    },
    {
      "id": "dsp-f20",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "因果稳定系统的系统函数 H(z) 的收敛域必须包含＿＿＿。",
      "blanks": [
        [
          "单位圆",
          "|z|=1",
          "单位圆（|z|=1）"
        ]
      ],
      "exp": "<p>因果稳定系统的 ROC 必须包含单位圆（|z|=1）。</p>",
      "ref": "第四章 填空题 第4题"
    },
    {
      "id": "dsp-f21",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "系统函数 H(z) 与单位冲激响应 h[n] 的关系为 H(z)= ＿＿＿。",
      "blanks": [
        [
          "∑h[n]z^-n",
          "Σh[n]z^-n",
          "∑h[n]z^(-n)",
          "Σh[n]z^(-n)",
          "∑h[n]z⁻ⁿ",
          "∑n=-∞∞h[n]z^-n",
          "∑h[n]z-n"
        ]
      ],
      "exp": "<p>系统函数是单位冲激响应的 Z 变换：H(z)=∑<sub>n=-∞</sub><sup>∞</sup> h(n)z<sup>-n</sup>。</p>",
      "ref": "第四章 填空题 第5题"
    },
    {
      "id": "dsp-f22",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "由系统函数求频率响应：H(e<sup>jω</sup>)= ＿＿＿（要求收敛域包含单位圆）。",
      "blanks": [
        [
          "H(z)|z=e^jω",
          "H(z)|z=e^(jω)",
          "H(z)|z=e^jω",
          "H(e^jω)",
          "H(z)|e^jω"
        ]
      ],
      "exp": "<p>频率响应是系统函数在单位圆上的取值：H(e<sup>jω</sup>)=H(z)|<sub>z=e<sup>jω</sup></sub>。</p>",
      "ref": "第四章 填空题 第6题"
    },
    {
      "id": "dsp-f23",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "相同幅频特性下，最小相位系统的相位延迟＿＿＿（填“最小/最大”）。",
      "blanks": [
        [
          "最小"
        ]
      ],
      "exp": "<p>相同幅频特性下，最小相位系统的相位延迟最小（这也是「最小相位」名称的来源）。</p>",
      "ref": "第四章 填空题 第7题"
    },
    {
      "id": "dsp-f24",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "有理函数型全通系统的极点与零点关于单位圆＿＿＿对称。",
      "blanks": [
        [
          "共轭"
        ]
      ],
      "exp": "<p>全通系统极点与零点关于单位圆共轭对称（共轭倒数）。</p>",
      "ref": "第四章 填空题 第8题"
    },
    {
      "id": "dsp-f25",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "已知因果稳定系统的零点为 z=b（|b|<1）、极点为 z=a（|a|<1），则该系统为＿＿＿系统（填“最小相位/全通”）。",
      "blanks": [
        [
          "最小相位"
        ]
      ],
      "exp": "<p>零极点都在单位圆内（|a|&lt;1、|b|&lt;1），系统及其逆系统均因果稳定，是最小相位系统。</p>",
      "ref": "第四章 填空题 第9题"
    },
    {
      "id": "dsp-f26",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "有理分式全通分解：H(z)=H<sub>min</sub>(z)⋅ ＿＿＿，其中 H<sub>min</sub>(z) 为最小相位系统，后一项为＿＿＿系统。",
      "blanks": [
        [
          "H_ap(z)",
          "Hap(z)",
          "Hap",
          "H_ap",
          "Hap(z)"
        ],
        [
          "全通"
        ]
      ],
      "exp": "<p>全通分解：H(z)=H<sub>min</sub>(z)·H<sub>ap</sub>(z)，其中后一项为全通系统。</p>",
      "ref": "第四章 填空题 第10题"
    },
    {
      "id": "dsp-c31",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "设 x[n] 长度为 L，h[n] 长度为 P，用圆周卷积实现线性卷积所需的最短长度 N 为（ ）",
      "opts": [
        "L+P",
        "L+P-1",
        "max(L,P)",
        "L×P"
      ],
      "ans": 1,
      "exp": "<p>长度为 L 和 P 的序列线性卷积长度为 L+P-1，用圆周卷积实现线性卷积时圆周长度至少 N≥L+P-1，否则发生时域混叠。选 B。</p>",
      "ref": "第六章与第八章 选择题 第1题"
    },
    {
      "id": "dsp-c32",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "圆周卷积结果与线性卷积完全相等（无混叠）的条件是圆周卷积长度 N 满足（ ）",
      "opts": [
        "N=L",
        "N≥L+P-1",
        "N=P",
        "N<L+P"
      ],
      "ans": 1,
      "exp": "<p>圆周卷积等于线性卷积（无混叠）的条件是圆周卷积长度 N≥L+P-1。选 B。</p>",
      "ref": "第六章与第八章 选择题 第2题"
    },
    {
      "id": "dsp-c33",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "重叠相加法计算线性卷积时，相邻输出段重叠相加的部分长度为（ ）",
      "opts": [
        "P",
        "L-1",
        "P-1（短序列长度减 1）",
        "L"
      ],
      "ans": 2,
      "exp": "<p>重叠相加法：每段与 h(n) 的线性卷积长度为 L+M-1（设段长 L、h 长 M），相邻输出段重叠 M-1 点，需相加。题目以 P 为短序列长度，重叠 P-1 点。选 C。</p>",
      "ref": "第六章与第八章 选择题 第3题"
    },
    {
      "id": "dsp-c34",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "设 x[n] 长度 L=100，h[n] 长度 P=3，用重叠相加法得到的输出 y[n] 总长度为（ ）",
      "opts": [
        "100",
        "102",
        "103",
        "101"
      ],
      "ans": 1,
      "exp": "<p>重叠相加法输出总长度等于线性卷积长度：L+P-1=100+3-1=102。选 B。</p>",
      "ref": "第六章与第八章 选择题 第4题"
    },
    {
      "id": "dsp-c35",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "重叠相加法主要适用于（ ）",
      "opts": [
        "短序列卷积",
        "频谱分析",
        "输入序列很长（或无限长）的情形",
        "无混叠圆周卷积"
      ],
      "ans": 2,
      "exp": "<p>重叠相加法把长输入分段，用短卷积（圆周卷积/FFT）逐段计算再重叠相加，适合输入序列很长或无限长、短序列 h(n) 长度不大的情形。选 C。</p>",
      "ref": "第六章与第八章 选择题 第5题"
    },
    {
      "id": "dsp-c36",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "窗函数法截断信号导致的频谱泄漏中，主瓣宽度决定（ ）",
      "opts": [
        "频谱泄漏程度",
        "频率分辨率",
        "旁瓣幅度",
        "采样频率"
      ],
      "ans": 1,
      "exp": "<p>信号截断引起频谱泄漏：主瓣宽度决定频率分辨率（越窄分辨率越高），旁瓣幅度决定泄漏程度。选 B。</p>",
      "ref": "第六章与第八章 选择题 第6题"
    },
    {
      "id": "dsp-c37",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "窗函数法截断信号导致的频谱泄漏中，旁瓣幅度决定（ ）",
      "opts": [
        "频率分辨率",
        "频谱泄漏程度",
        "主瓣宽度",
        "信号持续时间"
      ],
      "ans": 1,
      "exp": "<p>旁瓣幅度越大，频谱泄漏越严重；它决定泄漏程度，不决定分辨率。选 B。</p>",
      "ref": "第六章与第八章 选择题 第7题"
    },
    {
      "id": "dsp-c38",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "当窗长度增加时，主瓣宽度（ ），频率分辨率（ ）。",
      "opts": [
        "增大，降低",
        "减小，降低",
        "增大，提高",
        "减小，提高"
      ],
      "ans": 3,
      "exp": "<p>窗长度增加：主瓣宽度变窄（~1/N），频率分辨率提高，但旁瓣相对不变（窗型决定）。选 D。</p>",
      "ref": "第六章与第八章 选择题 第8题"
    },
    {
      "id": "dsp-c39",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "下列窗函数中主瓣最窄但旁瓣最高（泄漏最严重）的是（ ）",
      "opts": [
        "汉宁窗",
        "汉明窗",
        "矩形窗",
        "布莱克曼窗"
      ],
      "ans": 2,
      "exp": "<p>矩形窗主瓣最窄，但旁瓣最高（第一旁瓣约 -13 dB），频谱泄漏最严重；汉宁、汉明、布莱克曼窗旁瓣依次降低、主瓣依次变宽。选 C。</p>",
      "ref": "第六章与第八章 选择题 第9题"
    },
    {
      "id": "dsp-c40",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "从汉宁窗、汉明窗到布莱克曼窗，旁瓣幅度逐渐（ ），主瓣宽度逐渐（ ）。",
      "opts": [
        "升高，增宽",
        "降低，变窄",
        "升高，变窄",
        "降低，增宽"
      ],
      "ans": 3,
      "exp": "<p>从汉宁窗、汉明窗到布莱克曼窗，旁瓣衰减逐渐增大（旁瓣幅度降低），主瓣宽度逐渐增宽（分辨率下降）。选 D。</p>",
      "ref": "第六章与第八章 选择题 第10题"
    },
    {
      "id": "dsp-f27",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "设 x[n] 长度为 L，h[n] 长度为 P，用圆周卷积完成线性卷积时，圆周卷积长度须满足 N≥ ＿＿＿。",
      "blanks": [
        [
          "L+P-1"
        ]
      ],
      "exp": "<p>圆周卷积实现线性卷积的条件：N≥L+P-1（两序列长度为 L、P）。</p>",
      "ref": "第六章与第八章 填空题 第1题"
    },
    {
      "id": "dsp-f28",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "圆周卷积实现线性卷积的步骤为：先对 x[n]、h[n] 补零扩展至长度 N，再计算＿＿＿卷积。",
      "blanks": [
        [
          "圆周"
        ]
      ],
      "exp": "<p>补零到 N 点后计算 N 点圆周卷积，取前 L+P-1 点即为线性卷积。</p>",
      "ref": "第六章与第八章 填空题 第2题"
    },
    {
      "id": "dsp-f29",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "重叠相加法的核心思想是：分段卷积 + ＿＿＿。",
      "blanks": [
        [
          "重叠相加"
        ]
      ],
      "exp": "<p>重叠相加法思想：把长序列分段，各段与 h(n) 做卷积，再把相邻输出段重叠部分相加。</p>",
      "ref": "第六章与第八章 填空题 第3题"
    },
    {
      "id": "dsp-f30",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "重叠相加法中，相邻输出段重叠的部分长度为＿＿＿个点。",
      "blanks": [
        [
          "P-1",
          "P−1"
        ]
      ],
      "exp": "<p>段长 L、h 长 P 时，相邻输出段重叠 P-1 点。</p>",
      "ref": "第六章与第八章 填空题 第4题"
    },
    {
      "id": "dsp-f31",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "设 x[n] 长度 L=100，h[n] 长度 P=3，用重叠相加法得到的输出下标范围为＿＿＿。",
      "blanks": [
        [
          "0~101",
          "0～101",
          "0∼101",
          "0-101",
          "0到101",
          "0-101（共102点）",
          "0~101(共102点)",
          "0~101（共102点）"
        ]
      ],
      "exp": "<p>L=100、P=3 时输出长度 102，下标从 0 到 101。</p>",
      "ref": "第六章与第八章 填空题 第5题"
    },
    {
      "id": "dsp-f32",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "信号截断会导致频谱泄漏，表现为频谱的＿＿＿和＿＿＿。",
      "blanks": [
        [
          "主瓣"
        ],
        [
          "旁瓣"
        ]
      ],
      "exp": "<p>截断产生频谱泄漏，频谱由主瓣和旁瓣组成；主瓣宽度决定分辨率，旁瓣幅度决定泄漏程度。</p>",
      "ref": "第六章与第八章 填空题 第6题"
    },
    {
      "id": "dsp-f33",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "主瓣宽度越窄，频率分辨率越＿＿＿（填“高/低”）。",
      "blanks": [
        [
          "高"
        ]
      ],
      "exp": "<p>主瓣越窄，频率分辨率越高（能分辨的两个频率越接近）。</p>",
      "ref": "第六章与第八章 填空题 第7题"
    },
    {
      "id": "dsp-f34",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "旁瓣幅度越＿＿＿，频谱泄漏越小。",
      "blanks": [
        [
          "低"
        ]
      ],
      "exp": "<p>旁瓣越低，泄漏越小。</p>",
      "ref": "第六章与第八章 填空题 第8题"
    },
    {
      "id": "dsp-f35",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "窗长度越长，主瓣宽度越＿＿＿，频率分辨率越＿＿＿。",
      "blanks": [
        [
          "窄"
        ],
        [
          "高"
        ]
      ],
      "exp": "<p>窗长越长，主瓣越窄，频率分辨率越高；这是用更长数据换更高频率分辨率。</p>",
      "ref": "第六章与第八章 填空题 第9题"
    },
    {
      "id": "dsp-f36",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "用 DFT 分析连续信号频谱时，频率分辨率 Δf 与信号持续时间 T<sub>p</sub> 的关系为 T<sub>p</sub>≥ ＿＿＿。",
      "blanks": [
        [
          "1/Δf",
          "1/∆f",
          "1/△f",
          "1/Δf"
        ]
      ],
      "exp": "<p>DFT 频率分辨率 Δf=1/T<sub>p</sub>，故 T<sub>p</sub>≥1/Δf。</p>",
      "ref": "第六章与第八章 填空题 第10题"
    },
    {
      "id": "dsp-c41",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "FIR 滤波器的单位冲激响应是（ ）",
      "opts": [
        "无限长的",
        "有限长的",
        "恒为零的",
        "无界的"
      ],
      "ans": 1,
      "exp": "<p>FIR（有限长单位冲激响应）滤波器的 h(n) 为有限长序列（非递归结构）。选 B。</p>",
      "ref": "第九章 选择题 第1题"
    },
    {
      "id": "dsp-c42",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "IIR 滤波器的单位冲激响应是（ ）",
      "opts": [
        "有限长的",
        "恒为常数的",
        "无限长的",
        "有界的"
      ],
      "ans": 2,
      "exp": "<p>IIR（无限长单位冲激响应）滤波器的 h(n) 为无限长序列（含反馈/递归结构）。选 C。</p>",
      "ref": "第九章 选择题 第2题"
    },
    {
      "id": "dsp-c43",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "关于因果 FIR 滤波器的稳定性，下列说法正确的是（ ）",
      "opts": [
        "必不稳定",
        "仅在极点在单位圆内时稳定",
        "无法判断",
        "必稳定"
      ],
      "ans": 3,
      "exp": "<p>因果 FIR 滤波器 h(n) 有限长，必然绝对可和（∑|h(n)|&lt;∞），所以一定稳定。选 D。</p>",
      "ref": "第九章 选择题 第3题"
    },
    {
      "id": "dsp-c44",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "IIR 滤波器的系统函数写成有理分式，含分母与分子，故其（ ）",
      "opts": [
        "只有零点",
        "只有极点",
        "有零点和极点",
        "既无零点也无极点"
      ],
      "ans": 2,
      "exp": "<p>IIR 系统函数是有理分式（分子分母都有 z<sup>-1</sup> 多项式），因此同时有零点和极点。选 C。</p>",
      "ref": "第九章 选择题 第4题"
    },
    {
      "id": "dsp-c45",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "FIR 滤波器的系统函数无分母（除 z=0 极点外），故其（ ）",
      "opts": [
        "只有极点",
        "有零点和极点",
        "无零点",
        "只有零点，极点仅在 z=0"
      ],
      "ans": 3,
      "exp": "<p>FIR 滤波器 H(z)=∑h(n)z<sup>-n</sup>，没有分母多项式，只有零点；把 z<sup>-N</sup> 提出后极点仅位于 z=0。选 D。</p>",
      "ref": "第九章 选择题 第5题"
    },
    {
      "id": "dsp-c46",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "冲激响应不变法的主要缺点是（ ）",
      "opts": [
        "计算量过大",
        "只适用于低通/带通滤波器，高通/带阻易发生频谱混叠",
        "相位非线性",
        "时域特性差"
      ],
      "ans": 1,
      "exp": "<p>冲激响应不变法的缺点：模拟频谱周期延拓，只在低通/带通滤波器上混叠小；高通/带阻信号在高频段易发生严重频谱混叠。选 B。</p>",
      "ref": "第九章 选择题 第6题"
    },
    {
      "id": "dsp-c47",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "双线性变换法中，模拟频率 Ω 与数字频率 ω 的关系为（ ）",
      "opts": [
        "Ω=ω/(T<sub>s</sub>)",
        "Ω=ωT<sub>s</sub>",
        "Ω=(2/T<sub>s</sub>)·tan(ω/2)",
        "Ω=2ω/(T<sub>s</sub>)"
      ],
      "ans": 2,
      "exp": "<p>双线性变换法：Ω=(2/T<sub>s</sub>)tan(ω/2)，或 s=(2/T<sub>s</sub>)(1-z<sup>-1</sup>)/(1+z<sup>-1</sup>)。选 C。</p>",
      "ref": "第九章 选择题 第7题"
    },
    {
      "id": "dsp-c48",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "冲激响应不变法中，模拟频率 Ω 与数字频率 ω 的关系为（ ）",
      "opts": [
        "Ω=(2/T<sub>s</sub>)·tan(ω/2)",
        "ω=Ω/(T<sub>s</sub>)",
        "ω=2ΩT<sub>s</sub>",
        "ω=ΩT<sub>s</sub>（线性关系）"
      ],
      "ans": 3,
      "exp": "<p>冲激响应不变法：采样周期 T<sub>s</sub>，数字频率与模拟频率线性关系 ω=ΩT<sub>s</sub>。选 D。</p>",
      "ref": "第九章 选择题 第8题"
    },
    {
      "id": "dsp-c49",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "巴特沃斯滤波器的幅频特性为（ ）",
      "opts": [
        "通带有波纹",
        "阻带有波纹",
        "通带阻带均有波纹",
        "通带与阻带均单调、无波纹"
      ],
      "ans": 3,
      "exp": "<p>巴特沃斯滤波器幅频特性单调下降，通带和阻带都无波纹；切比雪夫/椭圆滤波器有波纹。选 D。</p>",
      "ref": "第九章 选择题 第9题"
    },
    {
      "id": "dsp-c50",
      "doc": "dsp-test",
      "type": "choice",
      "ch": 1,
      "q": "窗函数法设计 FIR 滤波器的核心思想是（ ）",
      "opts": [
        "对模拟滤波器冲激响应采样",
        "双线性变换",
        "用窗函数截断理想滤波器的无限长冲激响应",
        "最小二乘拟合"
      ],
      "ans": 2,
      "exp": "<p>窗函数法设计 FIR 的核心：理想滤波器 h<sub>d</sub>(n) 无限长且非因果，用有限长窗函数 w(n) 截断并移位，得到有限长线性相位 h(n)。选 C。</p>",
      "ref": "第九章 选择题 第10题"
    },
    {
      "id": "dsp-f37",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "FIR 滤波器的单位冲激响应 h[n] 是＿＿＿长的；IIR 滤波器的 h[n] 是＿＿＿长的。",
      "blanks": [
        [
          "有限"
        ],
        [
          "无限"
        ]
      ],
      "exp": "<p>FIR 的 h(n) 有限长；IIR 的 h(n) 无限长。</p>",
      "ref": "第九章 填空题 第1题"
    },
    {
      "id": "dsp-f38",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "FIR 滤波器无反馈回路（非递归），其系统函数只有＿＿＿（除 z=0 极点）。",
      "blanks": [
        [
          "零点"
        ]
      ],
      "exp": "<p>FIR 无反馈（非递归），H(z) 只有零点；极点仅可能在 z=0（由 z<sup>-N</sup> 项产生）。</p>",
      "ref": "第九章 填空题 第2题"
    },
    {
      "id": "dsp-f39",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "IIR 滤波器有反馈回路（递归），其系统函数同时含有＿＿＿和＿＿＿。",
      "blanks": [
        [
          "零点"
        ],
        [
          "极点"
        ]
      ],
      "exp": "<p>IIR 有反馈（递归），H(z) 是有理分式，同时含零点和极点。</p>",
      "ref": "第九章 填空题 第3题"
    },
    {
      "id": "dsp-f40",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "冲激响应不变法的核心思想：将模拟滤波器冲激响应 h<sub>a</sub>(t) 采样，得 h[n]= ＿＿＿。",
      "blanks": [
        [
          "ha(nTs)",
          "h_a(nTs)",
          "ha(nT_s)",
          "h_a(nT_s)",
          "hₐ(nTs)"
        ]
      ],
      "exp": "<p>冲激响应不变法：h(n)=h<sub>a</sub>(nT<sub>s</sub>)，即对模拟冲激响应以 T<sub>s</sub> 采样。</p>",
      "ref": "第九章 填空题 第4题"
    },
    {
      "id": "dsp-f41",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "双线性变换法的映射关系 s= ＿＿＿。",
      "blanks": [
        [
          "2/Ts(1-z^-1)/(1+z^-1)",
          "2/(Ts)(1-z^-1)/(1+z^-1)",
          "(2/Ts)(1-z^-1)/(1+z^-1)",
          "2/Ts*(1-z^-1)/(1+z^-1)",
          "2/Ts·(1-z^-1)/(1+z^-1)",
          "2/Ts(1-z⁻¹)/(1+z⁻¹)"
        ]
      ],
      "exp": "<p>双线性变换映射：s=(2/T<sub>s</sub>)(1-z<sup>-1</sup>)/(1+z<sup>-1</sup>)，或 z=(1+(T<sub>s</sub>/2)s)/(1-(T<sub>s</sub>/2)s)。</p>",
      "ref": "第九章 填空题 第5题"
    },
    {
      "id": "dsp-f42",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "双线性变换法的主要优点是避免＿＿＿混叠。",
      "blanks": [
        [
          "频率"
        ]
      ],
      "exp": "<p>双线性变换把 s 平面整条 jΩ 轴一对一映射到单位圆，避免频率混叠。</p>",
      "ref": "第九章 填空题 第6题"
    },
    {
      "id": "dsp-f43",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "巴特沃斯低通滤波器的幅度平方函数 |H(jΩ)|<sup>2</sup>= ＿＿＿。",
      "blanks": [
        [
          "1/(1+(Ω/Ωc)^2N)",
          "1/(1+(Ω/Ωc)^(2N))",
          "1/(1+(Ω/Ωc)^{2N})",
          "1/[1+(Ω/Ωc)^2N]",
          "1/(1+(Ω/Ω_c)^2N)"
        ]
      ],
      "exp": "<p>巴特沃斯低通幅度平方函数：|H(jΩ)|<sup>2</sup>=1/[1+(Ω/Ω<sub>c</sub>)<sup>2N</sup>]。</p>",
      "ref": "第九章 填空题 第7题"
    },
    {
      "id": "dsp-f44",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "窗函数法设计 FIR 滤波器：h[n]=h<sub>d</sub>[n]⋅ ＿＿＿，其中 h<sub>d</sub>[n] 为理想滤波器的冲激响应。",
      "blanks": [
        [
          "w[n]",
          "w[n]（窗函数）",
          "w[n](窗函数)",
          "窗函数w[n]",
          "w(n)"
        ]
      ],
      "exp": "<p>窗函数法：h(n)=h<sub>d</sub>(n)·w(n)，w(n) 为窗函数（如矩形窗、汉宁窗）。</p>",
      "ref": "第九章 填空题 第8题"
    },
    {
      "id": "dsp-f45",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "若要求 FIR 滤波器阻带衰减不小于 40 dB，可选择＿＿＿窗（可达 44 dB）。",
      "blanks": [
        [
          "汉宁",
          "汉宁窗",
          "hanning",
          "hanning窗"
        ]
      ],
      "exp": "<p>汉宁窗阻带衰减约 44 dB，满足 ≥40 dB 要求（矩形窗约 21 dB、汉明窗约 53 dB 但过渡带宽不同）。</p>",
      "ref": "第九章 填空题 第9题"
    },
    {
      "id": "dsp-f46",
      "doc": "dsp-test",
      "type": "fill",
      "ch": 1,
      "q": "FIR 滤波器可设计为严格线性相位，其冲激响应满足对称条件 h[n]= ＿＿＿ 或 h[n]=-h[M-n]。",
      "blanks": [
        [
          "h[M-n]",
          "h[M−n]"
        ]
      ],
      "exp": "<p>FIR 线性相位条件：h(n)=h(M-n)（偶对称）或 h(n)=-h(M-n)（奇对称）。</p>",
      "ref": "第九章 填空题 第10题"
    },
    {
      "id": "dsp-b01",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第二章 习题 2.5(2)(4)",
      "q": "判断下列离散序列是否为周期序列；若是，求其基波周期：<br>（1）x<sub>1</sub>(n)=sin(πn/5)/(πn)；<br>（2）x<sub>2</sub>(n)=10cos((13π/17)n+5π/8)。",
      "ansText": "（1）非周期序列。x<sub>1</sub>(n) 的分母 πn 随 n 变化，包络按 1/n 衰减，不存在正整数 N 使 x<sub>1</sub>(n+N)=x<sub>1</sub>(n)，故不是周期序列。<br>（2）周期序列，基波周期 N=34。余弦序列的角频率 ω<sub>0</sub>=13π/17。离散正弦/余弦序列为周期序列的条件是 ω<sub>0</sub>/(2π) 为有理数，即 2π/ω<sub>0</sub>=34/13=m/N。34 与 13 互质，取 m=13 得最小正整数 N=34。验证：x<sub>2</sub>(n+34)=10cos(13πn/17+26π+5π/8)=x<sub>2</sub>(n)。",
      "points": [
        "离散正弦周期判据：ω0/(2π) 为有理数",
        "2π/ω0=34/13 约分",
        "取 m=13 得 N=34",
        "（1）分母 πn 使序列非周期"
      ],
      "exp": "<p>离散序列的周期性与连续信号不同：ω<sub>0</sub> 必须满足 ω<sub>0</sub>/(2π) 为有理数否则非周期；求最小 N 时先把 2π/ω<sub>0</sub> 约成最简分数 m/N。</p><p>第（1）问容易只看分子 sin(πn/5) 的周期性，忽略分母 πn 不是周期因子，从而误判为周期序列。</p>"
    },
    {
      "id": "dsp-b02",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第二章 习题 2.6(6)、2.8(2)",
      "q": "判断下列系统是否为线性、时不变、因果、稳定系统，并说明理由：<br>（1）y(n)=T[x(n)]=a·x(n)+b（b 为非零常数）；<br>（2）y(n)=a·x(n+1)。",
      "ansText": "<b>（1）y(n)=a·x(n)+b（b≠0）：因果、稳定、时不变，但非线性。</b><br>因果：y(n) 只与当前输入 x(n) 有关；<br>稳定：若 |x(n)|≤M，则 |y(n)|≤|a|M+|b| 有界；<br>时不变：T[x(n-n<sub>0</sub>)]=a·x(n-n<sub>0</sub>)+b=y(n-n<sub>0</sub>)；<br>线性：T[x<sub>1</sub>]+T[x<sub>2</sub>]=a·x<sub>1</sub>+a·x<sub>2</sub>+2b，而 T[x<sub>1</sub>+x<sub>2</sub>]=a(x<sub>1</sub>+x<sub>2</sub>)+b，二者不等；且零输入时输出为 b≠0，不满足齐次性，因此是非线性系统。<br><br><b>（2）y(n)=a·x(n+1)：线性、时不变、稳定，但非因果。</b><br>线性：T[x<sub>1</sub>]+T[x<sub>2</sub>]=a(x<sub>1</sub>(n+1)+x<sub>2</sub>(n+1))=T[x<sub>1</sub>+x<sub>2</sub>]，且 T[cx]=cT[x]；<br>时不变：T[x(n-n<sub>0</sub>)]=a·x(n-n<sub>0</sub>+1)=y(n-n<sub>0</sub>)；<br>非因果：输出 y(n) 用到未来时刻 n+1 的输入；<br>稳定：|x|≤M 时 |y|≤|a|M，有界输入产生有界输出。",
      "points": [
        "线性验证：叠加性 + 齐次性",
        "时不变验证：T[x(n-n0)]=y(n-n0)",
        "因果：输出不能依赖未来输入",
        "常数 b 破坏线性；x(n+1) 破坏因果"
      ],
      "exp": "<p>判断线性时，常数项 b 使零输入响应不为零，也会让 T[x<sub>1</sub>]+T[x<sub>2</sub>] 多出 2b，所以只要 b≠0 就一定非线性。</p><p>判断时不变时，把 n 与 n<sub>0</sub> 分清：先做系统变换、再整体平移，和先平移输入、再做系统变换，比较两者是否相同。</p>"
    },
    {
      "id": "dsp-b03",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第二章 习题 2.15(d)",
      "q": "已知序列 x(n)={1,2,1,1}（n=0 起），h(n)={1,-1,0,0,1,1}（n=0 起），用列表法求线性卷积 y(n)=x(n)*h(n)。",
      "ansText": "按「翻折、移位、相乘、求和」逐点计算（两序列均从 n=0 起）：<br>y(0)=x(0)h(0)=1×1=1；<br>y(1)=x(0)h(1)+x(1)h(0)=1×(-1)+2×1=1；<br>y(2)=x(0)h(2)+x(1)h(1)+x(2)h(0)=0+2×(-1)+1×1=-1；<br>y(3)=x(0)h(3)+x(1)h(2)+x(2)h(1)+x(3)h(0)=0+0-1+1=0；<br>y(4)=x(0)h(4)+x(1)h(3)+x(2)h(2)+x(3)h(1)=1+0+0-1=0；<br>y(5)=x(0)h(5)+x(1)h(4)+x(2)h(3)+x(3)h(2)=1+2+0+0=3；<br>y(6)=x(1)h(5)+x(2)h(4)+x(3)h(3)=2+1+0=3；<br>y(7)=x(2)h(5)+x(3)h(4)=1+1=2；<br>y(8)=x(3)h(5)=1。<br>所以 y(n)={1,1,-1,0,0,3,3,2,1}，n=0~8（共 4+6-1=9 点）。",
      "points": [
        "翻折、移位、相乘、求和",
        "逐点写出 y(0)…y(8)",
        "结果 {1,1,-1,0,0,3,3,2,1}",
        "长度 L+P-1=9"
      ],
      "exp": "<p>列表法要固定「x(n) 不动、h(k) 翻折并右移 n 位」；每一项的下标对应好，最容易错的是中间的 0 项。</p><p>可用长度校验：结果长度 = 4+6-1=9，且 y(0)=x(0)h(0)=1、y(8)=x(3)h(5)=1。注意原题把 h(n) 中的两个 0 连写，易误读为 0.1，按上下文与结果应为 {1,-1,0,0,1,1}。</p>"
    },
    {
      "id": "dsp-b04",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第三章 课堂习题（第 11 页）",
      "q": "设 X(e<sup>jω</sup>) 表示长度为 6 的序列 x(n) 的 DTFT，其中 x(n)={2,0,2,1,0,2}（-1≤n≤4）。不直接计算变换，求 X(e<sup>j0</sup>) 与 X(e<sup>jπ</sup>)。",
      "ansText": "由 DTFT 定义 X(e<sup>jω</sup>)=∑<sub>n=-∞</sub><sup>∞</sup> x(n)e<sup>-jωn</sup>。<br>（1）ω=0 时 e<sup>-j0·n</sup>=1，所以 X(e<sup>j0</sup>)=∑x(n)=2+0+2+1+0+2=7。<br>（2）ω=π 时 e<sup>-jπn</sup>=(-1)<sup>n</sup>，注意 n 从 -1 到 4：<br>x(-1)(-1)<sup>-1</sup>+x(0)(-1)<sup>0</sup>+x(1)(-1)<sup>1</sup>+x(2)(-1)<sup>2</sup>+x(3)(-1)<sup>3</sup>+x(4)(-1)<sup>4</sup><br>=2×(-1)+0×1+2×(-1)+1×1+0×(-1)+2×1<br>=-2+0-2+1+0+2=-1。",
      "points": [
        "X(e^j0)=Σx(n)",
        "X(e^jπ)=Σx(n)(-1)^n",
        "n 从 -1 起算的符号",
        "结果 7 和 -1"
      ],
      "exp": "<p>利用 e<sup>-j0·n</sup>=1 与 e<sup>-jπn</sup>=(-1)<sup>n</sup>，不必求整个变换；代入特殊频率就是求和/交错求和。</p><p>第二问最易错的是把 n 的起点当成 0：这里 n=-1 时 (-1)<sup>-1</sup>=-1，所以第一项是 -2 而不是 +2。也可用欧拉公式 e<sup>jθ</sup>=cosθ+j sinθ 验证。</p>"
    },
    {
      "id": "dsp-b05",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第三章 习题 3.31",
      "q": "已知 x(n)=a<sup>n</sup>u(n) 的 Z 变换为 X(z)=1/(1-az<sup>-1</sup>)，|z|&gt;|a|。利用移位性质求 x<sub>1</sub>(n)=a<sup>n</sup>u(n-2) 的 Z 变换及收敛域。",
      "ansText": "把 x<sub>1</sub>(n) 写成移位形式：<br>a<sup>n</sup>u(n-2)=a<sup>2</sup>·a<sup>n-2</sup>u(n-2)=a<sup>2</sup>·x(n-2)。<br>由移位性质 Z[x(n-2)]=z<sup>-2</sup>X(z)（|z|&gt;|a|），得<br>X<sub>1</sub>(z)=a<sup>2</sup>z<sup>-2</sup>·1/(1-az<sup>-1</sup>)=a<sup>2</sup>z<sup>-2</sup>/(1-az<sup>-1</sup>)，|z|&gt;|a|。<br>验证：a<sup>n</sup>u(n-2)=a<sup>n</sup>u(n)-δ(n)-aδ(n-1)，则 Z 变换 =1/(1-az<sup>-1</sup>)-1-az<sup>-1</sup>=a<sup>2</sup>z<sup>-2</sup>/(1-az<sup>-1</sup>)，一致。",
      "points": [
        "改写 a^n u(n-2)=a²·a^(n-2)u(n-2)",
        "移位性质乘 z^-2",
        "系数 a² 不能漏",
        "ROC 不变 |z|>|a|"
      ],
      "exp": "<p>时移性质只把 X(z) 乘以 z<sup>-n<sub>0</sub></sup>，不改变收敛域；难点在把 a<sup>n</sup>u(n-2) 配成 x(n-2) 时前面多出因子 a<sup>2</sup>。</p><p>也可以从 a<sup>n</sup>u(n) 减去 n=0、1 两项直接算，两种方法结果相同。</p>"
    },
    {
      "id": "dsp-b06",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第三章 习题 3.36",
      "q": "已知 X(z)=0.6z/[(z-1)(z-0.6)]，求下列三种收敛域下的逆 Z 变换 x(n)：<br>（1）|z|&lt;0.6；（2）0.6&lt;|z|&lt;1；（3）|z|&gt;1。",
      "ansText": "先对 X(z)/z 做部分分式展开：<br>X(z)/z=0.6/[(z-1)(z-0.6)]=A/(z-1)+B/(z-0.6)。<br>A=(z-1)X(z)/z|<sub>z=1</sub>=0.6/(1-0.6)=1.5；B=(z-0.6)X(z)/z|<sub>z=0.6</sub>=0.6/(0.6-1)=-1.5。<br>所以 X(z)=1.5z/(z-1)-1.5z/(z-0.6)=1.5/(1-z<sup>-1</sup>)-1.5/(1-0.6z<sup>-1</sup>)。<br><br>（1）|z|&lt;0.6&lt;1：两项都取左边序列（ROC |z|&lt;极点模），<br>x(n)=-1.5u(-n-1)+1.5(0.6)<sup>n</sup>u(-n-1)=[-1.5+1.5(0.6)<sup>n</sup>]u(-n-1)。<br><br>（2）0.6&lt;|z|&lt;1：极点 0.6 的项取右边、极点 1 的项取左边，<br>x(n)=-1.5u(-n-1)-1.5(0.6)<sup>n</sup>u(n)。<br><br>（3）|z|&gt;1：两项都取右边序列，<br>x(n)=1.5u(n)-1.5(0.6)<sup>n</sup>u(n)。",
      "points": [
        "先展开 X(z)/z 求 A、B",
        "化成分母为 (1-p z^-1) 的形式",
        "ROC→右边 u(n) / 左边 -u(-n-1)",
        "三种 ROC 三种结果"
      ],
      "exp": "<p>逆 Z 变换必须同时看表达式和 ROC：同一个 X(z) 在三种 ROC 下对应三个不同序列。先除 z 再展开，能避免 Cz/(z-p) 型展开时系数配错。</p><p>常用变换对：1/(1-pz<sup>-1</sup>) 在 |z|&gt;|p| 时对应 p<sup>n</sup>u(n)，在 |z|&lt;|p| 时对应 -p<sup>n</sup>u(-n-1)。</p>"
    },
    {
      "id": "dsp-b07",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第四章 习题 4.9",
      "q": "已知线性时不变系统的差分方程为 y(n)-½y(n-1)=x(n)+2x(n-1)+x(n-2)，求系统的频率响应 H(e<sup>jω</sup>)。",
      "ansText": "方程两边同时取 DTFT，利用时移性质 DTFT[x(n-k)]=e<sup>-jωk</sup>X(e<sup>jω</sup>)：<br>Y(e<sup>jω</sup>)-½e<sup>-jω</sup>Y(e<sup>jω</sup>)=X(e<sup>jω</sup>)+2e<sup>-jω</sup>X(e<sup>jω</sup>)+e<sup>-j2ω</sup>X(e<sup>jω</sup>)。<br>整理：(1-½e<sup>-jω</sup>)Y(e<sup>jω</sup>)=(1+2e<sup>-jω</sup>+e<sup>-j2ω</sup>)X(e<sup>jω</sup>)。<br>所以 H(e<sup>jω</sup>)=Y(e<sup>jω</sup>)/X(e<sup>jω</sup>)=(1+2e<sup>-jω</sup>+e<sup>-j2ω</sup>)/(1-½e<sup>-jω</sup>)。<br>（系统 ROC 包含单位圆，频率响应存在。）",
      "points": [
        "两边取 DTFT",
        "时移 ↔ 乘 e^-jωk",
        "分子 1+2e^-jω+e^-j2ω",
        "分母 1-½e^-jω"
      ],
      "exp": "<p>差分方程求频率响应的步骤固定：两边取 DTFT → 把 Y、X 提出 → 写成 H=Y/X。注意 y(n-1) 对应 e<sup>-jω</sup>Y，不是 e<sup>jω</sup>。</p><p>也可先求 H(z)=(1+2z<sup>-1</sup>+z<sup>-2</sup>)/(1-½z<sup>-1</sup>)，再令 z=e<sup>jω</sup>，结果相同。</p>"
    },
    {
      "id": "dsp-b08",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第四章 习题 4.25(1)(2)",
      "q": "判断下列因果稳定 LTI 系统是否为最小相位系统，并说明理由：<br>（1）零点为 z=2、z=-1/2，极点为 z=1/3、z=-1/3；<br>（2）零点为 z=1/4、z=-2/3，极点为 z=-1/4、z=2/3。",
      "ansText": "最小相位系统的定义：因果稳定 LTI 系统，且其逆系统也因果稳定；等价条件是极点、零点全部位于单位圆内（|z|&lt;1）。<br>（1）极点 1/3、-1/3 均在单位圆内，但零点 z=2 在单位圆外（|2|&gt;1），逆系统不稳定，所以是<b>非最小相位系统</b>。<br>（2）零点 1/4、-2/3 与极点 -1/4、2/3 的模分别为 1/4、2/3、1/4、2/3，全部小于 1，系统及其逆系统都因果稳定，所以是<b>最小相位系统</b>。",
      "points": [
        "最小相位：系统与逆系统均因果稳定",
        "等价条件：零极点全在单位圆内",
        "（1）有零点 z=2 在圆外 → 非最小相位",
        "（2）全部 |z|<1 → 最小相位"
      ],
      "exp": "<p>判断最小相位只需检查零点：题目已给「因果稳定」，极点必然在单位圆内；只要有一个零点在单位圆外或单位圆上，就不是最小相位系统。</p><p>常见形式 H(z)=(z±b)/(z±a) 等，要先把 z 换成 z<sup>-1</sup> 形式或直接零点=分子根、极点=分母根，别把零极点读反。</p>"
    },
    {
      "id": "dsp-b09",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第八章 习题 8.16（改编）",
      "q": "对最高频率 f<sub>m</sub>=1000 Hz 的低通信号 x(t) 用 DFT 分析频谱，要求频率分辨率 Δf=2 Hz。求：<br>（1）最小采样频率 f<sub>s</sub> 与最大采样间隔 T<sub>m</sub>；<br>（2）最短信号持续时间 T<sub>p</sub>；<br>（3）DFT 最小点数 N（取 2 的整数次幂）。",
      "ansText": "（1）由奈奎斯特采样定理 f<sub>s</sub>≥2f<sub>m</sub>=2×1000=2000 Hz；最大采样间隔 T<sub>m</sub>=1/f<sub>s</sub>=1/2000 s=0.5 ms。<br>（2）DFT 频率分辨率 Δf=1/T<sub>p</sub>，所以 T<sub>p</sub>≥1/Δf=1/2=0.5 s。<br>（3）N≥f<sub>s</sub>/Δf=2000/2=1000；为使用基-2 FFT，N 取 2 的整数次幂，最小 N=1024。",
      "points": [
        "f_s≥2f_m=2000 Hz",
        "T_m=1/f_s=0.5 ms",
        "T_p≥1/Δf=0.5 s",
        "N=f_s/Δf=1000 → 取 1024"
      ],
      "exp": "<p>三个公式要串起来：采样定理给 f<sub>s</sub> 下限，频率分辨率给 T<sub>p</sub> 下限，点数 N=f<sub>s</sub>T<sub>p</sub>=f<sub>s</sub>/Δf。工程上为基-2 FFT 取 2 的整数次幂。</p><p>注意若提高分辨率（减小 Δf）就必须增加观测时间 T<sub>p</sub>，这是「测不准」关系在频谱分析中的体现。</p>"
    },
    {
      "id": "dsp-b10",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第六章 习题 6.32",
      "q": "已知 x<sub>1</sub>(n)={1,2,1,1,2,1,1,2}，x<sub>2</sub>(n)={0,1,3,2,0,0,0,0}（n=0 起）。用 8 点圆周卷积求 x<sub>3</sub>(n)=x<sub>1</sub>(n)⊛<sub>8</sub>x<sub>2</sub>(n)。",
      "ansText": "圆周卷积 x<sub>3</sub>(n)=∑<sub>m=0</sub><sup>7</sup>x<sub>1</sub>(m)x<sub>2</sub>((n-m))<sub>8</sub>R<sub>8</sub>(n)。用循环移位矩阵计算：<br>把 x<sub>2</sub>={0,1,3,2,0,0,0,0} 作循环移位构成 8×8 矩阵，与 x<sub>1</sub> 相乘（或对 x<sub>1</sub> 循环移位后与 x<sub>2</sub> 对应项相乘求和），得<br>x<sub>3</sub>={7,9,9,9,8,7,9,8}，n=0~7。<br>验证：x<sub>3</sub>(0)=1×0+2×1+1×3+1×2=7；x<sub>3</sub>(1)=2×0+1×1+2×3+1×2=9；其余依次循环移位得到。",
      "points": [
        "N=8 点圆周卷积",
        "循环移位（下标模 8）",
        "逐点乘加",
        "结果 {7,9,9,9,8,7,9,8}"
      ],
      "exp": "<p>圆周卷积与线性卷积的区别是下标要模 N：((n-m))<sub>N</sub>。用矩阵法时把其中一个序列写成循环矩阵，另一序列为列向量，一目了然。</p><p>结果长度仍为 N=8；若把 x<sub>1</sub>、x<sub>2</sub> 补零到 N≥8+8-1=15 做线性卷积，再周期延拓 N=8 折叠，也会得到同样结果。</p>"
    },
    {
      "id": "dsp-b11",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第六章 习题 6.33",
      "q": "已知长序列 x(n)={1,2,3,4,5,1,2,3,4,5,…,1,2,3,4,5}（0≤n≤99，共 100 点，每 5 点循环），h(n)={2,-4,-1}。用重叠相加法求 y(n)=x(n)*h(n)：<br>（1）写出每段的卷积长度 L、重叠长度与总输出长度（下标范围）；<br>（2）求每段输出 y<sub>m</sub>(n) 及前 12 点结果。",
      "ansText": "取每段长度 M=5（与周期一致），共 100/5=20 段；h(n) 长度 N=3。<br>（1）每段线性卷积长度 L=M+N-1=5+3-1=7；相邻输出段重叠 N-1=2 点；总长度 100+3-1=102，下标 n=0~101。<br>（2）每段输入 x<sub>m</sub>(n)={1,2,3,4,5}，与 h(n)={2,-4,-1} 卷积得<br>y<sub>m</sub>(n)={2,0,-3,-6,-9,-24,-5}（n=0~6）。<br>验证：y<sub>m</sub>(0)=2；y<sub>m</sub>(1)=4-4=0；y<sub>m</sub>(2)=6-8-1=-3；y<sub>m</sub>(3)=8-12-2=-6；y<sub>m</sub>(4)=10-16-3=-9；y<sub>m</sub>(5)=-20-4=-24；y<sub>m</sub>(6)=-5。<br>把 20 段按起点 5m 移位相加（每段与下一段的前 2 点重叠相加），得<br>y(n)={2,0,-3,-6,-9,-22,-5,-3,-6,-9,-22,-5,…,-3,-6,-9,-24,-5}，n=0~101。<br>前 12 点：2, 0, -3, -6, -9, -22, -5, -3, -6, -9, -22, -5；末 6 点（n=96~101）：-5, -3, -6, -9, -24, -5。<br>（也可用差分 y(n)=2x(n)-4x(n-1)-x(n-2) 直接验证，x(n)=0 在 0≤n≤99 之外。）",
      "points": [
        "分段长度 5、h 长 3",
        "每段卷积长 7、重叠 2 点",
        "每段输出 {2,0,-3,-6,-9,-24,-5}",
        "总长 102（0~101）"
      ],
      "exp": "<p>重叠相加的关键数字：段长 M、h 长 N 时每段结果长度 M+N-1，相邻段重叠 N-1 点；输出总长度与线性卷积相同 = 100+3-1=102。</p><p>不要漏掉重叠部分的相加：第 5、6 点是前一段的 -24、-5 与后一段的 2、0 相加得到 -22、-5；最后一段只取前 3 点收尾。</p>"
    },
    {
      "id": "dsp-b12",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第七章 FFT 特点",
      "q": "简述基-2 FFT 的基本特点，并回答：N=2<sup>v</sup> 点 FFT 分几级？每级有多少个蝶形？总蝶形数是多少？DIT 与 DIF 有什么区别？",
      "ansText": "FFT 是 DFT 的快速算法，利用旋转因子 W<sub>N</sub><sup>kn</sup> 的对称性与周期性，把 N 点 DFT 逐级分解成 2 点 DFT 的蝶形运算。<br>（1）基-2 FFT 要求 N=2<sup>v</sup>（v 为正整数）；N 点 FFT 共分 v=log<sub>2</sub>N 级。<br>（2）每级包含 N/2 个蝶形。<br>（3）总蝶形数为 (N/2)log<sub>2</sub>N。<br>（4）直接计算 N 点 DFT 的复数乘法复杂度为 O(N<sup>2</sup>)，FFT 为 O(N log<sub>2</sub>N)，N 越大优势越明显；FFT 可原位计算，节省存储。<br>（5）DIT（按时间抽取）先对输入序列按奇偶下标分组，再逐级做蝶形，输出为自然顺序（输入需位倒序）；DIF（按频率抽取）输入为自然顺序，先做蝶形再分组，输出需位倒序。两者蝶形互为转置，总运算量相同。",
      "points": [
        "N=2^v，v 级",
        "每级 N/2 个蝶形",
        "总数 (N/2)log₂N",
        "DIT 奇偶分组输入；DIF 位倒序输出"
      ],
      "exp": "<p>区分 DIT 与 DIF：DIT 是「先分组、后蝶形」，DIF 是「先蝶形、后分组」；DIT 的输入要位倒序、输出自然序，DIF 相反。</p><p>计算题常问「N=1024 点 FFT 有多少级、多少蝶形」：v=10，每级 512 个蝶形，总数 5120 个。</p>"
    },
    {
      "id": "dsp-b13",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第九章 例：冲激响应不变法",
      "q": "已知模拟滤波器 H<sub>a</sub>(s)=2/[(s+1)(s+3)]，用冲激响应不变法将其数字化（采样周期为 T<sub>s</sub>），求数字系统函数 H(z)。",
      "ansText": "（1）部分分式展开：H<sub>a</sub>(s)=2/[(s+1)(s+3)]=1/(s+1)-1/(s+3)。<br>（2）求冲激响应：h<sub>a</sub>(t)=L<sup>-1</sup>[H<sub>a</sub>(s)]=(e<sup>-t</sup>-e<sup>-3t</sup>)u(t)。<br>（3）采样：h(n)=T<sub>s</sub>h<sub>a</sub>(nT<sub>s</sub>)=T<sub>s</sub>[e<sup>-nT<sub>s</sub></sup>-e<sup>-3nT<sub>s</sub></sup>]u(n)（按冲激响应不变法常用 h(n)=T<sub>s</sub>h<sub>a</sub>(nT<sub>s</sub>)）。<br>（4）逐项取 Z 变换：e<sup>-T<sub>s</sub>n</sup>u(n) ↔ 1/(1-e<sup>-T<sub>s</sub></sup>z<sup>-1</sup>)，e<sup>-3T<sub>s</sub>n</sup>u(n) ↔ 1/(1-e<sup>-3T<sub>s</sub></sup>z<sup>-1</sup>)。<br>所以 H(z)=T<sub>s</sub>/(1-e<sup>-T<sub>s</sub></sup>z<sup>-1</sup>)-T<sub>s</sub>/(1-e<sup>-3T<sub>s</sub></sup>z<sup>-1</sup>)。<br>通分合并：H(z)=T<sub>s</sub>z<sup>-1</sup>(e<sup>-T<sub>s</sub></sup>-e<sup>-3T<sub>s</sub></sup>)/[1-(e<sup>-T<sub>s</sub></sup>+e<sup>-3T<sub>s</sub></sup>)z<sup>-1</sup>+e<sup>-4T<sub>s</sub></sup>z<sup>-2</sup>]。",
      "points": [
        "H_a(s) 部分分式展开",
        "h_a(t) 求逆拉氏变换",
        "采样 h(n)=Ts·h_a(nTs)",
        "逐项 Z 变换并通分"
      ],
      "exp": "<p>冲激响应不变法就是「先拉氏反变换、再采样、再 Z 变换」；记住 1/(s+a) ↔ e<sup>-aT<sub>s</sub>n</sup>u(n) ↔ 1/(1-e<sup>-aT<sub>s</sub></sup>z<sup>-1</sup>)。</p><p>易错：漏乘 T<sub>s</sub>（有的教材要求乘以 T<sub>s</sub> 保持增益，若不乘则整体差常数倍，按题目约定写）；以及把 e<sup>-T<sub>s</sub></sup> 指数符号写反。</p>"
    },
    {
      "id": "dsp-b14",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第九章 课堂作业（必做）",
      "q": "用双线性变换法设计一个巴特沃斯数字低通滤波器，指标：ω<sub>p</sub>=0.2π，ω<sub>s</sub>=0.6π，通带幅度 1-δ<sub>p</sub>=1/√2，阻带幅度 δ<sub>s</sub>=0.2；取 T<sub>s</sub>=2。求阶数 N、截止频率 Ω<sub>c</sub>、H<sub>a</sub>(s) 与 H(z)。",
      "ansText": "<b>第一步（预畸变）：</b>Ω<sub>p</sub>=(2/T<sub>s</sub>)tan(ω<sub>p</sub>/2)=tan(0.1π)≈0.324；Ω<sub>s</sub>=(2/T<sub>s</sub>)tan(ω<sub>s</sub>/2)=tan(0.3π)≈1.376。<br><b>第二步（定 N、Ω<sub>c</sub>）：</b>巴特沃斯 |H(jΩ)|<sup>2</sup>=1/[1+(Ω/Ω<sub>c</sub>)<sup>2N</sup>]。<br>通带：1/[1+(0.324/Ω<sub>c</sub>)<sup>2N</sup>]=1/2 → (0.324/Ω<sub>c</sub>)<sup>2N</sup>=1；<br>阻带：1/[1+(1.376/Ω<sub>c</sub>)<sup>2N</sup>]=0.04 → (1.376/Ω<sub>c</sub>)<sup>2N</sup>=24。<br>两式相除：(1.376/0.324)<sup>2N</sup>=24 → (4.247)<sup>2N</sup>=24 → 2N≥ln24/ln4.247≈2.20 → N≥1.10，取 <b>N=2</b>。<br>取通带边界满足的 Ω<sub>c</sub>=Ω<sub>p</sub>≈0.324（此时阻带 |H(j1.376)|<0.055&lt;0.2，合格）。<br><b>第三步（模拟滤波器）：</b>N=2 时 H<sub>a</sub>(s)=Ω<sub>c</sub><sup>2</sup>/(s<sup>2</sup>+√2Ω<sub>c</sub>s+Ω<sub>c</sub><sup>2</sup>)≈0.105/(s<sup>2</sup>+0.458s+0.105)。<br><b>第四步（双线性变换）：</b>s=(2/T<sub>s</sub>)(1-z<sup>-1</sup>)/(1+z<sup>-1</sup>)=(1-z<sup>-1</sup>)/(1+z<sup>-1</sup>)。<br>H(z)=0.105(1+z<sup>-1</sup>)<sup>2</sup>/[(1-z<sup>-1</sup>)<sup>2</sup>+0.458(1-z<sup>-1</sup>)(1+z<sup>-1</sup>)+0.105(1+z<sup>-1</sup>)<sup>2</sup>]<br>=0.105(1+z<sup>-1</sup>)<sup>2</sup>/(1.563-1.79z<sup>-1</sup>+0.647z<sup>-2</sup>)≈0.067(1+z<sup>-1</sup>)<sup>2</sup>/(1-1.145z<sup>-1</sup>+0.414z<sup>-2</sup>)。",
      "points": [
        "预畸变 Ω=(2/Ts)tan(ω/2)",
        "Ωp≈0.324，Ωs≈1.376",
        "N=2（(Ωs/Ωp)^2N=24）",
        "Ωc≈0.324",
        "s=(1-z^-1)/(1+z^-1) 代入通分"
      ],
      "exp": "<p>双线性变换的完整流程：数字指标预畸变 → 设计模拟巴特沃斯 → 双线性映射回数字域。预畸变不能省，否则通带边界会偏移。</p><p>设计完要验算：H(z) 在 z=1（ω=0）处增益应为 1：0.067×4/(1-1.145+0.414)≈0.268/0.269≈1。若分母常数项对不上，多半是映射时代入或通分出错。</p>"
    },
    {
      "id": "dsp-b15",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第九章 课堂作业：窗函数法设计 FIR 带通",
      "q": "用窗函数法设计一个线性相位 FIR 带通滤波器，指标：ω<sub>s1</sub>=0.2π，ω<sub>p1</sub>=0.4π，ω<sub>p2</sub>=0.5π，ω<sub>s2</sub>=0.7π，阻带衰减 α<sub>s</sub>≥40 dB。求理想带通冲激响应 h<sub>d</sub>(n)、窗函数类型与长度 M，并写出 h<sub>bp</sub>(n)。",
      "ansText": "<b>（1）理想带通冲激响应：</b>截止频率取通带与阻带中点：ω<sub>c1</sub>=(ω<sub>p1</sub>+ω<sub>s1</sub>)/2=0.3π，ω<sub>c2</sub>=(ω<sub>p2</sub>+ω<sub>s2</sub>)/2=0.6π。<br>h<sub>d</sub>(n)=1/(πn)[sin(ω<sub>c2</sub>n)-sin(ω<sub>c1</sub>n)]，-∞&lt;n&lt;∞。<br><b>（2）过渡带与窗型：</b>Δω=min(ω<sub>p1</sub>-ω<sub>s1</sub>, ω<sub>s2</sub>-ω<sub>p2</sub>)=0.2π。阻带衰减 ≥40 dB，选<b>汉宁窗</b>（阻带衰减约 44 dB，满足要求）。<br><b>（3）确定长度：</b>汉宁窗过渡带 Δω≈6.2π/(M+1)≤0.2π → M+1≥31 → 取 <b>M=30</b>（阶数 30，长度 31）。<br>窗函数 w(n)=0.5-0.5cos(2πn/M)=0.5-0.5cos(2πn/30)，0≤n≤30。<br><b>（4）带通冲激响应：</b>h<sub>bp</sub>(n)=h<sub>d</sub>(n-M/2)·w(n)<br>=[sin(0.6π(n-15))-sin(0.3π(n-15))]/[π(n-15)]·[0.5-0.5cos(2πn/30)]，0≤n≤30；n=15 处取极限 h<sub>bp</sub>(15)=(ω<sub>c2</sub>-ω<sub>c1</sub>)/π=0.3。",
      "points": [
        "ωc1=0.3π、ωc2=0.6π",
        "Δω=0.2π",
        "40 dB→汉宁窗（44 dB）",
        "M=30（6.2π/(M+1)≤0.2π）",
        "移位 M/2=15 得线性相位"
      ],
      "exp": "<p>窗函数法四步：理想 h<sub>d</sub>(n) → 选窗型（由阻带衰减定）→ 定长度 M（由过渡带定）→ 移位截断得 h(n)。</p><p>注意汉宁窗公式中 n 的范围是 0≤n≤M，移位量 M/2=15；n=15 处 sin(0)/0 要用极限 (ω<sub>c2</sub>-ω<sub>c1</sub>)/π 处理，不能直接除零。</p>"
    },
    {
      "id": "dsp-b16",
      "type": "big",
      "ch": 2,
      "doc": "dsp-big",
      "ref": "第十章 流图写系统函数",
      "q": "（1）某 IIR 直接 II 型流图：前向支路系数 b<sub>0</sub>=1、b<sub>1</sub>=4、b<sub>2</sub>=1，反馈支路系数 0.75、-0.125（两条支路共用延迟链）。写出 H(z) 并说明判断依据。<br>（2）某 FIR 线性相位流图：7 个系数依次为 1,2,3,4,3,2,1，求 H(z) 并说明它为何是线性相位结构。",
      "ansText": "<b>（1）</b>流图有反馈回路（左侧反馈支路进入加法器），系统为 IIR；延迟链共享，属直接 II 型（典范型）。前向系数给出分子，反馈系数取反后给出分母：<br>H(z)=(1+4z<sup>-1</sup>+z<sup>-2</sup>)/(1-0.75z<sup>-1</sup>+0.125z<sup>-2</sup>)。<br>（判断依据：有反馈→IIR；直接 II 型先求反馈支路分母 1-∑a<sub>k</sub>z<sup>-k</sup>，再乘前向支路分子 ∑b<sub>k</sub>z<sup>-k</sup>。）<br><b>（2）</b>流图只有前向延迟链、无反馈，是 FIR；由延迟链求和得<br>H(z)=∑<sub>n=0</sub><sup>6</sup>h(n)z<sup>-n</sup>=1+2z<sup>-1</sup>+3z<sup>-2</sup>+4z<sup>-3</sup>+3z<sup>-4</sup>+2z<sup>-5</sup>+z<sup>-6</sup>。<br>系数满足 h(n)=h(6-n)（关于中心 n=3 偶对称），所以具有严格线性相位，可利用对称性合并乘法器。",
      "points": [
        "有反馈→IIR，无反馈→FIR",
        "直接 II 型：分母系数取反、分子照抄",
        "H(z)=(1+4z⁻¹+z⁻²)/(1-0.75z⁻¹+0.125z⁻²)",
        "FIR 系数对称 → 线性相位"
      ],
      "exp": "<p>看流图先找反馈：反馈线在左侧下方进入加法器的为分母（系数符号与图中相反）；前向从输入到输出的为分子。</p><p>FIR 线性相位结构利用 h(n)=±h(M-n) 把对称项先相加再乘系数，乘法器减半；本题 7 个系数只需 4 个乘法器。</p>"
    },
    {
      "id": "dsp-k01",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "一、基础概念与判断类 第1条",
      "q": "1. 线性时不变（LTI）系统的判断",
      "exp": "<p><b>核心定义：</b>系统同时满足叠加性（线性）与时不变性。线性：T[a<sub>1</sub>x<sub>1</sub>(n)+a<sub>2</sub>x<sub>2</sub>(n)]=a<sub>1</sub>T[x<sub>1</sub>(n)]+a<sub>2</sub>T[x<sub>2</sub>(n)]；时不变：输入延迟 n<sub>0</sub>，输出也同步延迟 n<sub>0</sub>，即 T[x(n-n<sub>0</sub>)]=y(n-n<sub>0</sub>)。</p><p><b>验证步骤：</b>① 令 x<sub>1</sub>(n)=x(n-n<sub>0</sub>)，求 T[x<sub>1</sub>(n)]；② 求 y(n-n<sub>0</sub>)；③ 比较两者是否相等（不等→时变）。</p><p><b>常见反例：</b>含平方、绝对值等非线性运算（如 y=x<sup>2</sup>(n)）；含非零常数（y=a·x(n)+b）；含时变系数（y=n·x(n)）；抽取/压缩（y=x(5n)）→ 时变。</p>"
    },
    {
      "id": "dsp-k02",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "一、基础概念与判断类 第2条",
      "q": "2. 因果性与稳定性判断",
      "exp": "<p><b>因果系统：</b>输出只依赖当前及过去输入；时域充要条件 h(n)=0（n&lt;0）。若输出用到未来输入（如 x(n+1)）则为非因果。</p><p><b>稳定系统（BIBO）：</b>有界输入必产生有界输出；时域充要条件 ∑|h(n)|&lt;∞（绝对可和）。注意「h(n) 有界」只是必要条件，不是充要条件。</p><p><b>因果稳定系统：</b>同时满足 h(n)=0（n&lt;0）与 ∑|h(n)|&lt;∞。Z 域：H(z) 的 ROC 包含单位圆，且所有极点在单位圆内。</p>"
    },
    {
      "id": "dsp-k03",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "一、基础概念与判断类 第3条",
      "q": "3. 周期序列的判断与计算",
      "exp": "<p>离散序列 x(n) 是周期序列：存在正整数 N 使 x(n+N)=x(n)，最小的 N 为基波周期。</p><p>对正弦/余弦序列 x(n)=Acos(ω<sub>0</sub>n+φ)：若 ω<sub>0</sub>/(2π)=m/N 为有理数（最简分数），则序列周期 N=2πm/ω<sub>0</sub> 的最小正整数；若 ω<sub>0</sub>/(2π) 为无理数，序列非周期。</p><p><b>例：</b>x(n)=2cos(3πn)，3π/(2π)=3/2 → N=2；x(n)=10cos(13πn/17+5π/8)，2π/ω<sub>0</sub>=34/13 → N=34。</p>"
    },
    {
      "id": "dsp-k04",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第4条",
      "q": "4. 卷积的计算方法",
      "exp": "<p>线性卷积：y(n)=x(n)*h(n)=∑<sub>k=-∞</sub><sup>∞</sup>x(k)h(n-k)，LTI 系统输出 y(n)=x(n)*h(n)。</p><p><b>计算四步：</b>翻折（h(k)→h(-k)）→ 移位（右移 n 位得 h(n-k)）→ 相乘（x(k)·h(n-k)）→ 求和。</p><p><b>性质：</b>交换律、结合律、分配律。长度：x 长 L、h 长 P，则 y 长 L+P-1。</p><p><b>例：</b>x={1,2,1,1}，h={1,-1,0,0,1,1} → y={1,1,-1,0,0,3,3,2,1}。</p>"
    },
    {
      "id": "dsp-k05",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第5条",
      "q": "5. DTFT 定义与常见变换对",
      "exp": "<p>正变换：X(e<sup>jω</sup>)=∑<sub>n=-∞</sub><sup>∞</sup>x(n)e<sup>-jωn</sup>；逆变换：x(n)=(1/2π)∫<sub>-π</sub><sup>π</sup>X(e<sup>jω</sup>)e<sup>jωn</sup>dω。DTFT 以 2π 为周期。</p><p><b>常用变换对：</b>δ(n)↔1；a<sup>n</sup>u(n)↔1/(1-ae<sup>-jω</sup>)（|a|&lt;1）；-a<sup>n</sup>u(-n-1)↔1/(1-ae<sup>-jω</sup>)（|a|&gt;1）；sin(ω<sub>c</sub>n)/(πn)↔ 矩形窗（|ω|&lt;ω<sub>c</sub> 时为 1）。</p><p><b>会求特殊值：</b>X(e<sup>j0</sup>)=∑x(n)；X(e<sup>jπ</sup>)=∑x(n)(-1)<sup>n</sup>；x(n)={1,2,3,4,5} 时 X(e<sup>j0</sup>)=15。</p>"
    },
    {
      "id": "dsp-k06",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第6条",
      "q": "6. Z 变换及其收敛域（ROC）",
      "exp": "<p>正变换：X(z)=∑<sub>n=-∞</sub><sup>∞</sup>x(n)z<sup>-n</sup>，z=re<sup>jω</sup> 为复变量；逆变换：x(n)=(1/2πj)∮<sub>C</sub>X(z)z<sup>n-1</sup>dz，C 为 ROC 内环绕原点的闭合曲线。</p><p><b>ROC 特性：</b>有限长序列：整个 z 平面（可能除 z=0 或 z=∞）；因果（右边）序列：|z|&gt;R<sub>1</sub>（含 ∞）；反因果（左边）序列：|z|&lt;R<sub>2</sub>（含 0）；双边序列：环形区域 R<sub>1</sub>&lt;|z|&lt;R<sub>2</sub>。</p><p><b>常用 Z 变换：</b>δ(n)↔1；a<sup>n</sup>u(n)↔1/(1-az<sup>-1</sup>)，|z|&gt;|a|；-a<sup>n</sup>u(-n-1)↔1/(1-az<sup>-1</sup>)，|z|&lt;|a|。</p>"
    },
    {
      "id": "dsp-k07",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第7条",
      "q": "7. DTFT 存在条件",
      "exp": "<p>DTFT 存在的三个条件：</p><p>① <b>一致收敛</b>：级数一致收敛；② <b>均方收敛</b>：序列能量有限（平方可和）；③ <b>冲激函数表示</b>：允许含 δ(ω) 的广义 DTFT（某些功率信号，如常数序列、周期序列）。</p><p>绝对可和（∑|x(n)|&lt;∞）是 DTFT 一致收敛的充分条件，不是必要条件。</p>"
    },
    {
      "id": "dsp-k08",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第8条",
      "q": "8. DTFT 的性质",
      "exp": "<p><b>线性性：</b>DTFT[a<sub>1</sub>x<sub>1</sub>(n)+a<sub>2</sub>x<sub>2</sub>(n)]=a<sub>1</sub>X<sub>1</sub>(e<sup>jω</sup>)+a<sub>2</sub>X<sub>2</sub>(e<sup>jω</sup>)</p><p><b>时移：</b>x(n-n<sub>0</sub>)↔e<sup>-jωn<sub>0</sub></sup>X(e<sup>jω</sup>)；<b>频移：</b>x(n)e<sup>jω<sub>0</sub>n</sup>↔X(e<sup>j(ω-ω<sub>0</sub>)</sup>)</p><p><b>时域卷积：</b>x(n)*h(n)↔X(e<sup>jω</sup>)H(e<sup>jω</sup>)；<b>帕塞瓦尔：</b>∑|x(n)|<sup>2</sup>=(1/2π)∫<sub>-π</sub><sup>π</sup>|X(e<sup>jω</sup>)|<sup>2</sup>dω（能量守恒）</p><p><b>实序列共轭对称：</b>X(e<sup>-jω</sup>)=X<sup>*</sup>(e<sup>jω</sup>)，其中 * 表示复共轭。</p>"
    },
    {
      "id": "dsp-k09",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "二、核心运算与变换 第9条",
      "q": "9. 逆 Z 变换：部分分式与长除法",
      "exp": "<p><b>部分分式展开法（最常用）：</b>先把 X(z)/z 展开成 A/(z-p) 之和，再写成 X(z)=∑A/(1-pz<sup>-1</sup>)；按 ROC 选右边（|z|&gt;|p| → p<sup>n</sup>u(n)）或左边（|z|&lt;|p| → -p<sup>n</sup>u(-n-1)）。</p><p><b>长除法：</b>ROC 为 |z|&gt;R<sub>1</sub>（右边序列）时按 z<sup>-n</sup> 降幂展开；ROC 为 |z|&lt;R<sub>2</sub>（左边序列）时按 z<sup>n</sup> 升幂展开，系数即 x(n)。</p><p><b>例：</b>X(z)=0.6z/[(z-1)(z-0.6)] → X(z)/z=1.5/(z-1)-1.5/(z-0.6)；ROC 不同结果不同，详见同章大题。</p>"
    },
    {
      "id": "dsp-k10",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "三、系统特性与分解 第10条",
      "q": "10. 最小相位系统",
      "exp": "<p><b>定义：</b>因果稳定 LTI 系统，且其逆系统也因果稳定。</p><p><b>等价条件：</b>极点全部在单位圆内（因果稳定），零点也全部在单位圆内（逆系统的极点就是原系统的零点）。</p><p><b>关键特性：</b>相同幅频特性下，最小相位系统的相位延迟最小；只要有一个零点在单位圆外（或单位圆上），就是非最小相位系统。</p>"
    },
    {
      "id": "dsp-k11",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "三、系统特性与分解 第11条",
      "q": "11. 全通系统的零极点关系",
      "exp": "<p><b>定义：</b>|H(e<sup>jω</sup>)|=K（K 为非零常数），幅频特性恒定，只改变相位。</p><p><b>零极点关系（有理函数型）：</b>若零点为 z=z<sub>0</sub>，则必有极点 z=1/z<sub>0</sub><sup>*</sup>（共轭倒数）；零点与极点关于单位圆共轭对称（镜像）。</p><p><b>用途：</b>相位均衡器，或与最小相位系统级联构造任意相位响应。</p>"
    },
    {
      "id": "dsp-k12",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "三、系统特性与分解 第12条",
      "q": "12. 因果稳定系统的极点特征",
      "exp": "<p><b>时域：</b>h(n)=0（n&lt;0）且 ∑|h(n)|&lt;∞。</p><p><b>Z 域：</b>H(z) 的 ROC 包含单位圆；全部极点在单位圆内（|p|&lt;1）；零点位置不限，不影响因果稳定性。</p><p>推论：因果系统的 ROC 是某圆外区域 |z|&gt;r<sub>max</sub>，要求包含单位圆即 r<sub>max</sub>&lt;1，即全部极点在单位圆内。</p>"
    },
    {
      "id": "dsp-k13",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "三、系统特性与分解 第13条",
      "q": "13. 有理分式全通分解",
      "exp": "<p>任一因果稳定 LTI 系统的 H(z) 可分解为最小相位系统与全通系统的级联：<b>H(z)=H<sub>min</sub>(z)·H<sub>ap</sub>(z)</b>。</p><p>H<sub>min</sub>(z) 的零极点均在单位圆内，决定系统的幅度特性；H<sub>ap</sub>(z) 的零极点关于单位圆共轭对称，幅频恒为 1，只调节相位。</p><p><b>做法：</b>把单位圆外的零点 z=z<sub>0</sub> 反射到共轭倒数 1/z<sub>0</sub><sup>*</sup>（移到圆内），再用全通因子补偿其幅度影响。</p>"
    },
    {
      "id": "dsp-k14",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "四、频率响应与采样定理 第14条",
      "q": "14. 频率响应的求法",
      "exp": "<p>H(e<sup>jω</sup>)=DTFT[h(n)]，表示系统对复指数 e<sup>jωn</sup> 的稳态响应。</p><p><b>三种求法：</b>① h(n) 直接 DTFT：H(e<sup>jω</sup>)=∑h(n)e<sup>-jωn</sup>；② 由 H(z)：H(e<sup>jω</sup>)=H(z)|<sub>z=e<sup>jω</sup></sub>（ROC 需含单位圆）；③ 由差分方程 ∑a<sub>i</sub>y(n-i)=∑b<sub>j</sub>x(n-j)：H(e<sup>jω</sup>)=(∑<sub>j</sub>b<sub>j</sub>e<sup>-jωj</sup>)/(∑<sub>i</sub>a<sub>i</sub>e<sup>-jωi</sup>)。</p><p><b>例：</b>y(n)-½y(n-1)=x(n)+2x(n-1)+x(n-2) → H(e<sup>jω</sup>)=(1+2e<sup>-jω</sup>+e<sup>-j2ω</sup>)/(1-½e<sup>-jω</sup>)。</p>"
    },
    {
      "id": "dsp-k15",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "四、频率响应与采样定理 第15条",
      "q": "15. 奈奎斯特采样定理",
      "exp": "<p><b>目的：</b>避免采样后频谱混叠。设连续信号最高频率 f<sub>m</sub>（角频率 Ω<sub>m</sub>=2πf<sub>m</sub>）。</p><p><b>采样定理：</b>若采样频率 f<sub>s</sub>&gt;2f<sub>m</sub>（或 Ω<sub>s</sub>&gt;2Ω<sub>m</sub>），则可由采样信号无失真恢复原信号；f<sub>s</sub>=2f<sub>m</sub> 为临界采样频率（奈奎斯特频率），实际工程取 f<sub>s</sub>&gt;2f<sub>m</sub>。</p><p><b>混叠：</b>f<sub>s</sub>&lt;2f<sub>m</sub> 时不同频率分量频谱重叠，无法恢复；采样前应加模拟抗混叠低通滤波器。</p>"
    },
    {
      "id": "dsp-k16",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "五、卷积与 FFT 应用 第16条",
      "q": "16. 圆周卷积实现线性卷积",
      "exp": "<p>长度 N 的圆周卷积：x(n)⊛<sub>N</sub>h(n)=∑<sub>m=0</sub><sup>N-1</sup>x(m)h((n-m))<sub>N</sub>·R<sub>N</sub>(n)。</p><p><b>与线性卷积关系：</b>设 x 长 N<sub>1</sub>、h 长 N<sub>2</sub>，取 L≥N<sub>1</sub>+N<sub>2</sub>-1，补零到 L 后做 L 点圆周卷积，前 N<sub>1</sub>+N<sub>2</sub>-1 点等于线性卷积，无混叠。</p><p><b>步骤：</b>补零至 L → 做 L 点圆周卷积 → 取前 N<sub>1</sub>+N<sub>2</sub>-1 点。可用 L 点 DFT 相乘再 IDFT 快速计算。</p>"
    },
    {
      "id": "dsp-k17",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "五、卷积与 FFT 应用 第17条",
      "q": "17. 重叠相加法计算线性卷积",
      "exp": "<p><b>适用：</b>x(n) 很长或无限长、h(n) 较短时计算线性卷积。</p><p><b>步骤：</b>将 x(n) 分段（每段长 M，补零成 L=M+N-1，N 为 h 长度）→ 每段与 h(n) 做 L 点圆周卷积（等价线性卷积）→ 相邻输出段重叠 N-1 点，移位相加 → 总输出长度 L<sub>x</sub>+N-1。</p><p><b>要点：</b>段长 M 常取与 FFT 长度匹配的值；末尾不足一段补零；重叠部分必须相加。</p>"
    },
    {
      "id": "dsp-k18",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "五、卷积与 FFT 应用 第18条",
      "q": "18. FFT 的特点",
      "exp": "<p>FFT 是 DFT 的快速算法（按时间抽取 DIT / 按频率抽取 DIF），利用旋转因子 W<sub>N</sub><sup>kn</sup> 的周期性与对称性，把 N 点 DFT 逐级分解成 2 点 DFT 蝶形。</p><p><b>基-2 FFT：</b>N=2<sup>v</sup>，共 v=log<sub>2</sub>N 级；每级 N/2 个蝶形；总蝶形数 (N/2)log<sub>2</sub>N。DFT 直接运算 O(N<sup>2</sup>)，FFT 为 O(N log<sub>2</sub>N)。</p><p><b>DIT：</b>先按奇偶下标分组输入，输出自然顺序（输入需位倒序）；<b>DIF：</b>输入自然顺序，输出需位倒序。两者均可原位计算，节省存储。</p>"
    },
    {
      "id": "dsp-k19",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "五、卷积与 FFT 应用 第19条",
      "q": "19. 主瓣与旁瓣的影响",
      "exp": "<p>信号截断（加窗）引起频谱泄漏，频谱由主瓣与旁瓣组成。</p><p><b>主瓣宽度</b>决定频率分辨率：主瓣越窄分辨率越高；<b>旁瓣幅度</b>决定泄漏程度：旁瓣越低泄漏越小。</p><p>窗长 N 增加 → 主瓣、旁瓣都变窄（主瓣宽度约 1/N），频率分辨率提高，但旁瓣相对幅度由窗型决定。</p><p><b>窗型比较：</b>矩形窗主瓣最窄、旁瓣最高（约 -13 dB）；汉宁窗（-31 dB）、汉明窗（-41 dB）、布莱克曼窗（-57 dB）旁瓣依次降低，主瓣依次变宽（分辨率下降）。选窗原则：阻带衰减定窗型，过渡带定长度。</p>"
    },
    {
      "id": "dsp-k20",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "五、卷积与 FFT 应用 第20条",
      "q": "20. 信号最少持续时间的求法",
      "exp": "<p>用 DFT 分析连续信号频谱时，频率分辨率 Δf 与信号观测时间 T<sub>p</sub> 互为倒数：T<sub>p</sub>≥1/Δf，最短持续时间 T<sub>p,min</sub>=1/Δf。</p><p>同时采样定理要求最大采样间隔 T<sub>m</sub>≤1/(2f<sub>m</sub>)。若要求分辨率 Δf 且最高频率 f<sub>m</sub>，最少点数 N=f<sub>s</sub>/Δf（取 2 的整数次幂）。</p><p><b>例：</b>f<sub>m</sub>=1000 Hz、Δf=2 Hz → f<sub>s</sub>≥2000 Hz，T<sub>m</sub>=0.5 ms，T<sub>p</sub>≥0.5 s，N≥1000 → 取 1024。</p>"
    },
    {
      "id": "dsp-k21",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "六、滤波器设计 第21条",
      "q": "21. FIR 滤波器的特点",
      "exp": "<p>单位冲激响应 h(n) 有限长（0≤n≤M，非递归结构）。</p><p><b>特点：</b>① 因果 FIR 必稳定（有限长绝对可和）；② 可设计为严格线性相位（h(n)=±h(M-n)），无相位失真；③ H(z) 只有零点，极点仅在 z=0；④ 仅需加法、乘法、延迟单元，无反馈；⑤ 缺点：同指标下阶数通常高于 IIR，运算量较大。</p><p><b>设计方法：</b>窗函数法、频率采样法、等波纹（Parks-McClellan）等。</p>"
    },
    {
      "id": "dsp-k22",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "六、滤波器设计 第22条",
      "q": "22. 冲激响应不变法（IIR 设计）",
      "exp": "<p><b>核心思想：</b>对模拟滤波器冲激响应 h<sub>a</sub>(t) 采样得到 h(n)=T<sub>s</sub>h<sub>a</sub>(nT<sub>s</sub>)（或 h<sub>a</sub>(nT<sub>s</sub>)），再取 Z 变换。</p><p><b>步骤：</b>H<sub>a</sub>(s) 部分分式展开 → h<sub>a</sub>(t) → 采样 → Z 变换：H(z)=∑ T<sub>s</sub>A<sub>i</sub>/(1-e<sup>s<sub>i</sub>T<sub>s</sub></sup>z<sup>-1</sup>)。</p><p><b>优点：</b>时域逼近好，模拟频率与数字频率线性关系 ω=ΩT<sub>s</sub>。</p><p><b>缺点：</b>频谱周期延拓会混叠，只适合低通/带通，高通/带阻易严重混叠。</p>"
    },
    {
      "id": "dsp-k23",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "六、滤波器设计 第23条",
      "q": "23. 用巴特沃斯设计数字滤波器（IIR）",
      "exp": "<p>巴特沃斯幅频特性：|H(jΩ)|<sup>2</sup>=1/[1+(Ω/Ω<sub>c</sub>)<sup>2N</sup>]，通带与阻带均单调、无波纹。</p><p><b>双线性变换法步骤：</b>① 数字指标预畸变：Ω<sub>p</sub>=(2/T<sub>s</sub>)tan(ω<sub>p</sub>/2)，Ω<sub>s</sub>=(2/T<sub>s</sub>)tan(ω<sub>s</sub>/2)；② 由通带/阻带衰减求 N、Ω<sub>c</sub>；③ 构造 H<sub>a</sub>(s)：N=2 时 H<sub>a</sub>(s)=Ω<sub>c</sub><sup>2</sup>/(s<sup>2</sup>+√2Ω<sub>c</sub>s+Ω<sub>c</sub><sup>2</sup>)；④ 代入 s=(2/T<sub>s</sub>)(1-z<sup>-1</sup>)/(1+z<sup>-1</sup>) 得 H(z)；⑤ 验算幅频指标。</p><p>冲激响应不变法第①步用 Ω=ω/T<sub>s</sub>，第④步用部分分式映射。</p>"
    },
    {
      "id": "dsp-k24",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "六、滤波器设计 第24条",
      "q": "24. 窗函数法设计 FIR 滤波器",
      "exp": "<p><b>核心思想：</b>理想滤波器 h<sub>d</sub>(n) 无限长且非因果，用有限长窗函数 w(n) 截断并移位得 h(n)=h<sub>d</sub>(n-M/2)·w(n)。</p><p><b>步骤：</b>确定理想频率响应 H<sub>d</sub>(e<sup>jω</sup>)（低通/带通/高通）→ 求 h<sub>d</sub>(n)（sinc 形式，无限长）→ 按阻带衰减选窗型、按过渡带 Δω 定长度 M（如汉宁窗 Δω≈6.2π/(M+1)，阻带约 44 dB）→ 移位截断 → 验算。</p><p><b>常见窗：</b>矩形窗（Δω≈1.8π/M，约 21 dB）、汉宁窗（6.2π/M，44 dB）、汉明窗（6.6π/M，53 dB）、布莱克曼窗（11π/M，74 dB）。</p>"
    },
    {
      "id": "dsp-k25",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "七、系统结构与传输函数 第25条",
      "q": "25. IIR 系统结构与流图写传输函数",
      "exp": "<p>IIR 系统有反馈（递归），h(n) 无限长；因果 IIR 稳定充要条件：所有极点在单位圆内；相位非线性，可用全通网络校正。</p><p><b>常用结构：</b>直接 I 型、直接 II 型（典范型，延迟单元最少）、级联型（一阶/二阶节，零极点独立控制，数值稳定性好）、并联型（适合窄带）。</p><p><b>看流图写传输函数：</b>有反馈→IIR，无反馈→FIR；直接 II 型左侧反馈支路给分母（图中反馈系数与分母符号相反）、右侧前向支路给分子；级联型各节 H(z) 相乘，并联型各节相加。</p><p><b>例：</b>H(z)=(1+4z<sup>-1</sup>+z<sup>-2</sup>)/(1-0.75z<sup>-1</sup>+0.125z<sup>-2</sup>)。</p>"
    },
    {
      "id": "dsp-k26",
      "type": "kp",
      "ch": 3,
      "doc": "dsp-kp",
      "ref": "七、系统结构与传输函数 第26条",
      "q": "26. FIR 线性相位结构与基本二阶节转置（流图）",
      "exp": "<p><b>FIR 线性相位结构：</b>系数满足 h(n)=±h(M-n) 时，把对称位置的延迟信号先相加（或相减）再乘系数，乘法器减少约一半，并保持严格线性相位。四类线性相位 FIR 中，II 类（偶对称、偶数长度）与 IV 类（奇对称、偶数长度）在 ω=π 处幅度恒为零。</p><p><b>基本二阶节转置：</b>把流图所有支路方向反转、输入输出互换，得到转置结构；H(z) 不变，延迟单元数与乘法器数相同。直接 II 型可由直接 I 型转置得到。</p><p><b>例：</b>y(n)=a<sub>1</sub>y(n-1)+a<sub>2</sub>y(n-2)+b<sub>0</sub>x(n)+b<sub>1</sub>x(n-1)+b<sub>2</sub>x(n-2)，转置后拓扑相反、传输函数不变。</p><p><b>对应流图：</b>见课程资料 system-I~IV-FIR.png、biquad-transpose.png。</p>"
    }
  ]
};
