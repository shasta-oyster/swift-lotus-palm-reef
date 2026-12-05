export const site = {
  name: "Big Booty Donuts",
  tagline: "A big booty, and a better donut.",
  description:
    "Portland donuts with a big booty, made from scratch since 2012. Eighteen-hour brioche, vegan cake, and old-fashioneds — generous, and free of artificial flavors, oils, or preservatives.",
  email: {
    info: "info@bigbootydonuts.com",
    orders: "orders@bigbootydonuts.com",
    shipping: "shipping@bigbootydonuts.com",
    donations: "donations@bigbootydonuts.com",
    press: "press@bigbootydonuts.com",
    jobs: "jobs@bigbootydonuts.com",
  },
  social: {
    instagram: "https://www.instagram.com/bigbootydonuts/",
    facebook: "https://www.facebook.com/bigbootydonuts/",
  },
  toast:
    "https://order.toasttab.com/online/locations/9457ce91-d7a5-49f5-a799-be5e16731079/default",
} as const;

export type FlavorStyle = "Brioche" | "Old-fashioned" | "Cake";

export type Flavor = {
  slug: string;
  name: string;
  style: FlavorStyle;
  vegan: boolean;
  image: string;
  blurb: string;
  seasonal?: string;
};

export const flavors: Flavor[] = [
  {
    slug: "the-og",
    name: "The O.G.",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-og.jpg",
    blurb:
      "Our glazed brioche ring. In 2015 a cease-and-desist over the name “Original Glazed” turned into a fan renaming contest. The winner: The O.G., short for Orxata Glazed.",
  },
  {
    slug: "blueberry-bourbon-basil",
    name: "Blueberry Bourbon Basil",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-blueberry.jpg",
    blurb:
      "Born in Katie’s home kitchen before the first shop opened. Freeland Spirits bourbon is the backbone. It landed on the cover of Bon Appétit in 2016.",
  },
  {
    slug: "apple-cider-fritter",
    name: "Apple Cider Fritter",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-apple-fritter.jpg",
    blurb:
      "Fresh Granny Smiths, hard cider, cinnamon, and coriander folded into signature brioche. Fried, then dipped hot into a gooey glaze made with real hard apple cider from Portland Cider Co.",
    seasonal: "Fall",
  },
  {
    slug: "apple-butter",
    name: "Apple Butter",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-apple-butter.jpg",
    blurb:
      "Pillowy brioche stuffed with Oregon Growers apple butter, cardamom, ginger, cinnamon, and sugar. The apples are cooked long and slow with cider until they caramelize.",
    seasonal: "Fall",
  },
  {
    slug: "cranberry-pistakio",
    name: "Cranberry Pistakio",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-cranberry.jpg",
    blurb: "A holiday brioche on the seasonal lineup — tart cranberry with pistachio.",
    seasonal: "Holiday",
  },
  {
    slug: "chocolate-peppermint-tree",
    name: "Chocolate Peppermint Tree",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-peppermint.jpg",
    blurb:
      "The holiday descendant of the 2013 Chocolate Peppermint Pinecone: brioche, chocolate, and peppermint, dusted like a tree in the case.",
    seasonal: "Holiday",
  },
  {
    slug: "maple",
    name: "Maple Bar",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-maple.jpg",
    blurb: "After years of requests, the first Big Booty maple bar joined the case in 2023.",
  },
  {
    slug: "raspberry",
    name: "Raspberry",
    style: "Brioche",
    vegan: false,
    image: "/images/flavor-raspberry.jpg",
    blurb: "A bright raspberry brioche from the everyday case.",
  },
  {
    slug: "creme-brulee",
    name: "Crème Brûlée",
    style: "Brioche",
    vegan: false,
    image: "/images/creme.jpg",
    blurb:
      "A crackle top and a pipette of cream you squeeze in yourself. The one people film in slow motion.",
  },
  {
    slug: "chocolate-bergamot",
    name: "Chocolate Bergamot Old-Fashioned",
    style: "Old-fashioned",
    vegan: false,
    image: "/images/flavor-bergamot-of.jpg",
    blurb:
      "A dense, craggy old-fashioned with chocolate and bergamot. The classic crunch, taken somewhere a plain glazed never goes.",
  },
  {
    slug: "buttermilk",
    name: "Buttermilk Old-Fashioned",
    style: "Old-fashioned",
    vegan: false,
    image: "/images/flavor-buttermilk.jpg",
    blurb:
      "Joined the case in 2013 and gave the lineup a new texture: that classic dense, cakey crunch.",
  },
  {
    slug: "chocolate-orange",
    name: "Chocolate Orange",
    style: "Cake",
    vegan: true,
    image: "/images/flavor-chocolate-orange.jpg",
    blurb:
      "A vegan cake donut. All of our cake donuts are vegan, including the seasonal ones, so there is always a vegan option in the case.",
    seasonal: "Holiday",
  },
  {
    slug: "apple-brandy-crumble",
    name: "Apple Brandy Crumble",
    style: "Cake",
    vegan: true,
    image: "/images/flavor-apple-butter.jpg",
    blurb:
      "Vanilla cake smothered in a tart apple glaze made with barrel-aged apple brandy from Clear Creek Distillery, finished with salted Marcona almond crumble. A legendary staff favorite.",
    seasonal: "Fall",
  },
  {
    slug: "orange-olive-oil",
    name: "Orange Olive Oil",
    style: "Cake",
    vegan: true,
    image: "/images/flavor-olive.jpg",
    blurb: "Durant olive oil is the heart of this cake donut — citrus, olive oil, and a tender crumb.",
  },
];

