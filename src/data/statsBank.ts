import type { CalcItem, DesignSchemeItem, FormulaCard, McqItem, OpenEssayItem, ShortAnswerItem, TermItem } from '../types';

export interface ChapterMeta {
  id: string;
  title: string;
  count: number;
}

export const EXAM_BLUEPRINT = [
  { key: 'mcq', label: '选择题', points: 10 },
  { key: 'design', label: '方案设计题', points: 10 },
  { key: 'short', label: '简答题', points: 20 },
  { key: 'calc', label: '计算题', points: 30 },
  { key: 'analysis', label: '分析题', points: 20 },
  { key: 'open', label: '开放题', points: 10 },
] as const;

export const MCQ_CHAPTER_LIST: ChapterMeta[] = [
  {
    "id": "ch1",
    "title": "第一章 总论",
    "count": 8
  },
  {
    "id": "ch2",
    "title": "第二章 统计数据的采集",
    "count": 10
  },
  {
    "id": "ch3",
    "title": "第三章 统计数据的整理",
    "count": 14
  },
  {
    "id": "ch4",
    "title": "第四章 统计数据描述",
    "count": 21
  },
  {
    "id": "ch5",
    "title": "第五章 抽样与参数估计",
    "count": 14
  },
  {
    "id": "ch6",
    "title": "第六章 假设检验",
    "count": 9
  },
  {
    "id": "ch8",
    "title": "第八章 相关与回归分析",
    "count": 10
  }
];

