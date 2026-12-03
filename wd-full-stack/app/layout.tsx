/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This file defines the shared website layout.
 * It receives the current page content as input.
 * It combines the navigation bar, page content and footer.
 * Global CSS is applied to maintain consistent styling.
 * The output is a shared layout across all website pages.
 */

import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
    title: "IMR Movies",
    description: "Internet Movies Rental Company",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}