// Extra, hand-built pieces for a case study, keyed by project slug.
// Text and the usual images still come from Sanity; these add what Sanity's blocks can't show:
// a story photo with the name's meaning, the logo taken apart, sketch → final, colour swatches,
// a lead image for Applications, and what the client said. Each piece shows inside the chapter
// whose id matches (story, the-idea, sketch, colour, applications, client).
import hsCover from '../assets/cases/healsprout/cover.webp';
import hsFishbowl from '../assets/cases/healsprout/fishbowl.webp';
import hsSketch from '../assets/cases/healsprout/sketch.webp';
import hsStorefront from '../assets/cases/healsprout/storefront.webp';
import hsParts from '../assets/cases/healsprout/mark-parts.svg?raw';
import hsMark from '../assets/cases/healsprout/mark.svg?url';
import hsWide from '../assets/cases/healsprout/logo-wide.svg?url';

export const cases = {
  healsprout: {
    tint: '#FAF5EE',
    ink: '#174F54',
    cover: { img: hsCover, alt: 'A woman smiling in warm sunlight with her eyes closed, leaf shadows on the wall behind her' },
    story: {
      photo: hsFishbowl,
      alt: 'A woman resting her head on her arms, smiling at a goldfish in a glass bowl beside a potted plant',
      name: [
        { w: 'Heal', t: 'The calm that ornamental fish bring into a home.' },
        { w: 'Sprout', t: 'Growth, now through organic farming.' },
      ],
    },
    idea: {
      svg: hsParts,
      parts: [
        { id: 'fish', name: 'The fish', t: 'Calm and relaxation.' },
        { id: 'leaf', name: 'The leaf', t: 'Growth, through organic farming.' },
        { id: 'dot', name: 'The dot', t: 'The origin, the centre of everything.' },
        { id: 'human', name: 'The human', t: 'The people both sides help to heal.' },
        { id: 'circle', name: 'The circle', t: 'Yin and yang. Balance.' },
      ],
    },
    sketch: { sketch: hsSketch, mark: hsMark, wide: hsWide },
    colour: [
      { name: 'Deep teal', hex: '#174F54' },
      { name: 'Olive', hex: '#697E4A' },
      { name: 'Gold', hex: '#D2AD57' },
      { name: 'Cream', hex: '#FAF5EE' },
    ],
    applications: { lead: hsStorefront, alt: 'Heal Sprout storefront: the logo above a teal-framed glass front, with potted plants by the door' },
    client: {
      quotes: [
        { t: 'This is very impressive!', o: 'very impress' },
        { t: 'This makes me really happy.', o: 'ithu sema happy' },
      ],
      reply: 'Thank you',
      by: 'Client, Heal Sprout',
    },
  },
};
