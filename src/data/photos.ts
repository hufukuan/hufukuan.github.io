// 相册配置 —— 按 Photos 文件夹中的顺序（1–10）展示
export interface PhotoItem {
  src: string;
  caption: string;
}

export const photos: PhotoItem[] = [
  {
    src: '/photos/1.jpg',
    caption: 'The 7th National Quantitative Remote Sensing Forum, Changchun',
  },
  {
    src: '/photos/2.jpg',
    caption: 'With collaborators at an academic conference',
  },
  {
    src: '/photos/3.jpg',
    caption: 'Field campaign — canopy sampling in a poplar forest',
  },
  {
    src: '/photos/4.png',
    caption: 'Lab group photo — TetraSpec spectrometer workshop',
  },
  {
    src: '/photos/5.jpg',
    caption: 'Group outing with lab mates',
  },
  {
    src: '/photos/6.jpg',
    caption: 'Poster presentation — 3D accelerated RTM inversion',
  },
  {
    src: '/photos/7.jpg',
    caption: 'With Prof. Jingming Chen',
  },
  {
    src: '/photos/8.png',
    caption: 'Conference moments with fellow researchers',
  },
  {
    src: '/photos/9.jpg',
    caption: 'Oral presentation — Natural Hazards Remote Sensing session',
  },
  {
    src: '/photos/10.png',
    caption: 'AGU Annual Meeting — with a senior researcher beside the accelerated 3D RTM poster',
  },
];
