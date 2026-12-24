/**
 * How visits are measured. Two separate things:
 *
 *   Google Analytics   only after a guest says yes. public/consent.js asks, loads
 *                      and stops it, and runs only at suanzenomakase.com itself,
 *                      so a local build or a preview never asks or measures. The
 *                      id below and the one in that file must be the same.
 *
 *   O2's visit counter no cookies, only adds to the day's totals. It is on when
 *                      the build is given its site name (NEXT_PUBLIC_O2_COUNTER).
 */
export const GA_ID = "G-3G7SWR9RHW";
export const GA_COOKIE = `_ga_${GA_ID.slice(2)}`;

export const COUNTER_SITE: string | null = process.env.NEXT_PUBLIC_O2_COUNTER || null;
export const COUNTER_SRC = "https://o2-site-counter.wild-wind-8d55.workers.dev/count.js";
