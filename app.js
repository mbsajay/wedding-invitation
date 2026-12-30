/* Wedding invitation — all behaviour. Content lives in config.js. */
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, Flip, DrawSVGPlugin, ScrollToPlugin);
gsap.config({ nullTargetWarn: false });   // layout variants leave some selectors empty on purpose

const C = window.CONFIG;
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const R = gsap.utils.random;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(pointer: fine)").matches;

/* ---------------- themes ---------------- */
const THEMES = {
  royal:    { label: "Royal Maroon",        petals: ["#f39c12", "#e67e22", "#f1c40f", "#c2185b", "#e84a5f"], events: [["#e9a514", "#3a2000"], ["#2f5d3a", "#fff4e0"], ["#3d1a5b", "#fff4e0"], ["#7a0f1d", "#fff4e0"], ["#13213c", "#fff4e0"]] },
  nizami:   { label: "Royal Nizami",        petals: ["#f1d98a", "#c9a227", "#ffffff", "#2e8b57", "#e8b4b8"], events: [["#c9a227", "#1a1405"], ["#0f5132", "#f5ecd7"], ["#1d3557", "#f5ecd7"], ["#0b3d2e", "#f5ecd7"], ["#2b2d42", "#f5ecd7"]] },
  temple:   { label: "Temple South Indian", petals: ["#f2b705", "#ff9800", "#ffffff", "#d00000", "#2d6a4f"], events: [["#f2b705", "#3b1d00"], ["#2d6a4f", "#fff8e7"], ["#6a040f", "#fff8e7"], ["#a4161a", "#fff8e7"], ["#370617", "#fff8e7"]] },
  pastel:   { label: "Pastel Floral",       petals: ["#f4c2c2", "#e8a0a8", "#cfe1c7", "#f8e3a3", "#d9c2e8"], events: [["#f8e3a3", "#4a3b2a"], ["#cfe1c7", "#2f3e2c"], ["#e3d4f0", "#3a2c4a"], ["#f6d1d1", "#5a2a35"], ["#d6e4f0", "#22334a"]] },
  midnight: { label: "Midnight Luxe",       petals: ["#e8c77a", "#c9a961", "#ffffff", "#8a7340", "#f4efe6"], events: [["#26221a", "#e8c77a"], ["#1a1f26", "#e8c77a"], ["#231a26", "#e8c77a"], ["#261a17", "#e8c77a"], ["#1e1e1e", "#e8c77a"]] }
};

/* ---------------- options: URL > config ---------------- */
const P = new URLSearchParams(location.search);
const pick = (key, allowed, def) => allowed.includes(P.get(key)) ? P.get(key) : (allowed.includes(def) ? def : allowed[0]);
let storedLang = null;
try { storedLang = localStorage.getItem("wi-lang"); } catch {}
const OPT = {
  theme: pick("theme", Object.keys(THEMES), C.theme),
  hero: pick("hero", ["classic", "collage", "arch"], C.layout.hero),
  story: pick("story", ["horizontal", "carousel"], C.layout.story),
  events: pick("events", ["stack", "timeline", "tabs"], C.layout.events),
  gallery: pick("gallery", ["masonry", "slider", "polaroid"], C.layout.gallery),
  lang: pick("lang", ["en", "te", "hi"], storedLang || C.lang)
};
if (REDUCED) OPT.story = "horizontal";
const SKIP_GATE = P.get("open") === "1";
const GUEST = (P.get("to") || "").trim().slice(0, 40);
const THEME = THEMES[OPT.theme];
document.documentElement.dataset.theme = OPT.theme;
document.documentElement.lang = OPT.lang;
if (REDUCED) document.documentElement.classList.add("reduced");

