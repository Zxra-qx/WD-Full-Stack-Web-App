"use client";

/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component retrieves movies from Supabase.
 * It uses the movies database table as input.
 * React hooks manage the movie data and loading state.
 * Each movie is processed and passed to MovieCard.
 * The output is a collection of movies from the database.
 */

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import MovieCard from "./MovieCard";

// Define the database structure
interface Movie {
    id: number;
    title: string;
    actors: string;
    release_year: number;
}

export default function MovieList() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Retrieve movies from Supabase
    useEffect(() => {
        async function fetchMovies() {
            const { data, error } = await supabase
                .from("movies")
                .select("*")
                .order("id");

            if (error) {
                setError(error.message);
            } else {
                setMovies(data ?? []);
            }

            setLoading(false);
        }

        fetchMovies();
    }, []);

    // Display loading and error messages
    if (loading) {
        return <p>Loading movies...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    // Display a message if no movies exist
    if (movies.length === 0) {
        return <p>No movies found.</p>;
    }

    // Display the movie collection
    return (
        <section id="movies" className="movie-list">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    title={movie.title}
                    actors={movie.actors}
                    releaseYear={movie.release_year}
                />
            ))}
        </section>
    );
}