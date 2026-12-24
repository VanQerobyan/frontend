import { useState } from "react";
import styles from "../styles/Cinema.module.css";

type Props = { src: string; title: string };

export const MoviePoster = ({ src, title }: Props) => {
    const [failed, setFailed] = useState(false);
    return (
        <div className={styles.poster}>
            {failed || !src.trim() ? (
                <span className={styles.posterError} role="status">
                    <span className={styles.posterSymbol} aria-hidden="true">▧</span>
                    Պաստառը չբեռնվեց
                </span>
            ) : (
                <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />
            )}
        </div>
    );
};