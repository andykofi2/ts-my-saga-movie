import { createSlice, PayloadAction } from '@reduxjs/toolkit';


export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

interface MovieState {
    movies: Movie[];
    selectedMovie: Movie | null;
    loading: boolean;
    error: string | null
}

const initialState: MovieState = {
    movies: [],
    selectedMovie: null,
    loading: false,
    error: null,
};

const MovieSlice = createSlice( {
    name: 'movies',
    initialState,
    reducers: {
        fetchMoviesRequest: (state, action: PayloadAction<string>) => {
            state.loading = true;
            state.error = null;
        },
        fetchMoviesSuccess: (state, action: PayloadAction<Movie[]>) => {
            state.loading = false;
            state.movies = action.payload
        }

    }
})