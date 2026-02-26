import data from "@/data.json";
import styles from "./page.module.css";
import {
  Github,
  Linkedin,
  Globe,
  MapPin,
  ArrowUpRight,
  Instagram,
} from "lucide-react";
import ScrollHeader from "./components/ScrollHeader";

const iconMap: Record<string, React.ReactNode> = {
  instagram: <Instagram size={20} />,
  github: <Github size={20} />,
  linkedin: <Linkedin size={20} />,
  globe: <Globe size={20} />,
};

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Top Background with Aurora and Scroll-Driven Curve */}
      <ScrollHeader />

      <header className={styles.header}>
        <div className={styles.avatarContainer}>
          <img
            src={data.profile.avatar}
            alt={data.profile.name}
            className={styles.avatar}
          />
        </div>
        <h1 className={styles.name}>{data.profile.name}</h1>
        <p className={styles.description}>{data.profile.description}</p>
      </header>

      <div className={styles.socials}>
        {data.socials.map((social) => (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label={social.platform}
          >
            <span className={styles.socialIconSvg}>
              {iconMap[social.icon] || <Globe size={20} />}
            </span>
          </a>
        ))}
      </div>

      <section className={styles.links}>
        {data.links.map((link, index) => {
          // You mentioned a "Visit our website" style for one link, possibly the primary one
          if (index === data.links.length - 1) {
            return (
              <div
                key={link.title}
                className={styles.linkWrapper}
                style={{ animationDelay: `${1.2 + index * 0.12}s` }}
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryLinkCard}
                >
                  <div className={styles.primaryLinkContent}>
                    <Globe size={20} className={styles.primaryLinkIcon} />
                    <span className={styles.primaryLinkTitle}>
                      {link.title}
                    </span>
                  </div>
                  <div className={styles.primaryLinkArrow}>
                    <ArrowUpRight size={22} />
                  </div>
                </a>
              </div>
            );
          }

          return (
            <div
              key={link.title}
              className={styles.linkWrapper}
              style={{ animationDelay: `${1.2 + index * 0.12}s` }}
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkContent}>
                  <div className={styles.linkHeader}>
                    <h2 className={styles.linkTitle}>{link.title}</h2>
                    <ArrowUpRight size={18} />
                  </div>
                  {link.description && (
                    <p className={styles.linkDescription}>{link.description}</p>
                  )}
                </div>
              </a>
            </div>
          );
        })}

        {/* Map Location Block */}
        <div className={styles.locationCard}>
          <img
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
            alt="Map location"
            className={styles.mapImage}
          />
          <div className={styles.locationOverlay}>
            <div className={styles.locationPin}>
              <MapPin
                size={32}
                color="white"
                fill="#5c5cff"
                strokeWidth={1.5}
              />
            </div>
            <div className={styles.locationBox}>
              <span className={styles.locationName}>Indonesia, Jakarta</span>
              <a
                href="https://www.google.com/maps/place/Jakarta,+Indonesia"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className={styles.locationButton}>
                  See My Location
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
