import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { MovieForm } from "../pages/add/AddMovie";
import styles from "../styles/Cinema.module.css";

type Props = { register: UseFormRegister<MovieForm>; errors: FieldErrors<MovieForm> };

export const MovieFields = ({ register, errors }: Props) => (
    <div className={styles.fields}>
        <div className={styles.field}>
            <label htmlFor="title">Title</label>
            <input id="title" type="text" placeholder="e.g. Interstellar"
                className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "title-error" : undefined}
                {...register("title", {
                    required: "Լրացրու ֆիլմի անունը։",
                    validate: (value) => value.trim().length > 0 || "Անունը չի կարող միայն բացատներ լինել։",
                })} />
            {errors.title && <p id="title-error" role="alert" className={styles.fieldError}>{errors.title.message}</p>}
        </div>
        <div className={styles.field}>
            <label htmlFor="year">Year</label>
            <input id="year" type="number" placeholder="e.g. 2014"
                className={`${styles.input} ${errors.year ? styles.inputError : ""}`}
                aria-invalid={Boolean(errors.year)}
                aria-describedby={errors.year ? "year-error" : undefined}
                {...register("year", {
                    valueAsNumber: true,
                    required: "Լրացրու տարեթիվը։",
                    validate: (value) => (Number.isInteger(value) && value > 0) || "Տարեթիվը պետք է լինի դրական ամբողջ թիվ։",
                })} />
            {errors.year && <p id="year-error" role="alert" className={styles.fieldError}>{errors.year.message}</p>}
        </div>
        <div className={styles.field}>
            <label htmlFor="poster">Poster</label>
            <input id="poster" type="text" placeholder="/images/interstellar.jpg"
                className={`${styles.input} ${errors.poster ? styles.inputError : ""}`}
                aria-invalid={Boolean(errors.poster)}
                aria-describedby={errors.poster ? "poster-error" : "poster-hint"}
                {...register("poster", {
                    required: "Լրացրու պաստառի ուղին։",
                    validate: (value) => value.trim().length > 0 || "Պաստառի ուղին չի կարող միայն բացատներ լինել։",
                })} />
            <p id="poster-hint" className={styles.hint}>An image URL or a path inside public.</p>
            {errors.poster && <p id="poster-error" role="alert" className={styles.fieldError}>{errors.poster.message}</p>}
        </div>
    </div>
);