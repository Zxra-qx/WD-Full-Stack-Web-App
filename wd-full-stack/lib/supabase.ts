/*
 * Author: Zara Qadri
 * Date: December 3, 2026
 * This file connects the application to Supabase.
 * It receives the project URL and publishable key as input.
 * The createClient function establishes the database client.
 * The client is exported for use throughout the application.
 * Other components can use this client to retrieve movie data.
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
