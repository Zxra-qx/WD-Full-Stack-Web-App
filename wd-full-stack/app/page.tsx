/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This file creates the main movie listing page.
 * It uses movie information from the MovieList component.
 * The page organizes the heading and movie collection.
 * Movie data is retrieved through the MovieList component.
 * The output is a page displaying available movies.
 */

import MovieList from "../components/MovieList";

export default function Home() {
    return (
        <main className="main-content">
            <h1>Movie Collection</h1>
            <p>Browse our collection of available movies.</p>

            <MovieList />
        </main>
    );
}