import { isRouteErrorResponse, NavLink, useRouteError } from "react-router";
import { CinemaBackdrop } from "./CinemaBackdrop";
import styles from "../styles/Cinema.module.css";

export const RouteError = () => {
    const error = useRouteError();
    const notFound = isRouteErrorResponse(error) && error.status === 404;

    return (
        <div className={styles.app}>
            <CinemaBackdrop />
            <main className={`${styles.page} ${styles.errorPage}`}>
                <section className={`${styles.panel} ${styles.errorPanel}`}>
                    <span className={styles.eyebrow}>CINEMA / {notFound ? "404" : "ERROR"}</span>
                    <h1 className={styles.pageTitle}>{notFound ? "Scene not found" : "Something went wrong"}</h1>
                    <p role="alert" className={styles.alert}>
                        {notFound ? "Այս հասցեով էջ չի գտնվել։" : "Էջի աշխատանքի ընթացքում սխալ է առաջացել։"}
                    </p>
                    <NavLink className={styles.button} to="/movies">Back to movies</NavLink>
                </section>
            </main>
        </div>
    );
};