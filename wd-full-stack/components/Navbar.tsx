/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component creates the navigation bar for IMR Movies.
 * It uses predefined navigation links as input.
 * Next.js Link handles navigation between pages.
 * The component displays the company name and navigation options.
 * Users can access the movies page and login page.
 */

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <h1>IMR Movies</h1>

            <div className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/#movies">Movies</Link>
                <Link href="/login">Login</Link>
            </div>
        </nav>
    );
}