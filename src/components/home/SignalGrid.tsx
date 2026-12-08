
import styles from "./SignalGrid.module.scss";

export default function SignalGrid() {
  return (
    <div className={styles.signalGrid} aria-hidden="true">

      <div className={styles.gridLines} />

      <div className={styles.horizontalSignals}>
        {Array.from({ length: 11 }).map((_, i) => (
          <div
            key={`h-${i}`}
            className={styles.horizontalTrack}
            style={{
              top: `${i * 70}px`,
            }}
          >
            <span
              className={styles.horizontalTrail}
              style={{
                animationDelay: `${i * -0.83}s`,
              }}
            />
          </div>
        ))}
      </div>

      <div className={styles.verticalSignals}>
        {Array.from({ length: 19 }).map((_, i) => (
          <div
            key={`v-${i}`}
            className={styles.verticalTrack}
            style={{
              left: `${i * 70}px`,
            }}
          >
            <span
              className={styles.verticalTrail}
              style={{
                animationDelay: `${i * -1.17}s`,
              }}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