/* ---------------- strings ---------------- */
const STR = {
  en: {
    tapOpen: "Tap to open", dear: "Dear {name},", together: "Together with their families", request: "request the pleasure of your company",
    inviteText: "With the blessings of our elders and the grace of the Almighty, we joyfully invite you and your family to celebrate the sacred union of {groom} and {bride}. Your presence will make our celebrations complete.",
    groomFamily: "Groom's family", brideFamily: "Bride's family",
    cdEyebrow: "Counting every heartbeat", cdTitle: "Until we say “I do”", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    scratch: "Scratch the gold card to reveal the muhurtham", scratchHere: "Scratch here", begun: "The celebrations have begun!",
    storyEyebrow: "How it began", storyTitle: "Our Story", storyHint: "Scroll to walk through the moments that brought us here.",
    journeyEyebrow: "The Doli", journeyTitle: "Every road leads to you",
    zoomEyebrow: "Two hearts · One journey", zoomTitle: "Forever begins",
    eventsEyebrow: "The celebrations", eventsTitle: "Wedding Festivities", when: "When", where: "Where", dress: "Dress code",
    watchLive: "Watch live", liveSoon: "Live stream link soon",
    saptEyebrow: "Saptapadi", saptTitle: "Seven steps, seven promises", step: "Step",
    venueEyebrow: "The City of Pearls welcomes you", directions: "Get directions", calendar: "Add to calendar",
    travelEyebrow: "Plan your visit", travelTitle: "Travel & Stay",
    galleryEyebrow: "Moments", galleryTitle: "Captured with love", polHint: "Tap the photo to shuffle",
    wishesEyebrow: "Blessings", wishesTitle: "Wishes wall", wishName: "Your name", wishText: "Write a wish (max 140 characters)", wishPost: "Post wish", wishNote: "Wishes are saved in this browser for now.",
    rsvpEyebrow: "Kindly respond", rsvpTitle: "Will you join us?", rsvpBy: "Please RSVP by",
    fName: "Your name *", fPhone: "Phone", fGuests: "Number of guests *", fAttending: "Attending", fMessage: "Blessings / message", fSend: "Send RSVP",
    thanks: "Thank you", thanksMsg: "{name}, we can't wait to celebrate with you!",
    footerEyebrow: "With love & blessings", backTop: "Back to top ↑"
  },
  te: {
    tapOpen: "తెరవండి", dear: "ప్రియమైన {name},", together: "కుటుంబ సభ్యుల ఆశీస్సులతో", request: "మీ రాకను కోరుతున్నారు",
    inviteText: "పెద్దల ఆశీర్వాదాలతో, భగవంతుని కృపతో, {groom} మరియు {bride} ల వివాహ మహోత్సవానికి మిమ్మల్ని సకుటుంబ సమేతంగా సాదరంగా ఆహ్వానిస్తున్నాము. మీ రాక మా వేడుకకు నిండుదనం.",
    groomFamily: "వరుని తరఫు", brideFamily: "వధువు తరఫు",
    cdEyebrow: "ప్రతి క్షణం లెక్కిస్తూ", cdTitle: "శుభ ముహూర్తానికి", days: "రోజులు", hours: "గంటలు", minutes: "నిమిషాలు", seconds: "సెకన్లు",
    scratch: "ముహూర్తం చూడటానికి బంగారు కార్డును గీకండి", scratchHere: "ఇక్కడ గీకండి", begun: "వేడుకలు మొదలయ్యాయి!",
    storyEyebrow: "ఇలా మొదలైంది", storyTitle: "మా కథ", storyHint: "మమ్మల్ని ఇక్కడికి చేర్చిన క్షణాల గుండా నడవండి.",
    journeyEyebrow: "పల్లకి", journeyTitle: "ప్రతి దారి నీ వైపే",
    zoomEyebrow: "రెండు హృదయాలు · ఒకే ప్రయాణం", zoomTitle: "శాశ్వత బంధం",
    eventsEyebrow: "వేడుకలు", eventsTitle: "వివాహ వేడుకలు", when: "ఎప్పుడు", where: "ఎక్కడ", dress: "వేషధారణ",
    watchLive: "ప్రత్యక్ష ప్రసారం", liveSoon: "ప్రత్యక్ష ప్రసార లింక్ త్వరలో",
    saptEyebrow: "సప్తపది", saptTitle: "ఏడు అడుగులు, ఏడు ప్రమాణాలు", step: "అడుగు",
    venueEyebrow: "ముత్యాల నగరం మీకు స్వాగతం పలుకుతోంది", directions: "దారి చూడండి", calendar: "క్యాలెండర్‌లో చేర్చండి",
    travelEyebrow: "మీ ప్రయాణం", travelTitle: "ప్రయాణం & బస",
    galleryEyebrow: "జ్ఞాపకాలు", galleryTitle: "ప్రేమతో బంధించిన క్షణాలు", polHint: "ఫోటోపై నొక్కండి",
    wishesEyebrow: "ఆశీస్సులు", wishesTitle: "శుభాకాంక్షలు", wishName: "మీ పేరు", wishText: "మీ శుభాకాంక్ష రాయండి", wishPost: "పంపండి", wishNote: "శుభాకాంక్షలు ప్రస్తుతం ఈ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతాయి.",
    rsvpEyebrow: "దయచేసి తెలియజేయండి", rsvpTitle: "మీరు వస్తున్నారా?", rsvpBy: "తెలియజేయాల్సిన చివరి తేదీ:",
    fName: "మీ పేరు *", fPhone: "ఫోన్", fGuests: "అతిథుల సంఖ్య *", fAttending: "హాజరయ్యే వేడుకలు", fMessage: "ఆశీస్సులు / సందేశం", fSend: "పంపండి",
    thanks: "ధన్యవాదాలు", thanksMsg: "{name}, మీతో కలిసి వేడుక చేసుకోవడానికి ఎదురుచూస్తున్నాం!",
    footerEyebrow: "ప్రేమతో, ఆశీస్సులతో", backTop: "పైకి ↑"
  },
  hi: {
    tapOpen: "खोलें", dear: "प्रिय {name},", together: "परिवारजनों के आशीर्वाद से", request: "आपकी उपस्थिति के अभिलाषी हैं",
    inviteText: "बड़ों के आशीर्वाद और ईश्वर की कृपा से, हम आपको सपरिवार {groom} और {bride} के पवित्र विवाह समारोह में सादर आमंत्रित करते हैं। आपकी उपस्थिति हमारे उत्सव को पूर्ण करेगी।",
    groomFamily: "वर पक्ष", brideFamily: "वधू पक्ष",
    cdEyebrow: "हर पल गिनते हुए", cdTitle: "शुभ मुहूर्त तक", days: "दिन", hours: "घंटे", minutes: "मिनट", seconds: "सेकंड",
    scratch: "मुहूर्त देखने के लिए सुनहरा कार्ड खुरचें", scratchHere: "यहाँ खुरचें", begun: "उत्सव शुरू हो गया!",
    storyEyebrow: "ऐसे शुरू हुआ", storyTitle: "हमारी कहानी", storyHint: "उन पलों से गुज़रिए जो हमें यहाँ तक लाए।",
    journeyEyebrow: "डोली", journeyTitle: "हर राह तुम तक",
    zoomEyebrow: "दो दिल · एक सफ़र", zoomTitle: "सदा का साथ",
    eventsEyebrow: "उत्सव", eventsTitle: "विवाह समारोह", when: "कब", where: "कहाँ", dress: "परिधान",
    watchLive: "लाइव देखें", liveSoon: "लाइव लिंक जल्द",
    saptEyebrow: "सप्तपदी", saptTitle: "सात फेरे, सात वचन", step: "फेरा",
    venueEyebrow: "मोतियों का शहर आपका स्वागत करता है", directions: "रास्ता देखें", calendar: "कैलेंडर में जोड़ें",
    travelEyebrow: "आपकी यात्रा", travelTitle: "यात्रा और ठहराव",
    galleryEyebrow: "यादें", galleryTitle: "प्यार से सँजोए पल", polHint: "फ़ोटो पर टैप करें",
    wishesEyebrow: "आशीर्वाद", wishesTitle: "शुभकामनाएँ", wishName: "आपका नाम", wishText: "अपनी शुभकामना लिखें", wishPost: "भेजें", wishNote: "शुभकामनाएँ अभी इसी ब्राउज़र में सहेजी जाती हैं।",
    rsvpEyebrow: "कृपया सूचित करें", rsvpTitle: "क्या आप आएँगे?", rsvpBy: "कृपया सूचित करें —",
    fName: "आपका नाम *", fPhone: "फ़ोन", fGuests: "अतिथियों की संख्या *", fAttending: "किन समारोहों में", fMessage: "आशीर्वाद / संदेश", fSend: "भेजें",
    thanks: "धन्यवाद", thanksMsg: "{name}, आपके साथ उत्सव मनाने की प्रतीक्षा है!",
    footerEyebrow: "प्रेम और आशीर्वाद सहित", backTop: "ऊपर जाएँ ↑"
  }
};
const t = (k, vars = {}) => (STR[OPT.lang][k] ?? STR.en[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");

/* ---------------- render ---------------- */
let smoother, intro;
const enc = encodeURIComponent;

function render() {
  const start = new Date(C.date);
  const loc = { en: "en-IN", te: "te-IN", hi: "hi-IN" }[OPT.lang];
  const tz = { timeZone: "Asia/Kolkata" };
  C.dateLong = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric", ...tz }).format(start);
  C.dateShort = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", ...tz }).format(start).replaceAll("/", " · ");
  C.timeLabel = new Intl.DateTimeFormat(loc, { hour: "numeric", minute: "2-digit", ...tz }).format(start);
  const get = path => path.split(".").reduce((o, k) => o?.[k], C) ?? "";

  document.title = `${C.groom} & ${C.bride} · Wedding Invitation`;
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $$("[data-bind]").forEach(el => el.textContent = get(el.dataset.bind));
  $$("[data-src]").forEach(el => el.src = get(el.dataset.src));
  $("[data-initials]").textContent = `${C.groom[0]} & ${C.bride[0]}`;
  $(".hero-names").innerHTML = `${C.groom} <span class="amp">&amp;</span> ${C.bride}`;
  $(".invite-text").innerHTML = t("inviteText", { groom: `<em>${C.groom}</em>`, bride: `<em>${C.bride}</em>` });
  if (GUEST) {
    $(".gate-dear").textContent = t("dear", { name: GUEST });
    const d = $(".hero-dear"); d.textContent = t("dear", { name: GUEST }); d.hidden = false;
    $(".rsvp-form [name=name]").value = GUEST;
  }

  // links
  const fmt = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + 4 * 36e5);
  $("[data-href=map]").href = C.venue.map;
  $("[data-href=calendar]").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(`Wedding of ${C.groom} & ${C.bride}`)}&dates=${fmt(start)}/${fmt(end)}&location=${enc(C.venue.name + ", " + C.venue.address)}&details=${enc("We would be honoured by your presence.")}`;
  if (C.venue.embedMap) $(".venue").insertAdjacentHTML("beforeend",
    `<div class="v-map"><iframe loading="lazy" title="Venue map" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${enc(C.venue.name + ", " + C.venue.address)}&output=embed"></iframe></div>`);

  renderHero(); renderStory(); renderJourney(); renderEvents(); renderSaptapadi(); renderGallery();

  // marquee
  const unit = `<span>Save the date</span><span class="fill">✦</span><span>${C.dateShort}</span><span class="fill">✦</span><span>${C.city}</span><span class="fill">✦</span>`;
  $$(".mq-track").forEach(tr => tr.innerHTML = unit.repeat(4));

  // travel
  $(".t-grid").innerHTML = C.travel.map(x => `<article class="t-card"><span class="t-icon" aria-hidden="true">${x.icon}</span><h3>${x.title}</h3><p>${x.text}</p></article>`).join("");

  // rsvp chips
  $(".rsvp-events").insertAdjacentHTML("beforeend", C.events.map(e =>
    `<label class="chip"><input type="checkbox" name="events" value="${e.name}" checked> ${e.name}</label>`).join(""));

  // decorations
  $$(".mandala").forEach((el, i) => el.innerHTML = mandalaSVG(i < 3 ? 7 : 6));
  $(".charminar").innerHTML = charminarSVG();
  $(".rangoli").innerHTML = rangoliSVG();
  $(".diyas").innerHTML = Array.from({ length: 7 }, (_, i) => diyaSVG(i)).join("");
  toran();
  fillWishRows();
}

