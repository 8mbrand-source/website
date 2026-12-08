
import {
  Code2,
  Globe2,
  Smartphone,
  Palette,
  BrainCircuit,
  Cloud,
  ArrowUpRight,
} from "lucide-react";

import styles from "./Services.module.scss";

const services = [
  {
    number: "01",
    title: "Custom Software",
    description:
      "Powerful software solutions designed around your business needs, workflows and long-term goals.",
    icon: Code2,
    visual: "software",
    label: "ENGINEERED FOR YOU",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Modern, high-performance websites and web applications that turn ideas into digital experiences.",
    icon: Globe2,
    visual: "web",
    label: "BUILT FOR THE WEB",
  },
  {
    number: "03",
    title: "Mobile Applications",
    description:
      "Intuitive mobile applications that connect your business with customers wherever they are.",
    icon: Smartphone,
    visual: "mobile",
    label: "MOBILE FIRST",
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "Thoughtful interfaces and user experiences that make complex digital products feel effortless.",
    icon: Palette,
    visual: "design",
    label: "DESIGNED WITH PURPOSE",
  },
  {
    number: "05",
    title: "AI & Automation",
    description:
      "Smarter business processes through intelligent automation and practical AI-powered solutions.",
    icon: BrainCircuit,
    visual: "ai",
    label: "INTELLIGENCE IN ACTION",
  },
  {
    number: "06",
    title: "Cloud Solutions",
    description:
      "Secure, scalable cloud infrastructure that keeps your digital products ready for growth.",
    icon: Cloud,
    visual: "cloud",
    label: "READY TO SCALE",
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              <span className={styles.dot} />
              WHAT WE DO
            </span>

            <h2>
              Technology that
              <br />
              <span>moves you forward.</span>
            </h2>
          </div>

          <div className={styles.intro}>
            <p>
              From the first idea to the final product, we combine
              technology, creativity and expertise to build digital
              solutions that make a difference.
            </p>

            <a href="#contact" className={styles.exploreLink}>
              Discuss your project
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className={styles.grid}>
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className={styles.card} key={service.number}>
                <div className={styles.cardTop}>
                  <span className={styles.number}>
                    {service.number}
                  </span>

                  <div className={styles.cardIcon}>
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                </div>

                <div
                  className={`${styles.visual} ${styles[service.visual]}`}
                  aria-hidden="true"
                >
                  <div className={styles.visualOrb} />
                  <div className={styles.visualLine} />
                  <div className={styles.visualInner}>
                    <Icon size={54} strokeWidth={1} />
                  </div>
                  <span className={styles.visualLabel}>
                    {service.label}
                  </span>
                </div>

                <div className={styles.cardContent}>
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href="#contact"
                    className={styles.learnMore}
                    aria-label={`Discuss ${service.title}`}
                  >
                    Let's discuss
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.bottomNote}>
          <span className={styles.noteLine} />
          <p>
            ONE PARTNER. <span>ENDLESS POSSIBILITIES.</span>
          </p>
          <span className={styles.noteLine} />
        </div>
      </div>
    </section>
  );
}