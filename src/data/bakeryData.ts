export const BRAND = {
  name: 'The Baking Heaven 12',
  founder: 'Niyathi Jain',
  location: 'Chitradurga, Karnataka, India',
  tagline: 'Life is sweeter with a little heaven.',
  supportingMessage: 'Baked from scratch, made from the heart.',
  whatsappNumber: '918792196150',
  whatsappDisplay: '+91 8792196150',
  whatsappUrl: 'https://wa.me/918792196150',
  instagramHandle: '@thebakingheaven12',
  instagramUrl: 'https://www.instagram.com/thebakingheaven12/',
};

const assetUrl = (filename: string) => `${import.meta.env.BASE_URL}assets/images/${filename}`;

/**
 * Central Image Asset Inventory
 * Every authentic photograph is assigned a primary editorial role to avoid visual repetition.
 */
export const BAKERY_ASSETS = {
  logo: {
    src: assetUrl('bakingheaven12-logo.webp'),
    alt: 'The Baking Heaven 12 original bakery emblem',
  },
  heroRingCeremony: {
    src: assetUrl('Elegant_Ring_Ceremony_Cake_1444640a.webp'),
    alt: 'Three-tier biscuit-decorated eggless engagement cake with gold Ring Ceremony topper',
  },
  butterflyRuffle: {
    src: assetUrl('Elegant_Butterfly_Ruffle_Cake_07613c08.webp'),
    alt: 'Cream buttercream celebration cake with blush pink ruffles and butterfly toppers',
  },
  blueBirthdayBento: {
    src: assetUrl('2nd_Birthday_Cake_in_Clamshell_Container_72be76d2.webp'),
    alt: 'Hand-lettered white birthday bento cake with sky-blue detail in a clear clamshell container',
  },
  mochaTwoTier: {
    src: assetUrl('Welcome_Home_Mocha_Cascade_Cake_9c827cc4.webp'),
    alt: 'Two-tier cream celebration cake with piped caramel-toned rosettes, caramelised biscuits, and WELCOME HOME board lettering',
  },
  daisyFloral: {
    src: assetUrl('Daisy_Cake_in_Warm_Sunlight_Shadows_87d3b7d6.webp'),
    alt: 'Ivory frosted cake adorned with palette-knife sculpted blue and white daisies and edible gold leaf centres',
  },
  tuttiFruttiDryCake: {
    src: assetUrl('Candied_Fruit_Cake_in_Clamshell_Container_e09858ab.webp'),
    alt: 'Sliced golden eggless tutti-frutti candied fruit dry cake packed neatly in a clear clamshell container',
  },
  brownieTrio: {
    src: assetUrl('Chocolate_Brownie_Trio_in_Kraft_Box_0145973d.webp'),
    alt: 'Three eggless dark chocolate brownies drizzled with ganache and topped with hazelnuts, rainbow sprinkles, and white chocolate shards in a kraft box',
  },
  anniversaryBox25: {
    src: assetUrl('Elegant_25th_Anniversary_Cake_Box_42c2b750.webp'),
    alt: 'Three-tier quilted pearl and blush floral 25th anniversary cake packaged in a tall clear-window box with wooden knife and candle',
  },
  heartPinkBento: {
    src: assetUrl('Heart-Shaped_Pink_Birthday_Cake_f8aff93c.webp'),
    alt: 'Rose-pink heart-shaped birthday bento cake with pearl sprinkles inside a transparent clamshell box',
  },
  cocoaMiniBento: {
    src: assetUrl('Cozy_Chocolate_Cake_in_Sunlight_04727383.webp'),
    alt: 'Warm cocoa-toned frosted miniature bento cake with piped shell border and miniature dark hearts on parchment',
  },
  whiteRedRoses: {
    src: assetUrl('White_Frosted_Cake_with_Red_Roses_and_Chocolate_Hearts_8313cad3.webp'),
    alt: 'White textured frosted cake decorated with fresh red roses and tiny chocolate hearts on a gold cake board',
  },
  pastelRoseAnniversary: {
    src: assetUrl('Pastel_Anniversary_Rose_Cake_dd186535.webp'),
    alt: 'Soft pastel blush frosted cake with cascading pearl-studded buttercream roses and piped anniversary message',
  },
  chocolateDripCherries: {
    src: assetUrl('Romantic_Chocolate_Drip_Anniversary_Cake_bee0bb4c.webp'),
    alt: 'White buttercream cake with dark chocolate drip, whipped cream rosettes, bright red cherries, and anniversary board script',
  },
  redSweetSixteen: {
    src: assetUrl('Elegant_Red_Velvet_Sweet_Sixteen_5eb290af.webp'),
    alt: 'Crimson textured frosted celebration cake crowned with gold 16 candles, white pearls, and gold Happy Birthday topper',
  },
  berryToppedWhite: {
    src: assetUrl('Berry-Topped_Birthday_Cake_in_Soft_Light_28ea35eb.webp'),
    alt: 'Horizontally combed white buttercream cake topped with fresh strawberries, dark berries, and tiny white blossoms',
  },
  bouquetScarletAffair: {
    src: assetUrl('Glittering_Red_Rose_Bouquet_in_Black_Wrapping_437a379c.webp'),
    alt: 'The Scarlet Affair bouquet of red roses dusted with gold shimmer in black and gold-trimmed wrapping',
  },
  bouquetRosesGolden: {
    src: assetUrl('Red_Roses_and_Golden_Chocolates_3fccbe91.webp'),
    alt: 'Roses & Golden Indulgence bouquet featuring crimson roses and golden-wrapped chocolates in cream paper',
  },
  bouquetChocolateCrimson: {
    src: assetUrl('Luxury_Red_Rose_and_Chocolate_Bouquet_67cf562c.webp'),
    alt: 'Chocolate & Crimson bouquet pairing red roses with chocolate bars in black and gold-edged wrapping',
  },
  bouquetSweetestSurprise: {
    src: assetUrl('Lavender_and_Crimson_Candy_Bouquet_128a4a58.webp'),
    alt: 'The Sweetest Surprise chocolate bouquet accented with dainty white botanical sprigs in blush and cream wrapping',
  },
  bouquetTiedWithLove: {
    src: assetUrl('Chocolate_Bouquet_with_Red_Roses_4fb8c284.webp'),
    alt: 'Tied with Love chocolate and red rose bouquet wrapped in pleated cream sheets with a crimson satin bow',
  },
  bouquetWrappedInRomance: {
    src: assetUrl('Elegant_Red_Rose_Gift_Bouquet_dd576125.webp'),
    alt: 'Wrapped in Romance heart-shaped rose gift arrangement enclosed in sheer white tulle with a red satin ribbon bow',
  },
  bouquetHeartOfHeaven: {
    src: assetUrl('Golden_Timex_Rose_Heart_Bouquet_89158e3b.webp'),
    alt: 'The Heart of Heaven open view showing the heart-shaped red rose arrangement with baby breath, gold spheres, and central gift box',
  },
} as const;