function renderHero() {
  const h = $(".hero"); h.dataset.v = OPT.hero;
  const mandala = `<div class="hero-mandala"><div class="spin mandala"></div></div>`;
  const imgs = C.heroCollage;
  $(".hero-media").innerHTML = {
    classic: `<div class="hero-bg"><img src="${C.heroImage}" alt="" data-speed="auto"></div>${mandala}`,
    collage: `${mandala}<div class="hc hc1" data-speed="0.8"><img src="${imgs[0]}" alt=""></div><div class="hc hc2" data-speed="1.2"><img src="${imgs[1]}" alt=""></div><div class="hc hc3" data-speed="0.9"><img src="${imgs[2]}" alt=""></div>`,
    arch: `${mandala}<div class="hero-arch"><img src="${C.heroArch}" alt=""></div>`
  }[OPT.hero];
}

function renderStory() {
  const el = $(".story"); el.dataset.v = OPT.story;
  const intro = `<div class="story-intro"><p class="eyebrow" data-reveal>${t("storyEyebrow")}</p><h2 class="title" data-reveal>${t("storyTitle")}</h2><p>${t("storyHint")}</p></div>`;
  if (OPT.story === "carousel") {
    el.innerHTML = `<div class="carousel-stage">${intro}<div class="ring">${C.story.map(s => `<div class="card"><img src="${s.img}" alt="${s.title}"></div>`).join("")}</div>
      <div class="ring-caption"><p class="ch-year"></p><h3 class="ch-title"></h3><p class="ch-desc"></p></div></div>`;
    return;
  }
  el.innerHTML = `<div class="story-track">${intro}${C.story.map(s => `
    <article class="chapter">
      <div class="ch-frame"><img src="${s.img}" alt="${s.title}" loading="lazy"></div>
      <div class="ch-text"><p class="ch-year">${s.year}</p><h3 class="ch-title">${s.title}</h3><p>${s.text}</p></div>
    </article>`).join("")}</div><div class="story-line"><i></i></div>`;
}

const ROAD = "M-40 400 C 220 250, 380 480, 600 350 S 980 220, 1240 330";
function renderJourney() {
  $(".journey").insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path class="skyline" d="${skylinePath()}" opacity=".75"/>
    <path class="road" d="${ROAD}"/><path class="road-on" d="${ROAD}"/>
    <g class="doli"><g class="doli-body">
      <rect class="wood" x="-95" y="-64" width="190" height="6" rx="3"/>
      <rect class="wood" x="-46" y="-52" width="92" height="8" rx="3"/>
      <rect class="gold" x="-40" y="-112" width="80" height="62" rx="6"/>
      <rect class="cloth" x="-33" y="-106" width="66" height="50" rx="3"/>
      <path class="trim" d="M-33 -106 q8.25 12 16.5 0 q8.25 12 16.5 0 q8.25 12 16.5 0 q8.25 12 16.5 0"/>
      <path class="gold" d="M-48 -112 Q0 -172 48 -112 Z"/>
      <circle class="kalash" cx="0" cy="-152" r="7"/>
    </g></g></svg>`);
}

function skylinePath() {
  let x = 0, k = 0, d = "M0 520 V460";
  while (x < 1200) {
    const s = k++ % 5;
    if (s === 0 || s === 3) { d += ` H${x + 8} V420 Q${x + 45} 360 ${x + 82} 420 V460`; x += 90; }      // dome
    else if (s === 1) { d += ` H${x + 6} V350 L${x + 12} 326 L${x + 18} 350 V460`; x += 26; }           // minaret
    else { const h = 410 + (k % 3) * 14; d += ` H${x} V${h} H${x + 70} V460`; x += 70; }                  // block
  }
  return d + " H1200 V520 Z";
}

function evInfo(e, i, n) {
  const live = !e.live ? "" : C.livestream
    ? `<a class="btn ev-live" href="${C.livestream}" target="_blank" rel="noopener">● ${t("watchLive")}</a>`
    : `<span class="btn ev-live" aria-disabled="true">● ${t("liveSoon")}</span>`;
  return `<p class="eyebrow">0${i + 1} / 0${n}</p><h3 class="ev-name">${e.name}</h3><p class="ev-local">${e.local}</p><p class="ev-desc">${e.desc}</p>
    <div class="ev-meta"><div><span>${t("when")}</span>${e.date} · ${e.time}</div><div><span>${t("where")}</span>${e.place}</div><div><span>${t("dress")}</span>${e.dress}</div></div>${live}`;
}
function renderEvents() {
  const n = C.events.length, el = $(".events");
  const col = i => { const [c, ink] = THEME.events[i % THEME.events.length]; return `--c:${c};--ink:${ink}`; };
  const frame = e => `<div class="ev-frame"><img src="${e.img}" alt="${e.name}" loading="lazy"></div>`;
  if (OPT.events === "timeline") {
    el.innerHTML = `<div class="timeline"><div class="tl-line"><i></i></div>${C.events.map((e, i) => `
      <article class="tl-item ${i % 2 ? "right" : "left"}"><span class="tl-dot"></span>
        <div class="tl-card" style="${col(i)}"><div class="tl-img"><img src="${e.img}" alt="${e.name}" loading="lazy"></div>
        <div class="tl-body ev-info">${evInfo(e, i, n)}</div></div></article>`).join("")}</div>`;
  } else if (OPT.events === "tabs") {
    el.innerHTML = `<div class="tabs"><div class="tab-list" role="tablist">${C.events.map((e, i) =>
      `<button type="button" role="tab" aria-selected="${i === 0}" aria-controls="tp${i}" id="tb${i}">${e.name}</button>`).join("")}<span class="tab-ind"></span></div>
      ${C.events.map((e, i) => `<article class="tab-panel" role="tabpanel" id="tp${i}" aria-labelledby="tb${i}" style="${col(i)}" ${i ? "hidden" : ""}>${frame(e)}<div class="ev-info">${evInfo(e, i, n)}</div></article>`).join("")}</div>`;
  } else {
    el.innerHTML = C.events.map((e, i) => `<article class="event" style="${col(i)}"><div class="event-inner">${frame(e)}<div class="ev-info">${evInfo(e, i, n)}</div></div></article>`).join("");
  }
}

const SP_D = "M150 20 C 40 90, 40 170, 150 215 S 260 335, 150 385 S 40 505, 150 600";
function renderSaptapadi() {
  const v = C.vows;
  $(".saptapadi").innerHTML = `<div class="sp-wrap">
    <div class="sp-left"><p class="eyebrow" data-reveal>${t("saptEyebrow")}</p><h2 class="title" data-reveal>${t("saptTitle")}</h2>
      <svg class="sp-svg" viewBox="0 0 300 620" aria-hidden="true"><path class="trail" d="${SP_D}"/><path class="trail-on" d="${SP_D}"/>
      ${v.map((_, i) => `<g class="node"><circle r="16"/><text>${i + 1}</text></g>`).join("")}</svg></div>
    <div class="sp-right" aria-live="polite"><p class="sp-num"></p><h3 class="sp-title"></h3><p class="sp-text"></p></div>
    <div class="sp-all">${v.map((x, i) => `<div><p class="sp-num">${t("step")} ${i + 1}</p><h3 class="sp-title">${x.title}</h3><p class="sp-text">${x.text}</p></div>`).join("")}</div>
  </div>`;
  const path = $(".sp-svg .trail"), L = path.getTotalLength();
  $$(".sp-svg .node").forEach((g, i) => { const p = path.getPointAtLength(L * i / (v.length - 1)); g.setAttribute("transform", `translate(${p.x} ${p.y})`); });
  setVow(0);
}
let vowCur = -1;
function setVow(i) {
  if (i === vowCur) return;
  vowCur = i;
  const v = C.vows[i], box = $(".sp-right");
  $(".sp-num", box).textContent = `${t("step")} ${i + 1} / ${C.vows.length}`;
  $(".sp-title", box).textContent = v.title;
  $(".sp-text", box).textContent = v.text;
  $$(".sp-svg .node").forEach((n, k) => n.classList.toggle("lit", k <= i));
  if (!REDUCED) gsap.fromTo(box.children, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .06, duration: .45, overwrite: true });
}

function renderGallery() {
  const g = C.gallery, wrap = $(".g-wrap");
  if (OPT.gallery === "slider") {
    const items = (pre) => g.map((src, i) => `<div class="gs-item"><img src="${src}" alt="Gallery photo ${i + 1}" loading="lazy" tabindex="0" data-flip-id="${pre}${i}"></div>`).join("");
    wrap.innerHTML = `<div class="g-slider"><div class="gs-track">${items("a")}${REDUCED ? "" : items("b")}</div></div>`;
  } else if (OPT.gallery === "polaroid") {
    const caps = [`${C.groom} & ${C.bride}`, C.city, C.hashtag, C.dateShort];
    wrap.innerHTML = `<div class="g-polaroid" tabindex="0" role="button" aria-label="Photo stack: press Enter for the next photo">${g.map((src, i) =>
      `<figure class="pol"><img src="${src}" alt="Gallery photo ${i + 1}" draggable="false" loading="lazy"><figcaption>${caps[i % caps.length]}</figcaption></figure>`).join("")}</div>
      <p class="pol-hint">${t("polHint")}</p>`;
  } else {
    const cls = ["tall", "wide", "", "tall", "tall", "", "wide", ""], spd = ["0.9", "1.1", "0.95", "1.15", "0.9", "1.05", "1", "1.1"];
    wrap.innerHTML = `<div class="g-grid">${g.map((src, i) => `<div class="g-item ${cls[i % 8]}" data-speed="${REDUCED ? 1 : spd[i % 8]}">
      <figure><img src="${src}" alt="Gallery photo ${i + 1}" loading="lazy" tabindex="0" data-flip-id="g${i}"></figure></div>`).join("")}</div>`;
  }
}

/* ---------------- SVG generators ---------------- */
function mandalaSVG(rings = 6) {
  let s = "";
  for (let r = 1; r <= rings; r++) {
    const n = 8 + r * 4, rad = r * 26, len = 16 + r * 3;
    for (let i = 0; i < n; i++)
      s += `<path transform="rotate(${(i * 360 / n + (r % 2) * 180 / n).toFixed(2)} 200 200)" d="M200 ${200 - rad} q ${len * .38} ${-len * .5} 0 ${-len} q ${-len * .38} ${len * .5} 0 ${len}z"/>`;
    s += `<circle cx="200" cy="200" r="${rad}"/>`;
  }
  return `<svg viewBox="-12 -12 424 424" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">${s}<circle cx="200" cy="200" r="10" fill="currentColor"/></svg>`;
}

