// Extra, hand-built pieces for a case study, keyed by project slug.
// Text and the usual images still come from Sanity; these add what Sanity's blocks can't show:
// a story photo with the name's meaning, the logo taken apart, sketch → final, colour swatches,
// a lead image for Applications, and what the client said. Each piece shows inside the chapter
// whose id matches (story, the-idea, sketch, colour, applications, client).
import hsFishbowl from '../assets/cases/healsprout/fishbowl.webp';
import hsSketch from '../assets/cases/healsprout/sketch.webp';
import hsStorefront from '../assets/cases/healsprout/storefront.webp';
import hsParts from '../assets/cases/healsprout/mark-parts.svg?raw';
import hsMark from '../assets/cases/healsprout/mark.svg?url';
import hsWide from '../assets/cases/healsprout/logo-wide.svg?url';
import hsVertical from '../assets/cases/healsprout/logo-vertical.svg?url';
import hsChat from '../assets/cases/healsprout/client-chat.webp';

// LittleFlies: the logo PNG from the website files (no SVG yet)
import lfBee from '../assets/cases/littleflies/bee.webp';
import lfVertical from '../assets/cases/littleflies/logo-vertical.webp'; // bee stacked above the wordmark, made from the PNG
// Grace Zone family: the food court and two shops inside it
import gzLogo from '../assets/cases/grace-zone/logo.svg?url';
import gzLogoWhite from '../assets/cases/grace-zone/logo-white.svg?url';
import gzKiosk from '../assets/cases/grace-zone/kiosk.webp';
import gzApron from '../assets/cases/grace-zone/apron.webp';
import gzSign from '../assets/cases/grace-zone/sign.webp';
import csLogo from '../assets/cases/chai-spot/logo.svg?url';
import csLogoCaramel from '../assets/cases/chai-spot/logo-caramel.svg?url';
import csMarkCaramel from '../assets/cases/chai-spot/mark-caramel.svg?url';
import csLogoReversed from '../assets/cases/chai-spot/logo-reversed.svg?url';
import csMug from '../assets/cases/chai-spot/mug.webp';
import csSleeve from '../assets/cases/chai-spot/sleeve.webp';
import csSign from '../assets/cases/chai-spot/sign.webp';
import ccLogo from '../assets/cases/cane-and-crush/logo.svg?url';
import ccLogoGreen from '../assets/cases/cane-and-crush/logo-green.svg?url';
import ccMarkGreen from '../assets/cases/cane-and-crush/mark-green.svg?url';
import ccGlasses from '../assets/cases/cane-and-crush/glasses.webp';
import ccSign from '../assets/cases/cane-and-crush/sign.webp';
import ccCup from '../assets/cases/cane-and-crush/cup.webp';
// AANIVER: logo versions exported from Shiyan's SVG; old logos and mockups cut from the brand refinement deck
import anLogo from '../assets/cases/aaniver/logo.svg?url';
import anLogoGreen from '../assets/cases/aaniver/logo-green.svg?url';
import anLogoBlack from '../assets/cases/aaniver/logo-black.svg?url';
import anLogoWhite from '../assets/cases/aaniver/logo-white.svg?url';
import anIcon from '../assets/cases/aaniver/icon.svg?url';
import anHorizontal from '../assets/cases/aaniver/horizontal.svg?url';
import anEmblem from '../assets/cases/aaniver/emblem-color.svg?url';
import anStage1 from '../assets/cases/aaniver/stage-1.webp';
import anStage2 from '../assets/cases/aaniver/stage-2.webp';
import anPouch from '../assets/cases/aaniver/pouch.webp';
import anTote from '../assets/cases/aaniver/tote.webp';
import anJar from '../assets/cases/aaniver/jar.webp';
import anBox from '../assets/cases/aaniver/box.webp';
// Panaiyamuthu (self-initiated Make a Brand concept): logo versions from Shiyan's SVG, photos and the Instagram slides
import pmLogo from '../assets/cases/panaiyamuthu/logo.svg?url';
import pmMark from '../assets/cases/panaiyamuthu/mark.svg?url';
import pmHorizontal from '../assets/cases/panaiyamuthu/horizontal.svg?url';
import pmSketch from '../assets/cases/panaiyamuthu/sketch.webp';
import pmBoy from '../assets/cases/panaiyamuthu/boy.webp';
import pmClimber from '../assets/cases/panaiyamuthu/climber.webp';
import pmLineup from '../assets/cases/panaiyamuthu/lineup.webp';
import pmWeaving from '../assets/cases/panaiyamuthu/weaving.webp';
import pmGiftBox from '../assets/cases/panaiyamuthu/gift-box.webp';
import pmHandover from '../assets/cases/panaiyamuthu/handover.webp';
const pmSlides = Object.values(import.meta.glob('../assets/cases/panaiyamuthu/slides/*.webp', { eager: true }))
  .map((m) => m.default).sort((a, b) => a.src.localeCompare(b.src));

