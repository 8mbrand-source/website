
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  Code2,
  Sparkles,
} from "lucide-react";

import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.backgroundGlow} />
      <div className={styles.gridPattern} />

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
            <Link href="#contact" className={styles.primaryButton}>
              Start a project
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#portfolio" className={styles.secondaryButton}>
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

        <div className={styles.visual}>
          <div className={styles.orangeCircle} />
          <div className={styles.outerCircle} />

          <div className={styles.imageWrapper}>
            <Image
              src="/images/hero.png"
              alt="MMrand digital technology"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className={styles.heroImage}
            />
          </div>

          <div className={styles.visualTag}>
            <Sparkles size={16} />
            <span>Innovation in motion</span>
          </div>

          <div className={styles.floatingCard}>
            <span className={styles.cardLabel}>OUR APPROACH</span>
            <strong>
              Ideas into
              <br />
              reality.
            </strong>
            <span className={styles.cardAccent}>
              Design. Develop. Deliver.
            </span>
          </div>

          <div className={styles.visualNumber}>
            <span>01</span>
            <div />
            <span>MMRAND DIGITAL</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomLine}>
        <span>CREATIVE THINKING</span>
        <span className={styles.bottomDot} />
        <span>SMART TECHNOLOGY</span>
        <span className={styles.bottomDot} />
        <span>MEANINGFUL RESULTS</span>
      </div>
    </section>
  );
}
