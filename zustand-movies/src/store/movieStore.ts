import axios from "axios";
import { create } from "zustand";
import type { MovieForm } from "../pages/add/AddMovie";

export type Movie = {
    id: string;
    title: string;
    year: number;
    poster: string;
};

export type Store = {
    movies: Movie[];
    getMovies: () => Promise<void>;
    addMovie: (data: MovieForm) => Promise<void>;
    editMovie: (id: string, data: MovieForm) => Promise<void>;
    deleteMovie: (id: string) => Promise<void>;
};

const API = "http://localhost:4000/movies";

const isMovie = (value: unknown): value is Movie => {
    if (typeof value !== "object" || value === null) return false;
    const movie = value as Partial<Movie>;
    return typeof movie.id === "string" && movie.id.trim().length > 0
        && typeof movie.title === "string"
        && typeof movie.year === "number" && Number.isFinite(movie.year)
        && typeof movie.poster === "string";
};

const checkMovie = (data: unknown): Movie => {
    if (!isMovie(data)) {
        throw new Error("Սերվերից ստացված ֆիլմի տվյալները սխալ են։");
    }
    return data;
};

export const useMovieStore = create<Store>((set) => ({
    movies: [],
    getMovies: async () => {
        const { data } = await axios.get<Movie[]>(API);
        if (!Array.isArray(data) || !data.every(isMovie)) {
            throw new Error("Սերվերից ստացված ֆիլմերի ցանկի կառուցվածքը սխալ է։");
        }
        set({ movies: data });
    },
    addMovie: async (newMovie: MovieForm) => {
        const response = await axios.post<Movie>(API, newMovie);
        const movie = checkMovie(response.data);
        set((state) => ({ movies: [...state.movies, movie] }));
    },
    editMovie: async (id: string, updatedData: MovieForm) => {
        const response = await axios.put<Movie>(`${API}/${encodeURIComponent(id)}`, updatedData);
        const updatedMovie = checkMovie(response.data);
        set((state) => ({
            movies: state.movies.map((movie) => movie.id === id ? updatedMovie : movie),
        }));
    },
    deleteMovie: async (id: string) => {
        await axios.delete(`${API}/${encodeURIComponent(id)}`);
        set((state) => ({ movies: state.movies.filter((movie) => movie.id !== id) }));
    },
}));