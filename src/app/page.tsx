"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
    type Variants,
} from "framer-motion";

const categories = [
  "All updates",
  "Crowds",
  "Transport",
  "Weather",
  "Costs",
  "Stays",
  "Food",
] as const;

type Category = (typeof categories)[number];
type Verification = "Verified visitor" | "Community confirmed" | "Unverified" | "Needs verification";

type Report = {
  id: number;
  destination: string;
  category: Exclude<Category, "All updates">;
  title: string;
  details: string;
  date: string;
  verification: Verification;
  image: string;
  imageAlt: string;
  mediaKind?: "image" | "video";
  visitorUpload?: boolean;
};

const initialReports: Report[] = [
  {
    id: 1,
    destination: "Kuta Beach, Bali",
    category: "Crowds",
    title: "Busy around the south entrance",
    details: "Demo report: the southern access looked crowded near sunset. Check other entrances if you want a quieter spot.",
    date: "2026-12-19",
    verification: "Verified visitor",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative tropical beach photo",
  },
  {
    id: 2,
    destination: "Ubud, Bali",
    category: "Transport",
    title: "Roadworks on the Tegallalang route",
    details: "Demo report: temporary roadworks may slow the drive. Allow extra time and confirm the route before leaving.",
    date: "2026-12-18",
    verification: "Community confirmed",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative road through a green landscape",
  },
  {
    id: 3,
    destination: "Ubud, Bali",
    category: "Weather",
    title: "Rain can make riverside paths slippery",
    details: "Demo report: after a heavy shower, some paths near the river were slick. Check local weather and follow on-site advice.",
    date: "2026-12-17",
    verification: "Unverified",
    image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative rainy street photo",
  },
  {
    id: 4,
    destination: "Canggu, Bali",
    category: "Costs",
    title: "Check for extra service charges",
    details: "Demo report: a visitor noticed a service charge added to the bill. Review the final total before paying.",
    date: "2026-12-16",
    verification: "Community confirmed",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative restaurant table photo",
  },
  {
    id: 5,
    destination: "Seminyak, Bali",
    category: "Stays",
    title: "Ask for the exact room photos",
    details: "Demo report: room layouts can differ from listing images. Request current photos of the room type you are booking.",
    date: "2026-12-15",
    verification: "Verified visitor",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative hotel room photo",
  },
  {
    id: 6,
    destination: "Ubud, Bali",
    category: "Food",
    title: "Double-check opening hours",
    details: "Demo report: listed hours may change on local holidays. Message the restaurant before making a special trip.",
    date: "2026-12-14",
    verification: "Unverified",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Illustrative restaurant interior photo",
  },
];

type ReportCategory = Exclude<Category, "All updates">;

