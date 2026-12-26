/* ==========================================================================
   LUCKY CHARM – catalogue
   ► To CHANGE A PRICE:      edit the `price` number of the product below.
   ► To ADD A PRODUCT:       copy a block in LC_PRODUCTS and give it a new unique `id`.
   ► To ADD A LIMITED EDITION: add a product with  category: "limited".
   ► To REPLACE A PHOTO:     overwrite the image file, or change the path in `images`.
   ► To ADD A CATEGORY:      add it to LC_CATEGORIES and create a page for it
                             (copy glass-bead-bracelets.html and change data-category).
   `pos` is the focus point used when a photo is cropped for a card (x% y%).
   ========================================================================== */

window.LC_CATEGORIES = [
  {
    id: "glass-bracelets", page: "glass-bead-bracelets.html", kind: "bracelet",
    name: "Glass Bead Bracelets",
    blurb: "Glossy, colourful glass beads strung by hand into pretty everyday bracelets.",
    intro: "Glossy glass beads in cheerful colours, strung by hand and finished with care. Tap a bracelet to see it up close.",
    image: "assets/images/products/glass-bead-bracelets.jpg", pos: "50% 100%"
  },
  {
    id: "marble-bracelets", page: "marble-bead-bracelets.html", kind: "bracelet",
    name: "Marble Bead Bracelets",
    blurb: "Soft, pretty marble beads in gentle colours — handmade for every day.",
    intro: "Marble beads in soft, pretty colours, strung by hand. Tap a bracelet to see it up close.",
    image: "assets/images/products/marble-bead-bracelets-card.jpg", pos: "50% 50%"
  },
  {
    id: "rubber-bracelets", page: "rubber-bracelets.html", kind: "bracelet",
    name: "Rubber Band Bracelets",
    blurb: "Bright, braided rubber band bracelets that are fun to wear and stack.",
    intro: "Bright, braided rubber band bracelets, made by hand. Tap a bracelet to see it up close.",
    image: "assets/images/products/rubber-bracelets-card.jpg", pos: "50% 50%"
  },
  {
    id: "gold-chains", page: "gold-chains.html", kind: "chain",
    name: "Gold Chains",
    blurb: "Chunky gold-tone chains with a yin-yang charm, made for anyone to wear.",
    intro: "A gold-tone chain with a yin-yang charm. Unisex, and handmade with care.",
    image: "assets/images/products/gold-chain-card.jpg", pos: "50% 50%"
  },
  {
    id: "silver-chains", page: "silver-chains.html", kind: "chain",
    name: "Silver Chains",
    blurb: "Fine silver-tone chains with a pink butterfly charm.",
    intro: "A fine silver-tone chain with a pink butterfly charm, handmade with care.",
    image: "assets/images/products/silver-chain-card.jpg", pos: "50% 50%"
  },
  {
    id: "earrings", page: "earrings.html", kind: "earrings",
    name: "Earrings",
    blurb: "Marble, flat and glass bead earrings, handmade in pairs.",
    intro: "Handmade earrings in marble, flat and glass beads. Tap a pair to see it up close.",
    image: "assets/images/products/glass-bead-earrings-card.jpg", pos: "50% 50%"
  },
  {
    id: "limited", page: "limited-editions.html", kind: "limited",
    name: "Limited Editions",
    blurb: "Special festive editions — our Christmas and Labubu editions.",
    intro: "Special editions from Lucky Charm.",
    image: "assets/images/limited/christmas-edition.jpg", pos: "50% 55%"
  },
  {
    id: "customization", page: "customization.html", kind: "service",
    name: "Customization",
    blurb: "Customize Your Bracelet — choose your name and your charm.",
    meta: "Standard bracelet price + ₹100",
    intro: "Customize Your Bracelet.",
    image: "assets/images/products/customization-card.jpg", pos: "50% 50%"
  }
];

