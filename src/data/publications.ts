// 发表论文配置
export interface PublicationItem {
  authors: string;
  year?: string;
  title: string;
  info?: string;
  link?: string;
  status?: string;
}

export const publications: PublicationItem[] = [
  {
    authors: 'Hu, F., Chen, Y., Jiang, J., et al.',
    year: '2026',
    title:
      'Retrieval of LAI and chlorophyll content over heterogeneous apple orchards using a 3D radiative transfer model acceleration algorithm and PlanetScope imagery',
    info: 'Plant Phenomics, Q1, IF=8.2',
    link: 'https://doi.org/10.1016/j.plaphe.2026.100315',
    status: 'Accepted',
  },
  {
    authors: 'Hu, F., Jiang, J., Qi, J., et al.',
    title:
      'An analytically accelerated 3D radiative transfer model integrating canopy structure, biochemistry, and soil reflectance',
    info: 'Remote Sensing of Environment, Q1, IF=12.3',
    status: 'Under Review',
  },
  {
    authors: 'Jiang, J., Hu, F., Qi, J., et al.',
    title: 'Differentiable Accelerated 3D Radiative Transfer Modeling for Canopy Parameters Retrieval',
    info: '',
    status: 'Manuscript Completed',
  },
  {
    authors: 'Hu, F. & Xing, S.',
    title: 'Abandoned Farmland Monitoring Platform V1.0',
    info: '2023SR0382179',
    status: 'Software Copyright (Authorized)',
  },
];
