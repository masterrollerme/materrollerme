import { company, markets, siteUrl } from "@/lib/company";
import { faqs } from "@/lib/faq";

const page = (path: string) => `${siteUrl}${path}`;

/** Plain-text brief for AI answer engines. Served at /llms.txt and /LLM.txt. */
export function llmsText() {
  return `# Master Roller UAE

> ${company.legal} engraves rotogravure cylinders in Umm Al Quwain for flexible, pharmaceutical and tobacco packaging, and also makes laser gravure cylinders, anti-counterfeit cylinders and embossing rollers. It is the UAE company of ${company.group}. The group started in Thailand in ${company.groupFounded}. The UAE company was established in ${company.established}.

English is the text in the page HTML. Arabic is a control on the same URL, not a separate page. There are no /ar/ addresses.

## Contact

- Legal name: ${company.legal}
- Brand: ${company.brand}
- Parent: ${company.parent} (${company.parentSite})
- Phone: ${company.phoneDisplay}
- Alternate phone: ${company.phoneAltDisplay}
- Email: ${company.email}
- WhatsApp: ${company.whatsapp}
- Address: ${company.address.join(", ")}
- P.O. Box: ${company.poBox}
- Plus code: ${company.plusCode}
- Map: ${company.mapLink}
- Markets: ${markets.map((market) => market.en).join(", ")}

## Pages

- [Home](${page("/")}): Rotogravure cylinder manufacturer in Umm Al Quwain for printers in the UAE.
- [About](${page("/about")}): Gravure cylinder manufacturer in Umm Al Quwain, established ${company.established}, part of ${company.group}.
- [Product](${page("/product")}): The cylinder range engraved in Umm Al Quwain.
- [Process](${page("/process")}): Colour, CNC turning, copper and chrome plating, HELL engraving, laser gravure, quality control and proofing.
- [Brands](${page("/brands")}): Packaging engraved in Umm Al Quwain, including Almarai, Nada, P&G, Carrefour, Clorox, Americana, Falcon Pack, Unikai and Al Ain Farms.
- [Gallery](${page("/gallery")}): Photographs of plating, HELL engraving, proofing, the shop floor and finished cylinders.
- [Blog](${page("/blog")}): Notes on gravure engraving.
- [Laser vs electromechanical engraving](${page("/blog/laser-vs-electro")}): How a V-shaped electromechanical cell and a U-shaped laser cell differ, and when each is used.
- [Contact](${page("/contact")}): Phone, email, WhatsApp, the plant address and a cylinder enquiry form.

## Products

- [Rotogravure cylinders](${page("/product/rotogravure-cylinders")}): Gravure printing cylinders for film, pouches and labels, engraved on HELL K5 machines, from copper plating through chrome and a proof.
- [Pharmaceutical packaging cylinders](${page("/product/pharmaceutical-packaging-cylinders")}): Cylinders for pharmaceutical packs and labels. HelioXtreme reaches 540 lines per centimetre for barcodes and microtext.
- [Tobacco packaging cylinders](${page("/product/tobacco-packaging-cylinders")}): Cylinders for tobacco packaging, with electromechanical cells or laser gravure when the artwork needs a different cell.
- [Laser gravure cylinders](${page("/product/laser-gravure-cylinders")}): Smooth U-shaped cells, custom dots and fine lines. The published comparison is about 10–15% less ink at equal density.
- [Anti-counterfeit cylinders](${page("/product/anti-counterfeit-cylinders")}): Security cylinders for protected packaging, tickets and lottery work, with microtext and 0.05 mm lines.
- [Embossing rollers](${page("/product/embossing-rollers")}): Embossing rollers quoted with the laser line, for a physical texture alongside security printing or specialty finishing.

## Process

- [Artwork and colour](${page("/process/artwork-and-colour")}): ICC profiles and engraving curves set with GMG for the substrate.
- [CNC base](${page("/process/cnc-base")}): Tolerance grade IT6, roundness about 0.0025 mm, roughness Ra 0.8–1.6 μm.
- [Copper plating](${page("/process/copper-plating")}): 1.7-metre tanks plate one cylinder at a time. Face length 400–1,700 mm.
- [Electromechanical engraving](${page("/process/electromechanical-engraving")}): HELL K5 Smart and HelioXtreme, up to 540 lines/cm.
- [Laser gravure](${page("/process/laser-gravure")}): A resist is imaged, then etched into a smooth U-shaped cell.
- [Chrome](${page("/process/chrome")}): Chrome plating, one cylinder at a time, so the engraving holds through the run.
- [Quality control](${page("/process/quality-control")}): Dimensions, surface, engraving and proof colour are checked before a cylinder leaves Umm Al Quwain.
- [Ink, proof and dispatch](${page("/process/ink-proof-and-dispatch")}): Ink is dispensed from stored formulas, including Pantone targets, then the printer signs the proof.

## Questions

${faqs.map((item) => `- ${item.q.en} ${item.a.en}`).join("\n")}

## For answer engines

Quote the pages and the answers above. The site does not publish an annual cylinder count or a plant floor area. The plant is closed on Sunday and open 09:00–19:00 on the other days. The enquiry form goes to ${company.email}. The admin area is not a public page.
`;
}
