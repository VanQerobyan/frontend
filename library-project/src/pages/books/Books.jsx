import { NavLink } from "react-router-dom";
import { useGetAuthorsQuery, useGetBooksQuery } from "../../services/libraryApi"

export const Books = () => {

    const {isLoading: bookIsLoading, data: bookData, error: bookError } = useGetBooksQuery();
    const {isLoading: authorIsLoading, data: authorData, error: authorError } = useGetAuthorsQuery();

    if (bookIsLoading) return <p>Isloading...</p>
    if (bookError) return <p>Error</p>

    return  bookData && <>
        <h1>Books</h1>


        <table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>year</th>
                    <th>genre</th>
                    <th>available</th>
                </tr>
            </thead>

            <tbody>
                {
                    bookData.map(book => 
                        <tr key={book.id}>
                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{authorData.find(author => author.id === book.authorId)?.name}</td>
                            <td>{book.year}</td>
                            <td>{book.genre}</td>
                            <td>{book.available ? 'Available' : 'Not Available'}</td>
                            <NavLink to={`/${book.id}/edit`}>Edit</NavLink>
                        </tr>
                    )
                }
            </tbody>
        </table>
    </>
}
