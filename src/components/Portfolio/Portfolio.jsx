
import Image from "next/image";
import styles from "./Portfolio.module.scss";

const projects = [
  {
    number: "01",
    name: "BMG Gulvservice",
    category: "Business Website",
    logo: "/images/portfolio/bmg.png",
  },
  {
    number: "02",
    name: "2Montenegro",
    category: "Travel & Tourism",
    logo: "/images/portfolio/2montenegro.png",
  },
  {
    number: "03",
    name: "Sokogym",
    category: "Fitness & Wellness",
    logo: "/images/portfolio/sokogym.png",
  },
  {
    number: "04",
    name: "Opština Berane",
    category: "Public Sector",
    logo: "/images/portfolio/opstinaberane.png",
  },
  {
    number: "05",
    name: "Hotel Berane",
    category: "Hospitality",
    logo: "/images/portfolio/hotelberane.png",
  },
  {
    number: "06",
    name: "Muvela",
    category: "Digital Project",
    logo: "/images/portfolio/muvela.png",
  },
  {
    number: "07",
    name: "Zato s volim Berane",
    category: "Community Project",
    logo: "/images/portfolio/zatostovolimberane.png",
  },
  {
    number: "08",
    name: "MamaFit Conference",
    category: "Events & Conferences",
    logo: "/images/portfolio/mamafitconference.png",
  },
];

export default function Portfolio() {
  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.container}>

        <div className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              <span className={styles.dot} />
              SELECTED PROJECTS
            </span>

            <h2>
              Work that
              <br />
              <span>speaks for itself.</span>
            </h2>
          </div>

          <div className={styles.intro}>
            <p>
              Every collaboration is an opportunity to create
              something meaningful. We combine technology,
              creativity and strategic thinking to bring ideas
              to life.
            </p>

            <a href="#contact" className={styles.introLink}>
              Have a project in mind?
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className={styles.projects}>
          {projects.map((project) => (
            <article
              className={styles.project}
              key={project.number}
            >
              <div className={styles.projectVisual}>
                <div className={styles.visualTop}>
                  <span>MBRAND / PROJECTS</span>
                  <span>{project.number}</span>
                </div>

                <div className={styles.logoArea}>
                  <div className={styles.logoGlow} />

                  <Image
                    src={project.logo}
                    alt={`${project.name} logo`}
                    width={320}
                    height={180}
                    className={styles.logo}
                  />
                </div>

                <div className={styles.visualBottom}>
                  <span>SELECTED WORK</span>
                  <span>MMRAND DIGITAL</span>
                </div>

                <span className={styles.largeNumber}>
                  {project.number}
                </span>
              </div>

              <div className={styles.projectInfo}>
                <div className={styles.projectDetails}>
                  <span className={styles.category}>
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>
                </div>

                <span className={styles.projectArrow}>
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomLine} />

          <p>
            GOOD IDEAS DESERVE <span>GREAT EXECUTION.</span>
          </p>

          <div className={styles.bottomLine} />
        </div>

      </div>
    </section>
  );
}
