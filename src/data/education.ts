// 教育背景配置
export const educations = [
  {
    id: 'bfu',
    school: 'Beijing Forestry University',
    degree: 'M.S. in Forest Science',
    direction:
      'Direction: Quantitative Remote Sensing (Supervised by Prof. Jingyi Jiang)',
    note: 'Joint supervision with Beijing Normal University (Supervised by Prof. Jianbo Qi)',
    location: 'China',
    period: 'Sep 2024 - Present',
    gpa: '89.76/100',
    courses: [] as { name: string; score: number }[],
  },
  {
    id: 'sxau',
    school: 'Shanxi Agricultural University',
    degree: 'B.S. in Geographic Information Science',
    direction: null,
    note: null,
    location: 'China',
    period: 'Sep 2020 - Jun 2024',
    gpa: '88.07/100',
    courses: [
      { name: 'Geographic Information System', score: 96.4 },
      { name: 'Principles and Applications of GPS', score: 96.5 },
      { name: 'C++ Object-Oriented Programming', score: 95.8 },
      { name: 'Surveying', score: 94 },
      { name: 'Global Change and Earth System Science', score: 99.26 },
    ],
  },
];
