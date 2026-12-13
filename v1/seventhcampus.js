/* ==========================================================================
   SEVENTH CAMPUS: who owns every project, written once
   ==========================================================================
   Every Seventh Campus site names its owner from here: the "from Seventh
   Campus" tag under a title, the footer's legal links, and its last
   line. No project types the owner's name or address itself.

     OWNER.name    The name people read.
     OWNER.legal   The legal name, for the footer's last line.
     OWNER.url     The home page.
     OWNER.links   The legal pages every footer links to.
     ownerLink()   The name as a link, ready to drop into HTML.
     PROJECTS      Every Seventh Campus site: its name and address, so one
                   site can name or link another without retyping it.
                   Add a site here when it launches.
   ========================================================================== */

export const OWNER = {
  name: "Seventh Campus",
  legal: "Seventh Campus LLC",
  url: "https://seventhcampus.com",
  links: [
    { name: "Terms of Service", url: "https://seventhcampus.com/terms" },
    { name: "Privacy Policy", url: "https://seventhcampus.com/privacy" },
    { name: "Accessibility", url: "https://seventhcampus.com/accessibility" }
  ]
};

export const PROJECTS = {
  trailway: { name: "The Climate Trailway", url: "https://climatetrailway.com/trail/" },
  wheel: { name: "The Stewardship Wheel", url: "https://stewardshipwheel.com/" },
  earthling: { name: "Earthling Emoji", url: "https://earthlingemoji.com/" }
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* <a href="https://seventhcampus.com">Seventh Campus</a> */
export const ownerLink = () => `<a href="${esc(OWNER.url)}">${esc(OWNER.name)}</a>`;
