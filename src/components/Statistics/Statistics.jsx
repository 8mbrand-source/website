
import {
  Lightbulb,
  Palette,
  Code2,
  Rocket,
} from "lucide-react";

import styles from "./Statistics.module.scss";

const items = [
  {
    number: "01",
    title: "Strategy",
    description: "Understanding ideas and defining the right direction.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Design",
    description: "Creating intuitive and memorable digital experiences.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Development",
    description: "Building powerful and scalable software solutions.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & support",
    description: "Delivering, improving and supporting every solution.",
    icon: Rocket,
  },
];

export default function Statistics() {
  return (
    <section className={styles.statistics} aria-label="Our approach">
      <div className={styles.container}>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div className={styles.item} key={item.number}>
              <div className={styles.icon}>
                <Icon size={21} strokeWidth={1.6} />
              </div>

              <div className={styles.content}>
                <span className={styles.number}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
