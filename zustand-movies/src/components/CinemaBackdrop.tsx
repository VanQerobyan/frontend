import styles from "../styles/Cinema.module.css";

export const CinemaBackdrop = () => (
    <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.glow} />
        <span className={styles.beam} />
        <span className={`${styles.filmStrip} ${styles.filmLeft}`} />
        <span className={`${styles.filmStrip} ${styles.filmRight}`} />
        <span className={styles.reel} />
    </div>
);