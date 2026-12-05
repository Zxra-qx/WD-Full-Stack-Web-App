"use client";

/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This component creates the navigation bar for IMR Movies.
 * It provides navigation to the home and movies sections.
 * Supabase Authentication determines whether a user is logged in.
 * Logged-out users see a Login link.
 * Logged-in users can securely log out of the application.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Navbar() {
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        async function checkUser() {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            setLoggedIn(!!user);
        }

        checkUser();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setLoggedIn(!!session?.user);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    async function handleLogout() {
        await supabase.auth.signOut({ scope: "local" });
        setLoggedIn(false);
    }

    return (
        <nav className="navbar">
            <h1>IMR Movies</h1>

            <div className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/#movies">Movies</Link>

                {loggedIn ? (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="text-[#172554] font-bold text-base bg-transparent border-none cursor-pointer hover:underline"
                    >
                        Logout
                    </button>
                ) : (
                    <Link href="/login">Login</Link>
                )}
            </div>
        </nav>
    );
}