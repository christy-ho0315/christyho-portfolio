export type PortfolioAsset = { id: string; kind: string; collection: string; title: string; src: string; document?: string; original: string };

export const portfolioAssets: PortfolioAsset[] = [
  ...[
    [1, "The Summer I Turned Pretty trilogy front covers"],
    [2, "Patterned covers beneath the dust jackets"],
    [3, "Inside flaps and jacket details"],
    [4, "Back covers of the trilogy"],
    [6, "The Summer I Turned Pretty front-cover detail"],
    [7, "The three book spines"],
  ].map(([number, title]) => ({
    id: `summer-book-jackets-${number}`,
    kind: "Design",
    collection: "summer-book-jackets",
    title: String(title),
    src: `/portfolio/design/book-jackets/${number}.jpg`,
    original: `Design/Book Cover Design/ART483A Book Cover Design-${number}.jpg`,
  })),
  ...Array.from({ length: 8 }, (_, index) => ({
    id: `rolla-${index + 1}`,
    kind: "Design",
    collection: "rolla",
    title: index === 0 ? "Rolla packaging collection" : `Rolla packaging photo ${index + 1}`,
    src: `/portfolio/design/rolla/${index + 1}.jpg`,
    original: `Design/Packaging Design/Christy_Ho_Project2_Packaging-${index + 1}.jpg`,
  })),
  {
    "id": "design-000-accounting-technology-and-data-analytics",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes — Icons",
    "title": "Accounting Technology and Data Analytics",
    "src": "/portfolio/design/design-000-accounting-technology-and-data-analytics.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Icons/Accounting Technology and Data Analytics.png"
  },
  {
    "id": "design-001-corporate-accounting-and-financial-reporting",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes — Icons",
    "title": "Corporate Accounting and Financial Reporting",
    "src": "/portfolio/design/design-001-corporate-accounting-and-financial-reporting.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Icons/Corporate Accounting and Financial Reporting.png"
  },
  {
    "id": "design-002-forensic-accounting-and-internal-audit",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes — Icons",
    "title": "Forensic Accounting and Internal Audit",
    "src": "/portfolio/design/design-002-forensic-accounting-and-internal-audit.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Icons/Forensic Accounting and Internal Audit.png"
  },
  {
    "id": "design-003-government-and-nonprofit-accounting",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes — Icons",
    "title": "Government and Nonprofit Accounting",
    "src": "/portfolio/design/design-003-government-and-nonprofit-accounting.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Icons/Government and Nonprofit Accounting.png"
  },
  {
    "id": "design-004-public-accounting",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes — Icons",
    "title": "Public Accounting",
    "src": "/portfolio/design/design-004-public-accounting.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Icons/Public Accounting.png"
  },
  {
    "id": "design-005-silhouette-design-men-400x300png",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes",
    "title": "Silhouette Design_Men._400x300png",
    "src": "/portfolio/design/design-005-silhouette-design-men-400x300png.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Silhouette Design_Men._400x300png.png"
  },
  {
    "id": "design-006-silhouette-design-trans-400x300",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes",
    "title": "Silhouette Design_Trans_400x300",
    "src": "/portfolio/design/design-006-silhouette-design-trans-400x300.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Silhouette Design_Trans_400x300.png"
  },
  {
    "id": "design-007-silhouette-design-women-400x300",
    "kind": "Design",
    "collection": "CSUF Business Web Icons and Silhouettes",
    "title": "Silhouette Design_Women_400x300",
    "src": "/portfolio/design/design-007-silhouette-design-women-400x300.jpg",
    "original": "Design/CSUF Business Web Icons and Silhouettes/Silhouette Design_Women_400x300.png"
  },
  {
    "id": "design-010-dscf0583-jpeg",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "DSCF0583.JPEG",
    "src": "/portfolio/design/design-010-dscf0583-jpeg.jpg",
    "original": "Design/CSUF Taiwanese Student Association/Stickers/DSCF0583.JPEG"
  },
  {
    "id": "design-stickers-img-1665",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "Boba sticker design",
    "src": "/portfolio/design/stickers-img-1665.jpg",
    "original": "IMG_1665.jpg"
  },
  {
    "id": "design-stickers-img-1667",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "TSA bear sticker design",
    "src": "/portfolio/design/stickers-img-1667.jpg",
    "original": "IMG_1667.JPG"
  },
  {
    "id": "design-stickers-img-1668",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "CSUF TSA bear sticker design",
    "src": "/portfolio/design/stickers-img-1668.jpg",
    "original": "IMG_1668.JPG"
  },
  {
    "id": "design-stickers-dscf0590",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "Sticker laptop mockup",
    "src": "/portfolio/design/stickers-dscf0590.jpg",
    "original": "DSCF0590.JPG"
  },
  {
    "id": "design-stickers-dscf0593",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "Sticker lifestyle mockup",
    "src": "/portfolio/design/stickers-dscf0593.jpg",
    "original": "DSCF0593.JPG"
  },
  {
    "id": "design-stickers-img-9362",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — Stickers",
    "title": "Sticker outdoor mockup",
    "src": "/portfolio/design/stickers-img-9362.jpg",
    "original": "IMG_9362.JPG"
  },
  {
    "id": "design-013-tsa2026-15-png",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA2026-15.PNG",
    "src": "/portfolio/design/design-013-tsa2026-15-png.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA2026-15.PNG"
  },
  {
    "id": "design-014-tsa2026-17-png",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA2026-17.PNG",
    "src": "/portfolio/design/design-014-tsa2026-17-png.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA2026-17.PNG"
  },
  {
    "id": "design-015-tsa2026-55-jpg",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA2026-55.JPG",
    "src": "/portfolio/design/design-015-tsa2026-55-jpg.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA2026-55.JPG"
  },
  {
    "id": "design-016-tsa2026-60-jpg",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA2026-60.JPG",
    "src": "/portfolio/design/design-016-tsa2026-60-jpg.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA2026-60.JPG"
  },
  {
    "id": "design-017-tsa25-26-copy",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA25-26 copy",
    "src": "/portfolio/design/design-017-tsa25-26-copy.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA25-26 copy.png"
  },
  {
    "id": "design-018-tsa25-261-copy",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "TSA25-261 copy",
    "src": "/portfolio/design/tsa-shirt-cover-transparent.png",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/TSA25-261 copy.png"
  },
  {
    "id": "design-019-untitled-design-1",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association — T-Shirt",
    "title": "Untitled design (1)",
    "src": "/portfolio/design/design-019-untitled-design-1.jpg",
    "original": "Design/CSUF Taiwanese Student Association/T-Shirt/Untitled design (1).png"
  },
  {
    "id": "design-tsa-end-of-year-frame",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association",
    "title": "End of Year Dinner Night transparent photo frame",
    "src": "/portfolio/design/tsa-end-of-year-frame-transparent.png",
    "original": "20260501_195042_577_1x.jpg"
  },
  {
    "id": "design-tsa-end-of-year-example-group",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association",
    "title": "End of Year Dinner Night group photo strip",
    "src": "/portfolio/design/tsa-end-of-year-example-group.jpg",
    "original": "20260501_200549_103_1x.jpg"
  },
  {
    "id": "design-tsa-end-of-year-example-duo",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association",
    "title": "End of Year Dinner Night duo photo strip",
    "src": "/portfolio/design/tsa-end-of-year-example-duo.jpg",
    "original": "20260501_191611_099_1x.jpg"
  },
  {
    "id": "design-020-tsa-spring-26-banquet-stamp-card",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association",
    "title": "TSA Spring 26 Banquet Stamp Card",
    "src": "/portfolio/previews/design-020-tsa-spring-26-banquet-stamp-card.jpg",
    "document": "/portfolio/documents/design-020-tsa-spring-26-banquet-stamp-card.pdf",
    "original": "Design/CSUF Taiwanese Student Association/TSA Spring 26 Banquet Stamp Card.pdf"
  },
  {
    "id": "design-020a-csuf-tsa-logo",
    "kind": "Design",
    "collection": "CSUF Taiwanese Student Association",
    "title": "CSUF TSA Club Logo",
    "src": "/portfolio/design/design-020a-csuf-tsa-logo.jpg",
    "original": "IMG_1634.JPG"
  },
  {
    "id": "design-021-poster-project-2-11",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Final Verson",
    "title": "Poster Project 2-11",
    "src": "/portfolio/design/design-021-poster-project-2-11.jpg",
    "original": "Design/Climate Change Poster 2026/Final Verson/Poster Project 2-11.png"
  },
  {
    "id": "design-022-poster-project-2-12",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Final Verson",
    "title": "Poster Project 2-12",
    "src": "/portfolio/design/design-022-poster-project-2-12.jpg",
    "original": "Design/Climate Change Poster 2026/Final Verson/Poster Project 2-12.png"
  },
  {
    "id": "design-023-poster-project-2-13",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Final Verson",
    "title": "Poster Project 2-13",
    "src": "/portfolio/design/design-023-poster-project-2-13.jpg",
    "original": "Design/Climate Change Poster 2026/Final Verson/Poster Project 2-13.png"
  },
  {
    "id": "design-024-poster-project-1-07",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Ver.1",
    "title": "Poster Project 1-07",
    "src": "/portfolio/design/design-024-poster-project-1-07.jpg",
    "original": "Design/Climate Change Poster 2026/Ver.1/Poster Project 1-07.png"
  },
  {
    "id": "design-025-poster-project-1-08",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Ver.1",
    "title": "Poster Project 1-08",
    "src": "/portfolio/design/design-025-poster-project-1-08.jpg",
    "original": "Design/Climate Change Poster 2026/Ver.1/Poster Project 1-08.png"
  },
  {
    "id": "design-026-poster-project-1-09",
    "kind": "Design",
    "collection": "Climate Change Poster 2026 — Ver.1",
    "title": "Poster Project 1-09",
    "src": "/portfolio/design/design-026-poster-project-1-09.jpg",
    "original": "Design/Climate Change Poster 2026/Ver.1/Poster Project 1-09.png"
  },
  {
    "id": "design-027-8kh8jkbvvv",
    "kind": "Design",
    "collection": "Event Branding",
    "title": "8kH8jKBvvV",
    "src": "/portfolio/design/event-branding/red-cup-sticker.png",
    "original": "Design/Event Branding/8kH8jKBvvV.png"
  },
  {
    "id": "design-event-branding-social-2027",
    "kind": "Design",
    "collection": "Event Branding",
    "title": "Lunar New Year Social Advertisement",
    "src": "/portfolio/design/event-branding/event-advertising-social-2027.png",
    "original": "CHo_Event-Advertising_Social.png"
  },
  {
    "id": "design-028-aantynyd4v-1",
    "kind": "Design",
    "collection": "Event Branding",
    "title": "AanTynYD4V (1)",
    "src": "/portfolio/design/event-branding/mint-cup-sticker.png",
    "original": "Design/Event Branding/AanTynYD4V (1).png"
  },
  {
    "id": "design-029-event-advertising-print-ad-recovered",
    "kind": "Design",
    "collection": "Event Branding",
    "title": "Event Advertising_Print Ad [Recovered]",
    "src": "/portfolio/design/design-029-event-advertising-print-ad-recovered.jpg",
    "original": "Design/Event Branding/Event Advertising_Print Ad [Recovered].png"
  },
  {
    "id": "design-030-event-advertising-social-recovered",
    "kind": "Design",
    "collection": "Event Branding",
    "title": "Event Advertising_Social [Recovered]",
    "src": "/portfolio/design/design-030-event-advertising-social-recovered.jpg",
    "original": "Design/Event Branding/Event Advertising_Social [Recovered].png"
  },
  {
    "id": "design-032-6b107dbb046",
    "kind": "Design",
    "collection": "Lettering",
    "title": "6b107dbb046",
    "src": "/portfolio/design/design-032-6b107dbb046.jpg",
    "original": "Design/Lettering/6b107dbb046.png"
  },
  {
    "id": "design-033-fr7t6zmot3k",
    "kind": "Design",
    "collection": "Lettering",
    "title": "FR7t6zMot3k",
    "src": "/portfolio/design/design-033-fr7t6zmot3k.jpg",
    "original": "Design/Lettering/FR7t6zMot3k.png"
  },
  {
    "id": "design-034-shegoo",
    "kind": "Design",
    "collection": "Lettering",
    "title": "shegoo",
    "src": "/portfolio/design/shego-lettering-transparent.png",
    "document": "/portfolio/documents/design-034-shegoo.pdf",
    "original": "Design/Lettering/shegoo.pdf"
  },
  {
    "id": "design-036-final-magazine",
    "kind": "Design",
    "collection": "Y2K Magazine",
    "title": "Final_Magazine",
    "src": "/portfolio/previews/design-036-final-magazine.jpg",
    "document": "/portfolio/documents/design-036-final-magazine.pdf",
    "original": "Design/Y2K Magazine/Final_Magazine.pdf"
  },
  {
    "id": "kiosk-milk-t-logo",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "MILK+T Identity",
    "src": "/portfolio/tech/kiosk/milk-t-logo.png",
    "original": "Untitled design.png"
  },
  {
    "id": "kiosk-menu-english",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "English Menu",
    "src": "/portfolio/tech/kiosk/menu-english.png",
    "original": "Wireframe - 2.png"
  },
  {
    "id": "kiosk-customization",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "Drink Customization",
    "src": "/portfolio/tech/kiosk/customization.png",
    "original": "Wireframe - 3.png"
  },
  {
    "id": "kiosk-cart",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "Shopping Cart",
    "src": "/portfolio/tech/kiosk/cart.png",
    "original": "Wireframe - 4.png"
  },
  {
    "id": "kiosk-checkout",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "Checkout",
    "src": "/portfolio/tech/kiosk/checkout.png",
    "original": "Wireframe - 5.png"
  },
  {
    "id": "kiosk-menu-chinese",
    "kind": "Tech",
    "collection": "Kiosk Design",
    "title": "Chinese Menu",
    "src": "/portfolio/tech/kiosk/menu-chinese.png",
    "original": "Wireframe - 6.png"
  },
  {
    "id": "design-041-brochure-front",
    "kind": "Design",
    "collection": "Typography Brochure",
    "title": "Typography brochure exterior",
    "src": "/portfolio/design/brochure-front.jpg",
    "original": "Christy's ART Portfolio.pdf — Brochure"
  },
  {
    "id": "design-042-brochure-inside",
    "kind": "Design",
    "collection": "Typography Brochure",
    "title": "Typography brochure interior",
    "src": "/portfolio/design/brochure-inside.jpg",
    "original": "Christy's ART Portfolio.pdf — Brochure"
  },
  {
    "id": "design-043-brochure-front-mockup",
    "kind": "Design",
    "collection": "Typography Brochure",
    "title": "Printed exterior mockup",
    "src": "/portfolio/design/brochure-front-mockup.jpg",
    "original": "Christy's ART Portfolio.pdf — Brochure"
  },
  {
    "id": "design-044-brochure-inside-mockup",
    "kind": "Design",
    "collection": "Typography Brochure",
    "title": "Printed interior mockup",
    "src": "/portfolio/design/brochure-inside-mockup.jpg",
    "original": "Christy's ART Portfolio.pdf — Brochure"
  },
  {
    "id": "photography-037-fufugrad-2026-5-24-2-jpg",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24 2.JPG",
    "src": "/portfolio/photography/photography-037-fufugrad-2026-5-24-2-jpg.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24 2.JPG"
  },
  {
    "id": "photography-038-fufugrad-2026-5-24-159-2",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-159 2",
    "src": "/portfolio/photography/photography-038-fufugrad-2026-5-24-159-2.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-159 2.jpg"
  },
  {
    "id": "photography-039-fufugrad-2026-5-24-181-2",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-181 2",
    "src": "/portfolio/photography/photography-039-fufugrad-2026-5-24-181-2.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-181 2.jpg"
  },
  {
    "id": "photography-040-fufugrad-2026-5-24-183-2",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-183 2",
    "src": "/portfolio/photography/photography-040-fufugrad-2026-5-24-183-2.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-183 2.jpg"
  },
  {
    "id": "photography-041-fufugrad-2026-5-24-198-2",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-198 2",
    "src": "/portfolio/photography/photography-041-fufugrad-2026-5-24-198-2.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-198 2.jpg"
  },
  {
    "id": "photography-042-fufugrad-2026-5-24-204-2-jpg",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-204 2.JPG",
    "src": "/portfolio/photography/photography-042-fufugrad-2026-5-24-204-2-jpg.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-204 2.JPG"
  },
  {
    "id": "photography-043-fufugrad-2026-5-24-264-2",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-264 2",
    "src": "/portfolio/photography/photography-043-fufugrad-2026-5-24-264-2.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-264 2.jpg"
  },
  {
    "id": "photography-044-fufugrad-2026-5-24-265-jpg",
    "kind": "Photography",
    "collection": "Digital — FUFU",
    "title": "FufuGRAD_2026-5-24-265.JPG",
    "src": "/portfolio/photography/photography-044-fufugrad-2026-5-24-265-jpg.jpg",
    "original": "Photography/Digital/FUFU/FufuGRAD_2026-5-24-265.JPG"
  },
  {
    "id": "photography-045-a7407303-jpg",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407303.JPG",
    "src": "/portfolio/photography/photography-045-a7407303-jpg.jpg",
    "original": "Photography/Digital/Noelle/A7407303.JPG"
  },
  {
    "id": "photography-046-a7407342-jpg",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407342.JPG",
    "src": "/portfolio/photography/photography-046-a7407342-jpg.jpg",
    "original": "Photography/Digital/Noelle/A7407342.JPG"
  },
  {
    "id": "photography-047-a7407400-2-jpg",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407400 2.JPG",
    "src": "/portfolio/photography/photography-047-a7407400-2-jpg.jpg",
    "original": "Photography/Digital/Noelle/A7407400 2.JPG"
  },
  {
    "id": "photography-048-a7407403-2-jpg",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407403 2.JPG",
    "src": "/portfolio/photography/photography-048-a7407403-2-jpg.jpg",
    "original": "Photography/Digital/Noelle/A7407403 2.JPG"
  },
  {
    "id": "photography-049-a7407412-2-jpg",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407412 2.JPG",
    "src": "/portfolio/photography/photography-049-a7407412-2-jpg.jpg",
    "original": "Photography/Digital/Noelle/A7407412 2.JPG"
  },
  {
    "id": "photography-050-a7407578",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407578",
    "src": "/portfolio/photography/photography-050-a7407578.jpg",
    "original": "Photography/Digital/Noelle/A7407578.jpg"
  },
  {
    "id": "photography-051-a7407681-2",
    "kind": "Photography",
    "collection": "Digital — Noelle",
    "title": "A7407681 2",
    "src": "/portfolio/photography/photography-051-a7407681-2.jpg",
    "original": "Photography/Digital/Noelle/A7407681 2.jpg"
  },
  {
    "id": "photography-052-sam-grad-5-18-10-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-10.JPG",
    "src": "/portfolio/photography/photography-052-sam-grad-5-18-10-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-10.JPG"
  },
  {
    "id": "photography-053-sam-grad-5-18-105-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-105.JPG",
    "src": "/portfolio/photography/photography-053-sam-grad-5-18-105-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-105.JPG"
  },
  {
    "id": "photography-054-sam-grad-5-18-112-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-112.JPG",
    "src": "/portfolio/photography/photography-054-sam-grad-5-18-112-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-112.JPG"
  },
  {
    "id": "photography-055-sam-grad-5-18-12-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-12.JPG",
    "src": "/portfolio/photography/photography-055-sam-grad-5-18-12-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-12.JPG"
  },
  {
    "id": "photography-056-sam-grad-5-18-174-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-174.JPG",
    "src": "/portfolio/photography/photography-056-sam-grad-5-18-174-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-174.JPG"
  },
  {
    "id": "photography-057-sam-grad-5-18-181-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-181.JPG",
    "src": "/portfolio/photography/photography-057-sam-grad-5-18-181-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-181.JPG"
  },
  {
    "id": "photography-058-sam-grad-5-18-27-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-27.JPG",
    "src": "/portfolio/photography/photography-058-sam-grad-5-18-27-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-27.JPG"
  },
  {
    "id": "photography-059-sam-grad-5-18-62-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-62.JPG",
    "src": "/portfolio/photography/photography-059-sam-grad-5-18-62-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-62.JPG"
  },
  {
    "id": "photography-060-sam-grad-5-18-67-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-67.JPG",
    "src": "/portfolio/photography/photography-060-sam-grad-5-18-67-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-67.JPG"
  },
  {
    "id": "photography-061-sam-grad-5-18-83-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_5_18-83.JPG",
    "src": "/portfolio/photography/photography-061-sam-grad-5-18-83-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_5_18-83.JPG"
  },
  {
    "id": "photography-062-sam-grad-6-11-138-jpg",
    "kind": "Photography",
    "collection": "Digital — Sam",
    "title": "SAM_GRAD_6_11-138.JPG",
    "src": "/portfolio/photography/photography-062-sam-grad-6-11-138-jpg.jpg",
    "original": "Photography/Digital/Sam/SAM_GRAD_6_11-138.JPG"
  },
  {
    "id": "photography-063-christyho-self-portrait-10-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-10 copy",
    "src": "/portfolio/photography/photography-063-christyho-self-portrait-10-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-10 copy.jpg"
  },
  {
    "id": "photography-064-christyho-self-portrait-13-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-13 copy",
    "src": "/portfolio/photography/photography-064-christyho-self-portrait-13-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-13 copy.jpg"
  },
  {
    "id": "photography-065-christyho-self-portrait-14-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-14 copy",
    "src": "/portfolio/photography/photography-065-christyho-self-portrait-14-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-14 copy.jpg"
  },
  {
    "id": "photography-066-christyho-self-portrait-15-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-15 copy",
    "src": "/portfolio/photography/photography-066-christyho-self-portrait-15-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-15 copy.jpg"
  },
  {
    "id": "photography-067-christyho-self-portrait-16-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-16 copy",
    "src": "/portfolio/photography/photography-067-christyho-self-portrait-16-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-16 copy.jpg"
  },
  {
    "id": "photography-068-christyho-self-portrait-18-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-18 copy",
    "src": "/portfolio/photography/photography-068-christyho-self-portrait-18-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-18 copy.jpg"
  },
  {
    "id": "photography-069-christyho-self-portrait-3-copy",
    "kind": "Photography",
    "collection": "Digital — Self-Portrait",
    "title": "ChristyHo_Self Portrait-3 copy",
    "src": "/portfolio/photography/photography-069-christyho-self-portrait-3-copy.jpg",
    "original": "Photography/Digital/Self-Portrait/ChristyHo_Self Portrait-3 copy.jpg"
  },
  {
    "id": "photography-070-image-15",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 15",
    "src": "/portfolio/photography/photography-070-image-15.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 15.jpg"
  },
  {
    "id": "photography-071-image-16",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 16",
    "src": "/portfolio/photography/photography-071-image-16.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 16.jpg"
  },
  {
    "id": "photography-072-image-17",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 17",
    "src": "/portfolio/photography/photography-072-image-17.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 17.jpg"
  },
  {
    "id": "photography-073-image-18",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 18",
    "src": "/portfolio/photography/photography-073-image-18.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 18.jpg"
  },
  {
    "id": "photography-074-image-20",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 20",
    "src": "/portfolio/photography/photography-074-image-20.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 20.jpg"
  },
  {
    "id": "photography-075-image-21",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 21",
    "src": "/portfolio/photography/photography-075-image-21.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 21.jpg"
  },
  {
    "id": "photography-076-image-5",
    "kind": "Photography",
    "collection": "Film — B&W Photobooth",
    "title": "Image 5",
    "src": "/portfolio/photography/photography-076-image-5.jpg",
    "original": "Photography/Film/B&W Photobooth/Image 5.jpg"
  },
  {
    "id": "photography-077-51079018296-r1-013-5-jpg",
    "kind": "Photography",
    "collection": "Film — Color — with ppl",
    "title": "51079018296-R1-013-5.JPG",
    "src": "/portfolio/photography/photography-077-51079018296-r1-013-5-jpg.jpg",
    "original": "Photography/Film/Color/with ppl/51079018296-R1-013-5.JPG"
  },
  {
    "id": "photography-078-51079018296-r1-035-16-jpg",
    "kind": "Photography",
    "collection": "Film — Color — with ppl",
    "title": "51079018296-R1-035-16.JPG",
    "src": "/portfolio/photography/photography-078-51079018296-r1-035-16-jpg.jpg",
    "original": "Photography/Film/Color/with ppl/51079018296-R1-035-16.JPG"
  },
  {
    "id": "photography-079-51079018296-r1-049-23-jpg",
    "kind": "Photography",
    "collection": "Film — Color — with ppl",
    "title": "51079018296-R1-049-23.JPG",
    "src": "/portfolio/photography/photography-079-51079018296-r1-049-23-jpg.jpg",
    "original": "Photography/Film/Color/with ppl/51079018296-R1-049-23.JPG"
  },
  {
    "id": "photography-080-51079018296-r1-069-33-jpg",
    "kind": "Photography",
    "collection": "Film — Color — with ppl",
    "title": "51079018296-R1-069-33.JPG",
    "src": "/portfolio/photography/photography-080-51079018296-r1-069-33-jpg.jpg",
    "original": "Photography/Film/Color/with ppl/51079018296-R1-069-33.JPG"
  },
  {
    "id": "photography-081-51079018296-r1-009-3",
    "kind": "Photography",
    "collection": "Film — Color — without ppl",
    "title": "51079018296-R1-009-3",
    "src": "/portfolio/photography/photography-081-51079018296-r1-009-3.jpg",
    "original": "Photography/Film/Color/without ppl/51079018296-R1-009-3.jpg"
  },
  {
    "id": "photography-082-51079018296-r1-037-17-jpg",
    "kind": "Photography",
    "collection": "Film — Color — without ppl",
    "title": "51079018296-R1-037-17.JPG",
    "src": "/portfolio/photography/photography-082-51079018296-r1-037-17-jpg.jpg",
    "original": "Photography/Film/Color/without ppl/51079018296-R1-037-17.JPG"
  },
  {
    "id": "photography-083-51079018296-r1-061-29-jpg",
    "kind": "Photography",
    "collection": "Film — Color — without ppl",
    "title": "51079018296-R1-061-29.JPG",
    "src": "/portfolio/photography/photography-083-51079018296-r1-061-29-jpg.jpg",
    "original": "Photography/Film/Color/without ppl/51079018296-R1-061-29.JPG"
  },
  {
    "id": "photography-084-51079018296-r1-073-35-jpg",
    "kind": "Photography",
    "collection": "Film — Color — without ppl",
    "title": "51079018296-R1-073-35.JPG",
    "src": "/portfolio/photography/photography-084-51079018296-r1-073-35-jpg.jpg",
    "original": "Photography/Film/Color/without ppl/51079018296-R1-073-35.JPG"
  },
  {
    "id": "tech-085-final-vinyl-design-01",
    "kind": "Tech",
    "collection": "Vinyl Front:Back Cover using Processing ",
    "title": "Final_Vinyl_Design-01",
    "src": "/portfolio/tech/tech-085-final-vinyl-design-01.jpg",
    "original": "Tech/Vinyl Front:Back Cover using Processing /Final_Vinyl_Design-01.png"
  },
  {
    "id": "tech-086-final-vinyl-design-02",
    "kind": "Tech",
    "collection": "Vinyl Front:Back Cover using Processing ",
    "title": "Final_Vinyl_Design-02",
    "src": "/portfolio/tech/tech-086-final-vinyl-design-02.jpg",
    "original": "Tech/Vinyl Front:Back Cover using Processing /Final_Vinyl_Design-02.png"
  },
  {
    "id": "tech-087-final-vinyl-design-03",
    "kind": "Tech",
    "collection": "Vinyl Front:Back Cover using Processing ",
    "title": "Final_Vinyl_Design-03",
    "src": "/portfolio/tech/tech-087-final-vinyl-design-03.jpg",
    "original": "Tech/Vinyl Front:Back Cover using Processing /Final_Vinyl_Design-03.png"
  },
  {
    "id": "tech-090-vinyl-mockup1",
    "kind": "Tech",
    "collection": "Vinyl Front:Back Cover using Processing ",
    "title": "Vinyl_MockUp1",
    "src": "/portfolio/tech/tech-090-vinyl-mockup1.jpg",
    "original": "Tech/Vinyl Front:Back Cover using Processing /Vinyl_MockUp1.png"
  },
  {
    "id": "tech-091-vinyl-mockup2",
    "kind": "Tech",
    "collection": "Vinyl Front:Back Cover using Processing ",
    "title": "Vinyl_MockUp2",
    "src": "/portfolio/tech/tech-091-vinyl-mockup2.jpg",
    "original": "Tech/Vinyl Front:Back Cover using Processing /Vinyl_MockUp2.png"
  },
  {
    "id": "tech-drink-shot-dispenser-front",
    "kind": "Tech",
    "collection": "Drink (Shot) Dispenser",
    "title": "Drink Shot Dispenser — Front View",
    "src": "/portfolio/tech/drink-shot-dispenser/front.jpg",
    "original": "Ho_Christy_Midterm_Image#1.jpg"
  },
  {
    "id": "tech-drink-shot-dispenser-angle-left",
    "kind": "Tech",
    "collection": "Drink (Shot) Dispenser",
    "title": "Drink Shot Dispenser — Left Angle",
    "src": "/portfolio/tech/drink-shot-dispenser/angle-left.jpg",
    "original": "Ho_Christy_Midterm_Image#2.jpg"
  },
  {
    "id": "tech-drink-shot-dispenser-angle-right",
    "kind": "Tech",
    "collection": "Drink (Shot) Dispenser",
    "title": "Drink Shot Dispenser — Right Angle",
    "src": "/portfolio/tech/drink-shot-dispenser/angle-right.jpg",
    "original": "Ho_Christy_Midterm_Image#3.jpg"
  },
  {
    "id": "tech-drink-shot-dispenser-angle-top",
    "kind": "Tech",
    "collection": "Drink (Shot) Dispenser",
    "title": "Drink Shot Dispenser — Elevated View",
    "src": "/portfolio/tech/drink-shot-dispenser/angle-top.jpg",
    "original": "Ho_Christy_Midterm_Image#4.jpg"
  }
];