function charminarSVG() {
  const p = [];
  const minaret = x => p.push(`M${x} 400 V125`, `M${x + 30} 400 V125`, `M${x - 8} 125 H${x + 38}`, `M${x - 8} 320 H${x + 38}`, `M${x - 8} 240 H${x + 38}`,
    `M${x - 6} 160 H${x + 36}`, `M${x} 125 Q${x} 100 ${x + 15} 86 Q${x + 30} 100 ${x + 30} 125`, `M${x + 15} 86 V62`);
  minaret(60); minaret(310);
  p.push("M20 400 H380", "M90 400 V180", "M310 400 V180", "M90 180 H310", "M96 172 H304",
    "M130 400 V292 Q130 228 200 206 Q270 228 270 292 V400", "M150 400 V300 Q150 250 200 234 Q250 250 250 300 V400",
    "M96 172 V132", "M304 172 V132", "M96 132 H304");
  for (let x = 102; x <= 276; x += 29) p.push(`M${x} 172 V152 Q${x + 12} 138 ${x + 24} 152 V172`);
  for (let x = 98; x <= 300; x += 14) p.push(`M${x} 132 V122 H${x + 7} V132`);
  return `<svg viewBox="0 40 400 370" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${p.map(d => `<path d="${d}"/>`).join("")}</svg>`;
}

function rangoliSVG() {
  const cols = ["#e91e63", "#ff9800", "#ffeb3b", "#4caf50", "#03a9f4", "#9c27b0", "#ff5722"];
  let dots = "";
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; dots += `<circle cx="${(200 + Math.cos(a) * 188).toFixed(1)}" cy="${(200 + Math.sin(a) * 188).toFixed(1)}" r="3.2" fill="#fff"/>`; }
  let s = `<g class="rl">${dots}</g>`;
  [{ n: 24, r: 150, len: 40, w: .45 }, { n: 16, r: 110, len: 44, w: .55 }, { n: 12, r: 72, len: 40, w: .6 }, { n: 8, r: 40, len: 34, w: .7 }].forEach((L, li) => {
    let g = "";
    for (let i = 0; i < L.n; i++)
      g += `<path transform="rotate(${(i * 360 / L.n).toFixed(2)} 200 200)" d="M200 ${200 - L.r} q ${L.len * L.w} ${-L.len * .5} 0 ${-L.len} q ${-L.len * L.w} ${L.len * .5} 0 ${L.len}z" fill="${cols[(li * 2 + i % 2) % cols.length]}" stroke="#fff" stroke-width=".8"/>`;
    s += `<g class="rl">${g}<circle cx="200" cy="200" r="${L.r}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 5"/></g>`;
  });
  s += `<g class="rl"><circle cx="200" cy="200" r="24" fill="#ffeb3b"/><circle cx="200" cy="200" r="13" fill="#e91e63"/></g>`;
  return `<svg viewBox="0 0 400 400">${s}</svg>`;
}

function diyaSVG(i) {
  return `<svg class="diya" viewBox="0 0 80 100"><defs><radialGradient id="dg${i}"><stop offset="0" stop-color="#ffcc66" stop-opacity=".9"/><stop offset="1" stop-color="#ff9800" stop-opacity="0"/></radialGradient></defs>
    <circle class="glow" cx="40" cy="38" r="34" fill="url(#dg${i})" opacity="${REDUCED ? 1 : 0}"/>
    <g class="flame-g"><g class="flick"><path d="M40 14 C50 30 52 44 40 56 C28 44 30 30 40 14Z" fill="#ff9f1a"/><path d="M40 30 C45 39 45 47 40 54 C35 47 35 39 40 30Z" fill="#fff3c4"/></g></g>
    <path class="bowl" d="M6 60 H74 Q66 92 40 92 Q14 92 6 60Z"/><path class="rim" d="M6 60 H74"/></svg>`;
}

function toran() {
  const n = innerWidth < 700 ? 11 : 21, mid = (n - 1) / 2;
  let h = "";
  for (let i = 0; i < n; i++) {
    const len = 3 + Math.round(3 * (Math.abs(i - mid) / mid)) + (i % 2);
    let beads = "";
    for (let j = 0; j < len; j++) beads += `<b class="${["o", "y", "o", "r"][j % 4]}"></b>`;
    h += `<div class="strand">${beads}<em></em></div>`;
  }
  $(".toran").innerHTML = h;
}

/* ---------------- shared motion helpers ---------------- */
function reveal(scope) {
  $$("[data-reveal]", scope).forEach(el => SplitText.create(el, {
    type: "lines", mask: "lines", autoSplit: true,
    onSplit: s => gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: .1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } })
  }));
}
function loopRow(track, dur, dir) {
  gsap.set(track, { xPercent: 0 });
  const tw = gsap.to(track, { xPercent: -50, ease: "none", duration: dur, repeat: -1 });
  tw.totalTime(tw.duration() * 400);   // headroom so it can also run backwards
  tw.timeScale(dir);
  return { tw, dir };
}
function velocityRows(trigger, rows, div = 250) {
  ScrollTrigger.create({
    trigger, start: "top bottom", end: "bottom top",
    onUpdate(self) {
      const f = 1 + Math.min(Math.abs(self.getVelocity()) / div, 8);
      rows.forEach(r => {
        gsap.to(r.tw, { timeScale: r.dir * self.direction * f, duration: .2, overwrite: true });
        gsap.to(r.tw, { timeScale: r.dir * self.direction, duration: 1.2, delay: .2 });
      });
    }
  });
}
const wishRows = [];