export type GalleryCategory =
  | 'All'
  | 'Birthdays'
  | 'Anniversaries'
  | 'Engagements'
  | 'Bento Cakes'
  | 'Floral & Custom Designs'
  | 'Premium Cakes'
  | 'Dry Cakes'
  | 'Brownies';

export interface GalleryCake {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  categories: Exclude<GalleryCategory, 'All'>[];
  frame: 'arch' | 'scallop' | 'vintage-rect';
  defaultProductCategory: string;
  suggestedStyle: string;
}

export const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Birthdays',
  'Anniversaries',
  'Engagements',
  'Bento Cakes',
  'Floral & Custom Designs',
  'Premium Cakes',
  'Dry Cakes',
  'Brownies',
];

export const GALLERY_CAKES: GalleryCake[] = [
  {
    id: 'ring-ceremony-tier',
    title: 'Three-Tier Biscuit Cascade Engagement Cake',
    subtitle: 'Three-tier textured cream frosting with caramelised biscuit cascade, pearls, and gold Ring Ceremony topper.',
    src: BAKERY_ASSETS.heroRingCeremony.src,
    alt: BAKERY_ASSETS.heroRingCeremony.alt,
    categories: ['Engagements', 'Premium Cakes'],
    frame: 'arch',
    defaultProductCategory: 'Premium or tiered cake',
    suggestedStyle: 'Elegant and Grand',
  },
  {
    id: 'butterfly-ruffle',
    title: 'Blush Ruffle & Butterfly Cake',
    subtitle: 'Swirled cream finish accented with hand-piped blush pink buttercream ruffles and butterfly toppers.',
    src: BAKERY_ASSETS.butterflyRuffle.src,
    alt: BAKERY_ASSETS.butterflyRuffle.alt,
    categories: ['Birthdays', 'Floral & Custom Designs'],
    frame: 'scallop',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Cute and Playful',
  },
  {
    id: 'blue-birthday-bento',
    title: 'Sky-Blue Brushed Birthday Bento',
    subtitle: 'Minimal white frosted miniature cake with brushed sky-blue numeral detail and piped hearts in a clear box.',
    src: BAKERY_ASSETS.blueBirthdayBento.src,
    alt: BAKERY_ASSETS.blueBirthdayBento.alt,
    categories: ['Bento Cakes', 'Birthdays'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Bento cake',
    suggestedStyle: 'Minimal',
  },
  {
    id: 'two-tier-welcome-home',
    title: 'Two-Tier Biscuit Rosette Cascade Cake',
    subtitle: 'Ivory two-tier design with swirling piped rosettes, caramelised biscuits, and board lettering.',
    src: BAKERY_ASSETS.mochaTwoTier.src,
    alt: BAKERY_ASSETS.mochaTwoTier.alt,
    categories: ['Premium Cakes', 'Floral & Custom Designs'],
    frame: 'arch',
    defaultProductCategory: 'Premium or tiered cake',
    suggestedStyle: 'Elegant and Grand',
  },
  {
    id: 'blue-white-daisy',
    title: 'Sculpted Blue & Ivory Daisy Cake',
    subtitle: 'Warm cream buttercream finished with palette-knife daisy petals, edible gold leaf, and script lettering.',
    src: BAKERY_ASSETS.daisyFloral.src,
    alt: BAKERY_ASSETS.daisyFloral.alt,
    categories: ['Floral & Custom Designs', 'Birthdays'],
    frame: 'scallop',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Floral',
  },
  {
    id: 'tutti-frutti-dry-cake',
    title: 'Tutti-Frutti Candied Fruit Dry Cake',
    subtitle: 'Golden, freshly baked tea-time dry cake studded with jewel-toned candied fruit in a clamshell pack.',
    src: BAKERY_ASSETS.tuttiFruttiDryCake.src,
    alt: BAKERY_ASSETS.tuttiFruttiDryCake.alt,
    categories: ['Dry Cakes'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Dry cake',
    suggestedStyle: 'Minimal',
  },
  {
    id: 'brownie-trio-box',
    title: 'Assorted Dark Chocolate Brownie Trio',
    subtitle: 'Three rich chocolate brownies drizzled with dark ganache, roasted nuts, colourful sprinkles, and white chocolate shards.',
    src: BAKERY_ASSETS.brownieTrio.src,
    alt: BAKERY_ASSETS.brownieTrio.alt,
    categories: ['Brownies'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Brownies',
    suggestedStyle: 'Chocolate',
  },
  {
    id: 'white-red-roses',
    title: 'Ivory Cake with Red Roses & Hearts',
    subtitle: 'Crisp white textured frosting arranged with fresh crimson roses and dainty chocolate hearts on a gold board.',
    src: BAKERY_ASSETS.whiteRedRoses.src,
    alt: BAKERY_ASSETS.whiteRedRoses.alt,
    categories: ['Anniversaries', 'Floral & Custom Designs'],
    frame: 'arch',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Floral',
  },
  {
    id: 'sweet-sixteen-crimson',
    title: 'Crimson Textured Cake with Gold 16 Topper',
    subtitle: 'Deep crimson frosted finish with pearl accents, gold number candles, and a script birthday topper.',
    src: BAKERY_ASSETS.redSweetSixteen.src,
    alt: BAKERY_ASSETS.redSweetSixteen.alt,
    categories: ['Birthdays'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Elegant and Grand',
  },
  {
    id: 'chocolate-drip-cherries',
    title: 'Dark Drip & Cherry Rosette Cake',
    subtitle: 'Smooth white frosting crowned with a glossy dark chocolate drip, whipped rosettes, and bright cherries.',
    src: BAKERY_ASSETS.chocolateDripCherries.src,
    alt: BAKERY_ASSETS.chocolateDripCherries.alt,
    categories: ['Anniversaries'],
    frame: 'scallop',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Chocolate',
  },
  {
    id: 'three-tier-25th-box',
    title: 'Three-Tier Quilted Pearl 25th Anniversary Cake',
    subtitle: 'Ivory quilted pearl base, gold-brushed tier, and blush top with roses inside a tall presentation window box.',
    src: BAKERY_ASSETS.anniversaryBox25.src,
    alt: BAKERY_ASSETS.anniversaryBox25.alt,
    categories: ['Anniversaries', 'Premium Cakes', 'Floral & Custom Designs'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Premium or tiered cake',
    suggestedStyle: 'Elegant and Grand',
  },
  {
    id: 'pink-floral-anniversary',
    title: 'Pastel Blush Pearl & Rose Cake',
    subtitle: 'Soft dusty-pink swirl frosting decorated with cascading piped roses, pearls, and handwritten script.',
    src: BAKERY_ASSETS.pastelRoseAnniversary.src,
    alt: BAKERY_ASSETS.pastelRoseAnniversary.alt,
    categories: ['Anniversaries', 'Floral & Custom Designs'],
    frame: 'arch',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Floral',
  },
  {
    id: 'heart-pink-bento',
    title: 'Rose-Pink Heart Bento Cake',
    subtitle: 'Textured rose-pink heart-shaped miniature cake dotted with white pearls in a clear clamshell container.',
    src: BAKERY_ASSETS.heartPinkBento.src,
    alt: BAKERY_ASSETS.heartPinkBento.alt,
    categories: ['Bento Cakes', 'Birthdays'],
    frame: 'scallop',
    defaultProductCategory: 'Bento cake',
    suggestedStyle: 'Cute and Playful',
  },
  {
    id: 'berry-topped-white',
    title: 'Strawberry & Berry-Crowned White Cake',
    subtitle: 'Horizontally combed white buttercream topped with fresh strawberries, dark berries, and tiny blossoms.',
    src: BAKERY_ASSETS.berryToppedWhite.src,
    alt: BAKERY_ASSETS.berryToppedWhite.alt,
    categories: ['Birthdays', 'Floral & Custom Designs'],
    frame: 'arch',
    defaultProductCategory: 'Celebration cake',
    suggestedStyle: 'Minimal',
  },
  {
    id: 'brown-miniature-bento',
    title: 'Warm Cocoa Swirl Miniature Bento',
    subtitle: 'Cocoa-tinted buttercream bento with piped shell border and tiny dark hearts on parchment.',
    src: BAKERY_ASSETS.cocoaMiniBento.src,
    alt: BAKERY_ASSETS.cocoaMiniBento.alt,
    categories: ['Bento Cakes'],
    frame: 'vintage-rect',
    defaultProductCategory: 'Bento cake',
    suggestedStyle: 'Chocolate',
  },
];

export interface CollectionItem {
  id: string;
  editionLabel: string;
  title: string;
  tagline: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  galleryFilter?: GalleryCategory;
  orderCategory: string;
  cardVariant: 'scallop' | 'ribbon' | 'arch' | 'typographic-cheesecake';
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'celebration-cakes',
    editionLabel: 'No. 01 · Signature',
    title: 'Celebration Cakes',
    tagline: 'For the moments worth celebrating.',
    description: 'Single-tier eggless cakes finished with ruffles, fresh florals, berries, or classic drips—tailored to your chosen flavour.',
    imageSrc: BAKERY_ASSETS.butterflyRuffle.src,
    imageAlt: BAKERY_ASSETS.butterflyRuffle.alt,
    galleryFilter: 'Birthdays',
    orderCategory: 'Celebration cake',
    cardVariant: 'ribbon',
  },
  {
    id: 'bento-cakes',
    editionLabel: 'No. 02 · Petite Gift',
    title: 'Bento Cakes',
    tagline: 'Little cakes for big feelings.',
    description: 'Charming miniature eggless cakes nestled in neat boxes—perfect for intimate birthdays, milestones, and sweet notes.',
    imageSrc: BAKERY_ASSETS.blueBirthdayBento.src,
    imageAlt: BAKERY_ASSETS.blueBirthdayBento.alt,
    galleryFilter: 'Bento Cakes',
    orderCategory: 'Bento cake',
    cardVariant: 'scallop',
  },
  {
    id: 'premium-tiered',
    editionLabel: 'No. 03 · Grand Occasions',
    title: 'Premium & Tiered Cakes',
    tagline: 'A little grandeur for your grandest days.',
    description: 'Two-tier and three-tier handcrafted centrepieces bespoke-designed for engagements, milestone anniversaries, and weddings.',
    imageSrc: BAKERY_ASSETS.mochaTwoTier.src,
    imageAlt: BAKERY_ASSETS.mochaTwoTier.alt,
    galleryFilter: 'Premium Cakes',
    orderCategory: 'Premium or tiered cake',
    cardVariant: 'arch',
  },
  {
    id: 'floral-custom',
    editionLabel: 'No. 04 · Bespoke Art',
    title: 'Floral & Custom Cakes',
    tagline: 'Your imagination, our frosting.',
    description: 'Palette-knife sculpted florals, delicate piped rosettes, custom themes, and hand-lettered sentiments.',
    imageSrc: BAKERY_ASSETS.daisyFloral.src,
    imageAlt: BAKERY_ASSETS.daisyFloral.alt,
    galleryFilter: 'Floral & Custom Designs',
    orderCategory: 'Celebration cake',
    cardVariant: 'ribbon',
  },
  {
    id: 'dry-cakes',
    editionLabel: 'No. 05 · Tea-Time Classics',
    title: 'Dry Cakes',
    tagline: 'Simple joys, baked beautifully.',
    description: 'Wholesome, comforting slices baked from scratch—including Tutti Frutti, Biscoff Dry Cake, and No Maida No Sugar loaves.',
    imageSrc: BAKERY_ASSETS.tuttiFruttiDryCake.src,
    imageAlt: BAKERY_ASSETS.tuttiFruttiDryCake.alt,
    galleryFilter: 'Dry Cakes',
    orderCategory: 'Dry cake',
    cardVariant: 'scallop',
  },
  {
    id: 'brownies',
    editionLabel: 'No. 06 · Small-Batch Fudge',
    title: 'Brownies',
    tagline: 'Little squares of happiness.',
    description: 'Rich, fudgy 100% eggless chocolate brownies finished with dark ganache drizzles, nuts, sprinkles, or chocolate shards.',
    imageSrc: BAKERY_ASSETS.brownieTrio.src,
    imageAlt: BAKERY_ASSETS.brownieTrio.alt,
    galleryFilter: 'Brownies',
    orderCategory: 'Brownies',
    cardVariant: 'arch',
  },
];

export type MenuTabId = 'bestsellers' | 'special' | 'cheesecakes';

export interface MenuTab {
  id: MenuTabId;
  label: string;
  subtitle: string;
  items: string[];
}

export const FLAVOUR_MENU: MenuTab[] = [
  {
    id: 'bestsellers',
    label: 'Bestsellers',
    subtitle: 'Beloved house favourites & everyday tea-time indulgences',
    items: [
      'Signature Vanilla',
      'Signature Chocolate',
      'Lotus Biscoff',
      'Black Forest',
      'White Forest',
      'Pineapple',
      'Tutti Frutti Dry Cake',
      'Biscoff Dry Cake',
      'No Maida No Sugar',
      'Brownies',
    ],
  },
  {
    id: 'special',
    label: 'Special Flavours',
    subtitle: 'Rich patisserie pairings, pralines & festive signatures',
    items: [
      'Death by Chocolate',
      'Triple Chocolate Mousse',
      'Royal Rasmalai',
      'Cookies and Cream',
      'Butterscotch',
      'Dry Fruits Loaded',
      'Red Velvet',
      'Praline Cakes — Hazelnut and Almond',
      'Nutella Ferrero',
      'Choco Almond',
      'KitKat Oreo Crunch',
      'Tiramisu',
    ],
  },
  {
    id: 'cheesecakes',
    label: 'Cheesecakes',
    subtitle: 'Velvety eggless cheesecakes in classic & seasonal varieties',
    items: [
      'Lotus Biscoff',
      'Blueberry',
      'Dark Chocolate',
      'Milk Chocolate',
      'White Chocolate',
      'Nutella',
      'Oreo',
      'Seasonal Strawberry',
      'Seasonal Mango',
    ],
  },
];

export const PACKAGING_HIGHLIGHTS = [
  {
    title: 'Window Presentation Boxes',
    postmark: 'For Grand & Tiered Cakes',
    caption:
      'Tall structured white boxes with clear viewing windows so multi-tier creations travel upright and stay visible on arrival.',
    src: BAKERY_ASSETS.anniversaryBox25.src,
    alt: BAKERY_ASSETS.anniversaryBox25.alt,
  },
  {
    title: 'Clear Bento Clamshells',
    postmark: 'For Miniature Celebration Cakes',
    caption:
      'Transparent hinged clamshell containers lined with crisp parchment keep delicate piped lettering and borders protected.',
    src: BAKERY_ASSETS.heartPinkBento.src,
    alt: BAKERY_ASSETS.heartPinkBento.alt,
  },
  {
    title: 'Parchment-Lined Keepsake Boxes',
    postmark: 'Prepared with Care',
    caption:
      'Neatly fitted parchment liners cradle each small bento bake cleanly for safe handover from our kitchen to your celebration.',
    src: BAKERY_ASSETS.cocoaMiniBento.src,
    alt: BAKERY_ASSETS.cocoaMiniBento.alt,
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: 'Are your cakes eggless?',
    answer: 'Yes, all our creations are 100% eggless.',
  },
  {
    question: 'How early should I place an order?',
    answer: 'Please place your order at least two days in advance.',
  },
  {
    question: 'How do I confirm my order?',
    answer:
      'After receiving and approving your personalised quotation, a 50% advance payment is required to confirm your order.',
  },
  {
    question: 'Is the advance refundable?',
    answer: 'The advance payment is non-refundable.',
  },
  {
    question: 'When is the remaining payment due?',
    answer: 'The remaining amount must be paid before dispatch or handover.',
  },
  {
    question: 'Can I customise my cake?',
    answer: 'Yes. Share your preferred flavour, size, design, colours and reference photographs.',
  },
  {
    question: 'Will my cake look exactly like the reference photograph?',
    answer: 'Every cake is handcrafted, so slight variations may occur.',
  },
  {
    question: 'Can I make last-minute changes?',
    answer: 'Last-minute changes cannot be accommodated.',
  },
  {
    question: 'Do you offer pickup or delivery?',
    answer:
      'Pickup is recommended as the safest option. Delivery arrangements can be discussed while placing your order.',
  },
  {
    question: 'Do you offer discounts?',
    answer:
      'Prices reflect the ingredients, time and craftsmanship involved in each creation. Discounts are not offered.',
  },
  {
    question: 'How can I contact you?',
    answer:
      'Send us a text message through WhatsApp or Instagram DM. Please avoid phone calls.',
  },
];

export const INSTAGRAM_POSTCARDS = [
  {
    id: 'ig-1',
    caption: 'Blush Rose Piping',
    src: BAKERY_ASSETS.pastelRoseAnniversary.src,
    alt: BAKERY_ASSETS.pastelRoseAnniversary.alt,
  },
  {
    id: 'ig-2',
    caption: 'Cherry & Dark Drip',
    src: BAKERY_ASSETS.chocolateDripCherries.src,
    alt: BAKERY_ASSETS.chocolateDripCherries.alt,
  },
  {
    id: 'ig-3',
    caption: 'Sweet Sixteen Gold',
    src: BAKERY_ASSETS.redSweetSixteen.src,
    alt: BAKERY_ASSETS.redSweetSixteen.alt,
  },
  {
    id: 'ig-4',
    caption: 'Fresh Berry Crown',
    src: BAKERY_ASSETS.berryToppedWhite.src,
    alt: BAKERY_ASSETS.berryToppedWhite.alt,
  },
];

export interface BouquetItem {
  id: string;
  name: string;
  subtitle: string;
  src: string;
  alt: string;
  defaultStyle: string;
  defaultWrapColour: string;
  defaultFlowerColour: string;
}

export const BOUQUET_ITEMS: BouquetItem[] = [
  {
    id: 'the-scarlet-affair',
    name: 'The Scarlet Affair',
    subtitle: 'Gold-dusted crimson roses framed in dramatic black and antique gold wrapping.',
    src: BAKERY_ASSETS.bouquetScarletAffair.src,
    alt: BAKERY_ASSETS.bouquetScarletAffair.alt,
    defaultStyle: 'Floral bouquet',
    defaultWrapColour: 'Black',
    defaultFlowerColour: 'Red',
  },
  {
    id: 'roses-and-golden-indulgence',
    name: 'Roses & Golden Indulgence',
    subtitle: 'Velvet red roses arranged alongside golden chocolates in crisp ivory wrapping.',
    src: BAKERY_ASSETS.bouquetRosesGolden.src,
    alt: BAKERY_ASSETS.bouquetRosesGolden.alt,
    defaultStyle: 'Flowers and chocolates',
    defaultWrapColour: 'Off-white',
    defaultFlowerColour: 'Red',
  },
  {
    id: 'chocolate-and-crimson',
    name: 'Chocolate & Crimson',
    subtitle: 'A lush cluster of red roses paired with chocolates in black and gold-edged sheets.',
    src: BAKERY_ASSETS.bouquetChocolateCrimson.src,
    alt: BAKERY_ASSETS.bouquetChocolateCrimson.alt,
    defaultStyle: 'Flowers and chocolates',
    defaultWrapColour: 'Black',
    defaultFlowerColour: 'Red',
  },
  {
    id: 'the-sweetest-surprise',
    name: 'The Sweetest Surprise',
    subtitle: 'A generous chocolate arrangement finished with delicate blossoms in blush and cream wrap.',
    src: BAKERY_ASSETS.bouquetSweetestSurprise.src,
    alt: BAKERY_ASSETS.bouquetSweetestSurprise.alt,
    defaultStyle: 'Chocolate bouquet',
    defaultWrapColour: 'Pink',
    defaultFlowerColour: 'White',
  },
  {
    id: 'tied-with-love',
    name: 'Tied with Love',
    subtitle: 'Chocolates and red roses wrapped in pleated cream paper and tied with a crimson satin bow.',
    src: BAKERY_ASSETS.bouquetTiedWithLove.src,
    alt: BAKERY_ASSETS.bouquetTiedWithLove.alt,
    defaultStyle: 'Flowers and chocolates',
    defaultWrapColour: 'Off-white',
    defaultFlowerColour: 'Red',
  },
];

export const BOUQUET_PAIRED_ARRANGEMENT = {
  id: 'heart-gift-arrangement',
  name: 'Wrapped in Romance & The Heart of Heaven',
  subtitle:
    'Two alternate views of the same signature heart-shaped rose gift arrangement—shown both veiled in sheer tulle with a crimson bow and open to reveal the central gift keepsake.',
  defaultStyle: 'Custom gift arrangement',
  defaultWrapColour: 'White',
  defaultFlowerColour: 'Red',
  views: [
    {
      id: 'wrapped-in-romance',
      label: 'Wrapped in Romance',
      caption: 'Tulle-Wrapped Presentation',
      src: BAKERY_ASSETS.bouquetWrappedInRomance.src,
      alt: BAKERY_ASSETS.bouquetWrappedInRomance.alt,
    },
    {
      id: 'the-heart-of-heaven',
      label: 'The Heart of Heaven',
      caption: 'Open Arrangement View',
      src: BAKERY_ASSETS.bouquetHeartOfHeaven.src,
      alt: BAKERY_ASSETS.bouquetHeartOfHeaven.alt,
    },
  ],
};

export const WRAPPING_COLOUR_SWATCHES = [
  { label: 'Pink', hex: '#F2D9DF', ring: '#C9919F' },
  { label: 'Black', hex: '#2A2120', ring: '#C5A17B' },
  { label: 'Off-white', hex: '#F6EFE2', ring: '#C5A17B' },
  { label: 'White', hex: '#FFFFFF', ring: '#C5A17B' },
  { label: 'Other', hex: 'linear-gradient(135deg, #F2D9DF 0%, #C5A17B 50%, #9B2335 100%)', ring: '#8C414D' },
] as const;

export interface CustomerTestimonial {
  id: string;
  title: string;
  summary: string;
  product: string;
  source: string;
}

/**
 * Editable list of verified customer feedback summaries.
 * Add new objects here to display additional love notes in the "Sweet Words" section.
 */
export const CUSTOMER_TESTIMONIALS: CustomerTestimonial[] = [
  {
    id: 'vanilla-blueberry-showstopper',
    title: 'An absolute showstopper!',
    summary:
      'The customer loved the elegant blue-and-gold design, moist vanilla sponge and tangy blueberries. Everyone enjoyed it.',
    product: 'Vanilla Blueberry Cake',
    source: 'WhatsApp feedback',
  },
  {
    id: 'custom-celebration-exactly',
    title: 'Exactly how I wanted it',
    summary:
      'The customer praised the delicious cake, beautiful presentation and attention to every requirement on their special day.',
    product: 'Custom Celebration Cake',
    source: 'Customer feedback',
  },
  {
    id: 'customised-cakes-recommend',
    title: 'Highly recommend her!',
    summary:
      'Both cakes matched the reference designs, arrived on time and impressed the customer with their taste and finishing.',
    product: 'Customised Cakes',
    source: 'Instagram feedback',
  },
  {
    id: 'lotus-biscoff-cheesecake-best',
    title: 'The best cheesecake',
    summary:
      'The customer especially enjoyed the creamy texture, delicious taste and Biscoff sauce.',
    product: 'Lotus Biscoff Cheesecake',
    source: 'Customer feedback',
  },
];

export const FEEDBACK_WHATSAPP_MESSAGE = `Hello The Baking Heaven 12!

I'd love to share my experience with you.

Product ordered:
My experience:
Feedback or suggestions:

Thank you!`;