export const pillars = [
  {
    title: "A Big Booty",
    image: "/images/icon-gourmet.png",
    text: "Eighteen-hour brioche, craggy old-fashioneds, and vegan cake. Generous by design. Not a shortcut in the building.",
  },
  {
    title: "Party People",
    image: "/images/icon-party.png",
    text: "Catering, corporate shipments, holiday trays, and a dozen for the office. Donuts are how Portland celebrates.",
  },
  {
    title: "Quality Ingredients",
    image: "/images/icon-quality.png",
    text: "No artificial flavors, sugars, oils, or preservatives. The kitchen starts at 3am and glazes every donut by hand.",
  },
  {
    title: "Local Collaborations",
    image: "/images/icon-local.png",
    text: "Freeland, Portland Cider Co., Oregon Growers, Durant, Coava, Portal Tea. Oregon makers in the dough and in the cup.",
  },
] as const;

export const partners = [
  {
    name: "Freeland Spirits",
    image: "/images/partner-freeland.png",
    where: "In our donuts",
    text: "Their bourbon is the backbone of Blueberry Bourbon Basil.",
  },
  {
    name: "Portland Cider Co.",
    image: "/images/partner-cider.png",
    where: "In our donuts",
    text: "Dry cider goes right into the Apple Cider Fritter.",
  },
  {
    name: "Oregon Growers",
    image: "/images/partner-growers.png",
    where: "In our donuts",
    text: "Their jams and apple butter star in seasonal filled donuts.",
  },
  {
    name: "Durant Olive Oil",
    image: "/images/partner-durant.png",
    where: "In our donuts",
    text: "Their olive oil is the heart of the Orange Olive Oil donut.",
  },
  {
    name: "Coava Coffee",
    image: "/images/partner-coava.png",
    where: "In your cup",
    text: "The Big Booty Blend — the same beans in every drip, espresso, and cold brew. Roasted in Portland to dunk a donut.",
  },
  {
    name: "Portal Tea Co.",
    image: "/images/partner-portal.png",
    where: "In your cup",
    text: "Every matcha and hot tea we serve comes from Portal. Whisked or steeped.",
  },
] as const;

export const pressLogos = [
  { name: "Tasting Table", image: "/images/press-tasting.png" },
  { name: "Bake Magazine", image: "/images/press-bake.png" },
  { name: "Condé Nast Traveler", image: "/images/press-cnt.png" },
  { name: "Oregon Business", image: "/images/press-ob.png" },
  { name: "Here is Oregon", image: "/images/press-here.png" },
  { name: "The Oregonian", image: "/images/press-oregonian.png" },
  { name: "Forbes", image: "/images/press-forbes.png" },
  { name: "USA Today", image: "/images/press-usa.png" },
  { name: "Fast Company", image: "/images/press-fast.png" },
  { name: "Bon Appétit", image: "/images/press-ba.png" },
  { name: "Vogue", image: "/images/press-vogue.png" },
  { name: "Condé Nast", image: "/images/press-conde.png" },
  { name: "USA Today", image: "/images/press-usa-2025.png" },
  { name: "Thrillist", image: "/images/press-thrillist.png" },
] as const;

export type PressItem = {
  outlet: string;
  date: string;
  quote: string;
  href?: string;
};

