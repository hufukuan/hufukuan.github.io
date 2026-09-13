// 研究经历配置
export const researches = [
  {
    title:
      'An analytically accelerated forest 3D radiative transfer model integrating LAI, biochemistry, and soil reflectance',
    period: 'Jan 2026 - Present',
    description: [
      'Developed an analytical acceleration framework for 3D RTM by establishing analytical relationships between canopy reflectance and the S terms, LAI, leaf biophysical properties, and soil reflectance.',
      'Integrated LiDAR-derived canopy geometry into the analytical framework for rapid and accurate prediction of canopy reflectance under varying LAI, leaf properties, and soil reflectance without repeated 3D RT simulations.',
      'Demonstrated high simulation accuracy across RAMI-V scenes (R\u00B2 > 0.9985 and RMSE < 0.005), and UAV multispectral observations acquired over a forest site (R\u00B2 = 0.9836 and RMSE = 0.0248).',
    ],
  },
  {
    title: 'Differentiable accelerated 3D radiative transfer modeling for canopy parameters retrieval',
    period: 'Jun 2025 - Present',
    description: [
      'Developed a differentiable 3D radiative transfer acceleration model by integrating a semi-empirical method to establish analytical relationships among canopy reflectance, vegetation parameters, and soil reflectance, boosting computational efficiency by 2 orders of magnitude compared to traditional 3D RTM.',
      'Designed an automatic differentiation-based inversion algorithm using gradient optimization for biochemical parameters retrieval; achieved high consistency with the LESS model (R\u00B2 > 0.99), and successfully estimated canopy chlorophyll in forest and maize plots (RMSE = 5.92 \u00B5g/cm\u00B2, RMSE = 5.21 \u00B5g/cm\u00B2).',
    ],
  },
  {
    title:
      'Retrieval of LAI and chlorophyll content over heterogeneous apple orchards using a 3D radiative transfer model acceleration algorithm and PlanetScope imagery',
    period: 'Jun 2024 - Jun 2025',
    description: [
      'Developed a high-precision accelerated 3D radiative transfer model incorporating explicit woody structures, substantially reducing near-infrared simulation errors while maintaining the accuracy of complex 3D canopy simulations.',
      'Compared 1D (PROSAIL) and 3D radiative transfer models, coupled with Neural Networks (NN) and Vegetation Indices (VIs), to evaluate their accuracy in estimating LAI and chlorophyll from PlanetScope SuperDove imagery.',
    ],
  },
  {
    title: 'Monitoring and influencing factor analysis of abandoned cropland',
    period: 'Sep 2022 - Jun 2024',
    description: [
      'Developed a Google Earth Engine-based cropland abandonment monitoring platform. Integrated GF-1 WFV imagery and land cover data, applied seasonal NDVI differencing and cropland masking, and implemented decision tree classification for high-precision mapping.',
      'Executed multi-dimensional driver attribution analysis. Synthesized multi-source data including terrain, spatial location, and irrigation conditions to quantitatively assess the impact mechanisms driving the spatiotemporal evolution of cropland abandonment.',
    ],
  },
];
