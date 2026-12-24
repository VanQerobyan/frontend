import { useParams } from "react-router-dom"
import { useGetAuthorsQuery, useGetBookByIdQuery } from "../../services/libraryApi";

export const GetBookById = () => {

    const { id } = useParams();

    const {isLoading, data, error} = useGetBookByIdQuery(id);
    const {isLoading: authorLoadaing, data: authorData, error: authorError } = useGetAuthorsQuery();

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error</p>
    
    if (authorLoadaing) return <p>AuthorLoading...</p>
    if (authorError) return <p>AuthorError...</p>
    
    const author = authorData.find(author => author.id === data.authorId)
    return data && <>
        <div>
            <div>{data.title}</div>
            <div>{data.year}</div>
            <div>{data.genre}</div>
            <div>{author ? author.name : 'No author'}</div>
        </div>
    </>
}