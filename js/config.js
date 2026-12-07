/* ==========================================================
   Dudu Street Food - central configuration
   Edit this file to update contact details, menu and photos.
   Anything left empty is hidden or shown as "coming soon".
   ========================================================== */
window.DUDU_CONFIG = {
  // Phone shown on the site; the "Call now" buttons dial this number.
  phoneDisplay: "+91 95027 16345",

  // Business email shown on the site.
  email: "sarathpreethi722@gmail.com",

  // Number for the "Chat on WhatsApp" button: country code + number, digits only, no + or spaces.
  // Make sure this number really uses WhatsApp. Leave "" to hide the button.
  whatsappNumber: "919502716345",

  // Business hours, e.g. [{ days: "Mon - Sun", time: "11:00 AM - 10:00 PM" }]
  hours: [
    { days: "Monday - Saturday", time: "6:00 PM - 10:00 PM" },
    { days: "Sunday", time: "Closed (holiday)" }
  ],

  // Paste the Google Maps share link of the shop. If empty, "Get directions" opens a Google Maps search for the area.
  mapsUrl: "",

  currency: "\u20B9",

  // Optional hero photo, e.g. "assets/images/hero.webp". Empty shows an illustration.
  heroImage: "assets/images/hero.webp",

  /* Menu (prices in rupees, from the restaurant's menu board).
     group: "rice", "noodles" or "starters". category: "veg" or "nonveg" (egg items are listed as nonveg).
     image: file in assets/images (if the file is missing, an illustration is shown instead).
     art: illustration style used when there is no image.
     Add a dish by copying one block. Keep each id unique. */
  menu: [
    { id: "veg-rice", name: "Veg Rice", group: "rice", category: "veg", price: 60,
      description: "Street-style veg fried rice.", image: "assets/images/veg-rice.webp", art: "rice" },
    { id: "gobi-rice", name: "Gobi Rice", group: "rice", category: "veg", price: 70,
      description: "Fried rice with crispy gobi.", image: "assets/images/gobi-rice.webp", art: "rice" },
    { id: "egg-rice", name: "Egg Rice", group: "rice", category: "nonveg", price: 70,
      description: "Fried rice with egg.", image: "assets/images/egg-rice.webp", art: "eggRice" },
    { id: "egg-gobi-rice", name: "Egg Gobi Rice", group: "rice", category: "nonveg", price: 79,
      description: "Fried rice with egg and gobi.", image: "assets/images/egg-gobi-rice.webp", art: "eggRice" },
    { id: "mushroom-rice", name: "Mushroom Rice", group: "rice", category: "veg", price: 99,
      description: "Fried rice with mushroom.", image: "assets/images/mushroom-rice.webp", art: "mushroomRice" },
    { id: "egg-mushroom-rice", name: "Egg Mushroom Rice", group: "rice", category: "nonveg", price: 119,
      description: "Fried rice with egg and mushroom.", image: "assets/images/egg-mushroom-rice.webp", art: "mushroomRice" },
    { id: "chicken-rice", name: "Chicken Rice", group: "rice", category: "nonveg", price: 99,
      description: "Fried rice with chicken.", image: "assets/images/chicken-rice.webp", art: "chickenRice" },
    { id: "veg-noodles", name: "Veg Noodles", group: "noodles", category: "veg", price: 70,
      description: "Street-style veg noodles.", image: "assets/images/veg-noodles.webp", art: "noodles" },
    { id: "egg-noodles", name: "Egg Noodles", group: "noodles", category: "nonveg", price: 70,
      description: "Noodles with egg.", image: "assets/images/egg-noodles.webp", art: "noodles" },
    { id: "egg-gobi-noodles", name: "Egg Gobi Noodles", group: "noodles", category: "nonveg", price: 80,
      description: "Noodles with egg and gobi.", image: "assets/images/egg-gobi-noodles.webp", art: "noodles" },
    { id: "gobi-noodles", name: "Gobi Noodles", group: "noodles", category: "veg", price: 70,
      description: "Noodles with crispy gobi.", image: "assets/images/gobi-noodles.webp", art: "noodles" },
    { id: "mushroom-noodles", name: "Mushroom Noodles", group: "noodles", category: "veg", price: 99,
      description: "Noodles with mushroom.", image: "assets/images/mushroom-noodles.webp", art: "noodles" },
    { id: "egg-mushroom-noodles", name: "Egg Mushroom Noodles", group: "noodles", category: "nonveg", price: 119,
      description: "Noodles with egg and mushroom.", image: "assets/images/egg-mushroom-noodles.webp", art: "noodles" },
    { id: "chicken-noodles", name: "Chicken Noodles", group: "noodles", category: "nonveg", price: 99,
      description: "Noodles with chicken.", image: "assets/images/chicken-noodles.webp", art: "noodles" },
    { id: "gobi-manchurian", name: "Gobi Manchurian", group: "starters", category: "veg", price: 70,
      description: "Indo-Chinese gobi Manchurian.", image: "assets/images/gobi-manchurian.webp", art: "manchurian" },
    { id: "egg-gobi-manchurian", name: "Egg Gobi Manchurian", group: "starters", category: "nonveg", price: 90,
      description: "Gobi Manchurian with egg.", image: "assets/images/egg-gobi-manchurian.webp", art: "manchurian" },
    { id: "chicken-pakoda-100gm", name: "Chicken Pakoda (100 gm)", group: "starters", category: "nonveg", price: 40,
      description: "A 100 gm portion of chicken pakoda.", image: "assets/images/chicken-pakoda-100gm.webp", art: "pakoda" },
    { id: "chicken-pakoda-250gm", name: "Chicken Pakoda (250 gm)", group: "starters", category: "nonveg", price: 100,
      description: "A 250 gm portion of chicken pakoda.", image: "assets/images/chicken-pakoda-250gm.webp", art: "pakoda" }
  ],

  // Showcase panels (menuId must match a menu id above).
  showcase: [
    { menuId: "veg-rice", title: "Rice", text: "Veg, egg, mushroom and chicken fried rice, from \u20B960." },
    { menuId: "veg-noodles", title: "Noodles", text: "Street-style noodles in veg, egg, mushroom and chicken, from \u20B970." },
    { menuId: "gobi-manchurian", title: "Starters", text: "Gobi Manchurian and chicken pakoda, from \u20B940." }
  ],

  // Gallery photos. Empty or missing files show an illustration.
  gallery: [
    { src: "assets/images/veg-rice.webp", alt: "Veg rice", art: "rice" },
    { src: "assets/images/mushroom-noodles.webp", alt: "Mushroom noodles", art: "noodles" },
    { src: "assets/images/gobi-manchurian.webp", alt: "Gobi Manchurian", art: "manchurian" },
    { src: "assets/images/chicken-pakoda-100gm.webp", alt: "Chicken pakoda", art: "pakoda" },
    { src: "assets/images/chicken-rice.webp", alt: "Chicken rice", art: "chickenRice" },
    { src: "assets/images/veg-noodles.webp", alt: "Veg noodles", art: "noodles" }
  ]
};
