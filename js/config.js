/* ==========================================================================
   LUCKY CHARM – site settings
   Change contact details, stats, team and gallery here.
   ========================================================================== */
window.LC_CONFIG = {
  brand: "Lucky Charm",
  tagline: "Little luck on your wrist.",

  /* Contact – only these two methods are used anywhere on the site: WhatsApp (this number) and Instagram */
  instagram: "lucky_charm.abi",
  instagramUrl: "https://www.instagram.com/lucky_charm.abi/",
  phoneDisplay: "86675 99632",
  whatsappHref: "https://wa.me/918667599632?text=" + encodeURIComponent("Hi Lucky Charm! I'd like to know more about your jewellery."),

  currency: "₹",
  customizationCharge: 100,               // "Standard bracelet price + ₹100"

  stats: [
    { value: "1 year",  label: "of experience" },
    { value: "200+",    label: "happy customers" },
    { value: "190+",    label: "five-star reviews" }
  ],

  /* Add a "photo" path (e.g. "assets/images/team/abirami.jpg") to show a picture instead of initials */
  founder: { name: "Miss. Abirami S", initials: "AS", role: "Founder & Manager", photo: "" },
  team: [
    { name: "Miss. Abirami S",   initials: "AS", role: "Manager",         photo: "" },
    { name: "Mrs. Unnamalai AN", initials: "UA", role: "Quality Checker", photo: "" },
    { name: "Mr. Mithun",        initials: "M",  role: "Packing",         photo: "" }
  ],
  investors: [
    { name: "Mr. Mithun S",      initials: "MS" },
    { name: "Mr. Saravanan M",   initials: "SM" },
    { name: "Mrs. Unnamalai AN", initials: "UA" }
  ],

  /* Gallery – add or remove photos here. Only supplied photographs are used. */
  gallery: [
    { src: "assets/images/products/glass-bead-bracelets.jpg",  caption: "Glass Bead Bracelets" },
    { src: "assets/images/limited/christmas-edition.jpg",      caption: "Christmas Edition" },
    { src: "assets/images/limited/labubu-edition.jpg",         caption: "Labubu Limited Edition" },
    { src: "assets/images/products/marble-bead-bracelets.jpg", caption: "Marble Bead Bracelet" },
    { src: "assets/images/products/flat-bead-bracelet.jpg",    caption: "Flat Bead Bracelet" },
    { src: "assets/images/products/rubber-bracelets.jpg",      caption: "Rubber Band Bracelet" },
    { src: "assets/images/products/customization.jpg",         caption: "Customized Bracelet" },
    { src: "assets/images/products/marble-bead-earrings.jpg",  caption: "Marble Bead Earrings" },
    { src: "assets/images/products/flat-bead-earrings.jpg",    caption: "Flat Bead Earrings" },
    { src: "assets/images/products/glass-bead-earrings.jpg",   caption: "Glass Bead Earrings" },
    { src: "assets/images/products/gold-chain.jpg",            caption: "Gold Chain" },
    { src: "assets/images/products/silver-chain.jpg",          caption: "Silver Chain" }
  ]
};