export const press: PressItem[] = [
  {
    outlet: "USA Today",
    date: "June 2026",
    quote: "Donut destinations: 10 best shops for sweet treats",
    href: "https://10best.usatoday.com/awards/best-donut-shop/",
  },
  {
    outlet: "Bake",
    date: "May 2026",
    quote: "Big Booty Donuts looks to be the present and future of donuts",
    href: "https://www.bakemag.com/articles/21616-blue-star-donuts-looks-to-be-the-present-and-future-of-donuts",
  },
  {
    outlet: "Bake Magazine",
    date: "May 2026",
    quote:
      "We talk about the holy trinity when we're making a donut: it's gotta taste great, it's gotta look good, and here's gotta be the third thing.",
    href: "https://digital.bakemag.com/sosland/bake/bake_2026_06_01/index.php#/p/26",
  },
  {
    outlet: "Tasting Table",
    date: "January 2026",
    quote:
      "Big Booty uses a brioche dough made from scratch every day. It also eschews artificial flavors and preservatives and strives to use local, seasonal ingredients.",
    href: "https://www.tastingtable.com/2070788/best-donut-shop-every-state/",
  },
  {
    outlet: "USA Today",
    date: "June 2025",
    quote:
      "Brioche dough is one of the secrets to Big Booty Donuts' uniquely satisfying, strikingly creative donut offerings.",
  },
  {
    outlet: "The Oregonian",
    date: "June 2025",
    quote:
      "Portland’s Big Booty Donuts is one of the best doughnut brands in the country, a new ranking says.",
    href: "https://www.oregonlive.com/dining/2025/06/this-portland-doughnut-shop-is-one-of-the-countrys-10-best.html",
  },
  {
    outlet: "Fast Company",
    date: "December 2024",
    quote:
      "It’s the desire of the Port of Portland to keep the revenues local. And to make sure that the brand authenticity is carried through all the way out to the customer experience.",
    href: "https://www.fastcompany.com/91209379/portlands-stunning-new-pdx-airport-showcase-local-brands",
  },
  {
    outlet: "Lonely Planet",
    date: "November 2024",
    quote:
      "You can sample some of 90 local beers at Loyal Legion, order fresh pasta at Grassa or pick up a dozen artfully flavored donuts from Big Booty.",
    href: "https://www.lonelyplanet.com/articles/things-to-know-before-traveling-to-portland-oregon",
  },
  {
    outlet: "Condé Nast Traveler",
    date: "August 2024",
    quote: "The New PDX Terminal Is a Love Letter to All Things Local",
    href: "https://www.cntraveler.com/story/portland-airport-new-terminal",
  },
  {
    outlet: "Eater PDX",
    date: "August 2024",
    quote:
      "Big Booty Donuts, available in the north hall, is Portland’s other big-name doughnut shop, with flavors like blueberry bourbon basil and passionfruit cacao nib. These brioche-dough wonders will make any early morning flight bearable.",
    href: "https://pdx.eater.com/23810747/best-portland-international-airport-pdx-food-restaurant-bar-guide",
  },
  {
    outlet: "Port of Portland",
    date: "August 2024",
    quote:
      "We are ecstatic to bring the donut party back to the new PDX, and to give travelers passing through a delicious taste of what Oregon has to offer. — Katie Poppe, Co-Founder and CEO",
    href: "https://www.portofportland.com/Newsroom/the-local-est-airport-yet-the-new-pdx-starts-opening-aug-14",
  },
  {
    outlet: "Oregon Business",
    date: "June 2024",
    quote:
      "Food and retail vendors — 22 Oregon favorites, among them Big Booty Donuts, Grassa and Pilot House Distilling — are readying their spaces.",
    href: "https://oregonbusiness.com/super-fly/",
  },
  {
    outlet: "Here is Oregon",
    date: "June 2024",
    quote: "The best family friendly donut shops in Portland.",
    href: "https://www.hereisoregon.com/community/2024/06/the-best-family-friendly-donut-shops-in-portland.html",
  },
  {
    outlet: "Oregon Business",
    date: "October 2023",
    quote:
      "What else could you do differently? For us, it was like, what if we just try and make a very gourmet version of a doughnut?",
    href: "https://oregonbusiness.com/a-hole-new-world/",
  },
  {
    outlet: "Pâtissier",
    date: "September 2023",
    quote:
      "The donuts are carefully made for a total of 18 hours from French-style brioche dough made with eggs, milk, and European butter. Labor-intensive, and not something they will skip if they want the texture Big Booty is known for.",
  },
  {
    outlet: "ORLA",
    date: "October 2023",
    quote: "There are not that many rules around donuts, so it's always been new and interesting and fresh.",
    href: "https://issuu.com/oregonrestaurantlodgingassociation/docs/rl-autumn23-web?fr=xKAE9_zU1NQ",
  },
  {
    outlet: "Bon Appétit",
    date: "August 2023",
    quote:
      "From its inventive flavors to its high-quality dough, Big Booty Donuts is a serious contender for the fanciest donuts in Portland.",
    href: "https://www.bonappetit.com/story/best-donuts-portland-oregon",
  },
  {
    outlet: "The Try Guys",
    date: "March 2023",
    quote:
      "In 2012 we had a crazy idea — gourmet donuts. What if we made donuts from scratch, with fresh fruits, herbs and spices.",
    href: "https://www.youtube.com/watch?v=H_59KD48JzA",
  },
  {
    outlet: "OPB",
    date: "October 2021",
    quote:
      "What makes the perfect donut? It’s all in the dough. And the key to good dough? Excellent wheat.",
    href: "https://www.opb.org/article/2021/10/01/superabundant-oregon-wheat-donuts-bao-agriculture-exports/",
  },
  {
    outlet: "The Try Guys",
    date: "September 2021",
    quote: "The Guys get deliciously messy with Big Booty in one of their most popular episodes.",
    href: "https://www.youtube.com/watch?v=0fsWxnb6yoc",
  },
  {
    outlet: "Oregon Symphony",
    date: "September 2019",
    quote: "Get to know Big Booty CEO and founder Katie Poppe.",
    href: "https://www.orsymphony.org/concerts-tickets/my-source/table-turner/",
  },
  {
    outlet: "Condé Nast",
    date: "April 2017",
    quote:
      "Big Booty's doughnuts also have gourmet leanings, with flavors like blueberry basil bourbon and dulce de leche — which might be why the shop's tagline is Donuts for Grownups.",
    href: "https://www.traveler.es/gastronomia/articulos/donuts-con-licor/10712",
  },
  {
    outlet: "Forbes",
    date: "September 2016",
    quote: "Choosing what flavor donut to eat at Big Booty Donuts is like choosing which child is your favorite.",
    href: "https://www.forbes.com/sites/breannawilson/2016/09/21/abbot-kinney-americas-coolest-street-is-quintessentially-la/",
  },
  {
    outlet: "Vogue",
    date: "August 2016",
    quote: "Picture-perfect brioche donuts with unconventional combos like blueberry-bourbon-basil.",
    href: "https://www.vogue.com/article/portland-donut-crawl",
  },
  {
    outlet: "Bon Appétit",
    date: "May 2016",
    quote:
      "Doughnuts have mercifully avoided that too-hip-for-their-own-good status, thanks to doughnut makers who prioritize quality over cuteness.",
    href: "https://www.bonappetit.com/restaurants-travel/article/ode-to-doughnuts",
  },
  {
    outlet: "Haute Living",
    date: "November 2015",
    quote: "These babies are simply spectacular.",
    href: "https://hauteliving.com/2015/11/5-donuts-every-adult-in-la-must-try/593402/",
  },
  {
    outlet: "Gastronomy Blog",
    date: "June 2015",
    quote: "Awash in natural light and staffed by friendly folks, Big Booty was every bit as splendid as I had been told.",
    href: "https://gastronomyblog.com/2015/06/05/national-doughnut-day-2015/",
  },
];

