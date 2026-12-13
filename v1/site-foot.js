/* ==========================================================================
   SEVENTH CAMPUS: the footer every site shares
   ==========================================================================
   The owner's legal pages, a note about what the site is and isn't, and
   one line about the owner. The owner's name and links come from
   seventhcampus.js; each site passes its own name. Every page of every site,
   404 pages included, draws its footer from here, so there are no typed
   copies to keep in step.

   USE
     import { renderSiteFoot } from "https://core.seventhcampus.com/v1/site-foot.js";
     renderSiteFoot(el, "", { name: "The Climate Trailway" });
     renderSiteFoot(el, '<p class="feedback">...</p>',  // a page's own line
       { name: "The Stewardship Wheel" });            // on top
     renderSiteFoot(el, "", { name: "Seventh Campus Cards",
       extra: "One more sentence for the note." });     // an added sentence
   ========================================================================== */

import { OWNER } from "./seventhcampus.js";

export const SITE_FOOT = {
  note: "{name} is/are free and open to everyone, with no payment, login, or app to install. {owner} is committed to creating and amplifying open access resources. {owner} is not affiliated with - nor do we receive any monetary contribution from - outside organizations whose resources are shared.",
  made: "{name} is run by {legal}."
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The footer's inside as HTML text. `before` is HTML a page adds on top.
   `name` is the site's own name; `extra` adds a sentence to the note just
   before the line about the owner's links. */
export function siteFootHTML(before = "", { name = OWNER.name, extra = "" } = {}) {
  const fill = s => s.replace(/\{name\}/g, name).replace(/\{owner\}/g, OWNER.name).replace(/\{legal\}/g, OWNER.legal);
  const note = fill(SITE_FOOT.note).replace(` ${OWNER.name} isn't`, `${extra ? " " + extra : ""} ${OWNER.name} isn't`);
  return `${before}<ul>${OWNER.links.map(l => `<li><a href="${esc(l.url)}">${esc(l.name)}</a></li>`).join("")}</ul>` +
    `<p class="site-note">${esc(note)}</p><p>${esc(fill(SITE_FOOT.made))}</p>`;
}

/* Fills a <footer class="site-foot"> element. */
export function renderSiteFoot(el, before = "", opts) {
  if (el) el.innerHTML = siteFootHTML(before, opts);
}