export const MCQ_ITEMS: McqItem[] = [
  {
    "id": "Q-ch1-01",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 1,
    "stem": "统计的三层含义是（　）",
    "options": [
      {
        "key": "A",
        "text": "统计设计、统计调查、统计分析"
      },
      {
        "key": "B",
        "text": "统计数据、统计整理、统计分析"
      },
      {
        "key": "C",
        "text": "统计工作、统计数据、统计科学"
      },
      {
        "key": "D",
        "text": "统计数据、统计设计、统计整理"
      }
    ],
    "answer": "C",
    "explanation": "统计学中“统计”包含统计工作（活动）、统计数据（资料）与统计科学（方法论）三层含义。"
  },
  {
    "id": "Q-ch1-02",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 2,
    "stem": "下列不属于描述统计的是（　）",
    "options": [
      {
        "key": "A",
        "text": "根据样本信息对总体进行推断"
      },
      {
        "key": "B",
        "text": "了解数据分布的特征"
      },
      {
        "key": "C",
        "text": "分析感兴趣的总体特征"
      },
      {
        "key": "D",
        "text": "利用图、表或其他数据汇总工具分析数据"
      }
    ],
    "answer": "A",
    "explanation": "根据样本信息推断总体属于推断统计，其余三项属于描述统计。"
  },
  {
    "id": "Q-ch1-03",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 3,
    "stem": "在出勤率、废品量、劳动生产率、商品流通费用额和人均粮食生产量五个指标中，属于数量指标的有几个（　）",
    "options": [
      {
        "key": "A",
        "text": "一个"
      },
      {
        "key": "B",
        "text": "二个"
      },
      {
        "key": "C",
        "text": "三个"
      },
      {
        "key": "D",
        "text": "四个"
      }
    ],
    "answer": "B",
    "explanation": "废品量和商品流通费用额是绝对数形式的数量指标（共 2 个）；出勤率、劳动生产率、人均粮食产量属质量指标。"
  },
  {
    "id": "Q-ch1-04",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 4,
    "stem": "了解某地区工业企业职工情况，则统计总体是（　）",
    "options": [
      {
        "key": "A",
        "text": "该地区每名职工的工资额"
      },
      {
        "key": "B",
        "text": "该地区职工的文化程度"
      },
      {
        "key": "C",
        "text": "该地区职工的工资总额"
      },
      {
        "key": "D",
        "text": "该地区职工从事的工种"
      }
    ],
    "answer": "C",
    "explanation": "统计总体是同质个别单位的集合体；按原题库口径选 C，注意严格表述应为“该地区全部工业企业职工”。",
    "note": "原题选项表述欠严谨（严格上总体应为“该地区全部工业企业职工”），原题库参考答案为 C。"
  },
  {
    "id": "Q-ch1-05",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 5,
    "stem": "要了解某班学生的学习情况，则总体单位是（　）",
    "options": [
      {
        "key": "A",
        "text": "该班级所有的学生"
      },
      {
        "key": "B",
        "text": "该班级每个学生"
      },
      {
        "key": "C",
        "text": "该班级所有学生的学习成绩"
      },
      {
        "key": "D",
        "text": "该班级每个学生的学习成绩"
      }
    ],
    "answer": "B",
    "explanation": "总体单位是构成总体的每一个个体，即该班级中的每一个学生。"
  },
  {
    "id": "Q-ch1-06",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 6,
    "stem": "社会经济统计的研究对象是（　）",
    "options": [
      {
        "key": "A",
        "text": "抽象数量关系"
      },
      {
        "key": "B",
        "text": "社会经济现象的规律性"
      },
      {
        "key": "C",
        "text": "社会经济现象的数量特征和数量关系"
      },
      {
        "key": "D",
        "text": "社会经济统计认识过程的规律和方法"
      }
    ],
    "answer": "C",
    "explanation": "社会经济统计研究社会经济现象总体的数量特征和数量关系。"
  },
  {
    "id": "Q-ch1-07",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 7,
    "stem": "统计指标按所反映总体现象的内容不同可以分为数量指标和质量指标，其中数量指标的表现形式是（　）",
    "options": [
      {
        "key": "A",
        "text": "绝对数"
      },
      {
        "key": "B",
        "text": "相对数"
      },
      {
        "key": "C",
        "text": "平均数"
      },
      {
        "key": "D",
        "text": "百分数"
      }
    ],
    "answer": "A",
    "explanation": "数量指标反映总体规模总量，表现形式为绝对数；质量指标表现为相对数或平均数。"
  },
  {
    "id": "Q-ch1-08",
    "chapterId": "ch1",
    "chapterTitle": "第一章 总论",
    "number": 8,
    "stem": "某自行车厂要统计该企业的自行车产量和产值，上述两个变量（　）",
    "options": [
      {
        "key": "A",
        "text": "二者均为离散变量"
      },
      {
        "key": "B",
        "text": "二者均为连续变量"
      },
      {
        "key": "C",
        "text": "前者为离散变量，后者为连续变量"
      },
      {
        "key": "D",
        "text": "前者为连续变量，后者为离散变量"
      }
    ],
    "answer": "C",
    "explanation": "自行车产量只能取整数（离散变量），产值以货币计量可细分（连续变量）。"
  },
  {
    "id": "Q-ch2-01",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 1,
    "stem": "调查单位与填报单位的关系是（　）。",
    "options": [
      {
        "key": "A",
        "text": "二者是一致的"
      },
      {
        "key": "B",
        "text": "二者是不一致的"
      },
      {
        "key": "C",
        "text": "二者有时是一致的"
      },
      {
        "key": "D",
        "text": "二者没有关系"
      }
    ],
    "answer": "C",
    "explanation": "调查单位是承担标志的单位，填报单位是提交资料的单位，有时一致（如企业自报），有时不一致。"
  },
  {
    "id": "Q-ch2-02",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 2,
    "stem": "重点调查中的重点单位是指（　）。",
    "options": [
      {
        "key": "A",
        "text": "企业规模较大的单位"
      },
      {
        "key": "B",
        "text": "企业生产经营状况较好的单位"
      },
      {
        "key": "C",
        "text": "所研究标志值在总体中占绝大比重的单位"
      },
      {
        "key": "D",
        "text": "总体中比较重要的单位"
      }
    ],
    "answer": "C",
    "explanation": "重点单位指在总体数量标志总量中占据绝大比重的少数单位。"
  },
  {
    "id": "Q-ch2-03",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 3,
    "stem": "调查几个大型钢铁企业，就可以了解我国钢铁生产的基本情况，这种调查属于（　）。",
    "options": [
      {
        "key": "A",
        "text": "普查"
      },
      {
        "key": "B",
        "text": "典型调查"
      },
      {
        "key": "C",
        "text": "重点调查"
      },
      {
        "key": "D",
        "text": "抽样调查"
      }
    ],
    "answer": "C",
    "explanation": "选择在钢铁总产量中占绝大比重的几个大型企业调查基本情况，属于重点调查。"
  },
  {
    "id": "Q-ch2-04",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 4,
    "stem": "选择典型调查的单位，应选择（　）。",
    "options": [
      {
        "key": "A",
        "text": "生产情况较好的单位"
      },
      {
        "key": "B",
        "text": "生产情况较差的单位"
      },
      {
        "key": "C",
        "text": "生产情况处于中等水平的单位"
      },
      {
        "key": "D",
        "text": "有代表性的单位"
      }
    ],
    "answer": "D",
    "explanation": "典型调查是有意识选择有代表性的典型单位进行深入调查。"
  },
  {
    "id": "Q-ch2-05",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 5,
    "stem": "按调查对象所包括的范围不同，统计调查可以分为（　）。",
    "options": [
      {
        "key": "A",
        "text": "定期和不定期调查"
      },
      {
        "key": "B",
        "text": "统计报表和专门调查"
      },
      {
        "key": "C",
        "text": "经常性调查和一次性调查"
      },
      {
        "key": "D",
        "text": "全面调查和非全面调查"
      }
    ],
    "answer": "D",
    "explanation": "按调查对象范围是否涵盖全部单位，分为全面调查（普查等）和非全面调查。"
  },
  {
    "id": "Q-ch2-06",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 6,
    "stem": "统计调查方案的首要问题是（　）。",
    "options": [
      {
        "key": "A",
        "text": "调查组织工作"
      },
      {
        "key": "B",
        "text": "调查任务和目的"
      },
      {
        "key": "C",
        "text": "调查时间和地点"
      },
      {
        "key": "D",
        "text": "调查经费"
      }
    ],
    "answer": "B",
    "explanation": "明确调查任务和目的是设计统计调查方案的首要问题。"
  },
  {
    "id": "Q-ch2-07",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 7,
    "stem": "2010年11月1日零点的全国人口普查是（　）。",
    "options": [
      {
        "key": "A",
        "text": "一次性调查和非全面调查"
      },
      {
        "key": "B",
        "text": "经常性调查和非全面调查"
      },
      {
        "key": "C",
        "text": "一次性调查和全面调查"
      },
      {
        "key": "D",
        "text": "经常性调查和全面调查"
      }
    ],
    "answer": "C",
    "explanation": "全国人口普查针对某一时点（2010年11月1日零点）且覆盖全体人口，属于一次性全面调查。"
  },
  {
    "id": "Q-ch2-08",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 8,
    "stem": "对某企业生产设备的实际生产能力进行调查，则该企业的“全部生产设备”属于（　）。",
    "options": [
      {
        "key": "A",
        "text": "调查对象"
      },
      {
        "key": "B",
        "text": "调查单位"
      },
      {
        "key": "C",
        "text": "调查项目"
      },
      {
        "key": "D",
        "text": "填报单位"
      }
    ],
    "answer": "A",
    "explanation": "“全部生产设备”是调查所要研究的全体，即调查对象；每台设备才是调查单位。"
  },
  {
    "id": "Q-ch2-09",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 9,
    "stem": "某地区的棉花产地具有高度同质性，调查某个棉花产地的棉花生产情况，就可以掌握该地区其他棉花产地的情况，这属于（　）。",
    "options": [
      {
        "key": "A",
        "text": "普查"
      },
      {
        "key": "B",
        "text": "典型调查"
      },
      {
        "key": "C",
        "text": "重点调查"
      },
      {
        "key": "D",
        "text": "抽样调查"
      }
    ],
    "answer": "D",
    "explanation": "原题库参考答案为 D；注意若为高度同质性下有意识选取一个典型产地，理论上亦常归为典型调查。",
    "note": "原题库参考答案为 D（注：按严格定义，若为有意识选取代表产地亦常归入典型调查）。"
  },
  {
    "id": "Q-ch2-10",
    "chapterId": "ch2",
    "chapterTitle": "第二章 统计数据的采集",
    "number": 10,
    "stem": "非全面调查中最完善、最具有计量科学依据的方式方法为（　）。",
    "options": [
      {
        "key": "A",
        "text": "非全面统计报表"
      },
      {
        "key": "B",
        "text": "典型调查"
      },
      {
        "key": "C",
        "text": "重点调查"
      },
      {
        "key": "D",
        "text": "抽样调查"
      }
    ],
    "answer": "D",
    "explanation": "抽样调查遵循随机原则，可计算并控制抽样误差，是非全面调查中最具科学计量依据的方式。"
  },
  {
    "id": "Q-ch3-01",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 1,
    "stem": "统计分组的结果表现为（　）。",
    "options": [
      {
        "key": "A",
        "text": "组内同质性，组间差异性"
      },
      {
        "key": "B",
        "text": "组内同质性，组间同质性"
      },
      {
        "key": "C",
        "text": "组内差异性，组间差异性"
      },
      {
        "key": "D",
        "text": "组内差异性，组间同质性"
      }
    ],
    "answer": "A",
    "explanation": "统计分组的本质就是“组内同质性，组间差异性”。"
  },
  {
    "id": "Q-ch3-02",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 2,
    "stem": "下面属于按数量变量分组的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "学生按照省份分组"
      },
      {
        "key": "B",
        "text": "学生按照性别分组"
      },
      {
        "key": "C",
        "text": "学生按照民族分组"
      },
      {
        "key": "D",
        "text": "学生按照统计学成绩分组"
      }
    ],
    "answer": "D",
    "explanation": "统计学成绩是数值型的数量标志；省份、性别、民族都是品质（属性）标志。"
  },
  {
    "id": "Q-ch3-03",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 3,
    "stem": "下面属于按属性变量分组的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "学生按照政治面貌分组"
      },
      {
        "key": "B",
        "text": "学生按照家庭人口数分组"
      },
      {
        "key": "C",
        "text": "学生按照公寓号分组"
      },
      {
        "key": "D",
        "text": "学生按照统计学成绩分组"
      }
    ],
    "answer": "A",
    "explanation": "政治面貌是品质（属性）变量；家庭人口数、成绩等属于数量标志。"
  },
  {
    "id": "Q-ch3-04",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 4,
    "stem": "在分组中，凡是遇到某单位的变量值刚好等于相邻两组上下限数值时，一般是（　）。",
    "options": [
      {
        "key": "A",
        "text": "将此值归入上限所在组"
      },
      {
        "key": "B",
        "text": "将此值归入下限所在组"
      },
      {
        "key": "C",
        "text": "将此值归入上、下限所在组均可"
      },
      {
        "key": "D",
        "text": "另立一组"
      }
    ],
    "answer": "B",
    "explanation": "分组遵循“上组限不在内”原则，恰好等于相邻组界限的数值归入下限所在组。"
  },
  {
    "id": "Q-ch3-05",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 5,
    "stem": "变量数列各组频率的总和应（　）。",
    "options": [
      {
        "key": "A",
        "text": "小于 1"
      },
      {
        "key": "B",
        "text": "等于 1"
      },
      {
        "key": "C",
        "text": "大于 1"
      },
      {
        "key": "D",
        "text": "不等于 1"
      }
    ],
    "answer": "B",
    "explanation": "各组频率是各组次数占总次数的比重，总和恒等于 1（100%）。"
  },
  {
    "id": "Q-ch3-06",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 6,
    "stem": "如果组距式变量数列是异距数列，各组次数的数值受（　）的影响。",
    "options": [
      {
        "key": "A",
        "text": "变量值大小"
      },
      {
        "key": "B",
        "text": "组距不同"
      },
      {
        "key": "C",
        "text": "组中值"
      },
      {
        "key": "D",
        "text": "总体分布"
      }
    ],
    "answer": "D",
    "explanation": "异距数列各组次数不仅受总体分布影响，也受组距宽窄影响，比较时需用次数密度。",
    "note": "原题库参考答案为 D（注：实际中异距数列各组次数同时受组距大小与总体分布影响）。"
  },
  {
    "id": "Q-ch3-07",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 7,
    "stem": "由“开口组”变量数列计算组中值时，确定假定组限要根据（　）。",
    "options": [
      {
        "key": "A",
        "text": "全距的大小"
      },
      {
        "key": "B",
        "text": "相邻组的组距"
      },
      {
        "key": "C",
        "text": "邻组的组中值"
      },
      {
        "key": "D",
        "text": "变量值的一般水平"
      }
    ],
    "answer": "B",
    "explanation": "开口组计算组中值时，缺省组距通常以相邻闭口组的组距作为假定组距。"
  },
  {
    "id": "Q-ch3-08",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 8,
    "stem": "某连续变量数列，其第一组的组限为 50 以下，又知邻组组中值为 70，则第一组组中值为（　）。",
    "options": [
      {
        "key": "A",
        "text": "15"
      },
      {
        "key": "B",
        "text": "20"
      },
      {
        "key": "C",
        "text": "25"
      },
      {
        "key": "D",
        "text": "30"
      }
    ],
    "answer": "D",
    "explanation": "邻组下限为 50、组中值为 70，故邻组组距为 (70-50)×2=40，第一组组中值 = 50 - 40/2 = 30。"
  },
  {
    "id": "Q-ch3-09",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 9,
    "stem": "统计分组的首要问题是（　）。",
    "options": [
      {
        "key": "A",
        "text": "划分各组界限"
      },
      {
        "key": "B",
        "text": "确定组数"
      },
      {
        "key": "C",
        "text": "选择分组标志"
      },
      {
        "key": "D",
        "text": "确定分组表式"
      }
    ],
    "answer": "C",
    "explanation": "选择正确的分组标志是统计分组的首要关键问题。"
  },
  {
    "id": "Q-ch3-10",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 10,
    "stem": "向上累计次数的含义是（　）累计次数。",
    "options": [
      {
        "key": "A",
        "text": "上限以下"
      },
      {
        "key": "B",
        "text": "上限以上"
      },
      {
        "key": "C",
        "text": "下限以上"
      },
      {
        "key": "D",
        "text": "下限以下"
      }
    ],
    "answer": "A",
    "explanation": "向上累计是从小到大累计各组次数，表示各组上限以下的累计次数。"
  },
  {
    "id": "Q-ch3-11",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 11,
    "stem": "要准确反映异距数列的实际分布情况，必须采用（　）。",
    "options": [
      {
        "key": "A",
        "text": "次数"
      },
      {
        "key": "B",
        "text": "次数密度"
      },
      {
        "key": "C",
        "text": "频率"
      },
      {
        "key": "D",
        "text": "累计频率"
      }
    ],
    "answer": "B",
    "explanation": "异距数列组距不等，必须除以组距计算次数密度（频数密度）才能准确反映分布形状。"
  },
  {
    "id": "Q-ch3-12",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 12,
    "stem": "钟形分布的特征是（　）。",
    "options": [
      {
        "key": "A",
        "text": "两头大，中间小"
      },
      {
        "key": "B",
        "text": "两头大，中间大"
      },
      {
        "key": "C",
        "text": "两头小，中间小"
      },
      {
        "key": "D",
        "text": "两头小，中间大"
      }
    ],
    "answer": "D",
    "explanation": "钟形分布（如正态分布）表现为两头频数小、中间频数大。"
  },
  {
    "id": "Q-ch3-13",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 13,
    "stem": "可以同时显示多个变量的统计图是（　）。",
    "options": [
      {
        "key": "A",
        "text": "环形图"
      },
      {
        "key": "B",
        "text": "雷达图"
      },
      {
        "key": "C",
        "text": "洛伦茨曲线图"
      },
      {
        "key": "D",
        "text": "饼形图"
      }
    ],
    "answer": "A",
    "explanation": "原题库答案为 A（环形图可嵌套多个总体/变量系列），雷达图同样常用于多变量对比。",
    "note": "原题库参考答案为 A（注：雷达图亦常用于同时展示多个变量）。"
  },
  {
    "id": "Q-ch3-14",
    "chapterId": "ch3",
    "chapterTitle": "第三章 统计数据的整理",
    "number": 14,
    "stem": "下列哪个选项不是统计表设计所遵循的原则？（　）",
    "options": [
      {
        "key": "A",
        "text": "科学"
      },
      {
        "key": "B",
        "text": "简单"
      },
      {
        "key": "C",
        "text": "美观"
      },
      {
        "key": "D",
        "text": "实用"
      }
    ],
    "answer": "B",
    "explanation": "统计表设计原则通常概括为“科学、实用、简明、美观”，原题将“简单”作为不符项。"
  },
  {
    "id": "Q-ch4-01",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 1,
    "stem": "某种商品年末库存额是（　）。",
    "options": [
      {
        "key": "A",
        "text": "时期指标"
      },
      {
        "key": "B",
        "text": "时点指标"
      },
      {
        "key": "C",
        "text": "相对指标"
      },
      {
        "key": "D",
        "text": "平均指标"
      }
    ],
    "answer": "B",
    "explanation": "年末库存额反映某一时刻的存量水平，不可累加，属于时点指标。"
  },
  {
    "id": "Q-ch4-02",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 2,
    "stem": "下列属于时期指标的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "人口数"
      },
      {
        "key": "B",
        "text": "工资总额"
      },
      {
        "key": "C",
        "text": "设备数"
      },
      {
        "key": "D",
        "text": "物资库存量"
      }
    ],
    "answer": "B",
    "explanation": "工资总额是一定时期内累计发放的总量，属于时期指标；其余均为时点指标。"
  },
  {
    "id": "Q-ch4-03",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 3,
    "stem": "下列不属于实物量单位种类的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "自然计量单位"
      },
      {
        "key": "B",
        "text": "度量衡单位"
      },
      {
        "key": "C",
        "text": "专用单位"
      },
      {
        "key": "D",
        "text": "货币"
      }
    ],
    "answer": "D",
    "explanation": "实物量单位含自然单位、度量衡单位和专用单位；货币属于价值量单位。"
  },
  {
    "id": "Q-ch4-04",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 4,
    "stem": "总量指标数值大小（　）。",
    "options": [
      {
        "key": "A",
        "text": "随总体范围扩大而增加"
      },
      {
        "key": "B",
        "text": "随总体范围扩大而减少"
      },
      {
        "key": "C",
        "text": "随总体范围缩小而增大"
      },
      {
        "key": "D",
        "text": "与总体范围大小无关"
      }
    ],
    "answer": "A",
    "explanation": "总量指标反映总体规模，其数值随总体范围扩大而增加。"
  },
  {
    "id": "Q-ch4-05",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 5,
    "stem": "某地 2022 年轻工业增加值为重工业增加值的 89.9%，该指标为（　）。",
    "options": [
      {
        "key": "A",
        "text": "结构相对指标"
      },
      {
        "key": "B",
        "text": "比例相对指标"
      },
      {
        "key": "C",
        "text": "比较相对指标"
      },
      {
        "key": "D",
        "text": "动态相对指标"
      }
    ],
    "answer": "B",
    "explanation": "轻工业与重工业是同一总体内不同部分的数值之比，属于比例相对指标。"
  },
  {
    "id": "Q-ch4-06",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 6,
    "stem": "比较相对指标可用于（　）的比较。",
    "options": [
      {
        "key": "A",
        "text": "实际水平与计划水平"
      },
      {
        "key": "B",
        "text": "先进单位与落后单位"
      },
      {
        "key": "C",
        "text": "总体某一部分数值与另一部分数值"
      },
      {
        "key": "D",
        "text": "同类现象不同时期"
      }
    ],
    "answer": "B",
    "explanation": "比较相对指标用于同一时间不同空间或不同单位同类现象的对比（如先进与落后单位）。"
  },
  {
    "id": "Q-ch4-07",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 7,
    "stem": "某月份某工厂工人出勤率属于（　）相对数。",
    "options": [
      {
        "key": "A",
        "text": "结构"
      },
      {
        "key": "B",
        "text": "比较"
      },
      {
        "key": "C",
        "text": "强度"
      },
      {
        "key": "D",
        "text": "动态"
      }
    ],
    "answer": "A",
    "explanation": "按原题库口径归为结构相对数（出勤人数占应出勤总人数的比重）。"
  },
  {
    "id": "Q-ch4-08",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 8,
    "stem": "计划成本降低 5%，实际降低 3%，则计划完成程度相对数为（　）。",
    "options": [
      {
        "key": "A",
        "text": "98.1%"
      },
      {
        "key": "B",
        "text": "102.1%"
      },
      {
        "key": "C",
        "text": "101.9%"
      },
      {
        "key": "D",
        "text": "97.9%"
      }
    ],
    "answer": "B",
    "explanation": "降低率计划完成程度 = (1 - 实际降低率) / (1 - 计划降低率) = 97% / 95% ≈ 102.1%。"
  },
  {
    "id": "Q-ch4-09",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 9,
    "stem": "在分组数列中，各组变量值不变，每组次数均增加 20%，加权算术平均数的数值（　）。",
    "options": [
      {
        "key": "A",
        "text": "增加 20%"
      },
      {
        "key": "B",
        "text": "不变化"
      },
      {
        "key": "C",
        "text": "减少 20%"
      },
      {
        "key": "D",
        "text": "无法判断"
      }
    ],
    "answer": "B",
    "explanation": "各组次数等比例增减不改变各组权重比重，加权算术平均数保持不变。"
  },
  {
    "id": "Q-ch4-10",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 10,
    "stem": "在分组数列中，各组变量值都增加 2 倍，每组次数都减少 1/2，算术平均数（　）。",
    "options": [
      {
        "key": "A",
        "text": "不变"
      },
      {
        "key": "B",
        "text": "增加 2 倍"
      },
      {
        "key": "C",
        "text": "减少 1/2"
      },
      {
        "key": "D",
        "text": "无法确定"
      }
    ],
    "answer": "B",
    "explanation": "变量值增加 2 倍即变为原来的 3 倍；次数减半不改变权重比重，故平均数增加 2 倍。"
  },
  {
    "id": "Q-ch4-11",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 11,
    "stem": "权数对算术平均数的影响作用实质上取决于（　）。",
    "options": [
      {
        "key": "A",
        "text": "各组单位数占总体单位数比重的大小"
      },
      {
        "key": "B",
        "text": "变量值本身的大小"
      },
      {
        "key": "C",
        "text": "各组变量值占总体变量值总量比重的大小"
      },
      {
        "key": "D",
        "text": "变量值次数的多少"
      }
    ],
    "answer": "A",
    "explanation": "权数对平均数的影响实质取决于各组次数占总次数的比重（频率结构）。"
  },
  {
    "id": "Q-ch4-12",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 12,
    "stem": "标准差系数为 0.4，均值为 20，则标准差为（　）。",
    "options": [
      {
        "key": "A",
        "text": "80"
      },
      {
        "key": "B",
        "text": "0.02"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "D",
    "explanation": "标准差系数 V = σ / x̄，故 σ = 0.4 × 20 = 8。"
  },
  {
    "id": "Q-ch4-13",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 13,
    "stem": "离中趋势的测定指标中最易受极端数值影响的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "平均差"
      },
      {
        "key": "B",
        "text": "标准差"
      },
      {
        "key": "C",
        "text": "全距"
      },
      {
        "key": "D",
        "text": "标准差系数"
      }
    ],
    "answer": "C",
    "explanation": "全距（极差）仅由最大值与最小值决定，最易受极端值影响。"
  },
  {
    "id": "Q-ch4-14",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 14,
    "stem": "离中趋势的测定指标反映了分配数列的（　）趋势。",
    "options": [
      {
        "key": "A",
        "text": "上升"
      },
      {
        "key": "B",
        "text": "下降"
      },
      {
        "key": "C",
        "text": "集中"
      },
      {
        "key": "D",
        "text": "离中"
      }
    ],
    "answer": "D",
    "explanation": "离中趋势指标反映数据分散和差异程度，即分布的离中趋势。"
  },
  {
    "id": "Q-ch4-15",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 15,
    "stem": "两个总体平均数不等，但标准差相等，则（　）。",
    "options": [
      {
        "key": "A",
        "text": "平均数小，代表性大"
      },
      {
        "key": "B",
        "text": "平均数大，代表性大"
      },
      {
        "key": "C",
        "text": "两个平均数代表性相同"
      },
      {
        "key": "D",
        "text": "无法判断"
      }
    ],
    "answer": "B",
    "explanation": "标准差相同而均值不等时，均值越大标准差系数越小，平均数代表性越大。"
  },
  {
    "id": "Q-ch4-16",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 16,
    "stem": "已知甲、乙两班统计学成绩的标准差分别为 4 分和 6 分，则哪个班成绩相对均衡（　）。",
    "options": [
      {
        "key": "A",
        "text": "甲班"
      },
      {
        "key": "B",
        "text": "乙班"
      },
      {
        "key": "C",
        "text": "一样"
      },
      {
        "key": "D",
        "text": "无法判断"
      }
    ],
    "answer": "D",
    "explanation": "未给出甲、乙两班平均成绩，无法计算标准差系数，故无法判断相对均衡程度。"
  },
  {
    "id": "Q-ch4-17",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 17,
    "stem": "一组数据中出现频数最多的变量值称为（　）。",
    "options": [
      {
        "key": "A",
        "text": "众数"
      },
      {
        "key": "B",
        "text": "中位数"
      },
      {
        "key": "C",
        "text": "四分位数"
      },
      {
        "key": "D",
        "text": "平均数"
      }
    ],
    "answer": "A",
    "explanation": "众数是一组数据中出现频数最多的变量值。"
  },
  {
    "id": "Q-ch4-18",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 18,
    "stem": "下列关于众数的叙述，不正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "一组数据可能存在多个众数"
      },
      {
        "key": "B",
        "text": "众数主要适用于分类数据"
      },
      {
        "key": "C",
        "text": "一组数据的众数是唯一的"
      },
      {
        "key": "D",
        "text": "众数不受极端值的影响"
      }
    ],
    "answer": "C",
    "explanation": "一组数据可能没有众数，也可能存在多个众数，并非唯一。"
  },
  {
    "id": "Q-ch4-19",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 19,
    "stem": "比较两组数据的离散程度最适合的统计量是（　）。",
    "options": [
      {
        "key": "A",
        "text": "极差"
      },
      {
        "key": "B",
        "text": "平均差"
      },
      {
        "key": "C",
        "text": "标准差"
      },
      {
        "key": "D",
        "text": "离散系数"
      }
    ],
    "answer": "D",
    "explanation": "离散系数（标准差系数）消除均值与量纲影响，最适合比较两组数据的相对离散程度。"
  },
  {
    "id": "Q-ch4-20",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 20,
    "stem": "一组样本数据为 3, 3, 1, 5, 13, 12, 11, 9, 7。这组数据的中位数是（　）。",
    "options": [
      {
        "key": "A",
        "text": "3"
      },
      {
        "key": "B",
        "text": "13"
      },
      {
        "key": "C",
        "text": "7.1"
      },
      {
        "key": "D",
        "text": "7"
      }
    ],
    "answer": "D",
    "explanation": "排序为 1, 3, 3, 5, 7, 9, 11, 12, 13，共 9 个数，第 5 个中位数为 7。"
  },
  {
    "id": "Q-ch4-21",
    "chapterId": "ch4",
    "chapterTitle": "第四章 统计数据描述",
    "number": 21,
    "stem": "在某行业中随机抽取 10 家企业，第一季度的利润额（单位：万元）分别是：72, 63.1, 54.7, 54.3, 29, 26.9, 25, 23.9, 23, 20。该组数据的标准差为（　）。",
    "options": [
      {
        "key": "A",
        "text": "28.46"
      },
      {
        "key": "B",
        "text": "19.54"
      },
      {
        "key": "C",
        "text": "27.95"
      },
      {
        "key": "D",
        "text": "381.94"
      }
    ],
    "answer": "B",
    "explanation": "按样本标准差 s = √[Σ(x-x̄)²/(n-1)] 计算得 s ≈ 19.54 万元。"
  },
  {
    "id": "Q-ch5-01",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 1,
    "stem": "在抽样推断中，必须遵循（　）原则抽取样本。",
    "options": [
      {
        "key": "A",
        "text": "随意原则"
      },
      {
        "key": "B",
        "text": "随机原则"
      },
      {
        "key": "C",
        "text": "可比原则"
      },
      {
        "key": "D",
        "text": "对等原则"
      }
    ],
    "answer": "B",
    "explanation": "抽样推断必须坚持随机原则，确保总体每个单位都有同等被抽中的机会。"
  },
  {
    "id": "Q-ch5-02",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 2,
    "stem": "估计量的含义是指（　）。",
    "options": [
      {
        "key": "A",
        "text": "用来估计总体参数的统计量的名称"
      },
      {
        "key": "B",
        "text": "用来估计总体参数的统计量的具体数值"
      },
      {
        "key": "C",
        "text": "总体参数的名称"
      },
      {
        "key": "D",
        "text": "总体参数的具体数值"
      }
    ],
    "answer": "A",
    "explanation": "估计量指用于估计总体参数的样本统计量公式/名称；具体算出的数值称估计值。"
  },
  {
    "id": "Q-ch5-03",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 3,
    "stem": "样本指标和总体指标（　）。",
    "options": [
      {
        "key": "A",
        "text": "前者是确定值，后者是随机变量"
      },
      {
        "key": "B",
        "text": "前者是随机变量，后者是确定值"
      },
      {
        "key": "C",
        "text": "两者均是确定值"
      },
      {
        "key": "D",
        "text": "两者均是随机变量"
      }
    ],
    "answer": "B",
    "explanation": "抽样前样本指标随抽选结果波动，是随机变量；总体指标是客观唯一确定的常数。"
  },
  {
    "id": "Q-ch5-04",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 4,
    "stem": "根据一个具体的样本求出的总体均值的 95% 的置信区间（　）。",
    "options": [
      {
        "key": "A",
        "text": "以 95% 的概率包含总体均值"
      },
      {
        "key": "B",
        "text": "以 5% 的可能性包含总体均值"
      },
      {
        "key": "C",
        "text": "一定包含总体均值"
      },
      {
        "key": "D",
        "text": "要么包含总体均值，要么不包含总体均值"
      }
    ],
    "answer": "D",
    "explanation": "单个具体样本算出的置信区间已固定，它要么包含总体均值，要么不包含总体均值。"
  },
  {
    "id": "Q-ch5-05",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 5,
    "stem": "95% 的置信区间是指（　）。",
    "options": [
      {
        "key": "A",
        "text": "总体参数有 95% 的概率落在某一个特定的区间"
      },
      {
        "key": "B",
        "text": "总体参数有 5% 的概率落在某一个特定的区间"
      },
      {
        "key": "C",
        "text": "在用同样的方法构造总体参数的多个区间中，有 95% 的区间包含该总体参数"
      },
      {
        "key": "D",
        "text": "在用同样的方法构造总体参数的多个区间中，有 95% 的区间不包含该总体参数"
      }
    ],
    "answer": "C",
    "explanation": "95% 置信水平指重复抽样构造大量区间时，约有 95% 的区间会包含真实总体参数。"
  },
  {
    "id": "Q-ch5-06",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 6,
    "stem": "如果样本单位数减少到原来的一半，在简单随机抽样条件下，抽样平均误差将会（　）。",
    "options": [
      {
        "key": "A",
        "text": "减少一半"
      },
      {
        "key": "B",
        "text": "扩大 1 倍"
      },
      {
        "key": "C",
        "text": "扩大 2 倍"
      },
      {
        "key": "D",
        "text": "是原来的 √2 倍"
      }
    ],
    "answer": "D",
    "explanation": "抽样平均误差与 √n 成反比，n 减为 1/2 时，误差变为原来的 √2 倍。"
  },
  {
    "id": "Q-ch5-07",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 7,
    "stem": "从纯理论出发，在直观上最符合随机原则的抽样方式是（　）。",
    "options": [
      {
        "key": "A",
        "text": "简单随机抽样"
      },
      {
        "key": "B",
        "text": "类型抽样"
      },
      {
        "key": "C",
        "text": "等距抽样"
      },
      {
        "key": "D",
        "text": "整群抽样"
      }
    ],
    "answer": "A",
    "explanation": "简单随机抽样直接等概率无干预抽取，在理论上最直观地符合随机原则。"
  },
  {
    "id": "Q-ch5-08",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 8,
    "stem": "在同样的情况下不重复抽样的抽样平均误差与重复抽样的平均误差相比是（　）。",
    "options": [
      {
        "key": "A",
        "text": "两者相等"
      },
      {
        "key": "B",
        "text": "前者小于后者"
      },
      {
        "key": "C",
        "text": "前者大于后者"
      },
      {
        "key": "D",
        "text": "无法判断"
      }
    ],
    "answer": "B",
    "explanation": "不重复抽样误差包含修正系数 √[(N-n)/(N-1)] < 1，故小于重复抽样误差。"
  },
  {
    "id": "Q-ch5-09",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 9,
    "stem": "在进行简单随机抽样时，为使抽样平均误差减少 25%，则抽样单位数应该（　）。",
    "options": [
      {
        "key": "A",
        "text": "增加 25%"
      },
      {
        "key": "B",
        "text": "增加 78%"
      },
      {
        "key": "C",
        "text": "增加 1.78%"
      },
      {
        "key": "D",
        "text": "减少 25%"
      }
    ],
    "answer": "B",
    "explanation": "误差变为原来的 0.75 倍，样本量需变为 1/0.75² ≈ 1.778 倍，即增加约 78%。"
  },
  {
    "id": "Q-ch5-10",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 10,
    "stem": "计算必要样本（量）单位数时，若总体方差未知，应当从以下几个可供选择的样本方差中选择数值（　）。",
    "options": [
      {
        "key": "A",
        "text": "最小的"
      },
      {
        "key": "B",
        "text": "任意的"
      },
      {
        "key": "C",
        "text": "最大的"
      },
      {
        "key": "D",
        "text": "适中的"
      }
    ],
    "answer": "C",
    "explanation": "总体方差未知时，按保守原则取可选样本方差中的最大值，以保证抽样精度达标。"
  },
  {
    "id": "Q-ch5-11",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 11,
    "stem": "无偏估计是指（　）。",
    "options": [
      {
        "key": "A",
        "text": "样本统计量的值恰好等于待估的总体参数"
      },
      {
        "key": "B",
        "text": "所有可能样本估计值的数学期望等于待估总体参数"
      },
      {
        "key": "C",
        "text": "样本估计值围绕待估总体参数使其误差最小"
      },
      {
        "key": "D",
        "text": "样本量扩大到和总体单元相等时与总体参数一致"
      }
    ],
    "answer": "B",
    "explanation": "无偏性要求估计量在重复抽样下的数学期望等于待估总体参数。"
  },
  {
    "id": "Q-ch5-12",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 12,
    "stem": "某地区的写字楼月租金的标准差为 80 元，要估计总体均值的 95% 的置信区间，希望的抽样极限误差为 25 元，应抽取的样本量为（　）。",
    "options": [
      {
        "key": "A",
        "text": "20"
      },
      {
        "key": "B",
        "text": "30"
      },
      {
        "key": "C",
        "text": "40"
      },
      {
        "key": "D",
        "text": "50"
      }
    ],
    "answer": "C",
    "explanation": "n = (z·σ / Δ)² = (1.96 × 80 / 25)² ≈ 39.34，向上取整为 40。"
  },
  {
    "id": "Q-ch5-13",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 13,
    "stem": "在参数估计中，要求通过样本的统计量来估计总体参数，评价统计量的标准之一是使它与总体参数的离差越小越好。这种评价标准称为（　）。",
    "options": [
      {
        "key": "A",
        "text": "无偏性"
      },
      {
        "key": "B",
        "text": "有效性"
      },
      {
        "key": "C",
        "text": "一致性"
      },
      {
        "key": "D",
        "text": "充分性"
      }
    ],
    "answer": "B",
    "explanation": "在无偏估计量中方差越小、与参数离差越小越好，这一标准称为有效性。"
  },
  {
    "id": "Q-ch5-14",
    "chapterId": "ch5",
    "chapterTitle": "第五章 抽样与参数估计",
    "number": 14,
    "stem": "在总体均值和总体比率的区间估计中，抽样极限误差由（　）。",
    "options": [
      {
        "key": "A",
        "text": "置信水平确定"
      },
      {
        "key": "B",
        "text": "统计量的抽样标准差确定"
      },
      {
        "key": "C",
        "text": "置信水平和统计量的抽样标准差确定"
      },
      {
        "key": "D",
        "text": "统计量的抽样方差确定"
      }
    ],
    "answer": "C",
    "explanation": "抽样极限误差 Δ = z_(α/2) · SE，同时由置信水平与统计量的抽样标准差决定。"
  },
  {
    "id": "Q-ch6-01",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 1,
    "stem": "假设检验是检验对（　）的假设值是否成立。",
    "options": [
      {
        "key": "A",
        "text": "总体指标"
      },
      {
        "key": "B",
        "text": "样本指标"
      },
      {
        "key": "C",
        "text": "样本均值"
      },
      {
        "key": "D",
        "text": "总体均值"
      }
    ],
    "answer": "A",
    "explanation": "假设检验针对总体参数（总体指标）提出假设，利用样本信息判断是否拒绝。"
  },
  {
    "id": "Q-ch6-02",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 2,
    "stem": "假设检验的概率依据是（　）。",
    "options": [
      {
        "key": "A",
        "text": "小概率原理"
      },
      {
        "key": "B",
        "text": "最大似然原理"
      },
      {
        "key": "C",
        "text": "大数定律"
      },
      {
        "key": "D",
        "text": "中心极限定理"
      }
    ],
    "answer": "A",
    "explanation": "假设检验的逻辑与概率依据是“小概率事件在一次试验中几乎不会发生”的原理。"
  },
  {
    "id": "Q-ch6-03",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 3,
    "stem": "下面有关小概率原则说法中正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "小概率原则事件就是不可能事件"
      },
      {
        "key": "B",
        "text": "它是指当一个事件的概率不大于充分小的界限 α (0 < α < 1) 时，可认为该事件为不可能事件"
      },
      {
        "key": "C",
        "text": "基于“小概率原则”完全可以对某一事件发生与否作出正确判断"
      },
      {
        "key": "D",
        "text": "总体推断中可以不予考虑的事件"
      }
    ],
    "answer": "B",
    "explanation": "小概率原理指当事件概率 ≤ 充分小阈值 α 时，在一次试验中可视为几乎不可能发生。"
  },
  {
    "id": "Q-ch6-04",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 4,
    "stem": "当备择假设为 μ ≥ μ₀ 时，此时的假设检验称为（　）。",
    "options": [
      {
        "key": "A",
        "text": "双侧检验"
      },
      {
        "key": "B",
        "text": "右侧检验"
      },
      {
        "key": "C",
        "text": "左侧检验"
      },
      {
        "key": "D",
        "text": "显著性检验"
      }
    ],
    "answer": "B",
    "explanation": "备择假设指向上界方向（严格写为 H₁: μ > μ₀）时为右侧检验。"
  },
  {
    "id": "Q-ch6-05",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 5,
    "stem": "农业技术上要求，种子坏芽率不得高于 20%，为了检验某公司种子是否合格，需要选择的原假设和备择假设是（　）。",
    "options": [
      {
        "key": "A",
        "text": "H₀: μ ≥ 20%，H₁: μ < 20%"
      },
      {
        "key": "B",
        "text": "H₀: μ ≤ 20%，H₁: μ > 20%"
      },
      {
        "key": "C",
        "text": "H₀: P ≤ 20%，H₁: P > 20%"
      },
      {
        "key": "D",
        "text": "H₀: P ≥ 20%，H₁: P < 20%"
      }
    ],
    "answer": "C",
    "explanation": "坏芽率属于总体比率 P，“不得高于 20%”放入原假设 H₀: P ≤ 20%，备择 H₁: P > 20%。"
  },
  {
    "id": "Q-ch6-06",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 6,
    "stem": "如果是总体方差已知，正态分布、大样本数据的均值检验，应该采用（　）。",
    "options": [
      {
        "key": "A",
        "text": "t 检验"
      },
      {
        "key": "B",
        "text": "z 检验"
      },
      {
        "key": "C",
        "text": "χ² 检验"
      },
      {
        "key": "D",
        "text": "以上都不对"
      }
    ],
    "answer": "B",
    "explanation": "总体方差已知或大样本均值检验采用标准正态分布的 z 检验。"
  },
  {
    "id": "Q-ch6-07",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 7,
    "stem": "在假设检验中，原假设和备选假设（　）。",
    "options": [
      {
        "key": "A",
        "text": "都有可能成立"
      },
      {
        "key": "B",
        "text": "都有可能不成立"
      },
      {
        "key": "C",
        "text": "只有一个成立而且必有一个成立"
      },
      {
        "key": "D",
        "text": "原假设一定成立，备选假设不一定成立"
      }
    ],
    "answer": "B",
    "explanation": "原题库标 B；按统计学标准定义，H₀ 与 H₁ 互斥且完备，只有一个成立且必有一个成立（C）。",
    "note": "原题库标注答案为 B；但按统计学标准定义，原假设与备择假设互斥且完备，通常应选 C，复习时请结合授课要求确认。"
  },
  {
    "id": "Q-ch6-08",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 8,
    "stem": "一种鲜花花期要求不低于 5 天，要检验鲜花保鲜时长是否符合标准要求，建立的原假设和备选假设就为（　）。",
    "options": [
      {
        "key": "A",
        "text": "H₀: μ = 5，H₁: μ ≠ 5"
      },
      {
        "key": "B",
        "text": "H₀: μ ≠ 5，H₁: μ > 5"
      },
      {
        "key": "C",
        "text": "H₀: μ ≤ 5，H₁: μ > 5"
      },
      {
        "key": "D",
        "text": "H₀: μ ≥ 5，H₁: μ < 5"
      }
    ],
    "answer": "D",
    "explanation": "“不低于 5 天”含等号置于原假设 H₀: μ ≥ 5，检验是否偏低则备择为 H₁: μ < 5。"
  },
  {
    "id": "Q-ch6-09",
    "chapterId": "ch6",
    "chapterTitle": "第六章 假设检验",
    "number": 9,
    "stem": "若检验的原假设为 H₀: μ ≤ μ₀，则拒绝域为（　）。",
    "options": [
      {
        "key": "A",
        "text": "z > z_α（原题印误为 z > μ_α）"
      },
      {
        "key": "B",
        "text": "z < -z_α"
      },
      {
        "key": "C",
        "text": "z > z_(α/2) 或 z < -z_(α/2)（原题印误为均小于）"
      },
      {
        "key": "D",
        "text": "z > z_α 或 z < -z_α"
      }
    ],
    "answer": "A",
    "explanation": "H₀: μ ≤ μ₀ 为右侧检验，拒绝域在右尾 z > z_α（原题选项印误为 μ_α）。"
  },
  {
    "id": "Q-ch8-01",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 1,
    "stem": "相关关系的种类按其涉及变量多少可分为（　）。",
    "options": [
      {
        "key": "A",
        "text": "正相关和负相关"
      },
      {
        "key": "B",
        "text": "单相关和复相关"
      },
      {
        "key": "C",
        "text": "线性相关和非线性相关"
      },
      {
        "key": "D",
        "text": "不相关、不完全相关、完全相关"
      }
    ],
    "answer": "B",
    "explanation": "按涉及变量个数分为单相关（两变量）与复相关（多变量）。"
  },
  {
    "id": "Q-ch8-02",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 2,
    "stem": "相关分析是研究（　）。",
    "options": [
      {
        "key": "A",
        "text": "变量之间的数量关系"
      },
      {
        "key": "B",
        "text": "变量之间的变动关系"
      },
      {
        "key": "C",
        "text": "变量之间的相互关系的密切程度"
      },
      {
        "key": "D",
        "text": "变量之间的因果关系"
      }
    ],
    "answer": "C",
    "explanation": "相关分析侧重研究变量之间相互关系的密切程度和方向。"
  },
  {
    "id": "Q-ch8-03",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 3,
    "stem": "下列关系中，属于正相关关系的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "在合理限度内，施肥量与农作物平均亩产之间的关系"
      },
      {
        "key": "B",
        "text": "产品产量与单位产品成本之间的关系"
      },
      {
        "key": "C",
        "text": "商品的流通费用与销售利润之间的关系"
      },
      {
        "key": "D",
        "text": "流通费用率与商品销售量之间的关系"
      }
    ],
    "answer": "A",
    "explanation": "合理限度内施肥越多亩产越高，二者同向变动，属正相关；其余三项为负相关。"
  },
  {
    "id": "Q-ch8-04",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 4,
    "stem": "相关系数的取值范围是（　）。",
    "options": [
      {
        "key": "A",
        "text": "0 < r < 1"
      },
      {
        "key": "B",
        "text": "-1 < r < 1"
      },
      {
        "key": "C",
        "text": "|r| ≤ 1"
      },
      {
        "key": "D",
        "text": "0 < r ≤ 1"
      }
    ],
    "answer": "C",
    "explanation": "相关系数 r 的取值范围为 [-1, 1]，即 |r| ≤ 1。"
  },
  {
    "id": "Q-ch8-05",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 5,
    "stem": "如果两个变量之间的样本相关系数为负 0.6，说明这两个变量之间（　）。",
    "options": [
      {
        "key": "A",
        "text": "不存在相关关系"
      },
      {
        "key": "B",
        "text": "相关程度很低"
      },
      {
        "key": "C",
        "text": "相关程度很高"
      },
      {
        "key": "D",
        "text": "中度相关"
      }
    ],
    "answer": "D",
    "explanation": "r = -0.6，|r| = 0.6 落在 (0.5, 0.8] 区间内，属中度负相关。"
  },
  {
    "id": "Q-ch8-06",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 6,
    "stem": "下列现象的相关密切程度最高的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "某商店的职工人数与商品销售额之间的相关系数 0.87"
      },
      {
        "key": "B",
        "text": "流通费用水平与利润率之间的相关系数为 -0.94"
      },
      {
        "key": "C",
        "text": "商品销售额与利润率之间的相关系数为 0.51"
      },
      {
        "key": "D",
        "text": "商品销售额与流通费用水平的相关系数为 -0.81"
      }
    ],
    "answer": "B",
    "explanation": "比较相关密切程度看 |r| 大小，|-0.94| = 0.94 最大。"
  },
  {
    "id": "Q-ch8-07",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 7,
    "stem": "当所有的观察值都落在回归直线 y_c = a + bx 上，则 x 与 y 之间的相关系数是（　）。",
    "options": [
      {
        "key": "A",
        "text": "r = 0"
      },
      {
        "key": "B",
        "text": "r = 1"
      },
      {
        "key": "C",
        "text": "r = -1"
      },
      {
        "key": "D",
        "text": "|r| = 1"
      }
    ],
    "answer": "D",
    "explanation": "所有点都落在回归直线上表明完全线性相关，但未指明斜率正负，故 |r| = 1。"
  },
  {
    "id": "Q-ch8-08",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 8,
    "stem": "在回归直线 y_c = a + bx 上，则 b 表示（　）。",
    "options": [
      {
        "key": "A",
        "text": "当 x 增加一个单位时，y 增加 a 的数量"
      },
      {
        "key": "B",
        "text": "当 y 增加一个单位时，x 增加 b 的数量"
      },
      {
        "key": "C",
        "text": "当 x 增加一个单位时，y 的平均增加量"
      },
      {
        "key": "D",
        "text": "当 y 增加一个单位时，x 的平均增加量"
      }
    ],
    "answer": "C",
    "explanation": "回归系数（斜率）b 表示自变量 x 每增加 1 个单位时，因变量 y 的平均变动量。"
  },
  {
    "id": "Q-ch8-09",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 9,
    "stem": "回归系数和相关系数的符号是一致的，其符号均可用来判断现象是（　）。",
    "options": [
      {
        "key": "A",
        "text": "正相关还是负相关"
      },
      {
        "key": "B",
        "text": "线性相关还是非线性相关"
      },
      {
        "key": "C",
        "text": "单相关还是复相关"
      },
      {
        "key": "D",
        "text": "完全相关还是不完全相关"
      }
    ],
    "answer": "A",
    "explanation": "回归系数 b 与相关系数 r 符号始终一致，共同反映正相关还是负相关。"
  },
  {
    "id": "Q-ch8-10",
    "chapterId": "ch8",
    "chapterTitle": "第八章 相关与回归分析",
    "number": 10,
    "stem": "经常用来描述变量之间相关关系的图形是（　）。",
    "options": [
      {
        "key": "A",
        "text": "散点图"
      },
      {
        "key": "B",
        "text": "直方图"
      },
      {
        "key": "C",
        "text": "箱线图"
      },
      {
        "key": "D",
        "text": "饼形图"
      }
    ],
    "answer": "A",
    "explanation": "散点图直观呈现两个变量之间是否相关、方向及大致形态。"
  }
];