function CategoryIcon({ category }: { category: ReportCategory }) {
  return (
    <svg
      aria-hidden="true"
      className="category-icon"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      {category === "Crowds" && (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </>
      )}
      {category === "Transport" && (
        <>
          <path d="M5 18V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v12M5 12h14M7 8h.01M17 8h.01M8 21v-3m8 3v-3" />
          <path d="M5 16h14" />
        </>
      )}
      {category === "Weather" && (
        <path d="M20 16.2A4.5 4.5 0 0 0 17 8h-1.2A6 6 0 1 0 6 18h11a4 4 0 0 0 3-1.8Z" />
      )}
      {category === "Costs" && (
        <>
          <path d="M5 3.5h14v17l-3.5-2-3.5 2-3.5-2-3.5 2v-17Z" />
          <path d="M12 7v10m3-7.5c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2" />
        </>
      )}
      {category === "Stays" && (
        <path d="M3 19V5m0 9h18v5M3 10h5a4 4 0 0 1 4 4m0 0V9h5a4 4 0 0 1 4 4v1" />
      )}
      {category === "Food" && (
        <path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m10-18v18m0-18c-2 2-3 4.5-3 7h3" />
      )}
    </svg>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

const reportVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.055,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: {
    opacity: 0,
    y: 8,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("All updates");
  const [query, setQuery] = useState("");
  const [reports, setReports] = useState(initialReports);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
    const mediaUrls = useRef<string[]>([]);
      const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
      const urls = mediaUrls.current;
      return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, []);

    useEffect(() => {
      const hero = heroRef.current;
      if (!hero) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      let frame = 0;
      const update = () => {
        const offset = Math.min(window.scrollY, 520) * 0.32;
        hero.style.setProperty("--hero-parallax", `${offset}px`);
        frame = 0;
      };
      const onScroll = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(update);
      };

      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        if (frame) window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }, []);

  const filteredReports = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesCategory =
        activeCategory === "All updates" || report.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${report.destination} ${report.title} ${report.details} ${report.category}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query, reports]);

  function addReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const destination = String(formData.get("destination") ?? "").trim();
    const category = String(formData.get("category") ?? "") as Exclude<Category, "All updates">;
    const details = String(formData.get("details") ?? "").trim();
    const mediaFile = formData.get("media");
    const media = mediaFile instanceof File && mediaFile.size > 0 ? mediaFile : null;

    if (!destination || !details || !categories.includes(category)) {
      return;
    }

    if (media && media.size > 15 * 1024 * 1024) {
      setFormError("Choose an image or video under 15 MB.");
      return;
    }

    if (media && !media.type.startsWith("image/") && !media.type.startsWith("video/")) {
      setFormError("The attachment must be an image or video.");
      return;
    }

    const now = new Date();
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    const mediaUrl = media ? URL.createObjectURL(media) : "";

    if (mediaUrl) {
      mediaUrls.current.push(mediaUrl);
    }

    setReports((currentReports) => [
      {
        id: Date.now(),
        destination,
        category,
        title: `A new ${category.toLowerCase()} update`,
        details,
        date,
        verification: "Needs verification",
        image: mediaUrl,
        imageAlt: media ? `Visitor ${media.type.startsWith("video/") ? "video" : "photo"} preview` : "",
        mediaKind: media ? (media.type.startsWith("video/") ? "video" : "image") : undefined,
        visitorUpload: Boolean(media),
      },
      ...currentReports,
    ]);
    setActiveCategory("All updates");
    setQuery("");
    setSubmitted(true);
    setFormError("");
    event.currentTarget.reset();
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        data-motion-root
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
      <motion.header
        className="nav"
        id="top"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
      >
        <a className="brand" href="#" aria-label="TripNest home">
          <span className="brand-mark">T</span>
          <span>Trip<span>Nest</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <motion.a className="active" href="#updates" whileHover={{ y: -2 }}>Live updates</motion.a>
          <motion.a href="#how-it-works" whileHover={{ y: -2 }}>How it works</motion.a>
          <motion.a href="#trust" whileHover={{ y: -2 }}>Trust &amp; verification</motion.a>
        </nav>
        <motion.a
          className="primary-button small"
          href="#share-report"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Share an update <span aria-hidden="true">+</span>
        </motion.a>
      </motion.header>

      <section className="hero" ref={heroRef}>
              <div
                className="hero-visual"
                role="img"
                aria-label="Illustrative Costa Rica-inspired eco-tourism mountain scenery, not live destination imagery"
              >
                <div className="hero-media">
                  <div className="hero-media-inner" />
                </div>
                <div className="hero-overlay" />
              </div>
              <div className="hero-content">
                <div className="live-label">
                  Travel, seen from the ground
                </div>
                <h1>
                  <span className="hero-word" style={{ animationDelay: "200ms" }}>
                    Know
                  </span>{" "}
                  <span className="hero-word" style={{ animationDelay: "500ms" }}>
                    before
                  </span>
                  <br />
                  <span className="hero-word" style={{ animationDelay: "800ms" }}>
                    you
                  </span>{" "}
                  <span className="hero-word" style={{ animationDelay: "1100ms" }}>
                    <em>go.</em>
                  </span>
                </h1>
                <p className="hero-copy">
                  The latest on-the-ground updates help you see beyond the postcard:
                  what&apos;s crowded, closed, costly, or worth knowing today.
                </p>
                <a className="hero-link" href="#updates">
                  Browse the latest field notes <span>↓</span>
                </a>
              </div>
            </section>

      <section className="section updates-section" id="updates">
        <div className="section-heading">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={revealVariants}
          >
            <p className="section-kicker">The ground truth</p>
            <h2>The latest from the ground</h2>
            <p className="section-description">Every update is time-stamped. Newer reports may be more useful—but always check local guidance.</p>
          </motion.div>
        </div>

        <motion.div
          className="feed-tools"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={revealVariants}
        >
          <label className="feed-search">
            <span className="sr-only">Search reports by place or topic</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 18a7.5 7.5 0 1 1 4.8-13.2A7.5 7.5 0 0 1 10.5 18Zm0-2a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm5.1-.8 5.1 5.1-1.4 1.4-5.1-5.1 1.4-1.4Z" /></svg>
            <input
              type="search"
              placeholder="Search a place or update..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="filter-list" aria-label="Filter reports by topic">
            {categories.map((category) => (
              <motion.button
                className={`filter-chip${activeCategory === category ? " selected" : ""}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                aria-pressed={activeCategory === category}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {category !== "All updates" && <CategoryIcon category={category} />}
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="report-grid" aria-live="polite">
          <AnimatePresence mode="popLayout">
          {filteredReports.map((report, index) => (
            <motion.article
              className="report-card"
              key={report.id}
              custom={index}
              variants={reportVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
              whileHover={{ y: -3 }}
              transition={{ layout: { duration: 0.28, ease: "easeOut" } }}
            >
              <div
                className={`report-photo${report.image && report.mediaKind !== "video" ? "" : " no-photo"}`}
                role={report.mediaKind === "video" ? undefined : "img"}
                aria-label={report.mediaKind === "video" ? undefined : report.imageAlt || "No photo attached to this report"}
              >
                {report.image && report.mediaKind !== "video" && (
                  <motion.div
                    className="report-photo-image"
                    aria-hidden="true"
                    style={{ backgroundImage: `url("${report.image}")` }}
                    whileHover={{ scale: 1.045 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                  />
                )}
                {report.mediaKind === "video" && <video className="report-video" src={report.image} controls aria-label={report.imageAlt} />}
                {report.visitorUpload && <span className="photo-caption">Visitor media · local preview</span>}
                {!report.image && <span className="no-photo-label">No photo attached</span>}
                <span className="category-tag"><CategoryIcon category={report.category} />{report.category}</span>
              </div>
              <div className="report-body">
                <div className="report-meta">
                  <span className="report-location"><span aria-hidden="true">⌖</span> {report.destination}</span>
                  <time dateTime={report.date}>{formatDate(report.date)}</time>
                </div>
                <h3>{report.title}</h3>
                <p>{report.details}</p>
                {report.verification === "Needs verification" && (
                  <div className="verification pending">
                    <span className="verification-icon" aria-hidden="true">…</span>
                    {report.verification}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
          {filteredReports.length === 0 && (
            <motion.div
              className="empty-state"
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <span aria-hidden="true">⌕</span>
              <h3>No matching updates</h3>
              <p>Try another place or topic, or be the first to share what you find.</p>
              <button type="button" onClick={() => { setQuery(""); setActiveCategory("All updates"); }}>Clear filters</button>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-inner">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={revealVariants}
          >
            <p className="section-kicker">A clearer picture</p>
            <h2>Travel with your eyes open.</h2>
            <p className="section-description">TripNest is designed to put the context behind a destination in one place—not just the highlights.</p>
          </motion.div>
          <motion.div
            className="how-steps"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
            variants={staggerVariants}
          >
            <motion.article variants={itemVariants}><span>01</span><div><h3>Check the latest</h3><p>Browse dated reports about crowds, transport, weather, costs, stays, and food.</p></div></motion.article>
            <motion.article variants={itemVariants}><span>02</span><div><h3>See what&apos;s verified</h3><p>Understand whether a post has been checked, confirmed by others, or is still unverified.</p></div></motion.article>
            <motion.article variants={itemVariants}><span>03</span><div><h3>Share what you find</h3><p>Help the next traveler with an honest, time-stamped report from your visit.</p></div></motion.article>
          </motion.div>
        </div>
      </section>

      <section className="share-section" id="share-report">
        <motion.div
          className="share-copy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          variants={revealVariants}
        >
          <p className="section-kicker">Help the next traveler</p>
          <h2>What did you find on the ground?</h2>
          <p>Share a practical update. Your post will be marked as needing verification until it can be checked.</p>
        </motion.div>
        <motion.form
          className="report-form"
          onSubmit={addReport}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
        >
          <label>
            <span>Where is the update?</span>
            <input name="destination" placeholder="e.g. Ubud, Bali" required maxLength={80} />
          </label>
          <label>
            <span>What is it about?</span>
            <select name="category" defaultValue="Crowds">
              {categories.slice(1).map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label>
            <span>What should travelers know?</span>
            <textarea name="details" placeholder="Share what you saw, and when..." required maxLength={500} rows={3} />
          </label>
          <label className="media-input">
            <span>Add a recent photo or video (optional, 15 MB max)</span>
            <input name="media" type="file" accept="image/*,video/*" />
          </label>
          <motion.button
            className="primary-button submit-report"
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Post example update <span aria-hidden="true">→</span>
          </motion.button>
          <p className="form-note">Prototype only: this post appears on this page and isn&apos;t sent to a server or independently verified.</p>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          {submitted && <p className="form-success" role="status">Your example update was added and marked “Needs verification.”</p>}
        </motion.form>
      </section>

      <footer className="footer" id="trust">
        <div className="footer-inner">
          <motion.div
            className="footer-brand-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={revealVariants}
          >
            <a className="brand footer-brand" href="#top" aria-label="TripNest home">
              <span className="brand-mark">T</span>
              <span>Trip<span>Nest</span></span>
            </a>
            <p className="footer-description">Know what a place is really like before you go.</p>
          </motion.div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <div className="footer-column">
              <h2>Explore</h2>
              <motion.a href="#updates" whileHover={{ x: 3 }}>Latest updates</motion.a>
              <motion.a href="#how-it-works" whileHover={{ x: 3 }}>How it works</motion.a>
            </div>
            <div className="footer-column">
              <h2>Contribute</h2>
              <motion.a href="#share-report" whileHover={{ x: 3 }}>Share an update</motion.a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© TripNest</span>
          <motion.a href="#top" whileHover={{ x: 3 }}>Back to top ↑</motion.a>
        </div>
      </footer>
      </motion.main>
    </MotionConfig>
  );
}
