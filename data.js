const REGIONS = ['Speyside', 'Highlands', 'Lowlands', 'Islay', 'Campbeltown', 'Islands'];

const REGION_META = {
  'Speyside':    { color: '#3a7d44', desc: 'The heartland of Scotch — elegant, fruity, often sherry-kissed.' },
  'Highlands':   { color: '#8c3a2a', desc: 'Scotland\'s largest and most diverse region — from coastal to heathery peaks.' },
  'Lowlands':    { color: '#2a6b9e', desc: 'Triple-distilled lightness — floral, fresh, and approachable.' },
  'Islay':       { color: '#6b2a8c', desc: 'The peat island — medicinal, maritime, and magnificently smoky.' },
  'Campbeltown': { color: '#8c6b1a', desc: 'The ancient capital of whisky — briny, complex, characterful.' },
  'Islands':     { color: '#2a8c8c', desc: 'Wind-swept and maritime — diverse expressions from Orkney to Skye.' }
};

const distilleries = [
  // ─── CAMPBELTOWN ───────────────────────────────────────────────────────────
  {
    id: 1, name: 'Springbank', region: 'Campbeltown', nearestTown: 'Campbeltown',
    founded: 1828, featured: true, rank: 10,
    expressions: [
      { name: 'Springbank 10 Year Old',  profile: 'Lemon curd, poached pear, vanilla cream, light peat smoke, coastal brine' },
      { name: 'Springbank 15 Year Old',  profile: 'Rich sherry, dried fig, dark chocolate, rum & raisin, gentle smoke' },
      { name: 'Springbank CV',           profile: 'Floral meadow, light peat, citrus blossom, vanilla, hint of sea air' },
      { name: 'Longrow Peated',          profile: 'Bold campfire smoke, bitter espresso, sea salt, dark cherry, leather' }
    ]
  },
  {
    id: 2, name: 'Glen Scotia', region: 'Campbeltown', nearestTown: 'Campbeltown',
    founded: 1832, featured: true, rank: 7,
    expressions: [
      { name: 'Glen Scotia Double Cask',      profile: 'Toffee apple, fresh vanilla, coconut, light sea breeze, dried apricot' },
      { name: 'Glen Scotia Victoriana',        profile: 'Rich Christmas cake, dark plum, treacle, bourbon spice, antique oak' },
      { name: 'Glen Scotia 15 Year Old',       profile: 'Honeyed peach, tropical fruit, vanilla pod, delicate maritime air' },
      { name: 'Glen Scotia Heavily Peated',    profile: 'Bonfire smoke, sea salt, lemon zest, malt sweetness, tobacco' }
    ]
  },
  {
    id: 3, name: 'Glengyle (Kilkerran)', region: 'Campbeltown', nearestTown: 'Campbeltown',
    founded: 1872, featured: true, rank: 8,
    note: 'Mothballed 1925, revived 2004',
    expressions: [
      { name: 'Kilkerran 12 Year Old',        profile: 'Gentle peat, fresh malt, honeydew melon, vanilla, maritime whisper' },
      { name: 'Kilkerran Heavily Peated',      profile: 'Dense smoke, bonfire embers, caramel, citrus peel, sea salt' },
      { name: 'Kilkerran 16 Year Old',         profile: 'Rich barley, dried citrus, subtle peat, floral honey, light oak' },
      { name: 'Kilkerran Cask Strength',       profile: 'Concentrated malt, pepper, vanilla oak, smoke, tropical fruit' }
    ]
  },

  // ─── LOWLANDS ──────────────────────────────────────────────────────────────
  {
    id: 4, name: 'Rosebank', region: 'Lowlands', nearestTown: 'Falkirk',
    founded: 1798, featured: true, rank: 9,
    note: 'Closed 1993, revived 2023',
    expressions: [
      { name: 'Rosebank 21 Year Old (1990s)',  profile: 'Delicate floral, light citrus, cream, fresh grass, gentle honey' },
      { name: 'Rosebank 1990 Vintage',         profile: 'Triple-distilled, ethereal floral, peach blossom, lemon verbena, cream' },
      { name: 'Rosebank 30 Year Old',          profile: 'Complex perfumed florals, vanilla cream, dried herbs, gentle oak' },
      { name: 'Rosebank 2023 Revival',         profile: 'Fresh floral, citrus cream, vanilla, heather, gentle spice' }
    ]
  },
  {
    id: 5, name: 'Bladnoch', region: 'Lowlands', nearestTown: 'Wigtown',
    founded: 1817, featured: true, rank: 7,
    expressions: [
      { name: 'Bladnoch 10 Year Old',  profile: 'Fresh meadow grass, lemon zest, vanilla bean, light barley, gentle spice' },
      { name: 'Bladnoch Samsara',      profile: 'Tropical coconut, vanilla cream, peach, light citrus, warm spice' },
      { name: 'Bladnoch 11 Year Old',  profile: 'Honey citrus, green apple, light oak, vanilla, fresh floral' },
      { name: 'Bladnoch Talia',        profile: 'Rich fruity, bourbon vanilla, dried apricot, coconut, warming spice' }
    ]
  },
  {
    id: 6, name: 'Auchentoshan', region: 'Lowlands', nearestTown: 'Clydebank',
    founded: 1823, featured: true, rank: 8,
    expressions: [
      { name: 'Auchentoshan American Oak', profile: 'Vanilla cream, coconut flakes, fresh lemon, light cereals, gentle oak' },
      { name: 'Auchentoshan Three Wood',   profile: 'Rich fruitcake, sherry spice, dark orange, milk chocolate, dried figs' },
      { name: 'Auchentoshan 12 Year Old',  profile: 'Citrus blossom, toasted almond, light honey, vanilla, fresh cereal' },
      { name: 'Auchentoshan Classic',      profile: 'Light fresh malt, vanilla, subtle citrus, clean and approachable' }
    ]
  },
  {
    id: 7, name: 'Annandale', region: 'Lowlands', nearestTown: 'Annan',
    founded: 1836, featured: false, rank: 5,
    note: 'Closed 1918, revived 2014',
    expressions: [
      { name: "Annandale Man O'Words",       profile: 'Light fresh barley, vanilla, gentle citrus, floral meadow' },
      { name: "Annandale Man O'Sword",        profile: 'Robust peat smoke, dark cherry, vanilla, maritime influence' },
      { name: 'Annandale Vintage 2017',       profile: 'Young vibrant malt, tropical fruit, light oak spice' },
      { name: "Annandale Founder's Selection",profile: 'Rich sherry, dark fruit, vanilla, warming spice' }
    ]
  },
  {
    id: 8, name: 'Glenkinchie', region: 'Lowlands', nearestTown: 'Edinburgh',
    founded: 1837, featured: true, rank: 8,
    expressions: [
      { name: 'Glenkinchie 12 Year Old',         profile: 'Floral meadow, green apple, lemon zest, honey, dried grass' },
      { name: 'Glenkinchie Distillers Edition',   profile: 'Honey, dried fruit, light toffee, Amontillado sherry, subtle spice' },
      { name: 'Glenkinchie 20 Year Old',          profile: 'Rich honey, tropical fruit, vanilla, complex oak, dried herbs' },
      { name: 'Glenkinchie 1992 Rare',            profile: 'Delicate floral, light fruit, honey, gentle oak, vanilla cream' }
    ]
  },
  {
    id: 9, name: 'Daftmill', region: 'Lowlands', nearestTown: 'Cupar',
    founded: 2005, featured: true, rank: 8,
    expressions: [
      { name: 'Daftmill Summer Release',           profile: 'Fresh summer barley, light vanilla, floral meadow, gentle oak, citrus' },
      { name: 'Daftmill Winter Release',           profile: 'Richer malt, dried fruit, vanilla spice, gentle warming oak' },
      { name: 'Daftmill 2006 Vintage',             profile: 'Complex fresh fruit, malt, vanilla, subtle oak, farmyard freshness' },
      { name: 'Daftmill Bourbon Maturation 2007',  profile: 'Clean citrus, vanilla, light caramel, fresh grain, honey' }
    ]
  },
  {
    id: 10, name: 'Ailsa Bay', region: 'Lowlands', nearestTown: 'Girvan',
    founded: 2007, featured: false, rank: 6,
    expressions: [
      { name: 'Ailsa Bay Sweet Smoke 1.2',  profile: 'Light peat, sweet vanilla, honey, gentle smoke, soft citrus' },
      { name: 'Ailsa Bay Release 1.2',      profile: 'Medium smoke, vanilla, cereal sweetness, light fruit, fresh' },
      { name: 'Ailsa Bay Peated',           profile: 'Gentle smoke, vanilla cream, light fruit, sweet barley, fresh' },
      { name: 'Ailsa Bay Single Cask',      profile: 'Varies — typically light smoke, vanilla, honey, fresh grain' }
    ]
  },
  {
    id: 11, name: 'Kingsbarns', region: 'Lowlands', nearestTown: 'St Andrews',
    founded: 2014, featured: false, rank: 6,
    expressions: [
      { name: 'Kingsbarns Dream to Dram',  profile: 'Light fresh sea barley, vanilla cream, subtle floral, gentle citrus' },
      { name: 'Kingsbarns Bell Rock',      profile: 'Medium peated, light smoke, coastal brine, vanilla, honey' },
      { name: 'Kingsbarns Doocot',         profile: 'Unpeated, fresh grain, vanilla, light fruit, floral' },
      { name: 'Kingsbarns 2016 Vintage',   profile: 'Mature fresh grain, honey, light vanilla, subtle oak' }
    ]
  },
  {
    id: 12, name: 'Lindores Abbey', region: 'Lowlands', nearestTown: 'Newburgh',
    founded: 2017, featured: false, rank: 5,
    expressions: [
      { name: 'Lindores Abbey MCDXCIV',            profile: 'Fresh barley, light vanilla, floral meadow, gentle oak' },
      { name: 'Lindores Abbey Commemorative',      profile: 'Soft malt, vanilla cream, gentle honey, light spice' },
      { name: 'Lindores Abbey Aqua Vitae',         profile: 'Fresh grain spirit, light floral, hints of citrus, unaged' },
      { name: 'Lindores Abbey Single Cask',        profile: 'Rich sherry or fresh bourbon — cask dependent fruit and spice' }
    ]
  },
  {
    id: 13, name: 'Inchdairnie', region: 'Lowlands', nearestTown: 'Kirkcaldy',
    founded: 2016, featured: false, rank: 5,
    expressions: [
      { name: 'Inchdairnie RyeLaw',     profile: 'Rye spice, floral, fresh grain, light vanilla, pepper' },
      { name: 'Inchdairnie Kinglassie', profile: 'Lightly peated, honey, vanilla, fresh grain, gentle smoke' },
      { name: 'Inchdairnie PeatLaw',    profile: 'Peated rye, smoke, spice, vanilla, light citrus' },
      { name: 'Inchdairnie Single Malt',profile: 'Fresh, grain-forward, vanilla, light fruit, gentle spice' }
    ]
  },

  // ─── ISLAY ─────────────────────────────────────────────────────────────────
  {
    id: 14, name: 'Bowmore', region: 'Islay', nearestTown: 'Bowmore',
    founded: 1779, featured: true, rank: 9,
    expressions: [
      { name: 'Bowmore 12 Year Old',   profile: 'Gentle peat, dark chocolate orange, dried fruit, sea salt, light smoke' },
      { name: 'Bowmore 15 Year Old',   profile: 'Honey-laced smoke, tropical fruit, toffee, vanilla, coastal brine' },
      { name: 'Bowmore 18 Year Old',   profile: 'Rich dark peat, candied orange, espresso chocolate, aged leather, maritime' },
      { name: 'Bowmore 25 Year Old',   profile: 'Complex honeyed smoke, dried fruit, antique oak, vanilla, gentle sea air' }
    ]
  },
  {
    id: 15, name: 'Ardbeg', region: 'Islay', nearestTown: 'Port Ellen',
    founded: 1815, featured: true, rank: 10,
    expressions: [
      { name: 'Ardbeg 10 Year Old',      profile: 'Intense coastal peat, tar, vanilla, fresh lemon, dark chocolate' },
      { name: 'Ardbeg Uigeadail',        profile: 'Smoky Christmas cake, espresso, dark rum raisin, sea salt, pepper' },
      { name: 'Ardbeg Corryvreckan',     profile: 'Heavy peat, vanilla, dark fruit, Provençal herbs, thunderous pepper' },
      { name: 'Ardbeg An Oa',            profile: 'Rounded smoke, honey, vanilla, cinnamon, dark chocolate, coastal' }
    ]
  },
  {
    id: 16, name: 'Laphroaig', region: 'Islay', nearestTown: 'Port Ellen',
    founded: 1815, featured: true, rank: 10,
    expressions: [
      { name: 'Laphroaig 10 Year Old',          profile: 'Intense medicinal peat, iodine seaweed, vanilla sweetness, sea salt, tobacco' },
      { name: 'Laphroaig Quarter Cask',          profile: 'Smoke & sweet vanilla, coconut, sea salt, cinnamon, roasted coffee' },
      { name: 'Laphroaig Triple Wood',           profile: 'Intense peat, honey, tropical fruit, vanilla cream, maritime' },
      { name: 'Laphroaig 10 Cask Strength',      profile: 'Full medicinal peat, intense iodine, vanilla, salt, raw smoke' }
    ]
  },
  {
    id: 17, name: 'Lagavulin', region: 'Islay', nearestTown: 'Port Ellen',
    founded: 1816, featured: true, rank: 10,
    expressions: [
      { name: 'Lagavulin 16 Year Old',          profile: 'Deep malt peat, rich sherry, dried fruit, aged leather, maritime' },
      { name: 'Lagavulin 8 Year Old',           profile: 'Lighter smoke, fresh fruit, vanilla, peat, coastal freshness' },
      { name: 'Lagavulin Distillers Edition',   profile: 'Deep smoke, Pedro Ximénez sherry, Christmas pudding, raisin, dark chocolate' },
      { name: 'Lagavulin 12 Year Old CS',       profile: 'Bold smoke, malt, vanilla, citrus, raw coastal peat, cask strength intensity' }
    ]
  },
  {
    id: 18, name: 'Caol Ila', region: 'Islay', nearestTown: 'Port Askaig',
    founded: 1846, featured: true, rank: 9,
    expressions: [
      { name: 'Caol Ila 12 Year Old',          profile: 'Light coastal peat, fresh lime, sea salt, vanilla, clean smoke' },
      { name: 'Caol Ila Moch',                 profile: 'Gentle smoke, vanilla cream, floral, fresh sea breeze, light citrus' },
      { name: 'Caol Ila 18 Year Old',          profile: 'Complex fruity smoke, malt biscuit, dark chocolate, vanilla, maritime' },
      { name: 'Caol Ila Distillers Edition',   profile: 'Moscatel sherry, sweet smoke, dried fruit, vanilla, gentle maritime' }
    ]
  },
  {
    id: 19, name: 'Bruichladdich', region: 'Islay', nearestTown: 'Bruichladdich',
    founded: 1881, featured: true, rank: 9,
    expressions: [
      { name: 'Bruichladdich Classic Laddie',  profile: 'Floral barley, light citrus, fresh cream, very gentle peat, coastal' },
      { name: 'Port Charlotte',                profile: 'Heavy peat smoke, fresh citrus zest, sea salt, vanilla, gentle dark chocolate' },
      { name: 'Octomore',                      profile: "World's most peated — cereal sweetness under intense smoke, vanilla, dried fruit" },
      { name: 'Bruichladdich Bere Barley',     profile: 'Ancient grain character, floral, fresh, light citrus, honey' }
    ]
  },
  {
    id: 20, name: 'Bunnahabhain', region: 'Islay', nearestTown: 'Port Askaig',
    founded: 1881, featured: true, rank: 8,
    expressions: [
      { name: 'Bunnahabhain 12 Year Old',    profile: 'Unpeated, rich nutty sherry, dried fruit, subtle maritime, vanilla' },
      { name: 'Bunnahabhain 18 Year Old',    profile: 'Rich sherry, dark fruit, walnut, toffee, gentle coastal influence' },
      { name: 'Bunnahabhain Staoisha',       profile: 'Peated, dark forest fruit, vanilla, toasted oak, maritime' },
      { name: 'Bunnahabhain Toiteach A Dha', profile: 'Rich smoke, dark chocolate, sherry raisin, coffee, coastal' }
    ]
  },
  {
    id: 21, name: 'Kilchoman', region: 'Islay', nearestTown: 'Bruichladdich',
    founded: 2005, featured: true, rank: 8,
    expressions: [
      { name: 'Kilchoman Machir Bay',   profile: 'Fresh sweet smoke, vanilla, citrus blossom, sea salt, light chocolate' },
      { name: 'Kilchoman Sanaig',       profile: 'Richer darker smoke, sherry spice, dried cherry, coffee, maritime' },
      { name: 'Kilchoman Loch Gorm',    profile: 'Deep sherry peat, Christmas cake, dark fruit, smoke, rich vanilla' },
      { name: 'Kilchoman 100% Islay',   profile: 'Farm-fresh smoke, raw barley, vanilla, light citrus, sea air' }
    ]
  },
  {
    id: 22, name: 'Ardnahoe', region: 'Islay', nearestTown: 'Port Askaig',
    founded: 2019, featured: false, rank: 5,
    expressions: [
      { name: 'Ardnahoe Chapter 1',      profile: 'Light peat, fresh fruit, vanilla, gentle coastal influence' },
      { name: 'Ardnahoe Chapter 2',      profile: 'Medium smoke, honey, vanilla, light fruit, maritime' },
      { name: 'Ardnahoe Hudson Bay',     profile: 'Peated, bourbon cask, vanilla, smoke, citrus' },
      { name: 'Ardnahoe Sherry Cask',    profile: 'Rich sherry, fruit, peat smoke, vanilla, warm spice' }
    ]
  },

  // ─── ISLANDS ───────────────────────────────────────────────────────────────
  {
    id: 23, name: 'Highland Park', region: 'Islands', nearestTown: 'Kirkwall',
    founded: 1798, featured: true, rank: 10,
    expressions: [
      { name: 'Highland Park 12 Year Old',  profile: 'Heather honey, gentle smoke, dried fruit, vanilla, maritime' },
      { name: 'Highland Park 18 Year Old',  profile: 'Complex honeyed smoke, orange peel, sherry, heather, spiced oak' },
      { name: 'Highland Park 25 Year Old',  profile: 'Deep honey, peat, antique oak, Christmas cake, gentle maritime' },
      { name: 'Highland Park Magnus',       profile: 'Light smoke, heather honey, vanilla, citrus, fresh maritime' }
    ]
  },
  {
    id: 24, name: 'Tobermory', region: 'Islands', nearestTown: 'Tobermory',
    founded: 1798, featured: true, rank: 7,
    expressions: [
      { name: 'Tobermory 10 Year Old',   profile: 'Fresh unpeated, citrus zest, light malt, floral, vanilla cream' },
      { name: 'Tobermory 12 Year Old',   profile: 'Honey, light spice, vanilla, dried citrus, gentle oak' },
      { name: 'Ledaig 10 Year Old',      profile: 'Medicinal peat, smoke, vanilla, citrus, coastal maritime' },
      { name: 'Ledaig 18 Year Old',      profile: 'Rich smoke, sherry, dark fruit, chocolate, complex maritime' }
    ]
  },
  {
    id: 25, name: 'Jura', region: 'Islands', nearestTown: 'Craighouse',
    founded: 1810, featured: true, rank: 7,
    expressions: [
      { name: 'Jura Origin',         profile: 'Light floral, vanilla, mild honey, very gentle peat, tropical fruit' },
      { name: 'Jura 10 Year Old',    profile: 'Honey, light peat, vanilla cream, tropical fruit, delicate spice' },
      { name: 'Jura 12 Year Old',    profile: 'Honey, vanilla, light fruit, gentle oak spice, subtle smoke' },
      { name: 'Jura Superstition',   profile: 'Gentle peat, honey, orange marmalade, vanilla, light smoke' }
    ]
  },
  {
    id: 26, name: 'Talisker', region: 'Islands', nearestTown: 'Carbost',
    founded: 1830, featured: true, rank: 10,
    expressions: [
      { name: 'Talisker 10 Year Old',          profile: 'Pepper explosion, coastal peat, brine, fresh lemon, sweet vanilla' },
      { name: 'Talisker 18 Year Old',          profile: 'Rich smoky fruit, dark chocolate, pepper, dried fruit, complex maritime' },
      { name: 'Talisker Storm',                profile: 'Intense pepper & smoke, sea salt, dried fruit, vanilla, volcanic power' },
      { name: 'Talisker Distillers Edition',   profile: 'Amoroso sherry, pepper, smoke, raisin, dried fruit, maritime' }
    ]
  },
  {
    id: 27, name: 'Scapa', region: 'Islands', nearestTown: 'Kirkwall',
    founded: 1885, featured: false, rank: 7,
    expressions: [
      { name: 'Scapa Skiren',        profile: 'Honey toffee, butterscotch, fresh fruit, light vanilla, gentle maritime' },
      { name: 'Scapa Glansa',        profile: 'Light smoke, heather honey, vanilla, fresh sea breeze, subtle maritime' },
      { name: 'Scapa 16 Year Old',   profile: 'Rich honey, toffee, dried fruit, vanilla, light maritime character' },
      { name: 'Scapa Vintage 1993',  profile: 'Complex honey, dried fruit, antique oak, gentle coastal depth' }
    ]
  },
  {
    id: 28, name: 'Arran', region: 'Islands', nearestTown: 'Lochranza',
    founded: 1995, featured: true, rank: 8,
    expressions: [
      { name: 'Arran 10 Year Old',    profile: 'Light fresh tropical fruit, vanilla cream, floral, gentle citrus' },
      { name: 'Arran 14 Year Old',    profile: 'Honey, vanilla, dried tropical fruit, light spice, gentle oak' },
      { name: 'Arran 18 Year Old',    profile: 'Rich honey, exotic fruit, dark chocolate, warming spice, complex oak' },
      { name: 'Arran Machrie Moor',   profile: 'Peated coastal smoke, vanilla, citrus, fresh maritime' }
    ]
  },
  {
    id: 29, name: 'Abhainn Dearg', region: 'Islands', nearestTown: 'Uig',
    founded: 2008, featured: false, rank: 4,
    expressions: [
      { name: 'Abhainn Dearg Single Malt',    profile: 'Light, fresh, fruity, young malt character, honey, gentle floral' },
      { name: 'Abhainn Dearg 5 Year Old',     profile: 'Fresh barley, light honey, floral, vanilla, subtle fruit' },
      { name: 'Abhainn Dearg Spirit of Lewis', profile: 'Young vibrant grain, citrus, vanilla, fresh' },
      { name: 'Abhainn Dearg Peated',         profile: 'Light peat, smoke, honey, vanilla, fresh grain' }
    ]
  },
  {
    id: 30, name: 'Torabhaig', region: 'Islands', nearestTown: 'Sleat',
    founded: 2017, featured: false, rank: 6,
    expressions: [
      { name: 'Torabhaig Legacy Series',   profile: 'Fresh peat smoke, citrus zest, vanilla, maritime, gentle ash' },
      { name: 'Torabhaig Allt Gleann',     profile: 'Peated coastal smoke, vanilla cream, fresh fruit, light brine' },
      { name: 'Torabhaig 2017 Vintage',    profile: 'Young vibrant peat, citrus, vanilla, fresh maritime' },
      { name: 'Torabhaig Cnoc Na Moine',   profile: 'Earthy peat, dark fruit, vanilla, sea air, light smoke' }
    ]
  },

  // ─── HIGHLANDS ─────────────────────────────────────────────────────────────
  {
    id: 31, name: 'Glenturret', region: 'Highlands', nearestTown: 'Crieff',
    founded: 1763, featured: true, rank: 7,
    expressions: [
      { name: 'Glenturret 10 Year Old',   profile: 'Honey, light orchard fruit, gentle malt, soft spice, vanilla cream' },
      { name: 'Glenturret Triple Wood',   profile: 'Rich dried fruit, vanilla toffee, warm spice, light sherry, honey' },
      { name: 'Glenturret Peated',        profile: 'Light peat smoke, honey, vanilla, fresh malt, floral' },
      { name: 'Glenturret Sherry Edition',profile: 'Rich sherry, dried fruit, dark chocolate, warming spice, vanilla' }
    ]
  },
  {
    id: 32, name: 'Balblair', region: 'Highlands', nearestTown: 'Tain',
    founded: 1790, featured: true, rank: 8,
    expressions: [
      { name: 'Balblair 12 Year Old',   profile: 'Toffee apple, vanilla cream, fresh citrus, light floral, gentle oak' },
      { name: 'Balblair 15 Year Old',   profile: 'Tropical honey, ripe mango, vanilla, warm spice, light oak' },
      { name: 'Balblair 18 Year Old',   profile: 'Rich honey, tropical fruit, oak spice, dried citrus, butterscotch' },
      { name: 'Balblair 25 Year Old',   profile: 'Deep honey, dried fruit, complex oak, vanilla, gentle spice' }
    ]
  },
  {
    id: 33, name: 'Oban', region: 'Highlands', nearestTown: 'Oban',
    founded: 1794, featured: true, rank: 9,
    expressions: [
      { name: 'Oban 14 Year Old',          profile: 'Light smoke, orange peel, sea salt, honey, rich dried fruit' },
      { name: 'Oban Distillers Edition',   profile: 'Rich sherry, honey, gentle smoke, dark fruit, maritime' },
      { name: 'Oban Little Bay',           profile: 'Honey, vanilla, dried fruit, light spice, subtle coastal character' },
      { name: 'Oban 21 Year Old',          profile: 'Complex honey, rich fruit, aged oak, gentle smoke, maritime depth' }
    ]
  },
  {
    id: 34, name: 'Glen Garioch', region: 'Highlands', nearestTown: 'Oldmeldrum',
    founded: 1797, featured: false, rank: 6,
    expressions: [
      { name: "Glen Garioch 12 Year Old",        profile: 'Malty honey, heather, floral, light oak, gentle spice' },
      { name: "Glen Garioch Founder's Reserve",  profile: 'Fresh meadow floral, honey, light vanilla, gentle peat' },
      { name: 'Glen Garioch 15 Year Old',        profile: 'Honey, vanilla, dried fruit, warm spice, complex malt' },
      { name: 'Glen Garioch 1994 Vintage',       profile: 'Rich fruit, vanilla, honey, complex oak, dried citrus' }
    ]
  },
  {
    id: 35, name: 'Blair Athol', region: 'Highlands', nearestTown: 'Pitlochry',
    founded: 1798, featured: false, rank: 6,
    expressions: [
      { name: 'Blair Athol 12 Year Old',           profile: 'Rich dried fruit, vanilla cream, honey, light spice, malt' },
      { name: 'Blair Athol Distillers Edition',    profile: 'Sherry, dark dried fruit, spice, vanilla, rich oak' },
      { name: 'Blair Athol 23 Year Old (F&F)',     profile: 'Complex sherry, dark fruit, chocolate, aged oak' },
      { name: 'Blair Athol Single Cask',           profile: 'Typically rich fruit, vanilla, spice, honey' }
    ]
  },
  {
    id: 36, name: 'Royal Brackla', region: 'Highlands', nearestTown: 'Nairn',
    founded: 1812, featured: false, rank: 7,
    expressions: [
      { name: 'Royal Brackla 12 Year Old',  profile: 'Rich sherry, dried fruit, vanilla, gentle spice, honey' },
      { name: 'Royal Brackla 16 Year Old',  profile: 'Complex sherry, dark fruit, chocolate, spice, warm oak' },
      { name: 'Royal Brackla 21 Year Old',  profile: 'Deep dried fruit, sherry, aged oak, vanilla, rich spice' },
      { name: 'Royal Brackla 30 Year Old',  profile: 'Antique sherry, complex dried fruit, leather, oak, rich honey' }
    ]
  },
  {
    id: 37, name: 'Fettercairn', region: 'Highlands', nearestTown: 'Laurencekirk',
    founded: 1824, featured: false, rank: 6,
    expressions: [
      { name: 'Fettercairn 12 Year Old',   profile: 'Light fruit, vanilla, toffee, gentle oak, soft spice' },
      { name: 'Fettercairn 22 Year Old',   profile: 'Rich fruit, vanilla, butterscotch, complex oak, honey' },
      { name: 'Fettercairn 28 Year Old',   profile: 'Deep honey, dried fruit, aged oak, vanilla, complex spice' },
      { name: 'Fettercairn Fasque',        profile: 'Fruity, vanilla, light oak, toffee, gentle honey' }
    ]
  },
  {
    id: 38, name: 'Ben Nevis', region: 'Highlands', nearestTown: 'Fort William',
    founded: 1825, featured: false, rank: 7,
    expressions: [
      { name: 'Ben Nevis 10 Year Old',   profile: 'Full-bodied robust malt, fruit cake, vanilla, chocolate, spice' },
      { name: 'Ben Nevis 21 Year Old',   profile: 'Rich and complex dark fruit, aged oak, chocolate, honey' },
      { name: 'Ben Nevis 25 Year Old',   profile: 'Deep dried fruit, antique oak, chocolate, vanilla, complex spice' },
      { name: 'Ben Nevis Single Cask',   profile: 'Varies — typically rich malt, fruit, vanilla, spice' }
    ]
  },
  {
    id: 39, name: 'Edradour', region: 'Highlands', nearestTown: 'Pitlochry',
    founded: 1825, featured: true, rank: 7,
    expressions: [
      { name: 'Edradour 10 Year Old',           profile: 'Cream toffee, vanilla, light sherry, gentle malt spice, honey' },
      { name: 'Edradour Ballechin',             profile: 'Peated sister spirit — sherry, dark fruit, smoke, vanilla' },
      { name: 'Edradour 21 Year Old',           profile: 'Rich sherry, dark fruit, complex oak, chocolate, vanilla' },
      { name: 'Edradour Caledonia 12 Year Old', profile: 'Sherry-led, dried fruit, chocolate, vanilla, warm spice' }
    ]
  },
  {
    id: 40, name: 'Glencadam', region: 'Highlands', nearestTown: 'Brechin',
    founded: 1825, featured: false, rank: 6,
    expressions: [
      { name: 'Glencadam 10 Year Old',      profile: 'Floral, light cream, vanilla, gentle fruit, delicate spice' },
      { name: 'Glencadam 15 Year Old',      profile: 'Honey, vanilla, light fruit, gentle sherry, warm spice' },
      { name: 'Glencadam 21 Year Old',      profile: 'Complex honey, vanilla, dried fruit, warm oak, gentle spice' },
      { name: 'Glencadam Origin 1825',      profile: 'Light fresh floral, vanilla, honey, gentle grain character' }
    ]
  },
  {
    id: 41, name: 'Old Pulteney', region: 'Highlands', nearestTown: 'Wick',
    founded: 1826, featured: true, rank: 8,
    expressions: [
      { name: 'Old Pulteney 12 Year Old',  profile: 'Maritime brine, honey, vanilla, fresh fruit, coastal character' },
      { name: 'Old Pulteney 18 Year Old',  profile: 'Complex maritime, honey, vanilla, toffee, rich coastal depth' },
      { name: 'Old Pulteney 25 Year Old',  profile: 'Deep honey, complex fruit, aged oak, rich coastal complexity' },
      { name: 'Old Pulteney Navigator',    profile: 'Light brine, honey, vanilla, fresh fruit, coastal breeze' }
    ]
  },
  {
    id: 42, name: 'Royal Lochnagar', region: 'Highlands', nearestTown: 'Ballater',
    founded: 1826, featured: false, rank: 7,
    expressions: [
      { name: 'Royal Lochnagar 12 Year Old',         profile: 'Rich malty honey, dried fruit, vanilla, gentle spice, oak' },
      { name: 'Royal Lochnagar Distillers Edition',  profile: 'Sherry-rich, honey, dark fruit, spice, complex oak' },
      { name: 'Royal Lochnagar Selected Reserve',    profile: 'Complex sherry, dried fruit, honey, chocolate, oak' },
      { name: 'Royal Lochnagar 1994 Vintage',        profile: 'Honey, dried fruit, complex oak, vanilla, rich spice' }
    ]
  },
  {
    id: 43, name: 'GlenDronach', region: 'Highlands', nearestTown: 'Huntly',
    founded: 1826, featured: true, rank: 9,
    expressions: [
      { name: 'GlenDronach 12 Year Old',           profile: 'Rich oloroso sherry, dark fruit, chocolate, gentle spice, walnut' },
      { name: 'GlenDronach 15 Year Old',           profile: 'Deep sherry, dark plum, walnut, Christmas cake, vanilla' },
      { name: 'GlenDronach 18 Year Old',           profile: 'Intense sherry, rich fruit cake, dark chocolate, espresso, oak' },
      { name: 'GlenDronach 21 Parliament',         profile: 'Deep complex sherry, dark fruit, aged leather, chocolate, oak' }
    ]
  },
  {
    id: 44, name: 'Glengoyne', region: 'Highlands', nearestTown: 'Dumgoyne',
    founded: 1833, featured: true, rank: 8,
    expressions: [
      { name: 'Glengoyne 10 Year Old',  profile: 'Toffee apple, vanilla cream, light dried fruit, gentle oak — unpeated' },
      { name: 'Glengoyne 18 Year Old',  profile: 'Rich sherry, dark dried fruit, chocolate, warm spice, complex oak' },
      { name: 'Glengoyne 21 Year Old',  profile: 'Deep sherry, dried fruit, leather, chocolate, complex aged oak' },
      { name: 'Glengoyne 25 Year Old',  profile: 'Profound sherry, antique oak, dried fruit, dark chocolate, vanilla' }
    ]
  },
  {
    id: 45, name: 'Dalmore', region: 'Highlands', nearestTown: 'Alness',
    founded: 1839, featured: true, rank: 9,
    expressions: [
      { name: 'Dalmore 12 Year Old',          profile: 'Rich sherry, orange marmalade, roasted almonds, vanilla, dark chocolate' },
      { name: 'Dalmore 15 Year Old',          profile: 'Deep sherry, citrus orange, dried fruit, walnut, rich vanilla' },
      { name: 'Dalmore 18 Year Old',          profile: 'Complex sherry, candied orange, dark chocolate, coffee, warming oak' },
      { name: 'Dalmore King Alexander III',   profile: 'Multi-cask complexity, dark fruit, chocolate, vanilla, rich spice' }
    ]
  },
  {
    id: 46, name: 'Glen Ord', region: 'Highlands', nearestTown: 'Muir of Ord',
    founded: 1838, featured: false, rank: 7,
    expressions: [
      { name: 'Glen Ord 12 Year Old',               profile: 'Rich sherry, dried fruit, malt, vanilla, warm spice' },
      { name: 'Glen Ord 28 Year Old',               profile: 'Deep sherry, complex dried fruit, rich oak, vanilla, chocolate' },
      { name: 'Singleton of Glen Ord 12 Year Old',  profile: 'Accessible sherry, dried fruit, vanilla, gentle spice' },
      { name: 'Singleton of Glen Ord 15 Year Old',  profile: 'Rich fruit, vanilla, warming spice, gentle sherry' }
    ]
  },
  {
    id: 47, name: 'Glenmorangie', region: 'Highlands', nearestTown: 'Tain',
    founded: 1843, featured: true, rank: 9,
    expressions: [
      { name: 'Glenmorangie Original 10 Year Old',  profile: 'Vanilla, citrus blossom, peach, floral, light oak' },
      { name: 'Glenmorangie Lasanta',               profile: 'Rich sherry, dried fruit, chocolate orange, ginger, warm spice' },
      { name: 'Glenmorangie Quinta Ruban',          profile: 'Dark chocolate, mint, walnut, port wine, rich fruit' },
      { name: "Glenmorangie Nectar D'Or",           profile: 'Citrus, honey, Sauternes sweetness, vanilla, ginger' }
    ]
  },
  {
    id: 48, name: 'Glenglassaugh', region: 'Highlands', nearestTown: 'Portsoy',
    founded: 1875, featured: false, rank: 6,
    note: 'Closed 1986, revived 2008',
    expressions: [
      { name: 'Glenglassaugh Revival',      profile: 'Fresh honey, vanilla, light tropical fruit, sea air, gentle oak' },
      { name: 'Glenglassaugh Evolution',    profile: 'Honey, vanilla, fresh American oak, light toffee, coastal' },
      { name: 'Glenglassaugh 30 Year Old',  profile: 'Complex dried fruit, aged oak, vanilla, honey, gentle coastal' },
      { name: 'Glenglassaugh Torfa',        profile: 'Peated, light smoke, honey, vanilla, gentle coastal' }
    ]
  },
  {
    id: 49, name: 'Aberfeldy', region: 'Highlands', nearestTown: 'Aberfeldy',
    founded: 1896, featured: false, rank: 7,
    expressions: [
      { name: 'Aberfeldy 12 Year Old',  profile: 'Honey, malt, light fruit, vanilla, soft warming spice' },
      { name: 'Aberfeldy 16 Year Old',  profile: 'Rich honey, dried fruit, vanilla, gentle spice, light oak' },
      { name: 'Aberfeldy 21 Year Old',  profile: 'Complex honey, dark dried fruit, chocolate, warming oak, vanilla' },
      { name: 'Aberfeldy 18 Year Old',  profile: 'Rich golden honey, fruit cake, complex oak, warm spice' }
    ]
  },
  {
    id: 50, name: 'Tomatin', region: 'Highlands', nearestTown: 'Inverness',
    founded: 1897, featured: false, rank: 6,
    expressions: [
      { name: 'Tomatin 12 Year Old',   profile: 'Light fruit, vanilla, honey, gentle spice, fresh malt' },
      { name: 'Tomatin Legacy',        profile: 'Fresh barley, light tropical fruit, vanilla, gentle oak' },
      { name: 'Tomatin 18 Year Old',   profile: 'Rich fruit, vanilla, chocolate, warming spice, complex oak' },
      { name: 'Tomatin 36 Year Old',   profile: 'Deep honey, complex dried fruit, antique oak, vanilla, rich spice' }
    ]
  },
  {
    id: 51, name: 'Dalwhinnie', region: 'Highlands', nearestTown: 'Dalwhinnie',
    founded: 1897, featured: true, rank: 8,
    expressions: [
      { name: 'Dalwhinnie 15 Year Old',          profile: 'Heather honey, vanilla cream, soft citrus, gentle spice, fresh highland air' },
      { name: "Dalwhinnie Winter's Gold",         profile: 'Honey, heather, vanilla, light citrus, fresh highland character' },
      { name: 'Dalwhinnie Distillers Edition',   profile: 'Rich oloroso honey, dried fruit, spice, warm heather' },
      { name: 'Dalwhinnie Little Distillery',    profile: 'Fresh light honey, heather, vanilla, gentle spice' }
    ]
  },
  {
    id: 52, name: 'Ardmore', region: 'Highlands', nearestTown: 'Kennethmont',
    founded: 1898, featured: false, rank: 6,
    expressions: [
      { name: 'Ardmore Legacy',           profile: 'Lightly peated, vanilla, honey, light smoke, citrus zest' },
      { name: 'Ardmore Traditional Cask', profile: 'Smoke, honey, vanilla, fresh fruit, peated character' },
      { name: 'Ardmore 30 Year Old',      profile: 'Complex aged peat, honey, vanilla, dried fruit, rich oak' },
      { name: 'Ardmore Single Cask',      profile: 'Typically honey, smoke, vanilla, dried fruit' }
    ]
  },
  {
    id: 53, name: 'anCnoc (Knockdhu)', region: 'Highlands', nearestTown: 'Huntly',
    founded: 1894, featured: false, rank: 7,
    expressions: [
      { name: 'anCnoc 12 Year Old',          profile: 'Floral meadow, honey, vanilla, light fruit, fresh citrus' },
      { name: 'anCnoc 18 Year Old',          profile: 'Rich honey, vanilla, dried fruit, warm spice, light oak' },
      { name: 'anCnoc 24 Year Old',          profile: 'Complex honey, dried fruit, aged oak, vanilla, rich spice' },
      { name: 'anCnoc Peaty Collection',     profile: 'Light peat, honey, vanilla, citrus, gentle smoke' }
    ]
  },
  {
    id: 54, name: 'Tullibardine', region: 'Highlands', nearestTown: 'Blackford',
    founded: 1949, featured: false, rank: 6,
    expressions: [
      { name: 'Tullibardine Sovereign',           profile: 'Honey, vanilla, light fruit, gentle oak — unpeated' },
      { name: 'Tullibardine 228 Burgundy Finish', profile: 'Red berry, vanilla, light spice, fresh fruit' },
      { name: 'Tullibardine 225 Sauternes Finish',profile: 'Tropical fruit, honey, vanilla, light oak, citrus' },
      { name: 'Tullibardine 500 Sherry Finish',   profile: 'Rich sherry, dried fruit, warm spice, vanilla' }
    ]
  },
  {
    id: 55, name: 'Brora', region: 'Highlands', nearestTown: 'Brora',
    founded: 1819, featured: true, rank: 9,
    note: 'Closed 1983, reopened 2021',
    expressions: [
      { name: 'Brora 30 Year Old (archive)',   profile: 'Complex coastal peat, waxy, dark fruit, leather, maritime' },
      { name: 'Brora 40 Year Old (archive)',   profile: 'Profound aged peat, antique oak, waxy, dark fruit, leather' },
      { name: 'Brora 2021 Revival',            profile: 'Fresh coastal peat, vanilla, light fruit, maritime character' },
      { name: 'Brora 1982 Vintage',            profile: 'Waxy coastal smoke, dark fruit, aged leather, complex maritime' }
    ]
  },
  {
    id: 56, name: 'Macduff (Glen Deveron)', region: 'Highlands', nearestTown: 'Banff',
    founded: 1960, featured: false, rank: 5,
    expressions: [
      { name: 'Glen Deveron 10 Year Old',  profile: 'Light fruit, malt, vanilla, gentle spice' },
      { name: 'Deveron 12 Year Old',       profile: 'Honey, vanilla, light fruit, gentle oak spice' },
      { name: 'Deveron 18 Year Old',       profile: 'Rich fruit, honey, vanilla, complex oak, warm spice' },
      { name: 'Macduff 14 Year Old (IB)',  profile: 'Fruity, vanilla, light oak, honey, gentle spice' }
    ]
  },
  {
    id: 57, name: 'Deanston', region: 'Highlands', nearestTown: 'Doune',
    founded: 1965, featured: false, rank: 7,
    expressions: [
      { name: 'Deanston 12 Year Old',   profile: 'Honey, vanilla, fresh barley, light oak — unpeated, organic' },
      { name: 'Deanston Virgin Oak',    profile: 'Rich vanilla, coconut, fresh oak, honey, light fruit' },
      { name: 'Deanston 18 Year Old',   profile: 'Honey, sherry, dried fruit, warm spice, complex oak' },
      { name: 'Deanston 20 Year Old',   profile: 'Complex honey, dried fruit, chocolate, aged oak, vanilla' }
    ]
  },
  {
    id: 58, name: 'Loch Lomond', region: 'Highlands', nearestTown: 'Alexandria',
    founded: 1966, featured: false, rank: 6,
    expressions: [
      { name: 'Loch Lomond Original',       profile: 'Light, fresh, vanilla, slight cereal, versatile' },
      { name: 'Loch Lomond 12 Year Old',    profile: 'Honey, vanilla, fresh fruit, light oak, gentle spice' },
      { name: 'Loch Lomond 18 Year Old',    profile: 'Rich honey, dried fruit, vanilla, complex oak, warm spice' },
      { name: 'Inchmurrin 12 Year Old',     profile: 'Floral, vanilla, light fruit, gentle spice, fresh malt' }
    ]
  },
  {
    id: 59, name: 'Clynelish', region: 'Highlands', nearestTown: 'Brora',
    founded: 1967, featured: true, rank: 9,
    expressions: [
      { name: 'Clynelish 14 Year Old',          profile: 'Waxy coastal, honey, vanilla, light smoke, fresh sea breeze' },
      { name: 'Clynelish Distillers Edition',   profile: 'Honeyed wax, Oloroso sherry, dried fruit, coastal' },
      { name: 'Clynelish Select Reserve',       profile: 'Rich waxy, honey, dried fruit, complex coastal' },
      { name: 'Clynelish 20 Year Old',          profile: 'Complex waxy coastal, honey, dried fruit, aged oak' }
    ]
  },
  {
    id: 60, name: 'Wolfburn', region: 'Highlands', nearestTown: 'Thurso',
    founded: 2013, featured: false, rank: 5,
    expressions: [
      { name: 'Wolfburn Aurora',    profile: 'Honey, vanilla, light citrus, fresh barley, floral' },
      { name: 'Wolfburn Morven',    profile: 'Light peat, honey, vanilla, fresh malt, coastal' },
      { name: 'Wolfburn Langskip',  profile: 'Richer, sherry, dried fruit, honey, warm spice' },
      { name: 'Wolfburn Northland', profile: 'Fresh, light, vanilla, honey, gentle grain' }
    ]
  },
  {
    id: 61, name: 'Ardnamurchan', region: 'Highlands', nearestTown: 'Kilchoan',
    founded: 2014, featured: false, rank: 6,
    expressions: [
      { name: 'Ardnamurchan AD/01',       profile: 'Light coastal peat, fresh fruit, vanilla, maritime' },
      { name: 'Ardnamurchan AD/02',       profile: 'Peat smoke, honey, vanilla, coastal character' },
      { name: 'Ardnamurchan Highland',    profile: 'Unpeated, fresh, vanilla, light fruit, floral' },
      { name: 'Ardnamurchan Peated',      profile: 'Coastal peat, smoke, vanilla, fresh maritime' }
    ]
  },
  {
    id: 62, name: "Nc'nean", region: 'Highlands', nearestTown: 'Drimnin',
    founded: 2017, featured: false, rank: 6,
    expressions: [
      { name: "Nc'nean Organic Single Malt",  profile: 'Floral, vanilla, light fruit, fresh barley — certified organic' },
      { name: "Nc'nean Aon",                  profile: 'Fresh, floral, pear, light spice, vanilla' },
      { name: "Nc'nean Quiet Rebels",         profile: 'Varies by batch — sherry or bourbon finish, fruit, spice' },
      { name: "Nc'nean Batch Release",        profile: 'Fresh floral, pear, light spice, vanilla, gentle oak' }
    ]
  },
  {
    id: 63, name: 'GlenWyvis', region: 'Highlands', nearestTown: 'Dingwall',
    founded: 2017, featured: false, rank: 4,
    expressions: [
      { name: 'GlenWyvis Good Faith',      profile: 'Fresh, light, vanilla, gentle floral, mild spice' },
      { name: 'GlenWyvis Batch 01.18',     profile: 'Young fresh malt, vanilla, light fruit' },
      { name: 'GlenWyvis Community Edition',profile: 'Fresh, light barley, vanilla, gentle fruit' },
      { name: 'GlenWyvis Single Cask',     profile: 'Varies by cask — typically fresh, light, vanilla' }
    ]
  },

  // ─── SPEYSIDE ──────────────────────────────────────────────────────────────
  {
    id: 64, name: 'Strathisla', region: 'Speyside', nearestTown: 'Keith',
    founded: 1786, featured: true, rank: 8,
    expressions: [
      { name: 'Strathisla 12 Year Old',   profile: 'Rich sherry, dried fruit, honey, warm spice, complex oak' },
      { name: 'Strathisla 25 Year Old',   profile: 'Deep sherry, complex dried fruit, aged oak, vanilla, rich honey' },
      { name: 'Strathisla 30 Year Old',   profile: 'Profound sherry, antique oak, dark fruit, vanilla, complexity' },
      { name: 'Strathisla Vintage 1989',  profile: 'Rich aged sherry, dark fruit, leather, oak, vanilla' }
    ]
  },
  {
    id: 65, name: 'Linkwood', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1821, featured: false, rank: 6,
    expressions: [
      { name: 'Linkwood 12 Year Old (F&F)', profile: 'Floral meadow, honey, fresh malt, light fruit' },
      { name: 'Linkwood 15 Year Old',       profile: 'Honey, vanilla, floral, dried fruit, gentle oak' },
      { name: 'Linkwood 20 Year Old',       profile: 'Rich honey, floral, dried fruit, complex oak, vanilla' },
      { name: 'Linkwood 37 Year Old',       profile: 'Complex aged honey, dried fruit, antique oak, floral' }
    ]
  },
  {
    id: 66, name: 'Mortlach', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1823, featured: true, rank: 9,
    expressions: [
      { name: 'Mortlach 12 Year Old',  profile: 'Rich meaty complexity, dried fruit, spice, chocolate, full-bodied' },
      { name: 'Mortlach 16 Year Old',  profile: 'Intense meaty richness, sherry, dark fruit, chocolate, complex' },
      { name: 'Mortlach 20 Year Old',  profile: 'Profound meaty character, sherry, dried fruit, chocolate, leather' },
      { name: 'Mortlach Rare Old',     profile: 'Concentrated rich meat, sherry, dark fruit, complex oak' }
    ]
  },
  {
    id: 67, name: 'Glenlivet', region: 'Speyside', nearestTown: 'Ballindalloch',
    founded: 1824, featured: true, rank: 9,
    expressions: [
      { name: "Glenlivet 12 Year Old",          profile: 'Floral, fruity, vanilla, light spice, pineapple, fresh' },
      { name: 'Glenlivet 15 Year Old',          profile: 'Rich fruit, honey, dark fruit, vanilla spice, light oak' },
      { name: 'Glenlivet 18 Year Old',          profile: 'Complex dried fruit, oak, vanilla, spice, honey' },
      { name: "Glenlivet Founder's Reserve",    profile: 'Fresh floral, vanilla, pear, creamy light sweetness' }
    ]
  },
  {
    id: 68, name: 'Cardhu', region: 'Speyside', nearestTown: 'Knockando',
    founded: 1824, featured: false, rank: 7,
    expressions: [
      { name: 'Cardhu 12 Year Old',    profile: 'Light sweet honey, red fruit, vanilla cream, gentle malt' },
      { name: 'Cardhu Gold Reserve',   profile: 'Honey, dried fruit, vanilla, light warming spice' },
      { name: 'Cardhu 15 Year Old',    profile: 'Rich honey, vanilla, dried fruit, warm spice, light oak' },
      { name: 'Cardhu Amber Rock',     profile: 'Honey, dried fruit, warm spice, vanilla, gentle oak' }
    ]
  },
  {
    id: 69, name: 'Miltonduff', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1824, featured: false, rank: 5,
    expressions: [
      { name: 'Miltonduff 10 Year Old (IB)',  profile: 'Floral, light, vanilla, malt, gentle honey' },
      { name: 'Miltonduff 15 Year Old',       profile: 'Honey, vanilla, floral, light spice' },
      { name: 'Miltonduff 21 Year Old (Rare)',profile: 'Complex honey, vanilla, dried fruit, aged oak' },
      { name: 'Miltonduff 27 Year Old (IB)',  profile: 'Deep honey, complex aged malt, vanilla, dried fruit' }
    ]
  },
  {
    id: 70, name: 'Macallan', region: 'Speyside', nearestTown: 'Craigellachie',
    founded: 1824, featured: true, rank: 10,
    expressions: [
      { name: 'Macallan 12 Year Old Double Cask', profile: 'Rich vanilla, sherry, citrus, caramel, honey' },
      { name: 'Macallan 12 Year Old Sherry Oak',  profile: 'Intense sherry, dried fruit, chocolate, ginger spice' },
      { name: 'Macallan 18 Year Old',             profile: 'Complex sherry, dried fruit, ginger, chocolate, aged oak' },
      { name: 'Macallan Rare Cask',               profile: 'Rich fruit, intense sherry, spice, vanilla, profound complexity' }
    ]
  },
  {
    id: 71, name: 'Balmenach', region: 'Speyside', nearestTown: 'Grantown-on-Spey',
    founded: 1824, featured: false, rank: 4,
    expressions: [
      { name: 'Balmenach 12 Year Old',    profile: 'Rich spicy, sherry notes, dried fruit, vanilla, full-bodied' },
      { name: 'Balmenach 15 Year Old',    profile: 'Deep sherry, dried fruit, rich spice, vanilla, complex oak' },
      { name: 'Balmenach Deerstalker',    profile: 'Rich, spicy, dried fruit, sherry, vanilla' },
      { name: 'Balmenach (IB various)',   profile: 'Typically rich, spicy, dried fruit' }
    ]
  },
  {
    id: 72, name: 'Benrinnes', region: 'Speyside', nearestTown: 'Aberlour',
    founded: 1826, featured: false, rank: 6,
    expressions: [
      { name: 'Benrinnes 15 Year Old (F&F)',  profile: 'Rich meaty, dried fruit, spice, sherry, full-bodied' },
      { name: 'Benrinnes 21 Year Old',        profile: 'Profound meaty complexity, sherry, dried fruit, spice, oak' },
      { name: 'Benrinnes 23 Year Old (Rare)', profile: 'Complex meaty richness, sherry, dark fruit, aged oak' },
      { name: 'Benrinnes Cask Strength (IB)', profile: 'Concentrated meaty, sherry, dried fruit, powerful spice' }
    ]
  },
  {
    id: 73, name: 'Glenfarclas', region: 'Speyside', nearestTown: 'Ballindalloch',
    founded: 1836, featured: true, rank: 9,
    expressions: [
      { name: 'Glenfarclas 10 Year Old',         profile: 'Full sherry, malt, vanilla, gentle spice, warming' },
      { name: 'Glenfarclas 15 Year Old',         profile: 'Rich sherry, dark fruit, chocolate, complex spice, oak' },
      { name: 'Glenfarclas 21 Year Old',         profile: 'Profound sherry, dried fruit, leather, chocolate, aged oak' },
      { name: 'Glenfarclas 105 Cask Strength',   profile: 'Intense sherry, dried fruit, powerful spice, chocolate, warming' }
    ]
  },
  {
    id: 74, name: 'Glen Grant', region: 'Speyside', nearestTown: 'Rothes',
    founded: 1840, featured: true, rank: 8,
    expressions: [
      { name: 'Glen Grant 10 Year Old',  profile: 'Fresh fruit, vanilla, light wood, green apple, clean' },
      { name: 'Glen Grant 15 Year Old',  profile: 'Honey, dried fruit, spice, vanilla, gentle oak' },
      { name: 'Glen Grant 18 Year Old',  profile: 'Complex fruit, vanilla, light smoke, dried fruit, spice' },
      { name: 'Glen Grant Arboralis',    profile: 'Fresh light fruity, vanilla, toasted wood, gentle spice' }
    ]
  },
  {
    id: 75, name: 'Dailuaine', region: 'Speyside', nearestTown: 'Carron',
    founded: 1852, featured: false, rank: 5,
    expressions: [
      { name: 'Dailuaine 16 Year Old (F&F)',   profile: 'Rich sherry, dried fruit, spice, full-bodied malt' },
      { name: 'Dailuaine 34 Year Old (Rare)',  profile: 'Complex sherry, dark fruit, aged oak, chocolate, vanilla' },
      { name: 'Dailuaine Single Cask',         profile: 'Varies — rich, meaty, dried fruit, spice' },
      { name: 'Dailuaine (IB various)',         profile: 'Typically rich, sherry, dried fruit, spice' }
    ]
  },
  {
    id: 76, name: 'Cragganmore', region: 'Speyside', nearestTown: 'Ballindalloch',
    founded: 1869, featured: true, rank: 8,
    expressions: [
      { name: 'Cragganmore 12 Year Old',         profile: 'Complex floral, dried fruit, light smoke, malt biscuit' },
      { name: 'Cragganmore Distillers Edition',  profile: 'Port finish, dark fruit, chocolate, honey, light smoke' },
      { name: 'Cragganmore 20 Year Old',         profile: 'Complex floral, dried fruit, aged oak, light smoke' },
      { name: 'Cragganmore 2007 Vintage',        profile: 'Floral, fruity, light smoke, honey, gentle complex malt' }
    ]
  },
  {
    id: 77, name: 'Inchgower', region: 'Speyside', nearestTown: 'Buckie',
    founded: 1871, featured: false, rank: 5,
    expressions: [
      { name: 'Inchgower 14 Year Old (F&F)',  profile: 'Floral, light fruit, vanilla, hint of coastal brine' },
      { name: 'Inchgower 27 Year Old (Rare)', profile: 'Complex floral, aged malt, dried fruit, vanilla, oak' },
      { name: 'Inchgower Single Cask (IB)',   profile: 'Typically floral, fruity, vanilla' },
      { name: 'Inchgower (IB various)',       profile: 'Floral, light fruit, vanilla, gentle malt' }
    ]
  },
  {
    id: 78, name: 'Glenlossie', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1876, featured: false, rank: 5,
    expressions: [
      { name: 'Glenlossie 10 Year Old (F&F)', profile: 'Floral meadow, honey, fresh malt, light fruit' },
      { name: 'Glenlossie 20 Year Old (Rare)',profile: 'Rich honey, floral, dried fruit, complex oak' },
      { name: 'Glenlossie (IB)',              profile: 'Floral, honey, grass, light fruit, vanilla' },
      { name: 'Glenlossie Single Cask (IB)',  profile: 'Floral, honey, vanilla, light oak' }
    ]
  },
  {
    id: 79, name: 'Glenrothes', region: 'Speyside', nearestTown: 'Rothes',
    founded: 1878, featured: true, rank: 8,
    expressions: [
      { name: 'Glenrothes 10 Year Old',       profile: 'Vanilla, honey, light spice, fresh fruit, gentle sherry' },
      { name: 'Glenrothes 12 Year Old',       profile: 'Honey, vanilla, light spice, dried fruit, gentle oak' },
      { name: 'Glenrothes 18 Year Old',       profile: 'Rich sherry, dark fruit, spice, chocolate, complex oak' },
      { name: 'Glenrothes Vintage Reserve',   profile: 'Vanilla, honey, light fruit, gentle spice, creamy' }
    ]
  },
  {
    id: 80, name: 'Aberlour', region: 'Speyside', nearestTown: 'Aberlour',
    founded: 1879, featured: true, rank: 9,
    expressions: [
      { name: "Aberlour 12 Year Old",    profile: 'Rich sherry, dried fruit, spice, toffee, vanilla cream' },
      { name: "Aberlour 16 Year Old",    profile: 'Intense sherry, dark fruit, dark chocolate, warm spice' },
      { name: "Aberlour A'bunadh",       profile: 'Cask strength sherry, dark fruit, dark chocolate, powerful spice' },
      { name: "Aberlour 18 Year Old",    profile: 'Rich sherry, dried fruit, chocolate, complex spice, vanilla' }
    ]
  },
  {
    id: 81, name: 'Glenfiddich', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1887, featured: true, rank: 10,
    expressions: [
      { name: 'Glenfiddich 12 Year Old',              profile: "Fresh, fruity, pear, vanilla cream, light oak — world's best-selling single malt" },
      { name: 'Glenfiddich 15 Year Old',              profile: 'Rich honey, vanilla, fruit cake, light spice, complex oak' },
      { name: 'Glenfiddich 18 Year Old',              profile: 'Complex dried fruit, spice, vanilla, chocolate, aged oak' },
      { name: 'Glenfiddich 21 Year Old Gran Reserva', profile: 'Rum cask finish, tropical fruit, vanilla, light spice' }
    ]
  },
  {
    id: 82, name: 'Craigellachie', region: 'Speyside', nearestTown: 'Craigellachie',
    founded: 1891, featured: false, rank: 7,
    expressions: [
      { name: 'Craigellachie 13 Year Old',  profile: 'Distinctive sulphury, meaty complexity, dried fruit, vanilla, oak' },
      { name: 'Craigellachie 17 Year Old',  profile: 'Rich dried fruit, vanilla, chocolate, complex malt oak' },
      { name: 'Craigellachie 23 Year Old',  profile: 'Complex dried fruit, antique oak, vanilla, rich chocolate' },
      { name: 'Craigellachie 31 Year Old',  profile: 'Profound meaty complexity, aged oak, dark fruit, chocolate' }
    ]
  },
  {
    id: 83, name: 'Strathmill', region: 'Speyside', nearestTown: 'Keith',
    founded: 1891, featured: false, rank: 4,
    expressions: [
      { name: 'Strathmill 12 Year Old (F&F)',   profile: 'Light malty, vanilla, floral, gentle spice' },
      { name: 'Strathmill 25 Year Old (Rare)',  profile: 'Complex aged malt, honey, vanilla, dried fruit, oak' },
      { name: 'Strathmill (IB various)',         profile: 'Light malty, vanilla, floral' },
      { name: 'Strathmill Single Cask (IB)',     profile: 'Typically light malty, vanilla, floral' }
    ]
  },
  {
    id: 84, name: 'Balvenie', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1892, featured: true, rank: 10,
    expressions: [
      { name: 'Balvenie DoubleWood 12 Year Old',      profile: 'Honey, vanilla, spice, dried fruit, light malt' },
      { name: 'Balvenie Caribbean Cask 14 Year Old',  profile: 'Vanilla, tropical fruit, honey, light oak' },
      { name: 'Balvenie 21 Year Old PortWood',        profile: 'Port wine, rich dark fruit, vanilla, warm spice' },
      { name: 'Balvenie 30 Year Old',                 profile: 'Complex honey, dark fruit, aged oak, vanilla, rich spice' }
    ]
  },
  {
    id: 85, name: 'Longmorn', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1894, featured: false, rank: 7,
    expressions: [
      { name: 'Longmorn 16 Year Old',          profile: 'Rich honey, vanilla, dried fruit, warm spice, complex malt' },
      { name: 'Longmorn 22 Year Old',          profile: 'Deep honey, complex dried fruit, aged oak, chocolate, vanilla' },
      { name: 'Longmorn 23 Year Old',          profile: 'Profound dried fruit, complex oak, vanilla, rich honey, chocolate' },
      { name: 'Longmorn (IB various)',         profile: 'Rich honey, dried fruit, vanilla, spice' }
    ]
  },
  {
    id: 86, name: 'Aultmore', region: 'Speyside', nearestTown: 'Keith',
    founded: 1895, featured: false, rank: 6,
    expressions: [
      { name: 'Aultmore 12 Year Old',  profile: 'Fresh fruit, vanilla, light honey, floral, gentle spice' },
      { name: 'Aultmore 18 Year Old',  profile: 'Dried fruit, vanilla, light spice, honey, complex oak' },
      { name: 'Aultmore 21 Year Old',  profile: 'Complex honey, dried fruit, aged oak, vanilla, warm spice' },
      { name: 'Aultmore 25 Year Old',  profile: 'Deep honey, complex dried fruit, antique oak, vanilla' }
    ]
  },
  {
    id: 87, name: 'Dufftown (Singleton)', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1896, featured: false, rank: 6,
    expressions: [
      { name: 'Dufftown 15 Year Old (F&F)',          profile: 'Honey, vanilla, light fruit, gentle spice' },
      { name: 'Singleton of Dufftown 12 Year Old',   profile: 'Accessible light sherry, dried fruit, vanilla, gentle spice' },
      { name: 'Singleton of Dufftown 15 Year Old',   profile: 'Rich dried fruit, vanilla, warm spice, gentle oak' },
      { name: 'Singleton of Dufftown 18 Year Old',   profile: 'Complex sherry, dried fruit, chocolate, spice, rich oak' }
    ]
  },
  {
    id: 88, name: 'Tamdhu', region: 'Speyside', nearestTown: 'Knockando',
    founded: 1897, featured: false, rank: 7,
    expressions: [
      { name: 'Tamdhu 10 Year Old',         profile: 'Sherry, dried fruit, vanilla, warm spice, full-bodied' },
      { name: 'Tamdhu 12 Year Old',         profile: 'Rich sherry, dark fruit, chocolate, warm spice, vanilla' },
      { name: 'Tamdhu 15 Year Old',         profile: 'Deep sherry, dark fruit, chocolate, complex spice, aged oak' },
      { name: 'Tamdhu Batch Strength',      profile: 'Concentrated sherry, dark fruit, powerful spice, chocolate' }
    ]
  },
  {
    id: 89, name: 'Speyburn', region: 'Speyside', nearestTown: 'Rothes',
    founded: 1897, featured: false, rank: 5,
    expressions: [
      { name: 'Speyburn 10 Year Old',    profile: 'Light, fresh, honey, vanilla, green apple, gentle spice' },
      { name: 'Speyburn 15 Year Old',    profile: 'Honey, vanilla, dried fruit, gentle spice, light oak' },
      { name: 'Speyburn Bradan Orach',   profile: 'Fresh, light, honey, vanilla, subtle fruit, easy drinking' },
      { name: 'Speyburn Arranta',        profile: 'Bourbon matured, fresh, vanilla, light fruit, honey' }
    ]
  },
  {
    id: 90, name: 'Glendullan (Singleton)', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1897, featured: false, rank: 6,
    expressions: [
      { name: 'Glendullan 12 Year Old (F&F)',          profile: 'Honey, vanilla, light fruit, gentle spice' },
      { name: 'Singleton of Glendullan 12 Year Old',   profile: 'Accessible fruity, vanilla, honey, light spice' },
      { name: 'Singleton of Glendullan 15 Year Old',   profile: 'Dried fruit, vanilla, warm spice, honey, oak' },
      { name: 'Singleton of Glendullan 18 Year Old',   profile: 'Complex fruit, vanilla, chocolate, spice, aged oak' }
    ]
  },
  {
    id: 91, name: 'Glen Moray', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1897, featured: false, rank: 6,
    expressions: [
      { name: 'Glen Moray Classic',                   profile: 'Light, fresh, vanilla, cereal, gentle fruit' },
      { name: 'Glen Moray 12 Year Old',               profile: 'Honey, vanilla, light fruit, gentle spice, fresh' },
      { name: 'Glen Moray 16 Year Old',               profile: 'Rich, dried fruit, chocolate, vanilla, complex oak' },
      { name: 'Glen Moray Elgin Classic Sherry Cask', profile: 'Sherry, dried fruit, vanilla, warm spice' }
    ]
  },
  {
    id: 92, name: 'Knockando', region: 'Speyside', nearestTown: 'Knockando',
    founded: 1898, featured: false, rank: 6,
    expressions: [
      { name: 'Knockando 12 Year Old',              profile: 'Light, floral, malt, gentle honey, vanilla, delicate' },
      { name: 'Knockando 15 Year Old Master Reserve',profile: 'Honey, dried fruit, gentle spice, vanilla' },
      { name: 'Knockando 18 Year Old',              profile: 'Rich honey, dried fruit, complex spice, vanilla, oak' },
      { name: 'Knockando 21 Year Old Extra Old',    profile: 'Complex honey, dried fruit, chocolate, spice' }
    ]
  },
  {
    id: 93, name: 'BenRiach', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1898, featured: true, rank: 8,
    expressions: [
      { name: 'BenRiach The Original Ten',  profile: 'Fresh barley, vanilla, light fruit, gentle spice, honey' },
      { name: 'BenRiach The Twelve',        profile: 'Honey, vanilla, sherry, dried fruit, warm spice' },
      { name: 'BenRiach The Smoky Ten',     profile: 'Peated, light smoke, honey, vanilla, fresh citrus' },
      { name: 'BenRiach The Twenty One',    profile: 'Complex honey, dried fruit, chocolate, aged oak, vanilla' }
    ]
  },
  {
    id: 94, name: 'Benromach', region: 'Speyside', nearestTown: 'Forres',
    founded: 1898, featured: true, rank: 7,
    note: 'Closed 1983, revived 1998',
    expressions: [
      { name: 'Benromach 10 Year Old',   profile: 'Lightly peated, honey, vanilla, citrus, fresh' },
      { name: 'Benromach Organic',       profile: 'Peated, honey, fresh barley, vanilla, floral' },
      { name: 'Benromach 15 Year Old',   profile: 'Sherry, dried fruit, light smoke, spice, vanilla' },
      { name: 'Benromach 35 Year Old',   profile: 'Deep honey, dried fruit, complex aged oak, light smoke' }
    ]
  },
  {
    id: 95, name: 'Glentauchers', region: 'Speyside', nearestTown: 'Keith',
    founded: 1898, featured: false, rank: 4,
    expressions: [
      { name: 'Glentauchers 15 Year Old (IB)',  profile: 'Light, fruity, vanilla, gentle malt, honey' },
      { name: 'Glentauchers 20 Year Old (Rare)',profile: 'Complex fruit, vanilla, honey, aged oak' },
      { name: 'Glentauchers (IB various)',      profile: 'Fruity, vanilla, light malt, honey' },
      { name: 'Glentauchers Single Cask (IB)',  profile: 'Typically fruity, vanilla, gentle malt' }
    ]
  },
  {
    id: 96, name: 'Glen Elgin', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1900, featured: false, rank: 6,
    expressions: [
      { name: 'Glen Elgin 12 Year Old',     profile: 'Floral, honey, vanilla, light fruit, gentle spice' },
      { name: 'Glen Elgin 18 Year Old (Rare)',profile: 'Rich honey, floral, dried fruit, complex oak' },
      { name: 'Glen Elgin (IB various)',    profile: 'Floral, honey, vanilla, light fruit' },
      { name: 'Glen Elgin Hidden Malt',     profile: 'Floral, honey, vanilla, light fruit, gentle spice' }
    ]
  },
  {
    id: 97, name: 'Glen Keith', region: 'Speyside', nearestTown: 'Keith',
    founded: 1957, featured: false, rank: 5,
    note: 'Closed 1999, revived 2013',
    expressions: [
      { name: 'Glen Keith 21 Year Old',          profile: 'Floral, tropical fruit, vanilla, gentle spice, light honey' },
      { name: 'Glen Keith 26 Year Old (Rare)',   profile: 'Complex floral, tropical fruit, aged vanilla, oak' },
      { name: 'Glen Keith (IB various)',         profile: 'Floral, fruity, vanilla, light spice' },
      { name: 'Glen Keith Distillery Edition',   profile: 'Fresh floral, tropical fruit, vanilla, light spice' }
    ]
  },
  {
    id: 98, name: 'Tormore', region: 'Speyside', nearestTown: 'Grantown-on-Spey',
    founded: 1958, featured: false, rank: 5,
    expressions: [
      { name: 'Tormore 12 Year Old',     profile: 'Light, clean, vanilla, fresh fruit, gentle spice' },
      { name: 'Tormore 14 Year Old',     profile: 'Honey, vanilla, light fruit, gentle oak, warm spice' },
      { name: 'Tormore 16 Year Old (Rare)',profile: 'Rich honey, vanilla, dried fruit, complex spice' },
      { name: 'Tormore (IB various)',    profile: 'Clean, light, vanilla, fresh fruit' }
    ]
  },
  {
    id: 99, name: 'Tomintoul', region: 'Speyside', nearestTown: 'Tomintoul',
    founded: 1964, featured: false, rank: 6,
    expressions: [
      { name: 'Tomintoul 10 Year Old',   profile: 'Light, gentle, vanilla, honey, fresh malt, subtle fruit' },
      { name: 'Tomintoul 16 Year Old',   profile: 'Honey, vanilla, dried fruit, gentle spice, light oak' },
      { name: 'Tomintoul Peaty Tang',    profile: 'Light peat, honey, vanilla, fresh malt, citrus' },
      { name: 'Tomintoul 21 Year Old',   profile: 'Complex honey, dried fruit, chocolate, aged oak, vanilla' }
    ]
  },
  {
    id: 100, name: 'Tamnavulin', region: 'Speyside', nearestTown: 'Ballindalloch',
    founded: 1966, featured: false, rank: 5,
    expressions: [
      { name: 'Tamnavulin Double Cask',           profile: 'Light, fresh, vanilla, dried fruit, gentle spice' },
      { name: 'Tamnavulin Sherry Cask Edition',   profile: 'Sherry, dried fruit, vanilla, warm spice, honey' },
      { name: 'Tamnavulin Speyside Single Malt',  profile: 'Fresh, light, fruity, vanilla' },
      { name: 'Tamnavulin German Winemaker',      profile: 'White wine cask, fresh fruit, vanilla, light spice' }
    ]
  },
  {
    id: 101, name: 'GlenAllachie', region: 'Speyside', nearestTown: 'Aberlour',
    founded: 1967, featured: true, rank: 8,
    expressions: [
      { name: 'GlenAllachie 10 Year Old',  profile: 'Honey, vanilla, dried fruit, sherry, warm spice' },
      { name: 'GlenAllachie 12 Year Old',  profile: 'Rich sherry, dark fruit, chocolate, warm spice, vanilla' },
      { name: 'GlenAllachie 15 Year Old',  profile: 'Complex sherry, dried fruit, vanilla, chocolate, aged oak' },
      { name: 'GlenAllachie 18 Year Old',  profile: 'Profound sherry, dark fruit, chocolate, leather, complex oak' }
    ]
  },
  {
    id: 102, name: 'Mannochmore', region: 'Speyside', nearestTown: 'Elgin',
    founded: 1971, featured: false, rank: 4,
    expressions: [
      { name: 'Mannochmore 12 Year Old (F&F)', profile: 'Clean, floral, light fruit, honey, vanilla' },
      { name: 'Mannochmore 18 Year Old (Rare)',profile: 'Rich honey, floral, dried fruit, complex oak' },
      { name: 'Mannochmore (IB various)',      profile: 'Floral, honey, clean malt, vanilla' },
      { name: 'Mannochmore Loch Dhu',          profile: 'Distinctive dark caramel, coffee, vanilla (controversial charring)' }
    ]
  },
  {
    id: 103, name: 'Braeval', region: 'Speyside', nearestTown: 'Ballindalloch',
    founded: 1973, featured: false, rank: 4,
    expressions: [
      { name: 'Braeval 18 Year Old (IB)',   profile: 'Light, fruity, vanilla, fresh, gentle malt' },
      { name: 'Braeval 25 Year Old (Rare)', profile: 'Complex fruit, vanilla, aged oak, honey' },
      { name: 'Braeval (IB various)',       profile: 'Light, fruity, vanilla, gentle malt' },
      { name: 'Braeval Single Cask',        profile: 'Typically light, fruity, vanilla' }
    ]
  },
  {
    id: 104, name: 'Auchroisk', region: 'Speyside', nearestTown: 'Keith',
    founded: 1974, featured: false, rank: 5,
    expressions: [
      { name: 'Auchroisk 10 Year Old (F&F)',  profile: 'Floral, fruity, vanilla, light sherry, gentle' },
      { name: 'Auchroisk 20 Year Old (Rare)', profile: 'Complex floral, dried fruit, vanilla, aged oak' },
      { name: 'Singleton of Auchroisk',       profile: 'Sherry, dried fruit, vanilla, warm spice' },
      { name: 'Auchroisk (IB various)',        profile: 'Floral, fruity, vanilla, light sherry' }
    ]
  },
  {
    id: 105, name: "Allt-à-Bhainne", region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1975, featured: false, rank: 4,
    expressions: [
      { name: "Allt-à-Bhainne 12 Year Old (IB)", profile: 'Fresh, light, malt, vanilla, gentle fruit' },
      { name: "Allt-à-Bhainne 15 Year Old (IB)", profile: 'Honey, vanilla, light fruit, gentle spice' },
      { name: "Allt-à-Bhainne (IB various)",     profile: 'Fresh, light, malt, vanilla' },
      { name: "Allt-à-Bhainne Single Cask",      profile: 'Typically fresh, light, malt, vanilla' }
    ]
  },
  {
    id: 106, name: 'Kininvie', region: 'Speyside', nearestTown: 'Dufftown',
    founded: 1990, featured: false, rank: 4,
    expressions: [
      { name: 'Kininvie 17 Year Old',   profile: 'Light, fresh, floral, vanilla, gentle fruit' },
      { name: 'Kininvie 23 Year Old',   profile: 'Honey, vanilla, dried fruit, gentle spice, light oak' },
      { name: 'Hazelwood 17 Year Old',  profile: 'Honey, vanilla, light fruit, gentle malt (sister brand)' },
      { name: 'Kininvie (IB rare)',     profile: 'Light, floral, vanilla, gentle malt' }
    ]
  }
];