window.LC_PRODUCTS = [
  /* ---- Bracelets ---- */
  {
    id: "glass-bead-bracelet", category: "glass-bracelets",
    name: "Glass Bead Bracelet", price: 250,
    description: "A handmade bracelet strung bead by bead with colourful glass beads. Soft, cheerful and made to be worn every day.",
    images: ["assets/images/products/glass-bead-bracelets.jpg"], pos: "50% 100%"
  },
  {
    id: "marble-bead-bracelet", category: "marble-bracelets",
    name: "Marble Bead Bracelet", price: 250,
    description: "A handmade bracelet strung with marble beads in soft, pretty colours. Simple, gentle and easy to match with anything.",
    images: ["assets/images/products/marble-bead-bracelets.jpg"], card: "assets/images/products/marble-bead-bracelets-card.jpg", pos: "50% 50%"
  },
  {
    id: "rubber-bracelet", category: "rubber-bracelets",
    name: "Rubber Band Bracelet", price: 270,
    description: "A bright, braided rubber band bracelet, made by hand. Colourful, playful and fun to wear.",
    images: ["assets/images/products/rubber-bracelets.jpg"], card: "assets/images/products/rubber-bracelets-card.jpg", pos: "50% 50%"
  },

  /* ---- Chains ---- */
  {
    id: "gold-chain", category: "gold-chains",
    name: "Gold Chain", price: 290,
    description: "A handmade gold-tone chain with a black and white yin-yang charm. Unisex — made for anyone to wear.",
    images: ["assets/images/products/gold-chain.jpg"], card: "assets/images/products/gold-chain-card.jpg", pos: "50% 50%"
  },
  {
    id: "silver-chain", category: "silver-chains",
    name: "Silver Chain", price: 285,
    description: "A handmade silver-tone chain with a pink and white butterfly charm.",
    images: ["assets/images/products/silver-chain.jpg"], card: "assets/images/products/silver-chain-card.jpg", pos: "50% 50%"
  },

  /* ---- Earrings ---- */
  {
    id: "marble-bead-earrings", category: "earrings",
    name: "Marble Bead Earrings", price: 150,
    description: "Handmade drop earrings with marble beads, made and packed as a pair.",
    images: ["assets/images/products/marble-bead-earrings.jpg"], card: "assets/images/products/marble-bead-earrings-card.jpg", pos: "50% 50%"
  },
  {
    id: "flat-bead-earrings", category: "earrings",
    name: "Flat Bead Earrings", price: 150,
    description: "Handmade hoop earrings with soft flat beads, made and packed as a pair.",
    images: ["assets/images/products/flat-bead-earrings.jpg"], card: "assets/images/products/flat-bead-earrings-card.jpg", pos: "50% 50%"
  },
  {
    id: "glass-bead-earrings", category: "earrings",
    name: "Glass Bead Earrings", price: 250,
    description: "Handmade drop earrings with glossy glass beads, made and packed as a pair.",
    images: ["assets/images/products/glass-bead-earrings.jpg"], card: "assets/images/products/glass-bead-earrings-card.jpg", pos: "50% 50%"
  },

  /* ---- Limited editions (add future editions here with category: "limited") ---- */
  {
    id: "christmas-edition", category: "limited",
    name: "Christmas Edition", price: 300,
    tag: "Limited Edition",
    description: "Spread the magic of Christmas with Lucky Charm. Our festive limited edition brings cheerful Santa, snowman and bell charms to make Christmas a little more special.",
    images: ["assets/images/limited/christmas-edition.jpg"], pos: "50% 55%"
  },
  {
    id: "labubu-edition", category: "limited",
    name: "Labubu Limited Edition", price: 300,
    tag: "Limited Edition",
    description: "A playful pink limited edition with Labubu, gold-tone beads and star, heart and lucky clover charms.",
    images: ["assets/images/limited/labubu-edition.jpg"], pos: "50% 60%"
  }
];