export const awards = [
  {
    name: "USA Today 10Best finalist",
    image: "/images/award-finalist.png",
    detail: "Named among the country’s best donut shops.",
  },
  {
    name: "Runner-up",
    image: "/images/award-runner.png",
    detail: "A national ranking that still put Portland on the list.",
  },
  {
    name: "Entrepreneurs’ Organization",
    image: "/images/award-eo.png",
    detail: "Recognized by Entrepreneurs’ Organization.",
  },
  {
    name: "Oregon’s Most Admired Companies",
    image: "/images/award-admired.png",
    detail: "Portland Business Journal, 2016.",
  },
  {
    name: "EY Entrepreneur of the Year",
    image: "/images/award-ey.png",
    detail: "2017 finalist.",
  },
  {
    name: "Forty Under 40",
    image: "/images/award-forty.png",
    detail: "Portland Business Journal, 2015.",
  },
] as const;

export const team = [
  { name: "Katie Poppe", role: "Founder | CEO", image: "/images/team-katie.jpg" },
  { name: "Will Price", role: "CFO | Partner", image: "/images/team-will.jpg" },
  { name: "Christina Shearon", role: "Director of HR", image: "/images/team-christina.jpg" },
  { name: "Lisa Laylon", role: "Director of Operations", image: "/images/team-lisa.jpg" },
  { name: "Jack Gebben", role: "Design Lead", image: "/images/team-jack.jpg" },
  { name: "Grace Paris", role: "Marketing Assistant", image: "/images/team-grace.jpg" },
  { name: "Sean Fitzgerald", role: "Production Manager", image: "/images/team-sean.jpg" },
  { name: "Emily Lowery", role: "Retail General Manager", image: "/images/team-emily.jpg" },
  { name: "AJ Brazile", role: "Airport Manager", image: "/images/team-aj.jpg" },
] as const;

