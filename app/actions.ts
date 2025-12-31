"use server";

import { sql } from "@vercel/postgres";
import { nanoid } from "nanoid";

export async function checkAvailability(slug: string) {
  if (!slug || slug.length < 3) return false;
  try {
    const { rows } =
      await sql`SELECT short_code FROM urls WHERE short_code = ${slug}`;
    return rows.length === 0;
  } catch (error) {
    console.error("Error checking availability:", error);
    return false;
  }
}

export async function createShortUrl(originalUrl: string, customSlug?: string) {
  let shortCode = customSlug?.trim();

  // Validate URL (basic)
  if (!originalUrl) return { error: "URL is required" };
  try {
    new URL(originalUrl);
  } catch {
    return { error: "Invalid URL format" };
  }

  if (shortCode) {
    const available = await checkAvailability(shortCode);
    if (!available) {
      return { error: "Custom short URL is already taken" };
    }
  } else {
    shortCode = nanoid(6);
    // Ensure uniqueness (simple retry logic could be added, but nanoid collision is rare)
  }

  try {
    await sql`
      INSERT INTO urls (original_url, short_code)
      VALUES (${originalUrl}, ${shortCode})
    `;
    return { shortCode };
  } catch (error) {
    console.error("Error creating short URL:", error);
    return { error: "Failed to create short URL" };
  }
}

export async function getOriginalUrl(shortCode: string) {
  try {
    const { rows } =
      await sql`SELECT original_url FROM urls WHERE short_code = ${shortCode}`;
    if (rows.length > 0) {
      return rows[0].original_url;
    }
    return null;
  } catch (error) {
    console.error("Error fetching URL:", error);
    return null;
  }
}
