import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router";
import { useMovieStore, type Movie } from "../../store/movieStore";
import { MovieFields } from "../../components/MovieFields";
import { getErrorMessage } from "../../utils/getErrorMessage";
import styles from "../../styles/Cinema.module.css";

export type MovieForm = Omit<Movie, "id">;

export const AddMovie = () => {
    const navigate = useNavigate();
    const addMovie = useMovieStore((store) => store.addMovie);
    const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<MovieForm>();

    const handleAdd = async (newMovie: MovieForm) => {
        try {
            await addMovie(newMovie);
            navigate("/movies");
        } catch (error) {
            setError("root", { message: getErrorMessage(error, "Չհաջողվեց ավելացնել ֆիլմը։") });
        }
    };

    return (
        <section className={`${styles.panel} ${styles.formPanel}`}>
            <div className={styles.formHeading}>
                <span className={styles.eyebrow}>A NEW FRAME</span>
                <h1 className={styles.pageTitle}>Add Movie</h1>
                <p className={styles.subtitle}>Give another story a place in your collection.</p>
            </div>
            <form onSubmit={handleSubmit(handleAdd)} noValidate>
                <MovieFields register={register} errors={errors} />
                {errors.root && <p role="alert" className={styles.alert}>{errors.root.message}</p>}
                <div className={styles.formFooter}>
                    <NavLink className={styles.backLink} to="/movies">← Back to movies</NavLink>
                    <button type="submit" className={styles.button} disabled={isSubmitting}>
                        {isSubmitting ? "Adding…" : "Add Movie"}
                    </button>
                </div>
            </form>
        </section>
    );
};