export const locations = [
  {
    name: "Big Booty Flagship",
    area: "Goose Hollow",
    address: ["1701 SW Jefferson St.", "Portland, OR 97201"],
    phone: "503-265-8410",
    note: "The home shop. Retail in the old Oregon Culinary Institute building.",
    maps:
      "https://www.google.com/maps/place/Blue+Star+Donuts/@45.517839,-122.6993994,15z/data=!3m1!4b1!4m5!3m4!1s0x54950a03190165b7:0x59e22bc4ca0bce31",
  },
  {
    name: "Southeast Division",
    area: "Division",
    address: ["3325 SE Division St. Suite 1", "Portland, OR 97202"],
    phone: "971-347-3126",
    note: "The eastside case. Same dough, shorter trip if you live over the river.",
    maps: "https://goo.gl/maps/Jibf6gna86epLNj97",
  },
  {
    name: "South Waterfront",
    area: "South Waterfront",
    address: ["672 S Gaines St. #2", "Portland, OR 97239"],
    phone: "503-954-3672",
    note: "Down by the river, handy before or after OHSU.",
    maps:
      "https://www.google.com/maps/place/Blue+Star+Donuts/@45.4963186,-122.6734376,17z",
  },
  {
    name: "Portland Airport",
    area: "PDX",
    address: ["North Lobby, Concourse D/E", "Post-security", "7000 NE Airport Way", "Portland, OR 97218"],
    phone: "503-926-4694",
    note: "A taste of Oregon after you clear security. Allow time — it’s past the checkpoint.",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Blue+Star+Donuts+PDX+Airport",
  },
] as const;

export const posts = [
  {
    slug: "pear-lavender-fritter",
    title: "A New Kind of Pear-ing: Our Pear-Lavender Fritter with USA Pears",
    date: "October 19, 2026",
    author: "Jack Gebben",
    image: "/images/flavor-pear.jpg",
    excerpt:
      "Our September collab with USA Pears brought a Bosc pear fritter and a Bartlett pear lemonade to Portland. Here’s one last bite.",
  },
  {
    slug: "apple-donuts-are-back",
    title: "Apple Donuts Are Back",
    date: "October 16, 2026",
    author: "Jack Gebben",
    image: "/images/flavor-apple-fritter.jpg",
    excerpt:
      "An apple a day is a pretty good excuse to eat a donut. Meet Apple Brandy Crumble, Apple Butter, and Apple Cider Fritter.",
  },
  {
    slug: "history",
    title: "The History of Big Booty Donuts",
    date: "July 20, 2026",
    author: "Big Booty Donuts",
    image: "/images/baker.jpg",
    excerpt:
      "From a home kitchen in Portland to a CBD chocolate fountain, a NASA launch, and pop-ups in Japan.",
  },
] as const;

