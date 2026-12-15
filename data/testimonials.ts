/**
 * Central source for genuine student feedback assets.
 *
 * COMPLIANCE RULE: every screenshot below is taken from The Hacker Smith's
 * own recorded live sessions (May–June 2025) and every quote is transcribed
 * verbatim from those session records. Never add, edit, embellish, or invent
 * testimonials, names, outcomes, ratings, or employment claims.
 *
 * Screenshot browser chrome was cropped before publishing so that meeting
 * links/passwords are never exposed, and any visible IP addresses are
 * blurred. Assets are SVG wrappers with the original screenshot embedded as
 * a base64 JPEG data URI (pixel-identical content); they are served with
 * `unoptimized` so no further recompression is applied.
 */

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const testimonialGalleryItems: GalleryItem[] = [
  {
    src: "/testimonials/testimonial-archana-chat.svg",
    alt: "Class chat screenshot with verbatim feedback from a live Zoom session",
    caption:
      "Verbatim chat feedback from a live Zoom session — learner Archana Reddy (June 2025)",
    width: 404,
    height: 865,
  },
  {
    src: "/testimonials/class-feedback-wireshark-project.svg",
    alt: "Live session screenshot showing a graded Wireshark analysis project review",
    caption:
      "Live session — project review with graded Wireshark analysis work (May 2025)",
    width: 800,
    height: 379,
  },
  {
    src: "/testimonials/class-international-cohort.svg",
    alt: "Live cohort session screenshot with international learners on Zoom",
    caption:
      "A live cohort session with international learners (May 2025)",
    width: 800,
    height: 389,
  },
  {
    src: "/testimonials/class-community-request.svg",
    alt: "Session chat screenshot where learners ask to keep supporting each other",
    caption:
      "Learners asked to keep supporting each other between sessions (June 2025)",
    width: 800,
    height: 405,
  },
  {
    src: "/testimonials/class-threat-discussion.svg",
    alt: "Live session screenshot of a discussion on real-world breach news",
    caption:
      "Live discussion on real-world breach news (June 2025)",
    width: 800,
    height: 389,
  },
  {
    src: "/testimonials/class-ip-networking.svg",
    alt: "Live session screenshot of a Q&A on IP addressing fundamentals",
    caption:
      "Networking fundamentals — live Q&A on IP addressing (May 2025)",
    width: 800,
    height: 392,
  },
];

export interface VerbatimQuote {
  quote: string;
  name: string;
  context: string;
}

/**
 * Transcribed verbatim from our recorded live session chats.
 * (The first quote is the transcription of the Archana Reddy chat
 * screenshot shown in the gallery.)
 */
export const verbatimQuotes: VerbatimQuote[] = [
  {
    quote:
      "It was engaging and interesting. I actually saw how threats were going on around the world — definitely I did learning.",
    name: "Archana Reddy",
    context: "Live cybersecurity class learner · Texas, USA",
  },
  {
    quote: "Great class. Learnt a lot today.",
    name: "Nein",
    context: "Live Zoom class · Cyber Security cohort",
  },
  {
    quote: "This class was great Raj.",
    name: "SADAT",
    context: "Live Zoom class · Cyber Security cohort",
  },
  {
    quote:
      "I think we should have a group for our class where we can assist each other — WhatsApp or Telegram.",
    name: "SADAT",
    context: "Live Zoom class · Cyber Security cohort",
  },
];
