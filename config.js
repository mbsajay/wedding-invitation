/* =====================================================================
   EDIT YOUR DETAILS HERE — the whole site is built from this file.
   ===================================================================== */
window.CONFIG = {
  /* ---- look & layout (the Customize panel overrides these while previewing) ---- */
  theme: "royal",              // royal | nizami | temple | pastel | midnight
  layout: {
    hero: "classic",           // classic | collage | arch
    story: "horizontal",       // horizontal | carousel
    events: "stack",           // stack | timeline | tabs
    gallery: "masonry"         // masonry | slider | polaroid
  },
  showCustomizer: true,        // set false before sending the link to guests
  lang: "en",                  // en | te | hi  (guests can switch too)

  /* ---- couple ---- */
  groom: "Vinay",
  bride: "Rajasri",
  groomParents: "S/o Mrs. Lakshmi & Mr. Ravi Kumar",
  brideParents: "D/o Mrs. Padma & Mr. Srinivas Rao",
  date: "2027-02-12T10:30:00+05:30",      // muhurtham, IST
  city: "Hyderabad",
  hashtag: "#VinayWedsRajasri",

  /* ---- images (replace with your own, keep paths or change them) ---- */
  heroImage: "assets/mandap.jpg",
  heroCollage: ["assets/g-bride.jpg", "assets/couple-indian.jpg", "assets/mehendi.jpg"],
  heroArch: "assets/couple-indian.jpg",
  zoomImage: "assets/couple-indian.jpg",

  /* ---- venue ---- */
  venue: {
    name: "The Palace Gardens",
    address: "Banjara Hills, Hyderabad, Telangana",
    map: "https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad",
    embedMap: true
  },

  /* ---- extras ---- */
  music: "",          // URL/path to an mp3. Empty = built-in soft tanpura drone.
  livestream: "",     // YouTube/Zoom link for guests who can't travel. Empty = "link coming soon".
  rsvp: {
    by: "15 January 2027",
    whatsapp: "",     // e.g. "919876543210" (country code, no +). Empty = use email.
    email: ""         // e.g. "family@example.com"
  },

  story: [
    { year: "2019", title: "The First Hello", img: "assets/story-1.jpg", text: "A chance meeting over chai in Hyderabad turned into a conversation that never really ended." },
    { year: "2021", title: "A Thousand Memories", img: "assets/story-2.jpg", text: "Road trips, late-night biryani runs and photographs we still can't stop looking at." },
    { year: "2025", title: "The Question", img: "assets/story-3.jpg", text: "Under a sky full of lights, one knee, one question, and the easiest yes." },
    { year: "2026", title: "Nischitartham", img: "assets/story-4.jpg", text: "Rings exchanged, families united, blessings showered. The countdown began." }
  ],

  // colours come from the theme; set live:true on the event that gets the live-stream button
  events: [
    { name: "Haldi", local: "పసుపు", date: "Wed, 10 Feb", time: "9:00 AM", place: "Bride's residence, Jubilee Hills", dress: "Shades of yellow", img: "assets/haldi.jpg", desc: "Turmeric, laughter and the first blessings of the wedding week." },
    { name: "Mehendi", local: "మెహందీ", date: "Wed, 10 Feb", time: "4:00 PM", place: "Garden Courtyard", dress: "Greens & pastels", img: "assets/mehendi.jpg", desc: "Intricate henna, folk songs and an evening of colour." },
    { name: "Sangeet", local: "సంగీత్", date: "Thu, 11 Feb", time: "7:00 PM", place: "Grand Ballroom", dress: "Indo-western glam", img: "assets/sangeet.jpg", desc: "Music, dance-offs and two families taking over the floor." },
    { name: "Wedding", local: "కళ్యాణం", date: "Fri, 12 Feb", time: "10:30 AM · Muhurtham", place: "The Palace Gardens", dress: "Traditional silks", img: "assets/g-bride.jpg", desc: "Jeelakarra-bellam, talambralu and seven sacred steps.", live: true },
    { name: "Reception", local: "రిసెప్షన్", date: "Fri, 12 Feb", time: "7:30 PM", place: "The Palace Gardens", dress: "Formal / festive", img: "assets/reception.jpg", desc: "Dinner, toasts and celebrating the newlyweds with you." }
  ],

  vows: [
    { title: "Nourishment", text: "We will nourish and provide for each other, sharing every meal of life." },
    { title: "Strength", text: "We will grow strong together in body, mind and spirit." },
    { title: "Prosperity", text: "We will build prosperity through honest effort and share it wisely." },
    { title: "Family", text: "We will honour and care for each other's families as our own." },
    { title: "Home", text: "We will raise and protect a loving, joyful home." },
    { title: "Seasons", text: "We will walk together through every season and every storm." },
    { title: "Friendship", text: "We will remain lifelong friends, bound by trust and love." }
  ],

  travel: [
    { icon: "✈", title: "Getting here", text: "Rajiv Gandhi International Airport (HYD) is about 45 minutes from the venue. Secunderabad & Kacheguda are the main rail stations." },
    { icon: "⌂", title: "Where to stay", text: "Rooms are held at hotels near Banjara Hills. Mention the couple's names when booking — details coming soon." },
    { icon: "☀", title: "Weather", text: "February is pleasant: roughly 17–31 °C. Carry a light shawl for the evenings." },
    { icon: "✦", title: "Must try", text: "Hyderabadi dum biryani, haleem, double ka meetha, Irani chai with Osmania biscuits." },
    { icon: "♜", title: "Explore", text: "Charminar & Laad Bazaar (bangles!), Golconda Fort, Chowmahalla Palace, Hussain Sagar at sunset." }
  ],

  gallery: [
    "assets/g-pool.jpg", "assets/couple-indian.jpg", "assets/mehendi.jpg", "assets/g-hands.jpg",
    "assets/g-bride.jpg", "assets/g-bw.jpg", "assets/sangeet.jpg", "assets/story-3.jpg"
  ],

  // extra answers for the "Ask the Wedding" helpdesk (design 18). keys = words guests might type
  faq: [
    { keys: ["parking", "park", "car", "valet"], a: "Free valet parking at The Palace Gardens for all events." },
    { keys: ["gift", "gifts", "present", "registry"], a: "Your presence is the best gift. If you insist, blessings in an envelope are lovely — no boxed gifts please." },
    { keys: ["kids", "children", "child", "baby"], a: "Children are very welcome at every event. There's a play corner at the Sangeet and Reception." },
    { keys: ["food", "veg", "vegetarian", "menu", "dinner", "lunch"], a: "All meals are vegetarian except the Reception, which has separate veg and non-veg counters." },
    { keys: ["contact", "phone", "help", "call"], a: "For anything at all, message the family on WhatsApp (number coming soon)." }
  ],

  // demo wishes shown on the wishes wall (guests' own wishes are kept in their browser)
  wishes: [
    { name: "Priya", text: "Wishing you a lifetime of love, laughter and biryani!" },
    { name: "Rahul & family", text: "May your journey together be as beautiful as this invitation." },
    { name: "Meena Aunty", text: "Chala santosham! Blessings to you both." },
    { name: "Karthik", text: "Finally! Can't wait to dance at the sangeet." },
    { name: "Sana", text: "Two wonderful people, one beautiful story. Congratulations!" },
    { name: "Vikram", text: "Saving the date — see you in Hyderabad!" }
  ]
};

/* ---- per-function links: add ?event=haldi (or ?event=haldi,mehendi) to any site link
   and that invite shows only those functions. Nothing to edit here. ---- */
(() => {
  const want = (new URLSearchParams(location.search).get("event") || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
  const picked = CONFIG.events.filter(e => want.includes(e.name.toLowerCase()));
  if (picked.length) CONFIG.events = picked;
})();