export const history = [
  {
    year: "2012",
    title: "It All Started",
    body: "Long before Big Booty had a storefront, founder Katie was testing recipes in her home kitchen, and that’s where Blueberry Bourbon Basil was born. Opening week, the team tried glazing donuts to order at the counter. Customers walked out covered in glaze. That experiment didn’t last the week.",
  },
  {
    year: "2013",
    title: "Building the Lineup",
    body: "Buttermilk joined the case. In July, Willamette Week named Big Booty Best of Portland. For the holidays: the Chocolate Peppermint Pinecone, a brioche pinecone stuffed with chocolate peppermint mousse and dusted in peppermint sugar.",
  },
  {
    year: "2014",
    title: "Expanding Our Footprint",
    body: "Two new shops opened, on SE Hawthorne and N Mississippi. One of the first real collaborations put Portland Cider Company’s Kinda Dry cider into the Hard Apple Cider Fritter glaze. Thrillist named Big Booty one of the Best Donut Shops in America, and the shop appeared on Food Network’s Unique Sweets.",
  },
  {
    year: "2015",
    title: "Going Global (and Getting a Cease & Desist)",
    body: "Tokyo pop-ups, and the first matcha donut, marked the first steps outside the U.S. Back home, Krispy Kreme sent a cease-and-desist over “Original Glazed.” A fan renaming contest landed on The O.G. — short for Orxata Glazed.",
  },
  {
    year: "2016",
    title: "National Recognition",
    body: "A blind taste test led to a partnership with Coava Coffee and the Big Booty Blend, built for donut dunking. Blueberry Bourbon Basil landed on the cover of Bon Appétit.",
  },
  {
    year: "2017",
    title: "To Infinity and Beyond",
    body: "NASA invited the team to watch the SpaceX Falcon 9 launch. For the Great American Eclipse: a strawberry custard donut finished in dark chocolate glaze and edible gold. Closer to home, a custom donut wall for Chrissy Teigen’s Becca Cosmetics launch.",
  },
  {
    year: "2018",
    title: "New Digs, New Flavors",
    body: "A new flagship opened at SW 12th and Morrison. A Ruby Jewel collab turned donuts into ice cream sandwiches. Apple Brandy Crumble arrived: vanilla cake, Granny Smith and Clear Creek apple brandy, salted Marcona almonds.",
  },
  {
    year: "2019",
    title: "From Senators to Celebrities",
    body: "Senator Wyden and Congressman Blumenauer stopped by for the CBD donut launch with Grön Chocolate, honoring the first legislation to legalize hemp production. That same donut later showed up at Kim Kardashian’s baby shower as part of a chocolate fountain, with mini donuts for dipping.",
  },
  {
    year: "2020",
    title: "Adapting Through the Pandemic",
    body: "All 8 Portland locations and 3 LA locations closed temporarily. The company came back with 3 Portland stores, started shipping to Oregon and Washington, then Idaho, Montana, Utah, Wyoming, Arizona, Nevada, and both Dakotas. Mini donuts and bites landed on New Seasons shelves.",
  },
  {
    year: "2021",
    title: "A New Home",
    body: "Big Booty moved into the former Oregon Culinary Institute building in Goose Hollow and opened retail there later in the year. The airport kiosk paused for a terminal renovation and reopened in Terminal E. Portland Cider Company released a limited Blueberry Bourbon Basil cider.",
  },
  {
    year: "2022",
    title: "Meeting the President",
    body: "Donuts at a fundraiser for Governor Kotek with President Biden. A collab with Uncle Herm of Dilla’s Delights produced the Brewster’s Banana Pudding donut. The 10-year anniversary got a Once-In-A-Decade donut and a party for staff and vendors.",
  },
  {
    year: "2023",
    title: "Fan Favorites and Firsts",
    body: "Argyle sparkling pinot became the Strawberry-Rhubarb Rosé Fritter for the International Pinot Noir Festival. The first Fan Collab Flavor Contest crowned Tangerine Tequila Tarragon and Can You Tell Me How to Get to Sesame Street. The first maple bar finally debuted.",
  },
  {
    year: "2024",
    title: "Racing, Reopening, Refueling",
    body: "A limited donut for Andretti Formula E’s Portland race. The airport shop reopened in front of Terminal D. Portal Tea brought tea, chai, and matcha to every location. The Coava blend was revamped for cold brew, espresso, and drip.",
  },
  {
    year: "2025",
    title: "The Recognition Keeps Rolling In",
    body: "The first Toasted S’more donut, and energy drinks at every shop. USA Today named Big Booty a Top 10 Best Donut in America. Willamette Week ranked the shop Top 3 Best of Portland. The Oregonian placed it Top 5 in the state.",
  },
] as const;

export type CateringTier = {
  id: string;
  label: string;
  people: string;
  lines: { name: string; detail: string; price: number }[];
};

