// 研究经历配置
export interface ResearchItem {
  id: string;
  title: string;
  period: string;
  image?: string;
  /** 点击按钮后在弹窗中阅读的 PDF 路径 */
  pdfUrl?: string;
  pdfLabel?: string;
  /** 点击按钮后直接跳转的外部链接 */
  linkUrl?: string;
  linkLabel?: string;
  description: string[];
}

export const researches: ResearchItem[] = [
  {
    id: 'analytical-rtm',
    title:
      'An analytically accelerated 3D forest radiative transfer model integrating LAI, biochemistry, and soil reflectance',
    period: 'Dec. 2025 - Present',
    image: '/research/accelerated-model.png',
    pdfUrl: '/research/LAImodel.pdf',
    pdfLabel: 'Read Full Paper',
    description: [
      'Developed an analytical acceleration framework for 3D RTM based on the four-stream radiative transfer theory and the Beer–Lambert law, establishing analytical relationships between canopy reflectance, LAI, leaf properties, and soil reflectance.',
      'Enabled rapid canopy reflectance simulations without repeated 3D ray-tracing by combining LiDAR-derived canopy geometry with analytical relationships, achieving over 100-fold computational acceleration.',
      'Validated the framework against LESS across RAMI-V scenes ( R² > 0.998 and RMSE < 0.005), and UAV multispectral observations acquired over a forest site( R² > 0.98 and RMSE < 0.02).',
    ],
  },
  {
    id: 'differentiable-rtm',
    title: 'Differentiable accelerated 3D radiative transfer modeling for canopy parameters retrieval',
    period: 'Jun. 2025 - Present',
    image: '/research/differentiable-model.png',
    description: [
      'Developed a differentiable 3D radiative transfer acceleration model by integrating a semi-empirical method to establish analytical relationships among canopy reflectance, canopy parameters, and soil reflectance, boosting computational efficiency by 2 orders of magnitude compared to traditional 3D RTM.',
      'Designed an automatic differentiation-based inversion algorithm, integrating LiDAR-reconstructed 3D forest scenes and crop-growth-model-derived 3D maize scenes with UAV imagery; successfully retrieved canopy chlorophyll in both ecosystems, mitigating the underestimation of high chlorophyll values by 1D models.',
    ],
  },
  {
    id: 'apple-orchard',
    title:
      'Retrieval of LAI and chlorophyll content over heterogeneous apple orchards using a 3D radiative transfer model acceleration algorithm and PlanetScope imagery',
    period: 'Jun. 2024 - Jun. 2025',
    image: '/research/appletree.png',
    linkUrl: 'https://www.sciencedirect.com/science/article/pii/S2643651526001524',
    linkLabel: 'Read Full Paper',
    description: [
      'Developed an accelerated 3D RTM incorporating explicit woody structures, substantially reducing near-infrared simulation errors while maintaining the accuracy of complex 3D canopy simulations.',
      'Compared 1D (PROSAIL) and 3D radiative transfer models, coupled with Neural Networks (NN) and Vegetation Indices (VIs), to evaluate their accuracy in estimating LAI and chlorophyll from PlanetScope SuperDove imagery.',
    ],
  },
  {
    id: 'abandoned-cropland',
    title: 'Monitoring and influencing factor analysis of abandoned cropland',
    period: 'Sep. 2021 - Jun. 2023',
    image: '/research/abandoned-farmland.png',
    description: [
      'Developed a Google Earth Engine-based cropland abandonment monitoring platform. Integrated GF-1 WFV imagery and land cover data, applied seasonal NDVI differencing and cropland masking, and implemented decision tree classification for high-precision mapping.',
      'Executed multi-dimensional driver attribution analysis. Synthesized multi-source data including terrain, spatial location, and irrigation conditions to quantitatively assess the impact mechanisms driving the spatiotemporal evolution of cropland abandonment.',
    ],
  },
];
