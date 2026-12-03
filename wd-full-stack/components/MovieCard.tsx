/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component displays information about a movie.
 * It receives the title, actors and release year as input.
 * The component organizes the information into a card.
 * CSS is used to maintain a consistent appearance.
 * The output is an individual movie card.
 */

interface MovieCardProps {
    title: string;
    actors: string;
    releaseYear: number;
}

export default function MovieCard({
    title,
    actors,
    releaseYear,
}: MovieCardProps) {
    return (
        <div className="movie-card">
            <h2>{title}</h2>
            <p>Actors: {actors}</p>
            <p>Release Year: {releaseYear}</p>
        </div>
    );
}