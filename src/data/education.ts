// 教育背景配置
export interface Advisor {
  name: string;
  url: string;
  email: string;
}

export const educations = [
  {
    id: 'bfu',
    school: 'Beijing Forestry University',
    degree: 'M.S. in Forest Science',
    direction: 'Quantitative Remote Sensing (Supervised by Prof. Jingyi Jiang)',
    note: 'Joint supervision with Beijing Normal University in Remote Sensing (Supervised by Prof. Jianbo Qi)',
    location: 'China',
    period: 'Sep. 2024 - Present',
    Weighted Average Score: '89.76/100',
    advisors: [
      {
        name: 'Prof. Jingyi Jiang',
        url: 'https://www.researchgate.net/profile/Jingyi-Jiang-2',
        email: 'jiangjingyi@bjfu.edu.cn',
      },
      {
        name: 'Prof. Jianbo Qi',
        url: 'https://www.researchgate.net/profile/Jianbo-Qi-2',
        email: 'jianboqi@bnu.edu.cn',
      },
    ] as Advisor[],
    courses: [] as { name: string; score: number }[],
  },
  {
    id: 'sxau',
    school: 'Shanxi Agricultural University',
    degree: 'B.S. in Geographic Information Science',
    direction: null,
    note: null,
    location: 'China',
    period: 'Sep. 2020 - Jun. 2024',
    Weighted Average Score: '88.33/100',
    advisors: [] as Advisor[],
    courses: [
      { name: 'Geographic Information System', score: 96.4 },
      { name: 'Principles and Applications of GPS', score: 96.5 },
      { name: 'C++ Object-Oriented Programming', score: 95.8 },
      { name: 'Surveying', score: 94 },
      { name: 'Global Change and Earth System Science', score: 99.26 },
    ],
  },
];