export const cases = {
  healsprout: {
    tint: '#FAF5EE',
    ink: '#174F54',
    head: { logo: hsMark, bg: '#FAF5EE' }, // header square: the mark on cream
    card: { logo: hsVertical, bg: '#FAF5EE' }, // project-card cover: the full logo on cream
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
    sketch: { sketch: hsSketch, vertical: hsVertical, wide: hsWide },
    colour: [
      { name: 'Deep teal', hex: '#174F54' },
      { name: 'Olive', hex: '#697E4A' },
      { name: 'Gold', hex: '#D2AD57' },
      { name: 'Cream', hex: '#FAF5EE' },
    ],
    applications: { lead: hsStorefront, alt: 'Heal Sprout storefront: the logo above a teal-framed glass front, with potted plants by the door', main: /merch|tote|bag/i }, // main = the large tile
    client: {
      quotes: [
        { t: 'This is very impressive!', o: 'very impress' },
        { t: 'This makes me really happy.', o: 'ithu sema happy' },
      ],
      reply: 'Thank you',
      by: 'Client, Heal Sprout',
      shot: hsChat, // names blurred in the screenshot
    },
  },
  'littleflies-rebranding': {
    head: { logo: lfBee.src, bg: '#FFF9EE' }, // header square: the bee on cream
    card: { logo: lfVertical.src, bg: '#FFF9EE' }, // project-card cover: the vertical logo on cream
  },
  // logos.tiles = the full logo and the mark in the brand's colours, made from Shiyan's SVGs (span: of 6 columns);
  // applications.tiles = local mockups, the first one is the large tile; family = the Grace Zone brands
  'grace-zone-food-court': {
    name: 'Grace Zone',
    tint: '#F2F2F2',
    ink: '#0F110F',
    head: { logo: gzLogo, bg: '#B3B3B3' }, // one complete logo, no separate mark
    card: { logo: gzLogo, bg: '#B3B3B3' },
    logos: {
      tiles: [
        { src: gzLogo, bg: '#B3B3B3', cap: 'Logo', span: 3 },
        { src: gzLogoWhite, bg: '#0F110E', cap: 'Reversed', span: 3, dark: true },
      ],
    },
    colour: [
      { name: 'Charcoal', hex: '#0F110E' },
      { name: 'Light grey', hex: '#EDEDED' },
      { name: 'Grey', hex: '#B3B3B3' },
    ],
    applications: {
      tiles: [
        { img: gzKiosk, cap: 'Kiosk', alt: 'A Grace Zone food kiosk on a street corner, the logo on the white roof panel' },
        { img: gzApron, cap: 'Apron', alt: 'A smiling staff member in a grey apron with the Grace Zone logo, behind a counter' },
        { img: gzSign, cap: 'Hanging sign', alt: 'A round grey hanging sign with the Grace Zone logo on a wall bracket' },
      ],
    },
    family: true,
  },
  'chai-spot-branding': {
    name: 'Chai Spot',
    tint: '#FEF8E0',
    ink: '#62221A',
    head: { logo: csMarkCaramel, bg: '#EBB567' },
    card: { logo: csLogoCaramel, bg: '#EBB567' },
    logos: {
      tiles: [
        { src: csLogoCaramel, bg: '#EBB567', cap: 'Logo', span: 4 },
        { src: csMarkCaramel, bg: '#EBB567', cap: 'Mark', span: 2 },
        { src: csLogoReversed, bg: '#62221A', cap: 'Reversed', span: 6, dark: true },
      ],
    },
    colour: [
      { name: 'Chai brown', hex: '#62221A' },
      { name: 'Caramel', hex: '#EBB567' },
      { name: 'Milk cream', hex: '#FEF8E0' },
    ],
    applications: {
      tiles: [
        { img: csMug, cap: 'Mug', alt: 'A cup of chai in a ceramic mug with the Chai Spot logo, cinnamon sticks and a small menu card beside it' },
        { img: csSleeve, cap: 'Cup sleeve', alt: 'A takeaway cup with a kraft sleeve printed with the Chai Spot logo' },
        { img: csSign, cap: 'Hanging sign', alt: 'A round cream hanging sign with the Chai Spot logo on an iron bracket' },
      ],
    },
    family: true,
  },
  'Cane-and-crush-branding': {
    name: 'Cane & Crush',
    tint: '#EEF6E4',
    ink: '#0B6F29',
    head: { logo: ccMarkGreen, bg: '#0B6F29' },
    card: { logo: ccLogoGreen, bg: '#0B6F29' },
    logos: {
      tiles: [
        { src: ccLogoGreen, bg: '#0B6F29', cap: 'Logo', span: 4, dark: true },
        { src: ccMarkGreen, bg: '#0B6F29', cap: 'Mark', span: 2, dark: true },
        { src: ccLogo, bg: '#FFFFFF', cap: 'On white', span: 6 },
      ],
    },
    colour: [
      { name: 'Cane green', hex: '#0B6F29' },
      { name: 'Lime', hex: '#C8DF51' },
      { name: 'Sun yellow', hex: '#FEDE00' },
    ],
    applications: {
      tiles: [
        { img: ccGlasses, cap: 'Glasses', alt: 'Two glasses of iced sugarcane juice printed with the Cane & Crush logo, on a wooden table with cut cane' },
        { img: ccSign, cap: 'Wall sign', alt: 'A round green wall sign with the Cane & Crush sugarcane character and name' },
        { img: ccCup, cap: 'Cup', alt: 'A takeaway cup with a green lid and the Cane & Crush logo, sugarcane and limes behind it' },
      ],
    },
    family: true,
  },
  'aaniver-brand-identity-refinement': {
    name: 'AANIVER',
    tint: '#F2F2F3',
    ink: '#452465',
    head: { logo: anIcon, bg: '#FFFFFF' },
    card: { logo: anLogo, bg: '#F2F2F3' },
    evolution: {
      tiles: [
        { src: anStage1.src, bg: '#FAF8F2', cap: '01 · Original', alt: 'The original AANIVER logo: hands holding a globe above roots, with the name in Sinhala, English and Tamil', photo: true },
        { src: anStage2.src, bg: '#FAF8F2', cap: '02 · Previous redesign', alt: 'The previous AANIVER logo: a purple circular badge with a grain stalk and the line You are what you eat', photo: true },
        { src: anLogo, bg: '#FAF8F2', cap: '03 · Refined', alt: 'The refined AANIVER logo: three leaves above the name and roots below' },
      ],
    },
    logos: {
      tiles: [
        { src: anLogo, bg: '#FFFFFF', cap: 'Primary logo', span: 4 },
        { src: anIcon, bg: '#FFFFFF', cap: 'Icon', span: 2, mk: true },
        { src: anHorizontal, bg: '#FFFFFF', cap: 'Horizontal', span: 4 },
        { src: anEmblem, bg: '#FFFFFF', cap: 'Emblem', span: 2, mk: true },
        { src: anLogoGreen, bg: '#FFFFFF', cap: 'Green only', span: 2 },
        { src: anLogoBlack, bg: '#FFFFFF', cap: 'Black', span: 2 },
        { src: anLogoWhite, bg: '#64753A', cap: 'White', span: 2, dark: true },
      ],
    },
    colour: [
      { name: 'Deep olive', hex: '#64753A' },
      { name: 'Sage olive', hex: '#829959' },
      { name: 'Signature purple', hex: '#452465' },
      { name: 'Soft white', hex: '#F2F2F3' },
    ],
    applications: {
      tiles: [
        { img: anPouch, cap: 'Porridge mix pouch', alt: 'Front and back of an AANIVER Traditional Porridge Mix pouch in olive and cream, with a bowl of porridge and line drawings of village life' },
        { img: anTote, cap: 'Tote bag', alt: 'A cream tote bag with green handles, the AANIVER logo and leaves at the corners' },
        { img: anJar, cap: 'Chia seed jar', alt: 'A glass jar of chia seeds with an olive lid and an AANIVER label with a purple band' },
        { img: anBox, cap: 'Gift box and cards', alt: 'A kraft gift box, a thank-you card and a swing tag, each with the AANIVER logo, leaves and a purple corner' },
      ],
    },
  },
  'panaiyamuthu-brand-concept': {
    name: 'Panaiyamuthu',
    tint: '#F9ECDF',
    ink: '#4C1704',
    head: { logo: pmMark, bg: '#F9ECDF' },
    card: { logo: pmLogo, bg: '#F9ECDF' },
    // rows of photos inside a chapter (key = chapter id); oneRow keeps them side by side
    rows: {
      story: {
        oneRow: true,
        tiles: [
          { img: pmBoy, cap: 'The taste', alt: 'A smiling boy eating the golden flesh of a palmyra fruit in a sunlit field with palmyra trees behind' },
          { img: pmClimber, cap: 'The tree', alt: 'An elderly climber with a basket and pot climbing a tall palmyra tree at dawn' },
        ],
      },
      packaging: {
        tiles: [
          { img: pmLineup, cap: 'The range', alt: 'The Panaiyamuthu range: palm candy in a woven basket, a bottle of paani, karuppatti and panaattu in woven boxes, and odiyal wrapped in palmyra leaf' },
          { img: pmWeaving, cap: 'Handwoven palmyra leaf', alt: 'Weathered hands weaving a basket from strips of palmyra leaf' },
          { img: pmGiftBox, cap: 'The gift box', alt: 'An open woven gift box with karuppatti, palm candy, panaattu, odiyal and a bottle of paani, sealed with the mark in wax' },
          { img: pmHandover, cap: 'Gift the taste', alt: 'An older person handing a woven Panaiyamuthu gift box to a child at sunset' },
        ],
      },
    },
    story: { at: 'the-name', name: [{ w: 'பனை', t: 'Panai: the palmyra tree.' }, { w: 'அமுது', t: 'Amuthu: nectar, something sweet and precious.' }] },
    sketch: { at: 'identity', sketch: pmSketch, vertical: pmLogo, wide: pmHorizontal, alt: 'Pencil sketches of the cut palmyra fruit and the Tamil name, with the chosen version ticked' },
    logos: {
      tiles: [
        { src: pmLogo, bg: '#FFAF19', cap: 'On nectar yellow', span: 4 },
        { src: pmMark, bg: '#FFFFFF', cap: 'Mark', span: 2 },
      ],
    },
    colour: [
      { name: 'Palmyra brown', hex: '#4C1704' },
      { name: 'Cream', hex: '#F9ECDF' },
      { name: 'Nectar yellow', hex: '#FFAF19' },
      { name: 'Leaf olive', hex: '#898128' },
    ],
    // the Instagram post: shown in the case study (chapter `at`) and in Concepts on the Work page
    insta: {
      at: 'social',
      url: 'https://www.instagram.com/p/Dgh31qimOBp/',
      caption: 'Sri Lanka has millions of palmyra trees. What if their foods felt premium?',
      slides: pmSlides.map((img, i) => ({
        img,
        label: ['Panaiyamuthu · A taste of tradition', 'Make a brand from palmyra', 'From sketch to identity', 'The range', 'Packed to be gifted', 'The craft', 'The palmyra gift box', 'Gift the taste you grew up with', 'Follow for the next one'][i],
        caseStudy: i < 8, // the follow-me end slide only shows on the Work page
      })),
    },
  },
};

// the Grace Zone food court and the shops inside it, in this order
export const family = ['grace-zone-food-court', 'chai-spot-branding', 'Cane-and-crush-branding'];
