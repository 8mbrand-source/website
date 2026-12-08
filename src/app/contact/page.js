
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.scss";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          {/* Hero background image */}
          <div className={styles.heroImage} />
          <div className={styles.backgroundGlow} />
          <div className={styles.gridPattern} />

          <div className={styles.container}>
            <div className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Contact</span>
            </div>

            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>
                <span className={styles.dot} />
                GET IN TOUCH
              </span>

              <h1>
                Let's create
                <br />
                <span>something great.</span>
              </h1>

              <p>
                Every great project starts with a conversation.
                Tell us what you have in mind and let's make it happen.
              </p>

              <a
                href="mailto:home@mbrand.agency"
                className={styles.primaryButton}
              >
                Start a conversation
                <span>↗</span>
              </a>
            </div>

            <div className={styles.heroBottom}>
              <span>MBRAND DIGITAL AGENCY</span>
              <span>YOUR NEXT CHAPTER STARTS HERE</span>
            </div>
          </div>
        </section>

        <section className={styles.contactSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.sectionEyebrow}>
                  CONTACT INFORMATION
                </span>

                <h2>
                  We'd love to
                  <br />
                  <span>hear from you.</span>
                </h2>
              </div>

              <p>
                Whether you have a specific project in mind,
                a question or simply want to explore possibilities,
                our team is ready to connect.
              </p>
            </div>

            <div className={styles.contactLayout}>
              <div className={styles.contactCards}>
                <a
                  href="mailto:home@mbrand.agency"
                  className={styles.contactCard}
                >
                  <span className={styles.cardNumber}>01 / EMAIL</span>
                  <div className={styles.cardIcon}>↗</div>
                  <h3>Let's talk business.</h3>
                  <p>home@mbrand.agency</p>
                </a>

                <a
                  href="tel:+38267884714"
                  className={styles.contactCard}
                >
                  <span className={styles.cardNumber}>02 / PHONE</span>
                  <div className={styles.cardIcon}>↗</div>
                  <h3>Give us a call.</h3>
                  <p>+382 67 884714</p>
                </a>

                <div className={styles.contactCard}>
                  <span className={styles.cardNumber}>03 / LOCATION</span>
                  <div className={styles.cardIcon}>⌖</div>
                  <h3>Find us in Montenegro.</h3>
                  <p>
                    Bulevar Knjaza Danila Petrovića
                    <br />
                    Podgorica, Montenegro
                  </p>
                </div>

                <div className={styles.contactCard}>
                  <span className={styles.cardNumber}>04 / COMPANY</span>
                  <div className={styles.cardIcon}>#</div>
                  <h3>Company details.</h3>
                  <p>PIB: 03608476</p>
                </div>
              </div>

              <div className={styles.visual}>
                <div className={styles.visualGlow} />

                <div className={`${styles.ring} ${styles.ringOne}`} />
                <div className={`${styles.ring} ${styles.ringTwo}`} />
                <div className={`${styles.ring} ${styles.ringThree}`} />

                <div className={styles.visualLogo}>
                  <Image
                    src="/images/mbrand.png"
                    alt="Mbrand Digital Solutions"
                    width={500}
                    height={200}
                    priority
                    style={{
                      width: "min(380px, 78%)",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <div className={styles.visualLabel}>
                  <span className={styles.liveDot} />
                  READY TO CONNECT
                </div>
              </div>
            </div>

            <div className={styles.bottomBanner}>
              <span>HAVE AN IDEA?</span>
              <a href="mailto:home@mbrand.agency">
                Let's build it together <span>↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}