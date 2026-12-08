
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.scss";

// With Cache Components enabled, reading the current time directly in a
// Server Component breaks prerendering. Caching it keeps the page static.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.container}>

        <div className={styles.cta}>
          <div>
            <span className={styles.eyebrow}>LET'S WORK TOGETHER</span>

            <h2>
              Have an idea?
              <br />
              <span>Let's make it happen.</span>
            </h2>

            <p>
              Let's turn your next idea into something meaningful.
              Get in touch and let's start building.
            </p>
          </div>

          <a href="mailto:home@mbrand.agency" className={styles.ctaButton}>
            Start a conversation
            <span>↗</span>
          </a>
        </div>

        <div className={styles.divider} />

        <div className={styles.main}>

          <div className={styles.brand}>
            <Link href="/#home" className={styles.logo}>
              <Image
                src="/images/mbrand.png"
                alt="MMrand Digital Solutions"
                width={220}
                height={80}
                style={{
                  width: "180px",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            </Link>

            <p>
              Digital solutions. Creative thinking.
              Technology that moves your business forward.
            </p>

            <span className={styles.brandLabel}>
              THINK. CREATE. DEVELOP.
            </span>
          </div>

          <div className={styles.column}>
            <h3>Explore</h3>

            <Link href="/#home">Home</Link>
            <Link href="/#about">About us</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#portfolio">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className={styles.column}>
            <h3>Our services</h3>

            <span>Custom Software</span>
            <span>Web Development</span>
            <span>Mobile Applications</span>
            <span>UI/UX Design</span>
            <span>AI & Automation</span>
            <span>Cloud Solutions</span>
          </div>

          <div className={styles.contact}>
            <h3>Contact information</h3>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>EMAIL</span>
              <a href="mailto:home@mbrand.agency">
                home@mbrand.agency
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>PHONE</span>
              <a href="tel:+38267884714">
                +382 67 884714
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>ADDRESS</span>
              <p>
                Bulevar Knjaza Danila Petrovića
                <br />
                Podgorica, Montenegro
              </p>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>TAX ID / PIB</span>
              <p>03608476</p>
            </div>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>
            © <CurrentYear /> MMrand. All rights reserved.
          </p>

          <span className={styles.bottomCenter}>
            MADE WITH MBRAND
          </span>

          <a href="/#home" className={styles.backTop}>
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