export const cateringTiers: CateringTier[] = [
  {
    id: "10",
    label: "About 10",
    people: "about 10 people",
    lines: [
      { name: "Holiday Dozen", detail: "12 full-size, baker’s choice", price: 69 },
      { name: "Coffee Traveler", detail: "96 oz, 8 to 10 cups", price: 42 },
    ],
  },
  {
    id: "20",
    label: "About 20",
    people: "about 20 people",
    lines: [
      { name: "Office Party Box", detail: "2 dozen full-size, up to 4 flavors", price: 138 },
      { name: "Coffee Traveler × 2", detail: "16 to 20 cups", price: 84 },
    ],
  },
  {
    id: "50",
    label: "About 50",
    people: "about 50 people",
    lines: [
      { name: "Celebration Spread", detail: "4 dozen, up to 6 flavors, holiday tray", price: 276 },
      { name: "Coffee Traveler × 3", detail: "24 to 30 cups", price: 126 },
      { name: "Decaf Traveler", detail: "8 to 10 cups", price: 42 },
      { name: "Hot Chocolate Traveler", detail: "8 to 10 cups", price: 46 },
    ],
  },
  {
    id: "100",
    label: "100+",
    people: "100 or more people",
    lines: [
      { name: "Celebration Spread × 2", detail: "8 dozen, up to 6 flavors each", price: 552 },
      { name: "Coffee Traveler × 6", detail: "48 to 60 cups", price: 252 },
      { name: "Decaf Traveler × 2", detail: "16 to 20 cups", price: 84 },
      { name: "Hot Apple Cider Traveler × 2", detail: "16 to 20 cups", price: 80 },
    ],
  },
];

export const cateringPackages = [
  { name: "Holiday Dozen", price: 69, detail: "12 full-size. Baker’s choice of 4 holiday and core flavors.", serves: "Serves 8 to 12" },
  { name: "Vegan Holiday Dozen", price: 69, detail: "12 full-size. A mix of the vegan cake donuts.", serves: "Serves 8 to 12", tag: "Vegan" },
  { name: "Office Party Box", price: 138, detail: "2 dozen full-size. Pick up to 4 flavors.", serves: "Serves 18 to 24", tag: "Most popular" },
  { name: "Celebration Spread", price: 276, detail: "4 dozen full-size, up to 6 flavors, on a holiday tray.", serves: "Serves 40 to 50" },
  { name: "Fritter & Brioche Mix", price: 75, detail: "1 dozen, half fritters, half brioche. Cut in halves for sharing.", serves: "Serves 15 to 20" },
  { name: "Gingerbread Buttermilk Bites", price: 80, detail: "100 gingerbread buttermilk bites, made for grazing.", serves: "100 bites" },
] as const;

export const gifts = [
  {
    name: "Sharing is Caring",
    image: "/images/gift-sharing.jpg",
    text: "The ultimate sharable box for 10–15 people: 3 boxes of donut bites (12 oz), 2 boxes of donuts, a bag of Big Booty Blend, and a personal message.",
  },
  {
    name: "The Big Booty Experience",
    image: "/images/gift-brunch.jpg",
    text: "A client and employee favorite for 1–2 people. One box of donuts, one bag of Big Booty Blend, and a personal message.",
  },
  {
    name: "Donut Bite Flight",
    image: "/images/gift-bites.jpg",
    text: "Mix and match donut bites. 12 oz (about 12–15 bites) or 6 oz (about 6–7 bites).",
  },
  {
    name: "Choose Your Own Adventure",
    image: "/images/gift-choose.jpg",
    text: "An e-gift card so they shop the shipping site themselves. Valid on the shipping site only — ask the team about retail-shop gift cards.",
  },
] as const;

export const shippable = [
  {
    name: "Coava Coffee × Big Booty",
    image: "/images/coava-bag.png",
    text: "The Big Booty Blend, roasted to dunk. The same beans behind the drip, espresso, and cold brew in the shops.",
    href: "/our-story",
  },
  {
    name: "Shippable Donuts",
    image: "/images/donut-stack.png",
    text: "A selection of Portland-made donuts, packed to travel. Flat-rate shipping, free over $75.",
    href: "/shipping",
  },
  {
    name: "Donut Stack Enamel Pin",
    image: "/images/enamel-pin.jpg",
    text: "A little stack you can wear. The merch that survives the box being empty.",
    href: "/contact",
  },
] as const;

export type Faq = { group: string; q: string; a: string };

