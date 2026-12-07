// Hero settings. To change the photo:
// 1. Put a transparent PNG/WebP in /public/images/ (about 2400px tall) plus smaller copies
// 2. Update the paths, `ratio` (width / height) and `eye` below
//    eye.x / eye.y = centre of the iris in % of the image, eye.iris = iris width in % of the image width
export const hero = {
  photo: '/images/shiyan2-2400.webp',
  photoSmall: '/images/shiyan2-1400.webp',
  photoTiny: '/images/shiyan2-900.webp',
  photoAlt: 'Portrait of Shiyan SKR',
  ratio: 0.8655,
  eye: { x: 57.4, y: 31.7, iris: 1.92 },
  walls: ['VISUAL', 'DESIGNER'],
  name: 'Shiyan SKR',
  role: 'Visual designer',
  line: 'Brand identities, social content and websites, designed and built in Batticaloa, Sri Lanka.',
  deeper: "Let's go deeper.",
};
