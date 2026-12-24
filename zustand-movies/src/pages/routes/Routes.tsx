import { createBrowserRouter } from "react-router";
import { Layout } from "../layout/Layout";
import { Movie } from "../movie/Movies";
import { EditMovie } from "../edit/EditMovie";
import { AddMovie } from "../add/AddMovie";
import { RouteError } from "../../components/RouteError";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        errorElement: <RouteError />,
        children: [
            { path: "/movies", element: <Movie /> },
            { path: "/add", element: <AddMovie /> },
            { path: "/edit/:id", element: <EditMovie /> },
        ],
    },
]);