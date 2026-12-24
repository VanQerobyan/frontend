import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';


export const libraryApi = createApi({
    reducerPath: "libraryApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),
    endpoints: builder => ({
        getBooks: builder.query({
            query: () => "/books"
        }),
        addBook: builder.mutation({
            query: (newBook) => ({
                url: "/books",
                method: "POST",
                body: newBook
            })
        }),
        updateBook: builder.mutation({
            query: (updatedData) => ({
                url: `books/${updatedData.id}`,
                method: "PATCH",
                body: updatedData
            })
        }),
        getBookById: builder.query({
            query: (id) => `/books/${id}`
        }),
        addAuthor: builder.mutation({
            query: (author) => ({
                url: "/authors",
                method: "POST",
                body: author
            })
        }),


        getAuthors: builder.query({
            query: () => "/authors"
        }),

    })
})

export const { useGetBooksQuery, useGetAuthorsQuery, useAddBookMutation, useAddAuthorMutation , useUpdateBookMutation, useGetBookByIdQuery} = libraryApi;
