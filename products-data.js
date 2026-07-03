/* ============================================================
   EDIT ME — Business contact details used for the order buttons
   ============================================================ */
const CONTACT = {
  // WhatsApp number in international format, no + or spaces, e.g. "919876543210"
  whatsapp: "910000000000",

  // Facebook Page username (from your page URL: facebook.com/USERNAME)
  facebookUsername: "yourpageusername",

  // Instagram username (without the @)
  instagramUsername: "yourinstagramusername"
};

/* ============================================================
   EDIT ME — Product catalog
   Add, remove, or edit products here. Each product needs:
   - id: unique short code
   - name: product title
   - category: must match one of CATEGORIES below
   - price: starting price in rupees (number only)
   - desc: one-line description
   - art: a placeholder swatch class (art-1 to art-6) OR
          set "image": "images/yourfile.jpg" to use a real photo instead
   ============================================================ */
const CATEGORIES = [
  "All",
  "Digital Painting",
  "Fun Caricature",
  "Old Photo Restoration",
  "Photo Merge",
  "Art FX",
  "Pet Love Art"
];

const PRODUCTS = [
  { id: "DP-01", name: "The Family Portrait", category: "Digital Painting", price: 1380, desc: "Your photograph, reimagined as a painted masterpiece.", art: "art-1" },
  { id: "DP-02", name: "The Couple's Canvas", category: "Digital Painting", price: 1650, desc: "A romantic hand-painted portrait for two.", art: "art-2" },
  { id: "FC-01", name: "The Icebreaker", category: "Fun Caricature", price: 990, desc: "Playful, exaggerated, and always the centre of the party.", art: "art-3" },
  { id: "FC-02", name: "Me-mento Standee", category: "Fun Caricature", price: 1450, desc: "A caricature desktop standee that doubles as decor.", art: "art-4" },
  { id: "OP-01", name: "Old Photo to Painting", category: "Old Photo Restoration", price: 1840, desc: "Faded black-and-white memories, brought back in colour.", art: "art-5" },
  { id: "OP-02", name: "Heirloom Revival", category: "Old Photo Restoration", price: 2100, desc: "Restore and colourise a treasured vintage photograph.", art: "art-6" },
  { id: "PM-01", name: "The Reunion", category: "Photo Merge", price: 1290, desc: "Two photos, one painting — for when everyone couldn't be in the same room.", art: "art-1" },
  { id: "PM-02", name: "Then & Now", category: "Photo Merge", price: 1590, desc: "Merge an old photo with a new one across generations.", art: "art-2" },
  { id: "AF-01", name: "The Statement Piece", category: "Art FX", price: 590, desc: "Bold digital-art effects for a graphic, gallery-wall look.", art: "art-3" },
  { id: "AF-02", name: "Pop Portrait", category: "Art FX", price: 690, desc: "A vibrant, poster-style treatment of your photo.", art: "art-4" },
  { id: "PL-01", name: "The Good Boy (or Girl)", category: "Pet Love Art", price: 690, desc: "Every whisker and personality quirk, captured on canvas.", art: "art-5" },
  { id: "PL-02", name: "Paws & Portraits", category: "Pet Love Art", price: 890, desc: "A joint portrait of you and your pet, painted together.", art: "art-6" }
];
