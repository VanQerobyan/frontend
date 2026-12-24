import { useForm } from "react-hook-form";
import { AuthorValidator, GenreValidator, TitleValidator, YearValidator } from "../../validator/Validator";
import { useAddAuthorMutation, useAddBookMutation, useGetAuthorsQuery } from "../../services/libraryApi";


export const AddBook = () => {

    const [addBook ] = useAddBookMutation();
    const [addAuthor] = useAddAuthorMutation();
    const {data: authorData} = useGetAuthorsQuery();
    const {register, handleSubmit, formState:{errors}} = useForm();


    const handleAdd = async (data) => {

        try{
            const authorName = data.author;

            const existingAuthor = authorData.find(author => author.name === authorName);

            if (existingAuthor) {
                const authorId = existingAuthor.id;
                await addBook({...data, authorId: authorId});
            } else {
                const newAuthor = await addAuthor({name: authorName});
                const authorId = newAuthor.data.id;
                await addBook({...data, authorId: authorId});
            }
            
        } catch(error) {
            
        }
    }
    return <>

    <form onSubmit={handleSubmit(handleAdd)}> 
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

        <button type="submit">Add</button>

        </form>
    </>
}
