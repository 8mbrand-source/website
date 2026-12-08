import Link from "next/link";
import {
  ArrowUpRight,
  Play,
  Code2,
  Sparkles,
} from "lucide-react";

import styles from "./Hero.module.scss";
import SignalGrid from "../home/SignalGrid";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">

      {/* BACKGROUND */}
      <div className={styles.backgroundGlow} />
      <div className={styles.gridPattern} />

      {/* ANIMIRANA RESETKA I NARANDZASTI SIGNALI */}
      <div className={styles.signalLayer}>
        <SignalGrid />
      </div>

      {/* GLAVNI SADRZAJ */}
      <div className={styles.container}>

        <div className={styles.content}>

          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            SOFTWARE · DESIGN · DIGITAL INNOVATION
          </div>

          <h1 className={styles.title}>
            We build
            <br />
            <span>digital</span> products
            <br />
            that move
            <br />
            businesses
            <br />
            <span>forward.</span>
          </h1>

          <p className={styles.description}>
            We transform ambitious ideas into powerful digital
            experiences through innovative software, intelligent
            technology and purposeful design.
          </p>

          <div className={styles.buttons}>

            <Link
              href="#contact"
              className={styles.primaryButton}
            >
              Start a project
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#portfolio"
              className={styles.secondaryButton}
            >
              <span className={styles.playIcon}>
                <Play size={13} fill="currentColor" />
              </span>
              Explore our work
            </Link>

          </div>

          <div className={styles.trust}>

            <div className={styles.trustIcon}>
              <Code2 size={20} />
            </div>

            <div>
              <strong>Built for what's next.</strong>
              <span>Technology meets creativity.</span>
            </div>

          </div>

        </div>

        {/* DESNA STRANA */}
        <div className={styles.visual}>

          <div className={styles.visualTag}>
            <Sparkles size={16} />
            <span>Innovation in motion</span>
          </div>

          <div className={styles.floatingCard}>

            <span className={styles.cardLabel}>
              OUR APPROACH
            </span>

            <strong>
              Ideas into
              <br />
              reality.
            </strong>

            <span className={styles.cardAccent}>
              Design. Develop. Deliver.
            </span>

          </div>

        </div>

      </div>

      {/* DONJI RED - LIJEVA STRANA */}
      <div className={styles.bottomLine}>
        <span>CREATIVE THINKING</span>
        <span className={styles.bottomDot} />
        <span>SMART TECHNOLOGY</span>
        <span className={styles.bottomDot} />
        <span>MEANINGFUL RESULTS</span>
      </div>

      {/* DONJI RED - DESNA STRANA */}
      <div className={styles.visualNumber}>
        <span>01</span>
        <div />
        <span>MMRAND DIGITAL</span>
      </div>

    </section>
  );
}