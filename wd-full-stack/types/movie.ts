/*
 * Author: Nathan Foran
 * Date: December 4, 2026
 * This file defines the structure of movie data used by the application.
 * The Movie interface represents a complete movie record retrieved from Supabase.
 * The MovieInput type represents the information required to add or edit a movie.
 * These definitions provide consistent typing for movie management operations.
 */

export interface Movie {
    id: number;
    title: string;
    actors: string;
    release_year: number;
}

export type MovieInput = Omit<Movie, "id">;