export const TERM_ITEMS: TermItem[] = [
  {
    "id": "T-01",
    "number": 1,
    "term": "统计学",
    "definition": "搜集、整理、分析和统计数据的方法论科学，研究客观现象总体的数量方面，以认识现象的数量特征、数量关系和数量规律。",
    "clozeKeywords": [
      "搜集、整理、分析和统计数据",
      "数量特征",
      "数量关系",
      "数量规律"
    ]
  },
  {
    "id": "T-02",
    "number": 2,
    "term": "统计总体与总体单位",
    "definition": "统计总体是客观存在的、具有某种共同性质的许多个别单位所组成的集合体；构成总体的每一个个别单位称为总体单位。",
    "clozeKeywords": [
      "共同性质",
      "集合体",
      "每一个个别单位"
    ]
  },
  {
    "id": "T-03",
    "number": 3,
    "term": "统计标志",
    "definition": "说明总体单位特征的名称，分为品质标志（如性别、职业）和数量标志（如年龄、工资）。",
    "clozeKeywords": [
      "品质标志",
      "数量标志"
    ]
  },
  {
    "id": "T-04",
    "number": 4,
    "term": "统计指标",
    "definition": "反映统计总体数量特征的概念及其数值，由指标名称和指标数值两部分构成，包括总量指标、相对指标、平均指标等。",
    "clozeKeywords": [
      "指标名称",
      "指标数值",
      "总量指标",
      "相对指标",
      "平均指标"
    ]
  },
  {
    "id": "T-05",
    "number": 5,
    "term": "指标体系",
    "definition": "由多个相互联系、相互补充的统计指标所组成的整体，用以全面反映现象各方面的数量特征及其相互关系。",
    "clozeKeywords": [
      "相互联系",
      "相互补充",
      "数量特征"
    ]
  },
  {
    "id": "T-06",
    "number": 6,
    "term": "变量",
    "definition": "可变的数量标志或指标的取值。按取值是否连续，分为连续变量（取值连续不断，可无限分割）和离散变量（取值只能以整数断开）。",
    "clozeKeywords": [
      "连续变量",
      "无限分割",
      "离散变量",
      "整数断开"
    ]
  },
  {
    "id": "T-07",
    "number": 7,
    "term": "统计分组",
    "definition": "根据研究任务的要求，按某一标志将总体划分为若干性质不同的组或部分，以区分现象类型、揭示内部构成和依存关系。",
    "clozeKeywords": [
      "某一标志",
      "性质不同的组",
      "依存关系"
    ]
  },
  {
    "id": "T-08",
    "number": 8,
    "term": "次数分布（分配数列）",
    "definition": "在统计分组基础上，将总体所有单位按组归类排列所形成的总体单位数在各组间的分布；分布在各组的单位数称为次数（频数）。",
    "clozeKeywords": [
      "按组归类排列",
      "次数（频数）"
    ]
  },
  {
    "id": "T-09",
    "number": 9,
    "term": "总量指标",
    "definition": "反映总体规模、水平的综合指标，表现为绝对数。按反映的时间状况分为时期指标（可累加、与时期长短有关）和时点指标（不可累加、与间隔长短无直接关系）。",
    "clozeKeywords": [
      "绝对数",
      "时期指标",
      "可累加",
      "时点指标",
      "不可累加"
    ]
  },
  {
    "id": "T-10",
    "number": 10,
    "term": "相对指标",
    "definition": "两个相互联系的指标数值之比，用以反映现象的结构、比例、速度、强度等对比关系，如结构相对数、比例相对数、动态相对数等。",
    "clozeKeywords": [
      "数值之比",
      "结构",
      "比例",
      "速度",
      "强度"
    ]
  },
  {
    "id": "T-11",
    "number": 11,
    "term": "平均指标（平均数）",
    "definition": "反映总体各单位某一数量标志一般水平的综合指标，将总体各单位标志值的差异抽象化，如算术平均数、众数、中位数。",
    "clozeKeywords": [
      "一般水平",
      "算术平均数",
      "众数",
      "中位数"
    ]
  },
  {
    "id": "T-12",
    "number": 12,
    "term": "标志变异指标",
    "definition": "反映总体各单位标志值差异程度（离散程度）的综合指标，如极差、方差、标准差、标准差系数。",
    "clozeKeywords": [
      "差异程度",
      "极差",
      "方差",
      "标准差",
      "标准差系数"
    ]
  },
  {
    "id": "T-13",
    "number": 13,
    "term": "抽样误差",
    "definition": "由于抽样的随机性而造成样本指标与总体指标之间的偏差，是抽样调查固有的、不可避免的随机误差。",
    "clozeKeywords": [
      "随机性",
      "固有",
      "不可避免"
    ]
  },
  {
    "id": "T-14",
    "number": 14,
    "term": "样本容量",
    "definition": "一个样本中所包含的单位数目，样本容量越大，样本对总体的代表性越强，抽样误差越小。",
    "clozeKeywords": [
      "单位数目",
      "代表性越强",
      "抽样误差越小"
    ]
  },
  {
    "id": "T-15",
    "number": 15,
    "term": "置信区间（区间估计）",
    "definition": "按一定置信水平，由样本指标构造出的、可能包含总体参数的数值范围；置信水平越高，区间越宽。",
    "clozeKeywords": [
      "置信水平",
      "总体参数",
      "区间越宽"
    ]
  },
  {
    "id": "T-16",
    "number": 16,
    "term": "假设检验",
    "definition": "先对总体参数作出某种假设，再利用样本统计量检验该假设是否成立的统计推断方法。待检验的假设称原假设（H₀），与之对立的称备择假设（H₁）；显著性水平 α 是拒绝原假设所冒风险的概率。",
    "clozeKeywords": [
      "原假设（H₀）",
      "备择假设（H₁）",
      "显著性水平 α",
      "风险的概率"
    ]
  },
  {
    "id": "T-17",
    "number": 17,
    "term": "相关关系",
    "definition": "现象之间客观存在但不严格确定的数量依存关系。相关系数 r 用以测定线性相关的方向和程度：r=0 为无线性相关，|r| 越接近 1 相关程度越高，|r|=1 为完全相关。",
    "clozeKeywords": [
      "不严格确定",
      "r=0",
      "|r|=1"
    ]
  },
  {
    "id": "T-18",
    "number": 18,
    "term": "一元线性回归",
    "definition": "在一个自变量 x 与一个因变量 y 之间拟合直线方程 ŷ = β₀ + β₁x，用以描述 x 变动时 y 的平均变动方向并进行预测。",
    "clozeKeywords": [
      "ŷ = β₀ + β₁x",
      "平均变动方向",
      "预测"
    ]
  },
  {
    "id": "T-19",
    "number": 19,
    "term": "统计指数",
    "definition": "反映不能直接加总的复杂现象总体数量综合变动程度的相对数。综合指数是总指数的基本形式，通过同度量因素将不可加总体转化为可加总体。",
    "clozeKeywords": [
      "不能直接加总",
      "综合变动程度",
      "同度量因素"
    ]
  }
];

