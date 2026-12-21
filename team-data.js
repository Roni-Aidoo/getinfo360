/* ============================================================
   TEAM DATA
   Add a new team member by adding a new object to this array.
   `name` MUST match, character-for-character (case-insensitive,
   whitespace-trimmed), the `author` field used on entries in
   ARTICLES (articles-data.js), TRENDING (trend-data.js) and
   STORIES (Stories-data.js) — that's how the profile page finds
   a person's published work.

   `category` controls which section of the team grid a person
   is grouped under on team.html. Use one of: "Editors",
   "Reporters", "Contributors" — or add a new category name and
   it will get its own section automatically.

   `image` is optional. Leave it "" to fall back to a lettered
   avatar (matches the reference screenshot).
   ============================================================ */

const TEAM = [
  // ---------------- Editors ----------------
  {
    name: "Info Desk",
    role: "Editorial Desk",
    category: "Editors",
    image: "/Assets/p1.png",
    bio: "The Getinfo Online info desk — verifying, editing and publishing breaking national and international coverage"
  },


  // ---------------- Reporters ----------------
  {
    name: "Ibrahim Umar",
    role: "Team Writer",
    category: "Reporters",
    image: "/Assets/p1.png",
    bio: "Ibrahim Umar is a team Writer and Reporter for Getinfo Online."
  },
  {
    name: "Jesse Mabery",
    role: "Team Writer",
    category: "Writer",
    image: "/Assets/p1.png",
    bio: "Jesse is an experienced writer with highly rated works. contact:jessemabery@getinfoonline.com"
  },
  {
    name: "Nyamekye Yaw Opoku",
    role: "Team Writer",
    category: "Writer",
    image: "/Assets/p1.png",
    bio: "Nyamekye is a team writer with getinfoonline"
  },
  {
    name: "Wilavis",
    role: "Team Artist",
    category: "Reporters",
    image: "/Assets/p1.png",
    bio: "Luc Adjei Yeboah, popularly known online as Wilavis Art, is a Ghanaian visual artist"
  },
 {
    name: "Jennifer Agyei",
    role: "Team Writer",
    category: "Storytellers and Poets",
    image: "/Assets/p1.png",
    bio: " Miss Jennifer is an expert storyteller and poet with great works. contact: jenniferaggyei@getinfoonline.com "
  },
   {
    name: "Curtis Nkansah bentum",
    role: "Team Writer",
    category: "Reporters",
    image: "/Assets/p1.png",
    bio: "Curitis is a team writer with getinfoonline"
  },
  {
    name: "AC Pen Art",
    role: "Team Writer",
    category: "Reporters",
    image: "/Assets/p1.png",
    bio: "AC Pen Art is an artist whose passion for drawing is driven by his desire to transform ordinary images into lifelike works of art. Contact: +233 20 974 7324"
  },
 

  // ---------------- Contributors ----------------
  {
    name: "Rev. Dr. Patrick Owusu",
    role: "Contributor",
    category: "Contributors",
    image: "/Assets/p1.png",
    bio: "Lead pastor at WordSprings City Church, academic, leadership consultant, visiting lecturer, and researcher"
  },
  {
    name: "Ronald Aidoo",
    role: "Contributor",
    category: "Contributors",
    image: "/Assets/ronaldaidoo.webp",
    bio: "He is a Health Geographer, Measurement and Evaluation Specialist and Public Health Research Analyst. He is a member of Ghana Public Health Association, and American Psychological Association"
  },
   {
    name: "Nathaniel Mensah",
    role: "Team Developer",
    category: "Technical Team",
    image: "/Assets/p1.png",
    bio: "Nathaniel Mensah is a Developer with brand TOPCUT"
  },
   {
    name: "Roni Aidoo",
    role: "Team Developer",
    category: "Technical Team",
    image: "/Assets/p1.png",
    bio: "Roni Nyarko Aidoo is a Ghana-based IT professional known for web developement, graphic designing, and writing"
  },
  
];

/* Look up a single team member by name (case/whitespace tolerant) */
function getTeamMemberByName(name){
  if(!name) return null;
  const norm = String(name).trim().toLowerCase();
  return TEAM.find(m => m.name.trim().toLowerCase() === norm) || null;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TEAM;
}