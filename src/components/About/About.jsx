
import Image from "next/image";
import {
  Lightbulb,
  Target,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

import styles from "./About.module.scss";

const values = [
  {
    number: "01",
    title: "Creative thinking",
    description:
      "We approach every challenge with fresh ideas and a focus on what really matters.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Smart technology",
    description:
      "We use modern technologies to create reliable, scalable and effective solutions.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Meaningful results",
    description:
      "Our goal is to build digital products that make a real difference to your business.",
    icon: Target,
  },
];

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              <span className={styles.dot} />
              WHO WE ARE
            </span>

            <h2>
              Technology
              <br />
              with <span>purpose.</span>
            </h2>
          </div>

          <div className={styles.intro}>
            <p>
              MMrand is a digital solutions company focused on
              transforming ideas into powerful digital products.
              We bring together technology, creativity and strategic
              thinking to help businesses move forward.
            </p>

            <p>
              From custom software and web development to intelligent
              digital solutions, we build technology around people,
              businesses and real-world needs.
            </p>

            <a href="/contact" className={styles.link}>
              Let&apos;s work together
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualBackground} />
          <div className={styles.visualGrid} />

          <div className={styles.visualContent}>
            <span className={styles.visualLabel}>
              IDEAS INTO REALITY
            </span>

            <div className={styles.logoWrapper}>
              <div className={styles.logoGlow} />

              <Image
                src="/images/mbrand.png"
                alt="Mbrand Digital Solutions"
                width={500}
                height={200}
                priority
                className={styles.symbol}
              />
            </div>

            <div className={styles.visualBottom}>
              <span>THINK. CREATE. DEVELOP.</span>
              <span>MBRAND DIGITAL</span>
            </div>
          </div>

          <div className={styles.visualSideText}>
            DIGITAL SOLUTIONS / EST. WITH PURPOSE
          </div>
        </div>

        <div className={styles.valuesHeader}>
          <div>
            <span className={styles.eyebrow}>
              WHAT DRIVES US
            </span>

            <h3>
              The principles behind
              <br />
              <span>everything we build.</span>
            </h3>
          </div>

          <p>
            Good technology starts with the right mindset.
            These principles guide every project we take on.
          </p>
        </div>

        <div className={styles.values}>
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                className={styles.valueCard}
                key={value.number}
              >
                <div className={styles.cardTop}>
                  <span>{value.number}</span>
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