export const DESIGN_ITEMS: DesignSchemeItem[] = [
  {
    "id": "D-01",
    "number": 1,
    "title": "调查方案的内容（6 项）",
    "prompt": "简述一份完整统计调查方案应包含哪些基本内容。",
    "steps": [
      "调查目的",
      "调查对象、调查单位和报告单位",
      "调查项目和调查表",
      "调查时间和调查地点",
      "调查方式",
      "制定调查的组织实施计划"
    ],
    "tip": "口诀记忆：目的 → 对象单位 → 项目表 → 时地 → 方式 → 组织计划。"
  },
  {
    "id": "D-02",
    "number": 2,
    "title": "制定调查的组织实施计划（7 步）",
    "prompt": "按先后顺序说明统计调查组织实施计划的 7 个步骤。",
    "steps": [
      "设计问卷",
      "试调查",
      "修改问卷",
      "正式调查",
      "数据整理",
      "数据分析",
      "撰写调查报告"
    ],
    "tip": "口诀记忆：设计 → 试调 → 修改 → 正式 → 整理 → 分析 → 报告。"
  }
];

export const SHORT_ANSWER_ITEMS: ShortAnswerItem[] = [
  {
    "id": "S-01",
    "number": 1,
    "question": "统计分组的原则有哪些？",
    "answer": "（1）周延性，即不遗漏，每一个个体单位都有所归属。（2）互斥性，即不重复，每一个个体单位只能归属于某一组，不能同时归属于另一组。",
    "keyPoints": [
      "周延性：不遗漏，每个个体单位都有所归属",
      "互斥性：不重复，每个个体单位只能归属一组"
    ],
    "clozeKeywords": [
      "周延性",
      "不遗漏",
      "互斥性",
      "不重复"
    ]
  },
  {
    "id": "S-02",
    "number": 2,
    "question": "什么是随机原则？为什么要遵守随机原则？",
    "answer": "随机原则，就是在抽选样本时排除主观上有意识地抽选调查单位，使总体每个单位都有相同的机会被抽中。坚持随机原则，样本有更大可能接近总体结构、代表性更强，抽样误差更小；同时只有随机抽样，抽样误差才可以被描述、事先计算并加以控制。",
    "keyPoints": [
      "定义：排除主观意识，总体每个单位有等概率被抽中",
      "原因一：样本更接近总体结构，代表性强、误差小",
      "原因二：只有随机抽样，误差才可描述、计算和控制"
    ],
    "clozeKeywords": [
      "排除主观",
      "相同的机会",
      "代表性更强",
      "抽样误差更小",
      "描述、事先计算并加以控制"
    ]
  },
  {
    "id": "S-03",
    "number": 3,
    "question": "什么是连续变量和离散变量？并举例说明（各至少列举 2 个变量）。",
    "answer": "连续变量的数值从理论上说是连续不断的，在任意两个数值之间可能有无限个数值，如身高、体重等。离散变量的数值只能以整数计量，如企业数、职工人数等。",
    "keyPoints": [
      "连续变量：理论连续不断，两值间有无限取值（身高、体重）",
      "离散变量：只能以整数计量（企业数、职工人数）"
    ],
    "clozeKeywords": [
      "连续不断",
      "无限个数值",
      "身高、体重",
      "整数计量",
      "企业数、职工人数"
    ]
  },
  {
    "id": "S-04",
    "number": 4,
    "question": "什么是抽样误差？影响抽样误差的因素有哪些？",
    "answer": "抽样误差是由于抽样的随机性而造成样本指标和总体指标之间的误差，这种误差是抽样调查所固有的、不可避免的，也叫随机误差。影响因素：（1）总体标志变动程度；（2）样本容量；（3）抽样方法；（4）抽样的组织形式。",
    "keyPoints": [
      "定义：随机性导致的样本与总体指标之差，固有不可避免",
      "四因素：总体标志变动程度、样本容量、抽样方法、抽样组织形式"
    ],
    "clozeKeywords": [
      "随机性",
      "固有的、不可避免的",
      "总体标志变动程度",
      "样本容量",
      "抽样方法",
      "抽样的组织形式"
    ]
  },
  {
    "id": "S-05",
    "number": 5,
    "question": "什么是标准差系数？为什么要使用标准差系数？",
    "answer": "标准差系数是标准差与均值的比值，用来反映数据的相对离散程度。当两组数据均值不同、计量单位不一样时，不能直接用标准差比较离散程度；标准差系数消除了均值水平和量纲的影响，可以对比不同组数据的相对离散程度。",
    "keyPoints": [
      "定义：标准差与均值的比值，反映相对离散程度",
      "原因：均值或量纲不同时消除水平与单位影响，便于对比"
    ],
    "clozeKeywords": [
      "标准差与均值的比值",
      "相对离散程度",
      "均值不同、计量单位不一样",
      "消除了均值水平和量纲的影响"
    ]
  },
  {
    "id": "S-06",
    "number": 6,
    "question": "统计学的研究对象及特点是什么？",
    "answer": "统计学的研究对象是客观现象的数量方面，包括数量多少、数量关系和数量界限。特点：（1）数量性；（2）差异性；（3）总体性。",
    "keyPoints": [
      "研究对象：客观现象数量方面（数量多少、关系、界限）",
      "三大特点：数量性、差异性、总体性"
    ],
    "clozeKeywords": [
      "数量多少",
      "数量关系",
      "数量界限",
      "数量性",
      "差异性",
      "总体性"
    ]
  },
  {
    "id": "S-07",
    "number": 7,
    "question": "什么是指标体系？为什么要构建指标体系？",
    "answer": "指标体系是由多个相互关联的指标组成的指标群。一个指标只能反映现象的某一个侧面的特征，为了全面深入地认识社会经济现象，就必须采用多个具有相互联系的统计指标来综合反映社会经济现象的整体特征。",
    "keyPoints": [
      "定义：多个相互关联指标组成的指标群",
      "原因：单一指标只反映某侧面，需多指标综合反映整体特征"
    ],
    "clozeKeywords": [
      "相互关联",
      "指标群",
      "某一个侧面",
      "整体特征"
    ]
  },
  {
    "id": "S-08",
    "number": 8,
    "question": "简述统计分组的作用。",
    "answer": "（1）区分不同事物的性质；（2）反映事物的内部构成及其变化规律；（3）揭示现象之间的数量依存关系。",
    "keyPoints": [
      "区分不同事物的性质",
      "反映事物的内部构成及其变化规律",
      "揭示现象之间的数量依存关系"
    ],
    "clozeKeywords": [
      "区分不同事物的性质",
      "内部构成及其变化规律",
      "数量依存关系"
    ]
  },
  {
    "id": "S-09",
    "number": 9,
    "question": "什么是等距次数分布和异距次数分布？它们的应用条件是什么？",
    "answer": "（1）各组组距相同的次数分布称为等距次数分布，适合现象性质差异变动比较均衡的情况。（2）各组组距不同的次数分布称为异距次数分布，适合现象性质差异变动不均衡的情况。",
    "keyPoints": [
      "等距分布：各组组距相同，适合差异变动均衡",
      "异距分布：各组组距不同，适合差异变动不均衡"
    ],
    "clozeKeywords": [
      "各组组距相同",
      "比较均衡",
      "各组组距不同",
      "不均衡"
    ]
  },
  {
    "id": "S-10",
    "number": 10,
    "question": "解释集中趋势和离中趋势，说明这两种度量方法各包括哪些指标（各列举至少 2 个）。",
    "answer": "集中趋势是指一组数据向某一点集中的情况，反映数据的一般水平，例如众数、平均数。离中趋势测定指标反映总体各个个体单位变量值的差异程度，是反映总体次数分布中各变量值变动范围或离散程度的综合指标，例如方差、标准差。",
    "keyPoints": [
      "集中趋势：向某点集中反映一般水平（众数、平均数）",
      "离中趋势：反映差异与离散程度（方差、标准差）"
    ],
    "clozeKeywords": [
      "一般水平",
      "众数、平均数",
      "差异程度",
      "离散程度",
      "方差、标准差"
    ]
  },
  {
    "id": "S-11",
    "number": 11,
    "question": "简述时期指标和时点指标的特点。",
    "answer": "时期数列：指标可累加，数值大小和时期长短有关，通过连续登记获得。时点数列：指标不可累加，数值和间隔长短无直接关系，通过间断登记获得。",
    "keyPoints": [
      "时期指标：可累加、与时期长短有关、连续登记",
      "时点指标：不可累加、与间隔长短无直接关系、间断登记"
    ],
    "clozeKeywords": [
      "可累加",
      "时期长短有关",
      "连续登记",
      "不可累加",
      "间隔长短无直接关系",
      "间断登记"
    ]
  },
  {
    "id": "S-12",
    "number": 12,
    "question": "影响样本容量的因素有哪些？",
    "answer": "（1）总体差异程度：总体方差、标准差越大，所需样本量越大，反之越小。（2）允许误差即抽样极限误差：允许误差越小，精度越高，样本量越大，二者反向变动。（3）概率保证程度：置信程度越高，样本量越大，二者同向变动。",
    "keyPoints": [
      "总体差异程度（正相关）：方差越大所需样本越大",
      "允许误差（反相关）：误差越小精度越高、样本越大",
      "概率保证程度（正相关）：置信度越高样本越大"
    ],
    "clozeKeywords": [
      "总体差异程度",
      "所需样本量越大",
      "允许误差",
      "反向变动",
      "概率保证程度",
      "同向变动"
    ]
  }
];

