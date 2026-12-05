"use client";

/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component retrieves and displays movies from Supabase.
 * It checks the authenticated user's profile to determine whether they are an admin.
 * Regular users and logged-out visitors can view movies.
 * Admin users can add, edit, and delete movie records.
 * Supabase processes and stores all database changes.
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

    const [isAdmin, setIsAdmin] = useState(false);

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

    // Check whether the logged-in user is an admin
    const checkAdminRole = useCallback(async () => {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        // No logged-in user
        if (!user) {
            setIsAdmin(false);
            return;
        }

        const { data, error } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .single();

        if (error) {
            console.error("Could not retrieve user role:", error.message);
            setIsAdmin(false);
            return;
        }

        setIsAdmin(data.role === "admin");
    }, []);

    useEffect(() => {
        fetchMovies();
        checkAdminRole();

        // Update permissions when login/logout occurs
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(() => {
            checkAdminRole();
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [fetchMovies, checkAdminRole]);

    // Open the form to add a movie
    function handleAdd() {
        if (!isAdmin) return;

        setEditingMovie(null);
        setError("");
        setSuccess("");
        setIsFormOpen(true);
    }

    // Open the form to edit a movie
    function handleEdit(movie: Movie) {
        if (!isAdmin) return;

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
        if (!isAdmin) {
            setError("You are not authorized to modify movies.");
            return;
        }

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
        if (!isAdmin) {
            setError("You are not authorized to delete movies.");
            return;
        }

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

    // Display loading message
    if (loading) {
        return <p>Loading movies...</p>;
    }

    return (
        <section>
            {/* Only admins see Add Movie */}
            {isAdmin && (
                <div className="movie-management">
                    <button type="button" onClick={handleAdd}>
                        Add Movie
                    </button>
                </div>
            )}

            {error && <p role="alert">Error: {error}</p>}
            {success && <p role="status">{success}</p>}

            {isAdmin && isFormOpen && (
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
                            onEdit={isAdmin ? handleEdit : undefined}
                            onDelete={isAdmin ? handleDelete : undefined}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}