import { createBrowserRouter } from "react-router-dom";
import { Books } from "../pages/books/Books";
import { Home } from "../pages/home/Home.jsx";
import { AddBook } from "../pages/addBook/AddBook";
import { GetBookById } from "../pages/bookId/BookId.jsx";
import { UpdateBook } from "../pages/updateBook/UpdateBook.jsx";


export const router = createBrowserRouter([
    { 
        path: '/', 
        element: <Home/>,
     },
    { path: '/books', element: <Books/>},
    { path: '/add', element: <AddBook/>},
    { path: "/books/:id", element: <GetBookById/>},
    { path: "/books/:id/edit", element: <UpdateBook/>}
])