export const FORMULA_CARDS: FormulaCard[] = [
  {
    "id": "F-01",
    "category": "描述统计",
    "title": "分组加权算术平均数",
    "latex": "\\bar{X} = \\frac{\\sum_{i=1}^{n} X_i f_i}{\\sum_{i=1}^{n} f_i}",
    "condition": "分组次数分布资料（开口组按邻组组距定组中值）"
  },
  {
    "id": "F-02",
    "category": "描述统计",
    "title": "分组加权标准差（总体公式）",
    "latex": "\\sigma = \\sqrt{\\frac{\\sum (X_i - \\bar{X})^2 f_i}{\\sum f_i}}",
    "condition": "PPTX 给定总体公式；样本标准差 s 分母取 n - 1"
  },
  {
    "id": "F-03",
    "category": "区间估计",
    "title": "一个总体均值置信区间（Z 分布）",
    "latex": "\\bar{X} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}",
    "condition": "正态总体方差已知，或非正态总体大样本（方差未知用 s 代 σ）"
  },
  {
    "id": "F-04",
    "category": "区间估计",
    "title": "一个总体均值置信区间（t 分布）",
    "latex": "\\bar{X} \\pm t_{\\alpha/2}(n-1) \\cdot \\frac{s}{\\sqrt{n}}",
    "condition": "正态总体、方差未知、小样本（n < 30）"
  },
  {
    "id": "F-05",
    "category": "区间估计",
    "title": "一个总体比率置信区间",
    "latex": "\\left[\\, p - z_{\\alpha/2}\\sqrt{\\frac{p(1-p)}{n}},\\; p + z_{\\alpha/2}\\sqrt{\\frac{p(1-p)}{n}} \\,\\right]",
    "condition": "大样本比率区间估计（95% 置信水平 z = 1.96）"
  },
  {
    "id": "F-06",
    "category": "假设检验",
    "title": "均值假设检验（Z 检验）",
    "latex": "Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}",
    "condition": "方差已知或大样本（未知用 s 代 σ）；双侧查 1-α/2，单侧查 1-α",
    "note": "常用临界值（α=0.05）：双侧 1.96，单侧 1.645"
  },
  {
    "id": "F-07",
    "category": "假设检验",
    "title": "均值假设检验（t 检验）",
    "latex": "t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}",
    "condition": "小样本且总体方差未知；自由度 df = n - 1，双侧查 α/2，单侧查 α"
  },
  {
    "id": "F-08",
    "category": "假设检验",
    "title": "比率假设检验（Z 检验）",
    "latex": "Z = \\frac{p - \\pi_0}{\\sqrt{\\dfrac{\\pi_0(1-\\pi_0)}{n}}}",
    "condition": "双侧检验查 1-α/2（α=0.05 时 ±1.96），单侧检验查 1-α（1.645）"
  },
  {
    "id": "F-09",
    "category": "相关与回归",
    "title": "相关系数与一元线性回归方程",
    "latex": "r = \\frac{n\\sum X_i Y_i - \\sum X_i \\sum Y_i}{\\sqrt{n\\sum X_i^2 - (\\sum X_i)^2}\\sqrt{n\\sum Y_i^2 - (\\sum Y_i)^2}}",
    "condition": "β̂₁ = [n∑xy - (∑x)(∑y)] / [n∑x² - (∑x)²]；β̂₀ = ȳ - β̂₁x̄",
    "note": "回归线：ŷ = β̂₀ + β̂₁x"
  },
  {
    "id": "F-10",
    "category": "指数体系",
    "title": "三种综合指数与两因素分解",
    "latex": "\\bar{K} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_0} = \\frac{\\sum q_1 p_0}{\\sum q_0 p_0} \\times \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} = \\bar{K}_q \\times \\bar{K}_p",
    "condition": "总变动 = 销售量影响 (∑q₁p₀ - ∑q₀p₀) + 价格影响 (∑p₁q₁ - ∑p₀q₁)",
    "note": "PPTX 记号 K̄, K̄q, K̄p 对应原提纲 I_pq, I_q, I_p"
  }
];

