/* ============================================================
   QUOTE-ART-DATA.JS
   Data source for the "Daily Quote" rail and the "Art Speaks" rail
   on the Getinfo Online homepage (and anywhere else these rails
   are reused). Add/remove/reorder entries here — the page reads
   them automatically, no HTML edits required.
   ============================================================ */

/* Each quote needs: text, image (author photo), name (author) */
const QUOTES = [
   {
    text: "What they did to you, what they said about you, Doesn't Change who God called you to be! STAY FOCUSED!",
    image: "Assets/LOG.jpg",
    name: "Stacy Mawuse"
  },
  {
    text: "Sometimes the will of God hurts, so that when you succeed, you will realize that your success is never your making.",
    image: "Assets/LOG.jpg",
    name: "Rev. Isaac Ofosu Manu (OMI)"
  },
  {
    text: "Remember, instructions go to those who utilse them well, not those who trivialise them",
    image: "Assets/LOG.jpg",
    name: "Pastor Prince Octhere Danso"
  },
  {
    text: "To play a Hero, you have to play right so that you don't lose",
    image: "Assets/LOG.jpg",
    name: "Miss Jennifer Agyei"
  },
  {
    text: "We must move beyond reacting to disasters and begin implementing lasting solutions.",
    image: "Assets/pp.jpg",
    name: "Rev. Dr. Patrick Owusu"
  }
];

/* Each art entry needs:
   - slug:     unique, URL-safe id — used to build a shareable permalink
               (arts.html?art=slug) and to deep-link straight into the
               lightbox for that piece. Keep it short, lowercase, hyphenated.
   - title:    shown as the gallery caption and lightbox title
   - category: used by the filter buttons (defaults to "National" if omitted)
   - author:   the artist's name — shown in the lightbox
   - image:    path to the artwork
   - alt:      accessibility text (falls back to title if omitted)
*/
const ARTS = [
   {
  slug: "art-speak-sunday-december-12-ac-pen-art",
  title: "Art Speak: Sunday, December 12-AC Pen Art",
  category: "Arts",
  author: "AC Pen Art",
  date: "December 20, 2026",
  readTime: "2 min read",
  image: "/Assets/WhatsApp Image 2026-12-20 at 07.33.09.jpeg",
  excerpt: "",
  body: [
    "",
   
  ]
},

  {
  slug: "ac-pen-arts-joins-getinfo-onlines-arts-speak",
  title: "AC Pen Arts Joins GetInfo Online's Arts Speak ",
  category: "Feature",
  author: "Info Desk",
  date: "December 17, 2026",
  readTime: "2 min read",
  image: "/Assets/WhatsApp Image 2026-12-14 at 01.39.24.jpeg",
  excerpt: "Akowuah Caleb is a young artist whose passion for drawing is driven by his desire to transform ordinary images into lifelike works of art.",
  body: [
    "<b>Akowuah Caleb Asante is an emerging Ghanaian artist whose passion for drawing is inspired by the ability to go beyond reality and transform ordinary images into artworks that appear almost lifelike.</b>",
    "His educational journey began at Essaso R/C Junior High School, where he completed his basic education. He later proceeded to Kumasi High School, where he completed his Senior High School education.",
    "For Caleb, drawing is more than simply putting pencil to paper. It is an opportunity to recreate what he sees and give ordinary images a sense of life through artistic expression.",
    "Explaining what motivates his creativity, he says: 'What inspires me to draw is the ability to go beyond reality—to transform an ordinary image into something that feels almost lifelike.'",
    "His interest in the visual arts has also given him opportunities to participate in artistic competitions and exhibitions. In 2026, he competed in the BIC Art Master competition, an experience that allowed him to showcase his artistic abilities.",
    "He also participated in a district inter-school exhibition, where his school's team emerged as the overall winner, securing first place among the participating schools.",
    "Caleb's experiences reflect his growing interest in art and the opportunities that school competitions and exhibitions provide for young creative talents to demonstrate their abilities.",
    "As he continues to develop his artistic skills, his passion for transforming ordinary images into lifelike creations remains a central part of his creative journey."
  ]
},
  {
    slug: "deputy-ag-oral-investigation",
    title: "Deputy AG on ORAL Investigation",
    category: "National",
    author: "Wilavis",
    image: "/Assets/Art4.jpg",
    date:"August",
    readTime: "1 min read",
    excerpt: "Deputy AG on ORAL Investigation",
     body: [
    
  ]

  },
  {
    slug: "president-pleads-ken-ofori-atta",
    title: "President pleads for Ken Ofori-Atta to come back",
    category: "National",
    author: "Wilavis",
    image: "/Assets/art2.jpg",
    date:"August",
    readTime: "1 min read",
    excerpt: "President pleads for Ken Ofori-Atta to come back",
     body: [
    
  ]
  },
  {
    slug: "abutrica-arrest-comic",
    title: "Abutrica arrest comic",
    category: "National",
    author: "Wilavis",
    image: "/Assets/ABUI1.jpg",
    date:"August",
    readTime: "1 min read",
    excerpt: "Abutrica arrest comic",
     body: [
    
  ]
  }
];

/* ---------- helpers ---------- */
function getAllArts(){
  return ARTS;
}

/* Look up a single article by slug */
function getArticleBySlug(slug){
  return ARTS.find(a => a.slug === slug) || null;
}

/* Get other articles, excluding a given slug, up to `limit` */
function getOtherArticles(excludeSlug, limit = 2){
  return ARTS.filter(a => a.slug !== excludeSlug).slice(0, limit);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ARTS;
}
typeof ARTS
ARTS.map(a => a.slug)