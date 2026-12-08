import Image from "next/image";
import { Quote, ShieldCheck } from "lucide-react";

/**
 * Social proof section.
 * IMPORTANT: Only verified feedback from real, recorded live sessions is
 * published here — transcribed verbatim from session screenshots. Never
 * invent student names, outcomes, ratings, or employment claims.
 */

interface Testimonial {
  quote: string;
  name: string;
  context: string;
}

const featured: Testimonial = {
  quote:
    "It was engaging and interesting. I actually saw how threats were going on around the world — definitely I did learning.",
  name: "Archana Reddy",
  context: "Live cybersecurity class learner · Texas, USA",
};

const quotes: Testimonial[] = [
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

/**
 * Real screenshots from recorded live sessions (May–June 2025).
 * Browser chrome is cropped so meeting links/passwords are never exposed,
 * and visible IP addresses are blurred.
 *
 * Assets are SVG wrappers with the original screenshot embedded as a
 * base64 JPEG data URI (pixel-identical); `unoptimized` serves them as-is.
 */
const sessionGallery: { src: string; caption: string; width: number; height: number }[] = [
  {
    src: "/testimonials/class-feedback-wireshark-project.svg",
    caption:
      "Live session — project review with graded Wireshark analysis work (May 2025)",
    width: 800,
    height: 379,
  },
  {
    src: "/testimonials/class-international-cohort.svg",
    caption: "A live cohort session with international learners (May 2025)",
    width: 800,
    height: 389,
  },
  {
    src: "/testimonials/class-community-request.svg",
    caption:
      "Learners asked to keep supporting each other between sessions (June 2025)",
    width: 800,
    height: 405,
  },
  {
    src: "/testimonials/class-threat-discussion.svg",
    caption: "Live discussion on real-world breach news (June 2025)",
    width: 800,
    height: 389,
  },
  {
    src: "/testimonials/class-ip-networking.svg",
    caption: "Networking fundamentals — live Q&A on IP addressing (May 2025)",
    width: 800,
    height: 392,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Learners & Proof</p>
          <h2 className="heading-lg mt-4">Real feedback from real classes.</h2>
          <p className="body-text mt-4">
            The feedback below is transcribed verbatim from our recorded live
            sessions, and the screenshots are taken from our own class
            records. We publish only what we can verify — no invented
            reviews, no invented numbers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Featured testimonial with the original class-chat screenshot */}
          <div className="card flex flex-col p-7">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-cyanx" aria-hidden="true" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyanx">
                Verified class feedback
              </h3>
            </div>
            <figure className="mt-6 flex-1 rounded-xl border border-line bg-surface p-6">
              <Quote className="h-6 w-6 text-cyanx" aria-hidden="true" />
              <blockquote className="mt-4 text-lg font-medium leading-8 text-ink">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-ink">
                {featured.name}
                <span className="ml-2 font-normal text-muted">
                  {featured.context}
                </span>
              </figcaption>
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 font-mono text-xs text-muted">
                  Original class-chat screenshot · June 2025 session
                </p>
                <div className="overflow-hidden rounded-lg border border-line">
                  <Image
                    src="/testimonials/testimonial-archana-chat.svg"
                    alt="Class chat screenshot with verbatim feedback from a live Zoom session"
                    width={404}
                    height={865}
                    unoptimized
                    className="mx-auto h-auto w-full max-w-[300px]"
                  />
                </div>
              </div>
            </figure>
          </div>

          {/* Additional verified quotes */}
          <div className="flex flex-col gap-6">
            <div className="card p-7">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-cyanx">
                From live session chats
              </h3>
              <div className="mt-6 space-y-5">
                {quotes.map((item) => (
                  <figure
                    key={item.quote}
                    className="rounded-xl border border-line bg-surface p-5"
                  >
                    <blockquote className="text-sm leading-7 text-mist">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 text-sm font-semibold text-ink">
                      {item.name}
                      <span className="ml-2 font-normal text-muted">
                        {item.context}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="card p-7">
              <h3 className="text-lg font-semibold text-ink">
                Student Project Showcase
              </h3>
              <div className="mt-6 space-y-4">
                {[0, 1].map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center justify-between rounded-xl border border-dashed border-line bg-surface p-5"
                  >
                    <div className="flex-1">
                      <div className="h-3 w-2/3 rounded bg-white/[0.06]" />
                      <p className="mt-3 font-mono text-xs text-muted">
                        COMING SOON · capstone project slot {slot + 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                As our first cohorts complete their programs, verified
                capstone projects will be published here with learner
                permission.
              </p>
            </div>
          </div>
        </div>

        {/* Session screenshot gallery */}
        <div className="mt-14">
          <h3 className="text-lg font-semibold text-ink">
            Inside our live classes
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-mist">
            Real screenshots from recorded Zoom sessions — graded project
            reviews, live Q&amp;A, and learners from multiple countries
            learning together.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {sessionGallery.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-xl border border-line bg-surface"
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  width={item.width}
                  height={item.height}
                  unoptimized
                  className="h-auto w-full"
                />
                <figcaption className="px-4 py-3 text-xs leading-5 text-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