export const CALC_ITEMS: CalcItem[] = [
  {
    "id": "C-01",
    "number": 1,
    "source": "PPTX 第 33 页",
    "category": "calc",
    "title": "加权年龄平均数",
    "prompt": "某咖啡馆将 10 名新招募员工分为四组，分组情况如下，试计算他们的加权年龄平均数。",
    "rawHeaders": [
      "年龄",
      "人数 f"
    ],
    "rawRows": [
      [
        "30 岁以下",
        "3"
      ],
      [
        "30—40 岁",
        "4"
      ],
      [
        "40—50 岁",
        "2"
      ],
      [
        "50 岁以上",
        "1"
      ],
      [
        "合计",
        "10"
      ]
    ],
    "helperHeaders": [
      "年龄",
      "人数 f",
      "组中值 x",
      "x·f"
    ],
    "helperRows": [
      [
        "30 岁以下",
        "3",
        "25",
        "75"
      ],
      [
        "30—40 岁",
        "4",
        "35",
        "140"
      ],
      [
        "40—50 岁",
        "2",
        "45",
        "90"
      ],
      [
        "50 岁以上",
        "1",
        "55",
        "55"
      ],
      [
        "合计",
        "10",
        "—",
        "360"
      ]
    ],
    "helperNote": "按相邻闭口组组距 10 确定开口组组中值：30 岁以下取 25，50 岁以上取 55。",
    "formulaLatex": "\\bar{X} = \\frac{\\sum X_i f_i}{\\sum f_i}",
    "formulaNote": "开口组组中值按相邻组的组距确定。",
    "fields": [
      {
        "id": "xf",
        "label": "∑xf（总年龄）",
        "placeholder": "如 360",
        "kind": "number",
        "expected": 360,
        "tolerance": 0.5,
        "unit": "岁·人"
      },
      {
        "id": "mean",
        "label": "加权平均年龄 X̄",
        "placeholder": "如 36.00",
        "kind": "number",
        "expected": 36,
        "tolerance": 0.05,
        "unit": "岁"
      }
    ],
    "steps": [
      {
        "title": "确定各组组中值",
        "text": "相邻闭口组组距为 10，故四组组中值依次为 25、35、45、55。"
      },
      {
        "title": "代入加权平均公式",
        "latex": "\\bar{X} = \\frac{25\\times 3 + 35\\times 4 + 45\\times 2 + 55\\times 1}{10} = \\frac{75+140+90+55}{10} = \\frac{360}{10} = 36.00\\text{ (岁)}"
      }
    ],
    "finalAnswer": "该 10 名员工的加权年龄平均数为 36.00 岁。"
  },
  {
    "id": "C-02",
    "number": 2,
    "source": "PPTX 第 34 页",
    "category": "calc",
    "title": "平均成绩和标准差",
    "prompt": "已知甲班 50 名同学的物理成绩资料如下，求甲班同学的平均成绩和标准差。",
    "rawHeaders": [
      "学习成绩（分）",
      "人数 f"
    ],
    "rawRows": [
      [
        "60 以下",
        "4"
      ],
      [
        "60—70",
        "10"
      ],
      [
        "70—80",
        "20"
      ],
      [
        "80—90",
        "8"
      ],
      [
        "90—100",
        "8"
      ],
      [
        "合计",
        "50"
      ]
    ],
    "helperHeaders": [
      "学习成绩（分）",
      "人数 f",
      "组中值 x",
      "xf",
      "(x - X̄)²f"
    ],
    "helperRows": [
      [
        "60 以下",
        "4",
        "55",
        "220",
        "1797.76"
      ],
      [
        "60—70",
        "10",
        "65",
        "650",
        "1254.40"
      ],
      [
        "70—80",
        "20",
        "75",
        "1500",
        "28.80"
      ],
      [
        "80—90",
        "8",
        "85",
        "680",
        "619.52"
      ],
      [
        "90—100",
        "8",
        "95",
        "760",
        "2827.52"
      ],
      [
        "合计",
        "50",
        "—",
        "3810",
        "6528.00"
      ]
    ],
    "helperNote": "60 以下按相邻组距 10 取组中值 55；先求均值 X̄ = 76.20，再逐组计算 (x - 76.2)²f。",
    "formulaLatex": "\\bar{X} = \\frac{\\sum xf}{\\sum f}, \\qquad \\sigma = \\sqrt{\\frac{\\sum (x-\\bar{X})^2 f}{\\sum f}}",
    "formulaNote": "PPTX 使用总体标准差公式（分母 ∑f = 50）；若按样本公式（n-1=49），s ≈ 11.54 分。",
    "fields": [
      {
        "id": "mean",
        "label": "平均成绩 X̄",
        "placeholder": "如 76.20",
        "kind": "number",
        "expected": 76.2,
        "tolerance": 0.05,
        "unit": "分"
      },
      {
        "id": "sd",
        "label": "总体标准差 σ",
        "placeholder": "如 11.43",
        "kind": "number",
        "expected": 11.43,
        "tolerance": 0.05,
        "unit": "分"
      }
    ],
    "steps": [
      {
        "title": "计算平均成绩",
        "latex": "\\bar{X} = \\frac{3810}{50} = 76.20\\text{ (分)}"
      },
      {
        "title": "计算加权标准差（总体公式）",
        "latex": "\\sigma = \\sqrt{\\frac{6528}{50}} = \\sqrt{130.56} \\approx 11.43\\text{ (分)}"
      },
      {
        "title": "补充说明（样本标准差）",
        "text": "若题按样本标准差计算：s = √(6528 / 49) ≈ 11.54 分。"
      }
    ],
    "finalAnswer": "甲班同学平均成绩为 76.20 分，标准差约为 11.43 分（样本口径 11.54 分）。"
  },
  {
    "id": "C-03",
    "number": 3,
    "source": "PPTX 第 38 页",
    "category": "calc",
    "title": "总体比率的区间估计（网购比例）",
    "prompt": "学校随机抽查 100 名本科生，发现其中有 36 人经常线上网购。以 95% 置信水平，估计该校本科生经常网购人数占总体比例的置信区间。",
    "rawHeaders": [
      "已知参数",
      "数值"
    ],
    "rawRows": [
      [
        "样本容量 n",
        "100 人"
      ],
      [
        "经常网购人数 x",
        "36 人"
      ],
      [
        "置信水平 1 - α",
        "95%（z = 1.96）"
      ]
    ],
    "formulaLatex": "p \\pm z_{\\alpha/2}\\sqrt{\\frac{p(1-p)}{n}}",
    "formulaNote": "先计算样本比率 p = x / n = 0.36。",
    "fields": [
      {
        "id": "low",
        "label": "置信下限（小数）",
        "placeholder": "如 0.266",
        "kind": "number",
        "expected": 0.266,
        "tolerance": 0.002
      },
      {
        "id": "high",
        "label": "置信上限（小数）",
        "placeholder": "如 0.454",
        "kind": "number",
        "expected": 0.454,
        "tolerance": 0.002
      }
    ],
    "steps": [
      {
        "title": "计算样本比率与临界值",
        "text": "p = 36 / 100 = 0.36；95% 置信水平下 α = 0.05，z_(α/2) = 1.96。"
      },
      {
        "title": "代入总体比率置信区间公式",
        "latex": "0.36 \\pm 1.96\\sqrt{\\frac{0.36\\times 0.64}{100}} = 0.36 \\pm 1.96\\times 0.048 = 0.36 \\pm 0.09408"
      },
      {
        "title": "得到上下限",
        "text": "下限 ≈ 0.2659（26.6%），上限 ≈ 0.4541（45.4%）。"
      }
    ],
    "finalAnswer": "在 95% 置信水平下，经常网购比例的置信区间为 26.6% ~ 45.4%（0.266 ~ 0.454）。"
  },
  {
    "id": "C-04",
    "number": 4,
    "source": "PPTX 第 39 页",
    "category": "calc",
    "title": "总体均值的区间估计（配送时长）",
    "prompt": "某奶茶店随机抽取 64 份外卖订单，统计配送时长，得到均值 22 分钟。已知总体标准差为 4.8 分钟。置信水平取 95%，试估计该店外卖平均配送时长的置信区间。",
    "rawHeaders": [
      "已知参数",
      "数值"
    ],
    "rawRows": [
      [
        "样本容量 n",
        "64 份（大样本）"
      ],
      [
        "样本均值 X̄",
        "22 分钟"
      ],
      [
        "总体标准差 σ",
        "4.8 分钟"
      ],
      [
        "置信水平 1 - α",
        "95%（z = 1.96）"
      ]
    ],
    "formulaLatex": "\\bar{X} \\pm z_{\\alpha/2}\\cdot\\frac{\\sigma}{\\sqrt{n}}",
    "formulaNote": "总体标准差已知且为大样本，使用标准正态分位数 z_(0.025) = 1.96。",
    "fields": [
      {
        "id": "low",
        "label": "置信下限",
        "placeholder": "如 20.82",
        "kind": "number",
        "expected": 20.824,
        "tolerance": 0.03,
        "unit": "分钟"
      },
      {
        "id": "high",
        "label": "置信上限",
        "placeholder": "如 23.18",
        "kind": "number",
        "expected": 23.176,
        "tolerance": 0.03,
        "unit": "分钟"
      }
    ],
    "steps": [
      {
        "title": "计算抽样标准误差",
        "latex": "\\frac{\\sigma}{\\sqrt{n}} = \\frac{4.8}{\\sqrt{64}} = \\frac{4.8}{8} = 0.6"
      },
      {
        "title": "计算置信区间",
        "latex": "22 \\pm 1.96\\times 0.6 = 22 \\pm 1.176 = [20.824,\\; 23.176]"
      }
    ],
    "finalAnswer": "该店外卖平均配送时长的 95% 置信区间为 20.82 ~ 23.18 分钟。"
  },
  {
    "id": "C-05",
    "number": 5,
    "source": "PPTX 第 42 页",
    "category": "calc",
    "title": "总体均值的假设检验（生鲜配送）",
    "prompt": "某生鲜平台宣称，同城配送平均用时不超过 30 分钟。随机抽取 81 笔订单，得到均值 32 分钟，标准差 9 分钟。在显著性水平 95%（即置信水平 95%，α = 0.05）下，检验该平台的说法是否成立。",
    "rawHeaders": [
      "已知参数",
      "数值"
    ],
    "rawRows": [
      [
        "原假设 / 备择",
        "H₀: μ ≤ 30，H₁: μ > 30（右侧）"
      ],
      [
        "样本容量 n",
        "81 笔（大样本）"
      ],
      [
        "样本均值 x̄ / 标准差 s",
        "32 分钟 / 9 分钟"
      ],
      [
        "临界值 z_(0.05)",
        "1.645"
      ]
    ],
    "formulaLatex": "Z = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}",
    "formulaNote": "原题“显著性水平 95%”实指置信水平 95%、显著性水平 α = 0.05；单侧检验临界值 1.645。",
    "fields": [
      {
        "id": "zval",
        "label": "检验统计量 Z",
        "placeholder": "如 2.00",
        "kind": "number",
        "expected": 2.0,
        "tolerance": 0.02
      },
      {
        "id": "decision",
        "label": "检验结论",
        "placeholder": "选择结论",
        "kind": "choice",
        "choices": [
          "拒绝原假设（说法不成立）",
          "不拒绝原假设（说法成立）"
        ],
        "expectedChoice": "拒绝原假设（说法不成立）"
      }
    ],
    "steps": [
      {
        "title": "建立假设（右侧单侧检验）",
        "text": "H₀: μ ≤ 30（平台说法成立），H₁: μ > 30。α = 0.05 时右侧临界值 z_(0.05) = 1.645。"
      },
      {
        "title": "计算检验统计量",
        "latex": "Z = \\frac{32 - 30}{9 / \\sqrt{81}} = \\frac{2}{1} = 2.00"
      },
      {
        "title": "比较与判定",
        "text": "Z = 2.00 > 1.645，落入拒绝域，故拒绝原假设 H₀。"
      }
    ],
    "finalAnswer": "在 95% 置信水平（α = 0.05）下，有充分证据表明配送平均用时超过 30 分钟，平台说法不成立。"
  },
  {
    "id": "C-06",
    "number": 6,
    "source": "PPTX 第 43 页",
    "category": "calc",
    "title": "总体比率的假设检验（健身比例）",
    "prompt": "往年数据显示，大学生每周健身的比例为 40%。今年随机调查 200 名学生，其中 92 人每周健身。取显著性水平 95%（即置信水平 95%，α = 0.05），检验今年健身比例和往年相比是否发生显著变化。",
    "rawHeaders": [
      "已知参数",
      "数值"
    ],
    "rawRows": [
      [
        "原假设 / 备择",
        "H₀: π = 0.40，H₁: π ≠ 0.40（双侧）"
      ],
      [
        "样本容量 n / 健身人数",
        "200 人 / 92 人（p = 0.46）"
      ],
      [
        "双侧临界值 z_(0.025)",
        "±1.96"
      ]
    ],
    "formulaLatex": "Z = \\frac{p - \\pi_0}{\\sqrt{\\dfrac{\\pi_0(1-\\pi_0)}{n}}}",
    "formulaNote": "注意分母使用的是原假设总体比率 π₀ = 0.40，而非样本比率 p = 0.46。",
    "fields": [
      {
        "id": "zval",
        "label": "检验统计量 Z",
        "placeholder": "如 1.732",
        "kind": "number",
        "expected": 1.732,
        "tolerance": 0.02
      },
      {
        "id": "decision",
        "label": "检验结论",
        "placeholder": "选择结论",
        "kind": "choice",
        "choices": [
          "拒绝原假设（有显著变化）",
          "不拒绝原假设（无显著变化）"
        ],
        "expectedChoice": "不拒绝原假设（无显著变化）"
      }
    ],
    "steps": [
      {
        "title": "建立假设（双侧检验）",
        "text": "H₀: π = 0.40，H₁: π ≠ 0.40；p = 92/200 = 0.46；α = 0.05 时双侧临界值 z_(0.025) = 1.96。"
      },
      {
        "title": "计算检验统计量",
        "latex": "Z = \\frac{0.46 - 0.40}{\\sqrt{\\frac{0.40\\times 0.60}{200}}} = \\frac{0.06}{0.034641} \\approx 1.732"
      },
      {
        "title": "比较与判定",
        "text": "|Z| = 1.732 < 1.96，未落入拒绝域，故不拒绝原假设 H₀。"
      }
    ],
    "finalAnswer": "在 95% 置信水平（α = 0.05）下，不能认为今年大学生每周健身比例与往年相比发生了显著变化。"
  },
  {
    "id": "A-01",
    "number": 7,
    "source": "PPTX 第 48 页",
    "category": "analysis",
    "title": "相关系数与一元线性回归（工时与产量）",
    "prompt": "某工厂统计生产工时（x，小时）和产品产量（y，件）的样本数据如下：（1）计算相关系数 r；（2）建立一元线性回归方程；（3）当生产工时为 7 小时时，产品产量应为多少。",
    "rawHeaders": [
      "生产工时 x（小时）",
      "产品产量 y（件）"
    ],
    "rawRows": [
      [
        "3",
        "14"
      ],
      [
        "5",
        "25"
      ],
      [
        "6",
        "30"
      ],
      [
        "8",
        "41"
      ],
      [
        "9",
        "46"
      ]
    ],
    "helperHeaders": [
      "x",
      "y",
      "xy",
      "x²",
      "y²"
    ],
    "helperRows": [
      [
        "3",
        "14",
        "42",
        "9",
        "196"
      ],
      [
        "5",
        "25",
        "125",
        "25",
        "625"
      ],
      [
        "6",
        "30",
        "180",
        "36",
        "900"
      ],
      [
        "8",
        "41",
        "328",
        "64",
        "1681"
      ],
      [
        "9",
        "46",
        "414",
        "81",
        "2116"
      ],
      [
        "合计 31",
        "156",
        "1089",
        "215",
        "5518"
      ]
    ],
    "helperNote": "n = 5，均值 x̄ = 31/5 = 6.2，ȳ = 156/5 = 31.2。",
    "formulaLatex": "r = \\frac{n\\sum xy - \\sum x \\sum y}{\\sqrt{n\\sum x^2 - (\\sum x)^2}\\sqrt{n\\sum y^2 - (\\sum y)^2}}, \\quad \\hat{\\beta}_1 = \\frac{n\\sum xy - \\sum x\\sum y}{n\\sum x^2 - (\\sum x)^2}",
    "formulaNote": "中间计算保留 4 位小数（β̂₁≈5.3421，β̂₀≈-1.9211），避免提前舍入导致预测值偏差。",
    "fields": [
      {
        "id": "rval",
        "label": "相关系数 r",
        "placeholder": "如 0.9999",
        "kind": "number",
        "expected": 0.9999,
        "tolerance": 0.002
      },
      {
        "id": "b1",
        "label": "回归斜率 β̂₁",
        "placeholder": "如 5.3421",
        "kind": "number",
        "expected": 5.3421,
        "tolerance": 0.02
      },
      {
        "id": "b0",
        "label": "截距项 β̂₀",
        "placeholder": "如 -1.9211",
        "kind": "number",
        "expected": -1.9211,
        "tolerance": 0.05
      },
      {
        "id": "pred",
        "label": "x=7 预测产量",
        "placeholder": "如 35.47",
        "kind": "number",
        "expected": 35.47,
        "tolerance": 0.05,
        "unit": "件"
      }
    ],
    "steps": [
      {
        "title": "计算分子与分母核心项",
        "text": "n∑xy - ∑x∑y = 5×1089 - 31×156 = 609；n∑x² - (∑x)² = 5×215 - 961 = 114；n∑y² - (∑y)² = 5×5518 - 24336 = 3254。"
      },
      {
        "title": "（1）相关系数 r",
        "latex": "r = \\frac{609}{\\sqrt{114\\times 3254}} = \\frac{609}{\\sqrt{370956}} \\approx 0.9999\\text{（高度正相关）}"
      },
      {
        "title": "（2）一元线性回归方程",
        "latex": "\\hat{\\beta}_1 = \\frac{609}{114} \\approx 5.3421,\\quad \\hat{\\beta}_0 = 31.2 - 5.342105\\times 6.2 \\approx -1.9211"
      },
      {
        "title": "（3）x = 7 时预测产量",
        "latex": "\\hat{y} = -1.9211 + 5.3421\\times 7 = 35.4736 \\approx 35.47\\text{ (件)}"
      }
    ],
    "finalAnswer": "相关系数 r ≈ 0.9999（高度正相关）；回归方程 ŷ = -1.9211 + 5.3421x（约 -1.92 + 5.34x）；x = 7 时预测产量约 35.47 件。"
  }
];

