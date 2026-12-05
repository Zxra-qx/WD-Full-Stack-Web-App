/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component displays information about a movie.
 * It receives movie information as input and organizes it into a card.
 * CSS is used to maintain a consistent appearance.
 * The output is an individual movie card.
 *
 * Modifications by Nathan Foran:
 * Date: December 4, 2026
 * Added Edit and Delete buttons to support movie management.
 * The component receives the movie record and callback functions as input.
 * The buttons pass the selected movie or its ID to the parent component.
 */

import type { Movie } from "../types/movie";

interface MovieCardProps {
    movie: Movie;
    onEdit?: (movie: Movie) => void;
    onDelete?: (id: number) => void;
}

export default function MovieCard({
    movie,
    onEdit,
    onDelete,
}: MovieCardProps) {
    return (
        <div className="movie-card">
            <h2>{movie.title}</h2>
            <p>Actors: {movie.actors}</p>
            <p>Release Year: {movie.release_year}</p>

        {onEdit && (
            <button type="button" onClick={() => onEdit(movie)}>
                Edit
            </button>
        )}

        {onDelete && (
            <button type="button" onClick={() => onDelete(movie.id)}>
                Delete
            </button>
        )}
        </div>
    );
}