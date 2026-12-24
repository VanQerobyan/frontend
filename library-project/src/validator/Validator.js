export const TitleValidator = {
    required: "Please enter the book title"
}

export const YearValidator = {
    required: "Please enter the publication year",
    valueAs: (str) => Number(str)
}

export const AuthorValidator = {
    required: "Please select an author"
}

export const GenreValidator = {
    required: "Please enter the book genre"
}