export const OPEN_ESSAY_ITEM: OpenEssayItem = {
  "id": "O-01",
  "title": "我国 2018—2022 年建筑业增加值描述分析",
  "prompt": "请用统计语言，对我国 2018—2022 年建筑业增加值及其变动情况进行描述分析，字数不少于 200 字。",
  "years": [
    {
      "year": "2018",
      "value": 65493,
      "growth": 4.8
    },
    {
      "year": "2019",
      "value": 70648,
      "growth": 5.2
    },
    {
      "year": "2020",
      "value": 72445,
      "growth": 2.7
    },
    {
      "year": "2021",
      "value": 78741,
      "growth": 1.1
    },
    {
      "year": "2022",
      "value": 83383,
      "growth": 5.5
    }
  ],
  "scoringPoints": [
    "总量趋势：2018—2022 年逐年增长，由 65493 亿元增至 83383 亿元，累计增加 17890 亿元",
    "增速特征：呈“先升后降、再回升”波动态势（逐年报出 4.8%、5.2%、2.7%、1.1%、5.5%）",
    "极值定位：2019 年较快（5.2%），2021 年五年最低（1.1%），2022 年回升至最高（5.5%）",
    "综合研判：宏观经济、固定资产投资及周期影响波动；2022 年总量与增速同步回升，平稳向好"
  ],
  "referenceAnswer": "2018—2022年，我国建筑业增加值总体呈逐年增长态势，由2018年的65493亿元增加到2022年的83383亿元，五年间累计增加约17890亿元，行业规模不断扩大。从增长速度看，年度增长率呈现“先升后降、再回升”的波动态势：2018年比上年增长4.8%，2019年增速回升至5.2%，为这一时期的较高水平；2020年增速明显回落至2.7%；2021年进一步放缓至1.1%，为五年中的最低增速；2022年增速回升至5.5%，增长动能有所恢复。综合来看，五年间建筑业增加值在总量上持续扩大、稳步增长，但年度增长速度并不平稳，受宏观经济、固定资产投资和行业周期等因素影响出现明显波动；2022年总量与增速同步回升，表明行业逐步走出低增速阶段，整体保持平稳发展的态势。",
  "clozeKeywords": [
    "逐年增长态势",
    "65493亿元",
    "83383亿元",
    "17890亿元",
    "先升后降、再回升",
    "5.2%",
    "1.1%",
    "5.5%",
    "宏观经济、固定资产投资和行业周期",
    "总量与增速同步回升"
  ]
};

export const CORRELATION_LEVELS = [
  { code: '01', range: 'r = 0', label: '无线性相关', min: 0, max: 0 },
  { code: '02', range: '|r| ≤ 0.3', label: '极低度相关', min: 0.0001, max: 0.3 },
  { code: '03', range: '0.3 < |r| ≤ 0.5', label: '低度相关', min: 0.3001, max: 0.5 },
  { code: '04', range: '0.5 < |r| ≤ 0.8', label: '中度相关', min: 0.5001, max: 0.8 },
  { code: '05', range: '|r| > 0.8', label: '高度相关', min: 0.8001, max: 0.9999 },
  { code: '06', range: '|r| = 1', label: '完全相关', min: 1, max: 1 },
] as const;
