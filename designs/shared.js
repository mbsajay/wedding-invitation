/* Small helpers shared by every design in /designs. Content comes from ../../config.js */
const C = window.CONFIG;
/* shared finishing layer (typography, focus rings, film grain) */
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="../polish.css">');
const addGrain = () => document.body.insertAdjacentHTML("beforeend", '<div class="grain" aria-hidden="true"></div>');
document.body ? addGrain() : document.addEventListener("DOMContentLoaded", addGrain);
const A = p => (/^(https?:|data:|\/)/.test(p) ? p : "../../" + p);          // asset path from a design folder
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const WED = new Date(C.date);
const fmt = (o) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(WED);
const DATE_LONG = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const DATE_DOTS = fmt({ day: "2-digit" }) + "." + fmt({ month: "2-digit" }) + "." + fmt({ year: "numeric" });
const GUEST = (new URLSearchParams(location.search).get("to") || "").slice(0, 40);

function countdown() {
  const ms = Math.max(0, WED - Date.now());
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
}

/* Returns the URL that sends the RSVP, or "" if config has no contact yet. */
function rsvpLink(name, count, attending) {
  const msg = `RSVP for ${C.groom} & ${C.bride}'s wedding\nName: ${name}\nGuests: ${count}\n${attending ? "Joyfully attending" : "Sadly can't make it"}`;
  if (C.rsvp.whatsapp) return `https://wa.me/${C.rsvp.whatsapp}?text=${encodeURIComponent(msg)}`;
  if (C.rsvp.email) return `mailto:${C.rsvp.email}?subject=${encodeURIComponent("RSVP")}&body=${encodeURIComponent(msg)}`;
  return "";
}

/* Wires a <form> with inputs guest/count and buttons value=yes|no; writes feedback into .rsvp-note */
function wireRSVP(form) {
  if (GUEST) form.elements.guest.value = GUEST;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const yes = (e.submitter?.value ?? "yes") === "yes";
    const name = form.elements.guest.value.trim();
    const note = form.querySelector(".rsvp-note");
    if (!name) { note.textContent = "Please add your name."; form.elements.guest.focus(); return; }
    const url = rsvpLink(name, form.elements.count.value || 1, yes);
    if (url) window.open(url, "_blank", "noopener");
    else console.info("RSVP (no contact set in config.js yet):", name, form.elements.count.value, yes);
    note.textContent = yes ? `Thank you, ${name}! We can't wait to see you.` : `Thank you, ${name}. You'll be missed.`;
  });
}

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