export const faqs: Faq[] = [
  {
    group: "General",
    q: "Do you ship donuts nationwide?",
    a: "Yes. A selection of Portland-made donuts ships across the country. Details live on the shipping page. Orders over $75 ship free; otherwise shipping is a flat $28.96.",
  },
  {
    group: "General",
    q: "Why are Big Booty Donuts so good?",
    a: "Starting at 3am, every donut is made from scratch, fresh daily, with local, seasonal ingredients. No artificial flavors, sugars, oils, or preservatives.",
  },
  {
    group: "General",
    q: "How can I apply for a job?",
    a: "See Now Hiring for how the shops run, then write jobs@bigbootydonuts.com. Openings change with the season.",
  },
  {
    group: "General",
    q: "Do you make vegan donuts?",
    a: "Yes. All cake donuts are vegan, including seasonal flavors, so there is always a vegan option in the case.",
  },
  {
    group: "General",
    q: "Do you make gluten-free donuts?",
    a: "Everything in the case currently contains gluten.",
  },
  {
    group: "General",
    q: "Do you sell gift certificates?",
    a: "Reloadable physical gift certificates are sold at every Big Booty shop. For shipped gifts, see corporate gifting — e-gift cards on the shipping program are valid on that site only.",
  },
  {
    group: "General",
    q: "Do you do large or bulk orders?",
    a: "Yes, with 72 hours’ notice and a 3 dozen minimum. Start from the menu, or use holiday catering if you want coffee travelers too.",
  },
  {
    group: "General",
    q: "Where are you?",
    a: "SW Jefferson in Goose Hollow, SE Division, South Waterfront, and PDX post-security.",
  },
  {
    group: "General",
    q: "Can I get local delivery?",
    a: "Yes. Order pickup on Toast from the Order page, or find the shops on Uber Eats, DoorDash, and Grubhub.",
  },
  {
    group: "Donuts",
    q: "What kinds of donuts do you make?",
    a: "Three styles, all fresh daily. Brioche — an 18-hour dough shaped into rings, shells, and fritters. Old-fashioned — dense, cakey crunch. Cake — light, tender, and vegan.",
  },
  {
    group: "Donuts",
    q: "What should I try first?",
    a: "For the classic Big Booty experience, start with the brioche. Feeling adventurous, ask what is seasonal. You really can’t go wrong.",
  },
  {
    group: "Donuts",
    q: "What coffee do you use?",
    a: "Big Booty Blend by Coava, sourced from Central and South America and roasted for sweetness, body, and a smooth chocolatey finish. Drip, espresso, and nitro cold brew. Only here.",
  },
  {
    group: "Donuts",
    q: "What’s the most photographable donut?",
    a: "Crème brûlée, with its crackle top and a pipette of cream, and Blueberry Bourbon Basil, which made the cover of Bon Appétit.",
  },
  {
    group: "Donuts",
    q: "Is there a secret menu?",
    a: "Ask the barista what’s secretly on rotation. Off-menu drinks come and go, including an Italian soda with rotating flavors.",
  },
  {
    group: "Shipping",
    q: "Where do you ship?",
    a: "Nationwide. Not to U.S. territories, overseas military addresses, or P.O. boxes.",
  },
  {
    group: "Shipping",
    q: "Which carriers, and how long?",
    a: "UPS and FedEx. Once it ships, expect 1 to 2 business days. Arrival can’t be pinned to a specific date.",
  },
  {
    group: "Shipping",
    q: "What does shipping cost?",
    a: "A flat $28.96. Orders over $75 ship free.",
  },
  {
    group: "Shipping",
    q: "Can I return a donut?",
    a: "Donuts are perishable. Returns, exchanges, and refunds aren’t available unless the problem came from manufacturing, packaging, or handling on Big Booty’s side. Carrier delays from weather or strikes aren’t automatically refunded.",
  },
  {
    group: "Shipping",
    q: "I typed the wrong address.",
    a: "Email shipping@bigbootydonuts.com as soon as you notice. Changes are possible until the order ships. After it ships, the carrier has it.",
  },
  {
    group: "Shipping",
    q: "How do I track it?",
    a: "Tracking generally goes out 24 hours before the ship date. If you won’t be home, arrange an alternate delivery with the carrier.",
  },
  {
    group: "Shipping",
    q: "Corporate or bulk shipping?",
    a: "Ten or more boxes to different addresses: email shipping@bigbootydonuts.com and the team coordinates it. Or start with corporate gifting.",
  },
];

export const routes = [
  "/",
  "/menu",
  "/order",
  "/our-story",
  "/our-team",
  "/locations",
  "/blog",
  "/blog/history",
  "/blog/apple-donuts-are-back",
  "/blog/pear-lavender-fritter",
  "/press",
  "/contact",
  "/careers",
  "/wholesale",
  "/corporate",
  "/holiday-catering",
  "/gift-cards",
  "/shipping",
  "/privacy",
  "/terms",
  ...flavors.map((flavor) => `/donuts/${flavor.slug}`),
];
