import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate, useParams } from "react-router";
import type { MovieForm } from "../add/AddMovie";
import { useMovieStore } from "../../store/movieStore";
import { MovieFields } from "../../components/MovieFields";
import { getErrorMessage } from "../../utils/getErrorMessage";
import styles from "../../styles/Cinema.module.css";

export const EditMovie = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const movies = useMovieStore((store) => store.movies);
    const movie = movies.find((item) => item.id === id);
    const editMovie = useMovieStore((store) => store.editMovie);
    const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<MovieForm>();

    const handleUpdate = async (updatedMovie: MovieForm) => {
        if (!id || !movie) {
            setError("root", { message: "Խմբագրվող ֆիլմը չի գտնվել։" });
            return;
        }
        try {
            await editMovie(id, updatedMovie);
            navigate("/movies");
        } catch (error) {
            setError("root", { message: getErrorMessage(error, "Չհաջողվեց թարմացնել ֆիլմը։") });
        }
    };

    useEffect(() => {
        if (movie) reset({ title: movie.title, year: movie.year, poster: movie.poster });
    }, [reset, movie]);

    if (!id || !movie) {
        return (
            <section className={`${styles.panel} ${styles.formPanel}`}>
                <span className={styles.eyebrow}>MISSING FRAME</span>
                <h1 className={styles.pageTitle}>Edit Movie</h1>
                <p role="alert" className={styles.alert}>
                    {!id ? "Ֆիլմի ID-ն բացակայում է։" : movies.length === 0
                        ? "Ֆիլմի տվյալները հասանելի չեն։ Բացիր Movies էջը՝ ցանկը բեռնելու համար։"
                        : "Այս ID-ով ֆիլմ չի գտնվել։"}
                </p>
                <NavLink className={styles.button} to="/movies">Back to movies</NavLink>
            </section>
        );
    }

    return (
        <section className={`${styles.panel} ${styles.formPanel}`}>
            <div className={styles.formHeading}>
                <span className={styles.eyebrow}>REFINE THE FRAME</span>
                <h1 className={styles.pageTitle}>Edit Movie</h1>
                <p className={styles.subtitle}>{movie.title}</p>
            </div>
            <form onSubmit={handleSubmit(handleUpdate)} noValidate>
                <MovieFields register={register} errors={errors} />
                {errors.root && <p role="alert" className={styles.alert}>{errors.root.message}</p>}
                <div className={styles.formFooter}>
                    <NavLink className={styles.backLink} to="/movies">← Back to movies</NavLink>
                    <button type="submit" className={styles.button} disabled={isSubmitting}>
                        {isSubmitting ? "Updating…" : "Update Movie"}
                    </button>
                </div>
            </form>
        </section>
    );
};