"use client";

/*
 * Author: Nathan Foran
 * Date: December 4, 2026
 * This component provides a form for adding and editing movies.
 * It receives an optional movie record and a submission callback as input.
 * The form validates the movie title, actors, and release year.
 * Valid information is passed to the parent component for database processing.
 * Validation errors are displayed to the user when input is invalid.
 */

import { useState } from "react";
import type { Movie, MovieInput } from "../types/movie";

interface MovieFormProps {
    movie?: Movie;
    onSubmit: (movie: MovieInput) => void;
    onCancel: () => void;
}

export default function MovieForm({
    movie,
    onSubmit,
    onCancel,
}: MovieFormProps) {
    const [title, setTitle] = useState(movie?.title ?? "");
    const [actors, setActors] = useState(movie?.actors ?? "");
    const [releaseYear, setReleaseYear] = useState(
        movie ? movie.release_year.toString() : ""
    );
    const [error, setError] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const year = Number(releaseYear);
        const currentYear = new Date().getFullYear();

        if (!title.trim() || !actors.trim() || !releaseYear.trim()) {
            setError("Please fill in all fields.");
            return;
        }

        if (!Number.isInteger(year) || year < 1800 || year > currentYear) {
            setError(`Please enter a valid release year (1800–${currentYear}).`);
            return;
        }

        setError("");

        onSubmit({
            title: title.trim(),
            actors: actors.trim(),
            release_year: year,
        });
    }

    return (
        <form className="movie-form" onSubmit={handleSubmit}>
            <h2>{movie ? "Edit Movie" : "Add Movie"}</h2>

            <div>
                <label htmlFor="title">Movie Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="actors">Actors</label>
                <input
                    id="actors"
                    type="text"
                    value={actors}
                    onChange={(event) => setActors(event.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="releaseYear">Release Year</label>
                <input
                   id="releaseYear"
                   type="number"
                   min={1800}
                   max={new Date().getFullYear()}
                   step={1}
                   value={releaseYear}
                   onChange={(event) => setReleaseYear(event.target.value)}
                   required
                />
            </div>

            {error && <p role="alert">{error}</p>}

            <button type="submit">
                {movie ? "Save Changes" : "Add Movie"}
            </button>

            <button type="button" onClick={onCancel}>
                Cancel
            </button>
        </form>
    );
}