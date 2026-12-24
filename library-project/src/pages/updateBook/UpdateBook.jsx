import { useParams } from "react-router-dom"
import { useGetBookByIdQuery } from "../../services/libraryApi";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { AuthorValidator, GenreValidator, TitleValidator, YearValidator } from "../../validator/Validator";

export const UpdateBook = () => {

    const { id } = useParams();
    const {isLoading: bookLoading, data: bookData, error: bookError} = useGetBookByIdQuery(id);
    const {register, handleSubmit, formState:{errors}, reset} = useForm();
    useEffect(() => {
        if (bookData) {
            reset(bookData);
        }
    }, [bookData, reset])
    if (bookLoading) return <p>BookLoading...</p>
    if(bookError) return <p>BookError</p>
    

    return <>
    

        <form> 
                {errors.title && <p>{errors.title.message}</p>}
                <label htmlFor="title">Title</label>
                <input
                id="title"
                type="text"
                placeholder="The Hobbit"
                {...register("title", TitleValidator)}
                >
                </input>
        
                {errors.author && <p>{errors.author.message}</p>}
                <label htmlFor="author">Author</label>
                <input
                id="author"
                type="text"
                placeholder="J. R. R. Tolkien"
                {...register("author", AuthorValidator)}
                >
                </input>
        
                {errors.year && <p>{errors.year.message}</p>}
               <label htmlFor="year">Year</label>
                <input
                id="year"
                type="number"
                placeholder="1937"
                {...register("year", YearValidator)}
                >
                </input>
        
                {errors.genre && <p>{errors.genre.message}</p>}
                <label htmlFor="genre">Genre</label>
                <input
                id="genre"
                type="text"
                placeholder="fantasy"
                {...register("genre", GenreValidator)}
                >
                </input>
        
                <button type="submit">Update</button>
        
                </form>
    </>
}