/* ---------------- scroll motion (page order!) ---------------- */
function initMotion() {
  smoother = ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2, effects: true, smoothTouch: .1 });
  smoother.paused(true);
  gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .3 } });

  /* HERO */
  const names = SplitText.create(".hero-names", { type: "words,chars" });
  intro = gsap.timeline({ paused: true })
    .from($$(".hero-mandala path, .hero-mandala circle"), { drawSVG: 0, duration: 2.2, stagger: .003, ease: "power2.out" }, 0)
    .from(".toran .strand", { yPercent: -110, duration: 1.3, stagger: { each: .04, from: "center" }, ease: "bounce.out" }, .1)
    .from($$(".hc, .hero-arch"), { autoAlpha: 0, duration: 1.2, stagger: .15 }, .2)
    .from($$(".hc img, .hero-arch img"), { scale: 1.5, duration: 1.8, stagger: .15, ease: "power3.out" }, .2)
    .from([".invocation", ...$$(".hero-dear:not([hidden])"), ".hero-pre"], { y: 20, autoAlpha: 0, duration: .8, stagger: .15 }, .4)
    .from(names.chars, { yPercent: 70, autoAlpha: 0, rotation: 10, duration: 1.1, stagger: .05, ease: "back.out(1.7)" }, .6)
    .from(".hero-sub > *", { y: 24, autoAlpha: 0, duration: .8, stagger: .12 }, 1.3)
    .from(".scroll-hint", { autoAlpha: 0, duration: .6 }, "-=.2");
  gsap.to(".hero-mandala .spin", { rotation: 360, duration: 140, repeat: -1, ease: "none" });
  $$(".toran .strand").forEach(s => gsap.to(s, { rotation: R(-5, 5), duration: R(1.8, 3), yoyo: true, repeat: -1, ease: "sine.inOut" }));
  gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
    .to(".hero-content", { yPercent: -35, autoAlpha: 0, ease: "none" }, 0)
    .to(".hero-mandala", { rotation: 90, scale: 1.5, ease: "none" }, 0)
    .to($$(".hero-arch"), { scale: 1.15, ease: "none" }, 0)
    .to(".toran", { yPercent: -60, ease: "none" }, 0);

  /* INVITE */
  const inv = SplitText.create(".invite-text", { type: "words" });
  gsap.fromTo(inv.words, { opacity: .12 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: ".invite-text", start: "top 80%", end: "bottom 45%", scrub: true } });
  gsap.to(".invite .mini-mandala", { rotation: 180, ease: "none", scrollTrigger: { trigger: ".invite", scrub: true } });
  gsap.from(".parents > div", { y: 40, autoAlpha: 0, stagger: .15, duration: 1, scrollTrigger: { trigger: ".parents", start: "top 85%" } });

  /* RANGOLI — blooms ring by ring */
  gsap.from(".rangoli .rl", { scale: 0, rotation: -120, opacity: 0, svgOrigin: "200 200", stagger: { each: .25, from: "end" }, ease: "back.out(1.3)",
    scrollTrigger: { trigger: ".rangoli-sec", start: "top 80%", end: "center 55%", scrub: 1 } });
  gsap.to(".rangoli svg", { rotation: 60, ease: "none", scrollTrigger: { trigger: ".rangoli-sec", scrub: true } });
  gsap.from(".rg-text > *", { y: 30, autoAlpha: 0, stagger: .15, duration: .9, scrollTrigger: { trigger: ".rangoli-sec", start: "top 35%" } });

  /* COUNTDOWN */
  reveal($(".countdown"));
  gsap.from(".cd-box", { y: 80, autoAlpha: 0, rotation: i => (i - 1.5) * 6, stagger: .1, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".cd-grid", start: "top 85%" } });
  gsap.from(".scratch", { y: 60, rotation: -4, autoAlpha: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".scratch", start: "top 90%" } });

  /* STORY */
  reveal($(".story"));
  if (OPT.story === "carousel") storyCarousel(); else storyHorizontal();

  /* JOURNEY — doli travels the road */
  reveal($(".journey"));
  const road = $(".journey .road"), L = road.getTotalLength(), pr = { p: 0 };
  placeDoli(0);
  gsap.timeline({ scrollTrigger: { trigger: ".journey", start: "top top", end: "+=160%", pin: true, scrub: 1, anticipatePin: 1 } })
    .to(pr, { p: 1, ease: "none", onUpdate: () => placeDoli(pr.p, road, L) }, 0)
    .from(".journey .road-on", { drawSVG: 0, ease: "none" }, 0);
  gsap.to(".doli-body", { y: -4, duration: .35, yoyo: true, repeat: -1, ease: "sine.inOut" });

  /* ZOOM — arch opens to fullscreen */
  gsap.timeline({ scrollTrigger: { trigger: ".zoom", start: "top top", end: "+=150%", pin: true, scrub: 1, anticipatePin: 1 } })
    .to(".zoom-media", { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)", ease: "none" }, 0)
    .fromTo(".zoom-media img", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
    .from(".zoom-text > *", { y: 60, autoAlpha: 0, stagger: .15, duration: .4 }, .6);

  /* MARQUEE */
  velocityRows(".marquee", $$(".mq-track").map((tr, i) => loopRow(tr, 28, i % 2 ? -1 : 1)));

  /* EVENTS */
  reveal($(".events-head"));
  if (OPT.events === "stack") eventsStack();
  else if (OPT.events === "timeline") eventsTimeline();
  else gsap.from(".tabs", { y: 60, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: ".tabs", start: "top 85%" } });

  /* SAPTAPADI — seven steps, pinned */
  reveal($(".saptapadi"));
  const nv = C.vows.length;
  gsap.timeline({ scrollTrigger: { trigger: ".saptapadi", start: "top top", end: `+=${nv * 45}%`, pin: true, scrub: 1, anticipatePin: 1,
    onUpdate: s => setVow(Math.min(nv - 1, Math.floor(s.progress * nv))) } })
    .from(".sp-svg .trail-on", { drawSVG: 0, ease: "none" });

  /* VENUE */
  reveal($(".venue"));
  gsap.from(".charminar path", { drawSVG: 0, ease: "none", stagger: .02, scrollTrigger: { trigger: ".venue", start: "top 75%", end: "center 45%", scrub: 1 } });
  gsap.from(".v-details > :not([data-reveal])", { y: 40, autoAlpha: 0, stagger: .1, duration: .9, scrollTrigger: { trigger: ".v-details", start: "top 80%" } });
  if ($(".v-map")) gsap.from(".v-map", { y: 60, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: ".v-map", start: "top 90%" } });

  /* TRAVEL */
  reveal($(".travel"));
  gsap.from(".t-card", { y: 80, rotationX: -25, autoAlpha: 0, stagger: .1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".t-grid", start: "top 85%" } });

  /* GALLERY */
  reveal($(".gallery"));
  if (OPT.gallery === "masonry") galleryMasonry();
  else if (OPT.gallery === "slider") gallerySlider();
  else gsap.from(".pol", { y: -320, rotation: "+=40", autoAlpha: 0, stagger: .12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".g-polaroid", start: "top 80%" } });

  /* WISHES */
  reveal($(".wishes"));
  startWishLoops();
  velocityRows(".wishes", wishRows, 400);

  /* RSVP */
  reveal($(".rsvp"));
  gsap.to(".rsvp .bg-mandala", { rotation: 120, ease: "none", scrollTrigger: { trigger: ".rsvp", scrub: true } });
  gsap.from(".rsvp-form > *", { y: 40, autoAlpha: 0, stagger: .08, duration: .9, scrollTrigger: { trigger: ".rsvp-form", start: "top 85%" } });

  /* FOOTER — diyas light one by one */
  reveal($("footer"));
  const flames = $$(".diya .flame-g");
  gsap.set(flames, { scale: 0, transformOrigin: "50% 100%" });
  ScrollTrigger.create({
    trigger: "footer", start: "top 75%", once: true,
    onEnter() {
      gsap.to(flames, { scale: 1, duration: .6, stagger: .18, ease: "back.out(2.5)" });
      gsap.to(".diya .glow", { opacity: 1, duration: .8, stagger: .18 });
      $$(".diya .flick").forEach(f => gsap.to(f, { scaleY: "random(0.82,1.12)", scaleX: "random(0.9,1.05)", transformOrigin: "50% 100%", duration: "random(0.12,0.3)", repeat: -1, yoyo: true, repeatRefresh: true }));
    }
  });

  addEventListener("load", () => ScrollTrigger.refresh());
}

function placeDoli(p, road = $(".journey .road"), L = road.getTotalLength()) {
  const a = road.getPointAtLength(p * L), b = road.getPointAtLength(Math.min(L, p * L + 4));
  const ang = Math.atan2(b.y - a.y, b.x - a.x) * 57.3 * .4;
  $(".journey .doli").setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
}

