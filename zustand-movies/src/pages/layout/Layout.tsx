import { NavLink, Outlet } from "react-router";
import { CinemaBackdrop } from "../../components/CinemaBackdrop";
import styles from "../../styles/Cinema.module.css";

export const Layout = () => (
    <div className={styles.app}>
        <CinemaBackdrop />
        <header className={styles.header}>
            <NavLink to="/" className={styles.brand} aria-label="Cinema home">
                <span className={styles.brandMark} aria-hidden="true" />
                <span>CINEMA<span className={styles.brandCaption}>THE MOVIE COLLECTION</span></span>
            </NavLink>
            <nav className={styles.navigation} aria-label="Main navigation">
                <NavLink to="/" end className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ""}`}>Home</NavLink>
                <NavLink to="/movies" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ""}`}>Movies</NavLink>
                <NavLink to="/add" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navActive : ""}`}>Add Movie</NavLink>
            </nav>
        </header>
        <main className={styles.page}>
            <div className={styles.intro}>
                <span className={styles.eyebrow}>FOR THE LOVE OF FILM</span>
                <h2 className={styles.heroTitle}>Every film.<br />A different <span>universe.</span></h2>
                <p className={styles.subtitle}>Your stories, collected in one place.</p>
            </div>
            <Outlet />
        </main>
        <footer className={styles.footer}>CINEMA <span>·</span> A collection of stories.</footer>
    </div>
);