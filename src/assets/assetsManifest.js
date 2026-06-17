// Central manifest of all external assets used on the page.
// The download script (scripts/download-assets.js) reads this file
// and downloads every URL into src/assets/images or src/assets/lottie
// using the given local filename. Components import from
// src/assets/images/<file> or src/assets/lottie/<file>.

export const images = [
  { url: "https://nians.com/wp-content/uploads/2026/03/white_logo.webp", file: "white_logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/trophy.webp", file: "trophy.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/internet-1.webp", file: "internet-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/Star.webp", file: "star.webp" },

  // Trusted brands
  { url: "https://nians.com/wp-content/uploads/2026/03/aditya-birla.webp", file: "aditya-birla.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/max.webp", file: "max.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/tata.webp", file: "tata.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/hero.webp", file: "hero.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/shl.webp", file: "shl.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/housing.webp", file: "housing.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/oyo.webp", file: "oyo.webp" },

  // Creative agency stats icons
  { url: "https://nians.com/wp-content/uploads/2026/03/handshake.webp", file: "handshake.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/people.webp", file: "people.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/office-building.webp", file: "office-building.webp" },

  // Data graph images (always_do section)
  { url: "https://nians.com/wp-content/uploads/2026/03/1-1.webp", file: "data-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/2-1.webp", file: "data-2.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/3-1.webp", file: "data-3.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/4-1.webp", file: "data-4.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/5-1.webp", file: "data-5.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/6-1.webp", file: "data-6.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/nians_logo.webp", file: "nians_logo.webp" },

  // Mobile data stat cards
  { url: "https://nians.com/wp-content/uploads/2026/03/app-stat-1.webp", file: "app-stat-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/google-ads-stat-66f4efc58901f-1.webp", file: "google-ads-stat-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/mobile-site-stat-1.webp", file: "mobile-site-stat-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/smm-stat-1.webp", file: "smm-stat-1.webp" },

  // Case study brand logos & images
  { url: "https://nians.com/wp-content/uploads/2026/03/logo-jk-max.webp", file: "logo-jk-max.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/jk-maxx.webp", file: "jk-maxx.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/Artboard-1-1.webp", file: "artboard-1-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/freedo-1-1.webp", file: "freedo-1-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/housing-com-logo.webp", file: "housing-com-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/housing-1.webp", file: "housing-1.webp" },

  // Integrate / pipe section
  { url: "https://nians.com/wp-content/uploads/2026/03/megaphone.webp", file: "megaphone.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/mail.webp", file: "mail.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/photo.webp", file: "photo.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/brand-2.webp", file: "brand-2.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/crm.webp", file: "crm.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/chat-ai.webp", file: "chat-ai.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/ticket.webp", file: "ticket.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/Media-removebg-preview.webp", file: "media-removebg.webp" },

  // Stats bar graph
  { url: "https://nians.com/wp-content/uploads/2026/03/orange-graph.webp", file: "orange-graph.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/light-blue-graph.webp", file: "light-blue-graph.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/blue-graph.webp", file: "blue-graph.webp" },

  // Testimonials
  { url: "https://nians.com/wp-content/uploads/2022/12/max3.webp", file: "testi-max3.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/max-1.webp", file: "testi-max-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2021/08/mridulranjansahu.webp", file: "testi-mridul.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/oyo-1.webp", file: "testi-oyo-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2025/11/1733305892164.webp", file: "testi-nandani.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/apollo-1.webp", file: "testi-apollo-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2021/09/testimonialimg1.webp", file: "testi-augustine.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/housing-2.webp", file: "testi-housing-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/client_img.webp", file: "testi-munmun.webp" },
  { url: "https://nians.com/wp-content/uploads/2026/03/tata-1.webp", file: "testi-tata-logo.webp" },
  { url: "https://nians.com/wp-content/uploads/2025/06/1594725808437-1.jpg", file: "testi-suraj.jpg" },
  { url: "https://nians.com/wp-content/uploads/2026/03/baidynath-1-1.webp", file: "testi-baidyanath-logo.webp" },

  // Footer social + partner logos
  { url: "https://nians.com/wp-content/uploads/2026/03/twitter_new.webp", file: "twitter_new.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/ol1-66f3dcacc204f.webp", file: "partner-1.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/meta-1-66f3dcac3cd3a.webp", file: "partner-2.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/hubspot-66f3dc8f23c5e.webp", file: "partner-3.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/ol5-66f3dcad31645.webp", file: "partner-4.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/google-partner-66f3dc8d59e3f.webp", file: "partner-5.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/drupal-66f3dc8a8dbcd.webp", file: "partner-6.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/salesforce-1-66f3dcaef05b6.webp", file: "partner-7.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/adobe-1-66f3dc852d1bd.webp", file: "partner-8.webp" },
  { url: "https://nians.com/wp-content/uploads/2024/09/dclogo-66f3dc87849d8.webp", file: "partner-9.webp" },

  { url: "https://nians.com/wp-content/uploads/2026/03/vector.webp", file: "underline-vector.webp" },

];

export const lottieFiles = [
  { url: "https://nians.com/wp-content/uploads/2026/03/dm.lottie", file: "dm.lottie" },
  { url: "https://nians.com/wp-content/uploads/2021/09/20210917-070813lf30_editor_76wddxby-1.lottie", file: "seo.lottie" },
  { url: "https://nians.com/wp-content/uploads/2021/09/20210917-072012lf30_editor_6hszztkk.lottie", file: "smm.lottie" },
  { url: "https://nians.com/wp-content/uploads/2026/03/integrate.lottie", file: "integrate.lottie" },
  { url: "https://nians.com/wp-content/uploads/2026/03/20210908-071511lf30_editor_rwzdclmm-1.lottie", file: "process-1.lottie" },
  { url: "https://nians.com/wp-content/uploads/2026/03/20210908-071821lf30_editor_l2vr3l6s-1.lottie", file: "process-2.lottie" },
  { url: "https://nians.com/wp-content/uploads/2026/03/20210909-074915lf30_editor_fy6tfzer-1.lottie", file: "process-3.lottie" },
];