function storyHorizontal() {
  const track = $(".story-track"), dist = () => track.scrollWidth - innerWidth;
  const setLine = gsap.quickSetter(".story-line i", "scaleX");
  const tween = gsap.to(track, { x: () => -dist(), ease: "none",
    scrollTrigger: { trigger: ".story", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: s => setLine(s.progress) } });
  $$(".chapter").forEach(ch => {
    gsap.fromTo($("img", ch), { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { containerAnimation: tween, trigger: ch, start: "left right", end: "right left", scrub: true } });
    gsap.from($$(".ch-text > *", ch), { y: 40, autoAlpha: 0, stagger: .1, duration: .8, scrollTrigger: { containerAnimation: tween, trigger: ch, start: "left 75%" } });
    gsap.from($(".ch-frame", ch), { clipPath: "inset(100% 0% 0% 0% round 999px 999px 16px 16px)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { containerAnimation: tween, trigger: ch, start: "left 85%" } });
  });
}

function storyCarousel() {
  const ring = $(".ring"), cards = $$(".card", ring), n = cards.length, ang = 360 / n;
  const rad = Math.round(ring.offsetWidth / 2 / Math.tan(Math.PI / n)) + 40;
  gsap.set(cards, { rotationY: i => i * ang, transformOrigin: `50% 50% ${-rad}px` });
  gsap.set(ring, { transformOrigin: `50% 50% ${-rad}px` });
  const cap = $(".ring-caption"), [yr, ti, tx] = cap.children;
  let cur = -1;
  const fill = i => { const s = C.story[i]; yr.textContent = s.year; ti.textContent = s.title; tx.textContent = s.text; };
  const setCap = i => {
    if (i === cur) return;
    cur = i;
    gsap.to(cap.children, { autoAlpha: 0, y: 12, duration: .18, overwrite: true, onComplete: () => { fill(i); gsap.to(cap.children, { autoAlpha: 1, y: 0, duration: .35, stagger: .05 }); } });
  };
  fill(0); cur = 0;
  gsap.to(ring, { rotationY: -ang * (n - 1), ease: "none",
    scrollTrigger: { trigger: ".story", start: "top top", end: `+=${n * 70}%`, pin: true, scrub: 1, anticipatePin: 1,
      snap: { snapTo: 1 / (n - 1), duration: { min: .2, max: .6 }, delay: .15, directional: false, inertia: false }, onUpdate: s => setCap(Math.round(s.progress * (n - 1))) } });
}

function eventsStack() {
  const cards = $$(".event"), last = cards[cards.length - 1];
  cards.forEach((card, i) => {
    gsap.from($$(".ev-info > *", card), { y: 50, autoAlpha: 0, stagger: .08, duration: .9, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 55%" } });
    gsap.fromTo($(".ev-frame img", card), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true } });
    if (card === last) return;
    ScrollTrigger.create({ trigger: card, start: "top top", endTrigger: last, end: "top top", pin: true, pinSpacing: false });
    gsap.to($(".event-inner", card), { scale: .88, filter: "brightness(.55)", borderRadius: 28, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true } });
  });
}

function eventsTimeline() {
  gsap.to(".tl-line i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 60%", end: "bottom 70%", scrub: true } });
  $$(".tl-item").forEach(it => {
    const s = it.classList.contains("left") ? -1 : 1;
    gsap.from($(".tl-card", it), { x: 80 * s, rotation: 3 * s, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: it, start: "top 80%" } });
    gsap.from($(".tl-dot", it), { scale: 0, duration: .6, ease: "back.out(3)", scrollTrigger: { trigger: it, start: "top 70%" } });
  });
}

function galleryMasonry() {
  gsap.from(".g-item figure", { y: 100, autoAlpha: 0, duration: 1, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: ".g-grid", start: "top 85%" } });
  const skew = gsap.quickSetter(".g-item figure", "skewY", "deg"), proxy = { v: 0 }, clamp = gsap.utils.clamp(-8, 8);
  ScrollTrigger.create({
    trigger: ".gallery", start: "top bottom", end: "bottom top",
    onUpdate(self) {
      const v = clamp(self.getVelocity() / -400);
      if (Math.abs(v) > Math.abs(proxy.v)) { proxy.v = v; gsap.to(proxy, { v: 0, duration: .8, ease: "power3", overwrite: true, onUpdate: () => skew(proxy.v) }); }
    }
  });
}

function gallerySlider() {
  const track = $(".gs-track"), row = loopRow(track, 45, 1);
  velocityRows(".gallery", [row], 300);
  track.addEventListener("pointerenter", () => gsap.to(row.tw, { timeScale: .15 * Math.sign(row.tw.timeScale() || 1), duration: .5, overwrite: true }));
  track.addEventListener("pointerleave", () => gsap.to(row.tw, { timeScale: Math.sign(row.tw.timeScale() || 1), duration: .8, overwrite: true }));
}

/* ---------------- gate, petals, fireworks ---------------- */
function initGate() {
  const gate = $("#gate"), seal = $(".seal");
  const done = () => {
    gate.remove();
    document.body.classList.remove("locked");
    smoother?.paused(false);
    if (!REDUCED) initPetals();
    if (Date.now() >= new Date(C.date).getTime()) fireworks(8);
  };
  if (SKIP_GATE) { done(); intro?.play(); return; }
  if (REDUCED) { seal.addEventListener("click", done, { once: true }); return; }
  const pulse = gsap.to(seal, { scale: 1.06, duration: .9, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.from(".door .mandala path", { drawSVG: 0, duration: 2, stagger: .002, ease: "power2.out" });
  if (GUEST) gsap.from(".gate-dear", { y: 20, autoAlpha: 0, duration: 1, delay: .4 });
  seal.addEventListener("click", () => {
    pulse.kill();
    burst(innerWidth / 2, innerHeight / 2, 36);
    gsap.timeline({ onComplete: done })
      .to(seal, { scale: 0, rotation: 120, autoAlpha: 0, duration: .5, ease: "back.in(2)" })
      .to(".gate-hint, .gate-dear", { autoAlpha: 0, duration: .3 }, 0)
      .to(".door-l", { rotationY: -105, duration: 1.7, ease: "power3.inOut" }, .25)
      .to(".door-r", { rotationY: 105, duration: 1.7, ease: "power3.inOut" }, .25)
      .add(() => intro?.play(), .9)
      .to(gate, { autoAlpha: 0, duration: .6 }, 1.4);
  }, { once: true });
}

function initPetals() {
  const box = $(".petals"), count = innerWidth < 700 ? 14 : 26;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.style.background = R(THEME.petals);
    box.append(p);
    gsap.set(p, { x: R(0, innerWidth), y: -40, scale: R(.5, 1.2) });
    gsap.to(p, { rotationY: 180, duration: R(1, 2.2), repeat: -1, yoyo: true, ease: "sine.inOut" });
    fall(p, R(0, 9));
  }
}
function fall(p, delay) {
  gsap.to(p, { y: innerHeight + 60, x: `+=${R(-160, 160)}`, rotation: `+=${R(-540, 540)}`, duration: R(8, 14), delay, ease: "none",
    onComplete: () => { gsap.set(p, { y: -40, x: R(0, innerWidth) }); fall(p, 0); } });
}
function spark(x, y, spread = 40, big = false) {
  const s = document.createElement("i");
  s.className = "spark";
  if (big) { s.style.background = R(THEME.petals); s.style.width = s.style.height = "9px"; }
  document.body.append(s);
  gsap.fromTo(s, { x, y, scale: 1, opacity: 1 }, { x: x + R(-spread, spread), y: y + R(-spread, spread * 1.4), scale: 0, opacity: 0, rotation: R(-180, 180),
    duration: R(.6, 1.4), ease: "power2.out", onComplete: () => s.remove() });
}
function burst(x, y, n = 30) { if (!REDUCED) for (let i = 0; i < n; i++) spark(x, y, 260, true); }

const FW = { cv: $("canvas.fw"), ctx: null, parts: [], raf: 0 };
function fwResize() {
  const d = devicePixelRatio || 1;
  FW.cv.width = innerWidth * d; FW.cv.height = innerHeight * d;
  FW.ctx = FW.cv.getContext("2d"); FW.ctx.setTransform(d, 0, 0, d, 0, 0);
}
function fireworks(n = 6) {
  if (REDUCED) return;
  if (!FW.ctx) fwResize();
  for (let i = 0; i < n; i++) setTimeout(() => explode(R(.15, .85) * innerWidth, R(.12, .45) * innerHeight), i * 280);
}
function explode(x, y) {
  const col = R(THEME.petals), N = 70;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, sp = R(2, 5.5);
    FW.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col: Math.random() < .3 ? "#fff3c4" : col });
  }
  if (!FW.raf) FW.raf = requestAnimationFrame(fwTick);
}
function fwTick() {
  const c = FW.ctx;
  c.clearRect(0, 0, innerWidth, innerHeight);
  FW.parts = FW.parts.filter(p => p.life > 0);
  for (const p of FW.parts) {
    p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .985; p.vy *= .985; p.life -= .013;
    c.globalAlpha = Math.max(p.life, 0); c.fillStyle = p.col;
    c.beginPath(); c.arc(p.x, p.y, 2.2, 0, 6.283); c.fill();
  }
  c.globalAlpha = 1;
  FW.raf = FW.parts.length ? requestAnimationFrame(fwTick) : 0;
}
addEventListener("resize", () => FW.ctx && fwResize());

