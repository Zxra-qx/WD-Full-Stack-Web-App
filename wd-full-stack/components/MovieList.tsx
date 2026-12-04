"use client";

/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component retrieves and displays movies from Supabase.
 * It uses the movies database table as input.
 * React hooks manage the movie data and loading state.
 * Each movie is processed and passed to MovieCard.
 * The output is a collection of movies from the database.
 *
 * Modifications by Nathan Foran:
 * Date: December 4, 2026
 * Added movie creation, editing, and deletion functionality.
 * MovieForm collects and validates movie information.
 * Supabase processes the database changes.
 * The movie collection is refreshed after successful operations.
 */

import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { Movie, MovieInput } from "../types/movie";
import MovieCard from "./MovieCard";
import MovieForm from "./MovieForm";

export default function MovieList() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

    // Retrieve movies from Supabase
    const fetchMovies = useCallback(async () => {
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
    }, []);

    useEffect(() => {
        fetchMovies();
    }, [fetchMovies]);

    // Open the form to add a movie
    function handleAdd() {
        setEditingMovie(null);
        setError("");
        setSuccess("");
        setIsFormOpen(true);
    }

    // Open the form to edit a movie
    function handleEdit(movie: Movie) {
        setEditingMovie(movie);
        setError("");
        setSuccess("");
        setIsFormOpen(true);
    }

    // Close the movie form
    function handleCancel() {
        setIsFormOpen(false);
        setEditingMovie(null);
    }

    // Add or update a movie in Supabase
    async function handleSave(movieData: MovieInput) {
        setError("");
        setSuccess("");

        if (editingMovie) {
            const { error } = await supabase
                .from("movies")
                .update(movieData)
                .eq("id", editingMovie.id)
                .select()
                .single();

            if (error) {
                setError(error.message);
                return;
            }

            setSuccess("Movie updated successfully.");
        } else {
            const { error } = await supabase
                .from("movies")
                .insert(movieData)
                .select()
                .single();

            if (error) {
                setError(error.message);
                return;
            }

            setSuccess("Movie added successfully.");
        }

        setIsFormOpen(false);
        setEditingMovie(null);
        await fetchMovies();
    }

    // Delete a movie from Supabase
    async function handleDelete(id: number) {
        setError("");
        setSuccess("");

        const { error } = await supabase
            .from("movies")
            .delete()
            .eq("id", id)
            .select("id")
            .single();

        if (error) {
            setError(error.message);
            return;
        }

        setSuccess("Movie deleted successfully.");
        await fetchMovies();
    }

    // Display the loading message
    if (loading) {
        return <p>Loading movies...</p>;
    }

    // Display the movie collection and management controls
    return (
        <section>
            <div>
                <button type="button" onClick={handleAdd}>
                    Add Movie
                </button>
            </div>

            {error && <p role="alert">Error: {error}</p>}
            {success && <p role="status">{success}</p>}

            {isFormOpen && (
                <MovieForm
                    key={editingMovie?.id ?? "new"}
                    movie={editingMovie ?? undefined}
                    onSubmit={handleSave}
                    onCancel={handleCancel}
                />
            )}

            {movies.length === 0 ? (
                <p>No movies found.</p>
            ) : (
                <div id="movies" className="movie-list">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}