import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { useMovieStore } from "../../store/movieStore";
import { MoviePoster } from "../../components/MoviePoster";
import { getErrorMessage } from "../../utils/getErrorMessage";
import styles from "../../styles/Cinema.module.css";

export const Movie = () => {
    const movies = useMovieStore((store) => store.movies);
    const getMovies = useMovieStore((store) => store.getMovies);
    const deleteMovie = useMovieStore((store) => store.deleteMovie);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        getMovies()
            .catch((error: unknown) => {
                if (active) setLoadError(getErrorMessage(error, "Չհաջողվեց բեռնել ֆիլմերը։"));
            })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [getMovies]);

    const handleDelete = async (id: string) => {
        setDeleteError("");
        setDeletingId(id);
        try {
            await deleteMovie(id);
        } catch (error) {
            setDeleteError(getErrorMessage(error, "Չհաջողվեց ջնջել ֆիլմը։"));
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className={styles.panel}>
            <div className={styles.panelHeading}>
                <div><span className={styles.eyebrow}>THE COLLECTION</span><h1 className={styles.pageTitle}>Movies</h1></div>
                <NavLink to="/add" className={styles.button}><span aria-hidden="true">+</span> Add Movie</NavLink>
            </div>
            {loadError && <p role="alert" className={styles.alert}>{loadError}</p>}
            {deleteError && <p role="alert" className={styles.alert}>{deleteError}</p>}
            {loading && <p role="status" className={styles.notice}><span className={styles.spinner} aria-hidden="true" />Loading movies…</p>}
            {!loading && !loadError && movies.length === 0 && <p className={styles.notice}>Your collection is empty. Add your first movie.</p>}
            {!loading && movies.length > 0 && (
                <div className={styles.tableScroll}>
                    <table className={styles.table}>
                        <thead><tr><th>Id</th><th>Title</th><th>Year</th><th>Poster</th><th>Edit</th><th>Delete</th></tr></thead>
                        <tbody>
                            {movies.map((movie) => (
                                <tr key={movie.id}>
                                    <td><span className={styles.movieId} title={movie.id}>{movie.id}</span></td>
                                    <td className={styles.movieTitle}>{movie.title}</td>
                                    <td><span className={styles.year}>{movie.year}</span></td>
                                    <td><MoviePoster key={movie.poster} src={movie.poster} title={movie.title} /></td>
                                    <td><NavLink className={styles.editLink} to={`/edit/${encodeURIComponent(movie.id)}`}>Edit</NavLink></td>
                                    <td><button className={styles.deleteButton} disabled={deletingId !== null} onClick={() => handleDelete(movie.id)}>
                                        {deletingId === movie.id ? "Deleting…" : "Delete"}
                                    </button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
};