/* ---------------- cursor & hover ---------------- */
function initCursor() {
  document.body.classList.add("has-cursor");
  const c = $(".cursor");
  gsap.set(c, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(c, "x", { duration: .35, ease: "power3" }), yTo = gsap.quickTo(c, "y", { duration: .35, ease: "power3" });
  let last = 0;
  addEventListener("pointermove", e => {
    xTo(e.clientX); yTo(e.clientY);
    const now = performance.now();
    if (now - last > 45) { last = now; spark(e.clientX, e.clientY); }   // ponytail: DOM sparks; move to the fireworks canvas if the trail ever janks
  });
  $$("a, button, .g-item img, .gs-item img, .pol, .chip, .scratch canvas").forEach(el => {
    el.addEventListener("pointerenter", () => gsap.to(c, { scale: 2.2, duration: .3 }));
    el.addEventListener("pointerleave", () => gsap.to(c, { scale: 1, duration: .3 }));
  });
  $$(".magnetic").forEach(b => {
    const bx = gsap.quickTo(b, "x", { duration: .5, ease: "power3" }), by = gsap.quickTo(b, "y", { duration: .5, ease: "power3" });
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * .35); by((e.clientY - r.top - r.height / 2) * .35); });
    b.addEventListener("pointerleave", () => { bx(0); by(0); });
  });
  $$(".t-card").forEach(card => {
    const rx = gsap.quickTo(card, "rotationX", { duration: .5 }), ry = gsap.quickTo(card, "rotationY", { duration: .5 });
    card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 16); rx(-((e.clientY - r.top) / r.height - .5) * 16); });
    card.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });
}

/* ---------------- music: mp3 or a soft synthesized tanpura ---------------- */
let player = null;
function tanpura() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const out = ctx.createGain(); out.gain.value = 0; out.gain.linearRampToValueAtTime(.22, ctx.currentTime + 2);
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2200;
  const dl = ctx.createDelay(1); dl.delayTime.value = .37;
  const fb = ctx.createGain(); fb.gain.value = .4;
  lp.connect(out); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(out); out.connect(ctx.destination);
  const sa = 146.83, notes = [sa * .75, sa, sa, sa / 2];   // Pa Sa Sa Sa(low)
  let i = 0;
  const pluck = () => {
    const t0 = ctx.currentTime, f = notes[i++ % 4];
    [1, 2.003, 3.01].forEach((m, k) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = k ? "sine" : "sawtooth"; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(k ? .05 : .12, t0 + .03); g.gain.exponentialRampToValueAtTime(.0001, t0 + 3.2);
      o.connect(g); g.connect(lp); o.start(t0); o.stop(t0 + 3.3);
    });
  };
  pluck();
  const id = setInterval(pluck, 800);
  return { stop() { clearInterval(id); out.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); setTimeout(() => ctx.close(), 700); } };
}
function initMusic() {
  const b = $(".music");
  b.addEventListener("click", () => {
    if (player) { player.stop(); player = null; }
    else if (C.music) { const a = new Audio(C.music); a.loop = true; a.volume = .6; a.play().catch(() => {}); player = { stop: () => a.pause() }; }
    else player = tanpura();
    b.classList.toggle("on", !!player);
    b.setAttribute("aria-pressed", String(!!player));
    b.setAttribute("aria-label", player ? "Pause music" : "Play music");
  });
}

/* ---------------- language + customizer (reload with new options) ---------------- */
function go(changes) {
  const p = new URLSearchParams(location.search);
  for (const k in changes) p.set(k, changes[k]);
  p.set("open", "1");
  location.search = p.toString();
}
function initLang() {
  $$(".lang button").forEach(b => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === OPT.lang));
    b.addEventListener("click", () => {
      if (b.dataset.lang === OPT.lang) return;
      try { localStorage.setItem("wi-lang", b.dataset.lang); } catch {}
      go({ lang: b.dataset.lang });
    });
  });
}
function initCustomizer() {
  if (!C.showCustomizer) return;
  const box = $(".customizer");
  box.hidden = false;
  const sel = (k, label, opts) => `<label>${label}<select data-k="${k}">${opts.map(([v, l]) => `<option value="${v}"${OPT[k] === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>`;
  box.innerHTML = `<div class="cz-panel" role="dialog" aria-label="Preview options"><h4>Preview options</h4>
    ${sel("theme", "Theme", Object.entries(THEMES).map(([k, v]) => [k, v.label]))}
    ${sel("hero", "Hero", [["classic", "Classic: photo + mandala"], ["collage", "Photo collage"], ["arch", "Arch window"]])}
    ${sel("story", "Our story", [["horizontal", "Horizontal scroll"], ["carousel", "3D carousel"]])}
    ${sel("events", "Events", [["stack", "Stacked cards"], ["timeline", "Timeline"], ["tabs", "Tabs"]])}
    ${sel("gallery", "Gallery", [["masonry", "Masonry + parallax"], ["slider", "Endless slider"], ["polaroid", "Polaroid stack"]])}
    <p class="cz-note">Demo only. Pick your favourites, copy them into config.js, then set showCustomizer: false.</p></div>
    <button class="cz-toggle" type="button" aria-expanded="false">✦ Customize</button>`;
  const tog = $(".cz-toggle", box);
  tog.addEventListener("click", () => { const o = box.classList.toggle("open"); tog.setAttribute("aria-expanded", String(o)); });
  $$("select", box).forEach(s => s.addEventListener("change", () => go({ [s.dataset.k]: s.value })));
}

/* ---------------- countdown + scratch card ---------------- */
function initCountdown() {
  const target = new Date(C.date).getTime(), prev = {};
  const els = Object.fromEntries($$("[data-cd]").map(el => [el.dataset.cd, el]));
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const v = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
    for (const k in v) {
      const s = String(v[k]).padStart(2, "0");
      if (s === prev[k]) continue;
      els[k].textContent = s;
      if (prev[k] !== undefined && !REDUCED) gsap.fromTo(els[k], { yPercent: -45, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, ease: "back.out(2)" });
      prev[k] = s;
    }
    if (!diff) $(".scratch-hint").textContent = t("begun");
  };
  tick(); setInterval(tick, 1000);
}
function initScratch() {
  const wrap = $(".scratch"), cv = $("canvas", wrap), ctx = cv.getContext("2d");
  let done = false, down = false, moves = 0;
  const r0 = wrap.getBoundingClientRect(), d = devicePixelRatio || 1;
  cv.width = r0.width * d; cv.height = r0.height * d; ctx.scale(d, d);
  const g = ctx.createLinearGradient(0, 0, r0.width, r0.height);
  g.addColorStop(0, "#b8860b"); g.addColorStop(.5, "#f3d28b"); g.addColorStop(1, "#b8860b");
  ctx.fillStyle = g; ctx.fillRect(0, 0, r0.width, r0.height);
  ctx.fillStyle = "rgba(60,30,0,.7)"; ctx.font = "600 15px Cinzel, 'Noto Sans Telugu', 'Noto Serif Devanagari', serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`✦  ${t("scratchHere")}  ✦`, r0.width / 2, r0.height / 2);
  ctx.globalCompositeOperation = "destination-out";
  const reveal = () => {
    if (done) return;
    done = true;
    gsap.to(cv, { autoAlpha: 0, duration: .6 });
    const r = wrap.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 40);
    fireworks(6);
  };
  const check = () => {
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
    if (clear / total > .45) reveal();
  };
  const scratch = e => {
    if (!down || done) return;
    const r = cv.getBoundingClientRect();
    ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, Math.PI * 2); ctx.fill();
    if (++moves % 10 === 0) check();
  };
  cv.addEventListener("pointerdown", e => { down = true; cv.setPointerCapture(e.pointerId); scratch(e); });
  cv.addEventListener("pointermove", scratch);
  cv.addEventListener("pointerup", () => { down = false; check(); });
  cv.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), reveal()));
}

/* ---------------- events tabs ---------------- */
function initTabs() {
  const list = $(".tab-list");
  if (!list) return;
  const ind = $(".tab-ind"), btns = $$("button", list), panels = $$(".tab-panel");
  let cur = 0;
  const move = (i, anim = true) => { const b = btns[i]; gsap.to(ind, { x: b.offsetLeft, y: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight, duration: anim && !REDUCED ? .45 : 0, ease: "power3.out" }); };
  const show = i => {
    if (i === cur) return;
    btns[cur].setAttribute("aria-selected", "false"); btns[i].setAttribute("aria-selected", "true");
    const out = panels[cur], inn = panels[i];
    cur = i; move(i);
    gsap.to(out, { autoAlpha: 0, y: -20, duration: REDUCED ? 0 : .25, overwrite: true, onComplete() {
      out.hidden = true; gsap.set(out, { clearProps: "opacity,visibility,transform" });
      inn.hidden = false;
      gsap.fromTo(inn, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: REDUCED ? 0 : .5, ease: "power3.out" });
      gsap.fromTo($$(".ev-info > *", inn), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .06, duration: REDUCED ? 0 : .5, delay: .1 });
      ScrollTrigger.refresh();
    } });
  };
  btns.forEach((b, i) => b.addEventListener("click", () => show(i)));
  list.addEventListener("keydown", e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { const n = (cur + k + btns.length) % btns.length; show(n); btns[n].focus(); }
  });
  move(0, false);
  addEventListener("resize", () => move(cur, false));
}

/* ---------------- gallery: lightbox (Flip) + polaroid stack ---------------- */
function initLightbox() {
  const lb = $(".lightbox"), big = $("img", lb);
  let current = null;
  const open = img => {
    const state = Flip.getState(img);
    current = img;
    big.src = img.src; big.alt = img.alt; big.dataset.flipId = img.dataset.flipId;
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    img.style.visibility = "hidden";
    Flip.from(state, { targets: big, duration: REDUCED ? 0 : .7, ease: "power3.inOut", scale: true });
    smoother?.paused(true);
  };
  const close = () => {
    if (!current) return;
    const state = Flip.getState(big), img = current;
    current = null;
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    img.style.visibility = "";
    Flip.from(state, { targets: img, duration: REDUCED ? 0 : .6, ease: "power3.inOut", scale: true });
    smoother?.paused(false);
  };
  $$(".g-item img, .gs-item img").forEach(img => {
    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(img)));
  });
  lb.addEventListener("click", close);
  addEventListener("keydown", e => e.key === "Escape" && close());
}
function initPolaroid() {
  const box = $(".g-polaroid");
  if (!box) return;
  const order = $$(".pol", box);
  const lay = () => order.forEach((p, i) => gsap.set(p, { zIndex: i }));
  order.forEach(p => gsap.set(p, { rotation: R(-9, 9), x: R(-24, 24), y: R(-14, 14) }));
  lay();
  let busy = false;
  const next = () => {
    if (busy) return;
    busy = true;
    const top = order.pop(), side = Math.random() < .5 ? -1 : 1;
    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(top, { x: side * R(260, 380), rotation: side * R(15, 30), duration: REDUCED ? 0 : .35, ease: "power2.in" })
      .add(() => { order.unshift(top); lay(); })
      .to(top, { x: R(-24, 24), y: R(-14, 14), rotation: R(-9, 9), duration: REDUCED ? 0 : .45, ease: "power3.out" });
  };
  box.addEventListener("click", next);
  box.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), next()));
}

/* ---------------- wishes wall ---------------- */
const WKEY = "wi-wishes";
function myWishes() {
  try { const a = JSON.parse(localStorage.getItem(WKEY)); return Array.isArray(a) ? a.filter(w => w && typeof w.name === "string" && typeof w.text === "string") : []; }
  catch { return []; }
}
function fillWishRows() {
  const all = [...myWishes(), ...C.wishes];
  const split = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];
  $$(".wish-track").forEach((tr, k) => {
    const items = split[k].length ? split[k] : all;
    const one = items.map(w => `<div class="wish"><p>“${esc(w.text)}”</p><span>— ${esc(w.name)}</span></div>`).join("");
    const set = one.repeat(Math.max(1, Math.ceil(6 / items.length)));
    tr.innerHTML = REDUCED ? set : set + set;
  });
}
function startWishLoops() {
  if (REDUCED) return;
  wishRows.forEach(r => r.tw.kill());
  wishRows.splice(0, wishRows.length, ...$$(".wish-track").map((tr, i) => loopRow(tr, 50, i % 2 ? -1 : 1)));
}
function initWishForm() {
  const f = $(".wish-form");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const name = f.wname.value.trim().slice(0, 40), text = f.wtext.value.trim().slice(0, 140);
    if (!name) return f.wname.focus();
    if (!text) return f.wtext.focus();
    const mine = [{ name, text }, ...myWishes()].slice(0, 30);
    try { localStorage.setItem(WKEY, JSON.stringify(mine)); } catch {}
    fillWishRows(); startWishLoops();
    const r = f.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 30);
    f.reset();
  });
}

/* ---------------- RSVP ---------------- */
function initRSVP() {
  const f = $(".rsvp-form");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(f), name = String(d.get("name") || "").trim(), guests = Number(d.get("guests"));
    if (!name) return f.elements.name.focus();
    if (!(guests >= 1 && guests <= 20)) return f.elements.guests.focus();
    const msg = [`RSVP – ${C.groom} & ${C.bride}'s wedding`, `Name: ${name}`, `Guests: ${guests}`,
      `Attending: ${d.getAll("events").join(", ") || "—"}`, `Phone: ${String(d.get("phone") || "-").trim()}`, `Message: ${String(d.get("message") || "-").trim()}`].join("\n");
    if (C.rsvp.whatsapp) window.open(`https://wa.me/${C.rsvp.whatsapp}?text=${enc(msg)}`, "_blank", "noopener");
    else if (C.rsvp.email) location.href = `mailto:${C.rsvp.email}?subject=${enc("Wedding RSVP – " + name)}&body=${enc(msg)}`;
    else console.info("RSVP (no WhatsApp/email set in config.js yet):\n" + msg);
    const r = f.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 50);
    fireworks(4);
    const box = document.createElement("div");
    box.className = "thanks";
    box.innerHTML = `<p class="script"></p><p></p>`;
    box.firstChild.textContent = t("thanks");
    box.lastChild.textContent = t("thanksMsg", { name });
    gsap.to(f, { autoAlpha: 0, y: -30, duration: .5, onComplete: () => { f.replaceWith(box); gsap.from(box.children, { y: 30, autoAlpha: 0, stagger: .15 }); ScrollTrigger.refresh(); } });
  });
}

/* ---------------- boot ---------------- */
render();
document.fonts.ready.then(() => {
  if (REDUCED) placeDoli(.5); else initMotion();
  if (FINE && !REDUCED) initCursor();
  initGate(); initCountdown(); initScratch(); initTabs(); initLightbox(); initPolaroid();
  initWishForm(); initRSVP(); initMusic(); initLang(); initCustomizer();
  $("[data-top]").addEventListener("click", () => smoother ? smoother.scrollTo(0, true) : scrollTo({ top: 0, behavior: "smooth" }));
});
