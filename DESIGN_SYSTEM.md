# Redki Design System & UI Direction

## 1. Visual Direction Summary
* **Trust is Emerald, Brand is Red:** Redki's brand identity uses Signal Red (#E50914) to establish presence, but the functional UI relies on Verification Emerald (#00D68F) to communicate safety, verified status, and clear progression. Red in the UI strictly denotes danger, failure, or fraud.
* **Forensic & Official (Not E-commerce):** The design avoids lifestyle fluff, shopping carts, or catalog grids. It leans into a forensic, banking-like precision using dense data displays, timelines, and verifiable certificates.
* **Two-Faced UI Architecture:** Public-facing pages (Landing, Certificate, Request Verification) are light-themed, mobile-first, and buyer-friendly to maximize accessibility and trust. Admin and Partner pages are dark-themed, data-dense, and built for operational speed.
* **Signature Trust Ring:** The hero of the verification is a 270-degree ring gauge representing the Trust Score (0-100), visually proving the device's condition at a glance, always backed by a diagnostic checklist.
* **Typographic Authority:** Combines the bold, modern geometry of Plus Jakarta Sans for scores and headings, the crisp legibility of Inter for dense UI data, and IBM Plex Mono for technical identifiers (IMEIs, Case IDs) to enforce a sense of precision.

## 2. Design System Tokens

**Colors**
*   **Brand:**
    *   Redki Signal Red: `#FF0000` (Logo, public accents, certificate seal, charts, prominent accents)
*   **Product Trust Layer (Semantic):**
    *   Verification Emerald (Verified/Passed/Primary Action): `#00D68F`
    *   Emerald Hover: `#00B876`
    *   Pending/Review: `#F59E0B`
    *   Processing/Technical: `#3B82F6`
    *   Flagged/Rejected/Failed (Danger): `#FF0000`
    *   Neutral/Expired/Muted: `#94A3B8`
*   **Dark Theme (Admin/Partner):**
    *   Main Background: `#0F0F0F` (Pure Dark/Black)
    *   Elevated Surface/Sidebar: `#151515`
    *   Card Surface: `#1A1A1A`
    *   Border Dark: `#2A2A2A`
*   **Light Theme (Public/Certificates):**
    *   Main Background: `#F8FAFC`
    *   Subtle Section: `#EEF2F7`
    *   Text Primary: `#0A0F1E`
    *   Text Muted: `#64748B`

**Typography**
*   **Headlines & Trust Scores:** Plus Jakarta Sans (Bold/ExtraBold) - Tracking: tight (-0.02em)
*   **UI & Body:** Inter (Regular/Medium/SemiBold) - Tracking: normal
*   **Technical Data (IMEI, IDs):** IBM Plex Mono (Medium) - Tracking: loose (0.05em)

**Spacing & Layout**
*   Based on an 8px grid (8, 16, 24, 32, 48, 64).
*   Public mobile padding: 16px edges.
*   Admin desktop padding: 24px or 32px edges.

**Borders & Shadows**
*   **Radius:** 8px (sm) for small inputs/buttons, 12px (md) for cards, 9999px (full) for badges and pills.
*   **Shadows (Light Mode):** Subtle, crisp drop shadows (e.g., `0 4px 6px -1px rgba(10, 15, 30, 0.05)`).
*   **Shadows (Dark Mode):** Very subtle inner borders or zero shadow, relying on surface lightness elevation.

## 3. Component Library Specification

*   **Status Badges:** Pill-shaped (`rounded-full`). Solid background with 10-15% opacity of the semantic color, text in the bold semantic color. (e.g., Emerald bg-opacity-10, Emerald text for VERIFIED).
*   **Trust Score Ring:** A 270-degree SVG stroke circle. Color maps to score: 80-100 (Emerald), 50-79 (Amber), 0-49 (Red). The center features the number in Plus Jakarta Sans.
*   **Masked IMEI Display:** Uses IBM Plex Mono. Format: `3512 45** **** 890`. Includes a small "copy" icon button beside it.
*   **Evidence Upload Cards:** Dashed border container (`border-dashed border-2`), muted icon in center, turns into a thumbnail grid upon upload.
*   **Diagnostic Checklist:** A vertical list. Each row has an icon (check, cross, or spinner), the test name (e.g., "Battery Health"), and the technical output (e.g., "89% Capacity").
*   **Verification Timeline:** Vertical line with dots (`border-l-2`). Connected dots show progression from Submission -> Checks -> Review -> Certified.
*   **Redki Seal:** A circular vector graphic resembling a wax seal or official stamp, strictly using Redki Signal Red.
*   **QR Code Block:** Clean, rounded square with the QR code, surrounded by a subtle border and the text "Scan to verify authenticity".

## 4. Page-by-Page Layout Guidance

**1. Public Landing Page (Light Mode)**
*   **Hero:** Clean, white background. Headline centered in Plus Jakarta Sans. Large IMEI input field right in the hero with a Verification Emerald "Check" button.
*   **Social Proof:** A strip of partner logos (phone shops in Kenya) to build trust.
*   **Features:** 3-column grid explaining the process (Submit -> Diagnose -> Verify).
*   **Visual:** A floating, tilted mockup of the Redki Certificate with the Trust Score Ring prominent.

**2. Public Verification Request (Light Mode)**
*   **Layout:** Mobile-first, single-column step-by-step form.
*   **Header:** Sticky progress bar at the top (Emerald).
*   **Content:** Large, touch-friendly inputs. Dedicated large hit areas for evidence (camera uploads).
*   **Footer:** Sticky bottom bar with full-width primary CTA button.

**3. Admin Verification Queue (Dark Mode)**
*   **Layout:** Full viewport height. Left sidebar (`#151515`), main content area (`#0F0F0F`).
*   **Top Bar:** Global search for IMEI or Case ID.
*   **Content:** A dense data table. Columns: ID (Mono), Model, IMEI (Masked Mono), Status (Badge), Time. Rows hover state slightly lighter (`#1A1A1A`).

**4. Admin Case Detail Page (Dark Mode)**
*   **Layout:** 2-column or 3-column forensic view.
*   **Left/Center:** Device details, Evidence image grid (expandable), and the dense Diagnostic Checklist.
*   **Right Panel (Sticky):** The Trust Score Ring, current status, and primary operational actions (Issue Cert - Emerald, Flag - Red, Pending - Amber).

**5. Public Certificate Page (Light Mode)**
*   **Layout:** Designed to look like a digital document/receipt. Max-width 600px centered on screen.
*   **Header:** Redki Logo, big Redki Seal (Red), and the Trust Score Ring.
*   **Body:** Grid of checked attributes. Use subtle borders (`#EEF2F7`) to separate data rows.
*   **Footer:** QR code for sharing and a full-width "Share via WhatsApp" button (WhatsApp green, but balanced).

**6. Partner Shop Assisted Verification (Dark Mode)**
*   **Layout:** Simplified dashboard for shop floor staff.
*   **Hero Section:** Quick IMEI scanner input and "Start New Verification" CTA.
*   **Stats:** 3 cards showing "Today's Scans", "Avg Score", "Turnaround".
*   **Active List:** A simplified queue showing only their shop's pending cases.

**7. Redki Core Dashboard (Dark Mode)**
*   **Layout:** High-level analytics layout.
*   **Top:** Big numbers (Total Verified, Active Shops).
*   **Body:** Charts (recharts) showing verification volume over time, and a Trust Score distribution histogram. Map of Kenya highlighting activity hotspots.

## 5. Implementation Notes (Vite + React + Tailwind)

*   **Setup:** Use standard Tailwind configuration. Extend the `colors` object in `vite.config.ts` or `index.css` (Tailwind v4) to include the exact hex codes provided.
*   **Fonts:** Import Plus Jakarta Sans, Inter, and IBM Plex Mono via Google Fonts in `index.css`. Map them in Tailwind to `font-display`, `font-sans`, and `font-mono`.
*   **Dark Mode:** Use Tailwind's `dark:` variant extensively for the Admin and Partner routes. Control this via a layout wrapper or route-based context.
*   **Components:** Create highly reusable functional components for `StatusBadge`, `TrustRing`, and `IMEIDisplay` early on to ensure consistency across the disparate light/dark pages.
*   **Icons:** Use `lucide-react` for all UI iconography. Ensure stroke widths are consistent (typically `1.5` or `2`).

## 6. Image-Generation Prompts

1.  **Landing Page:** "UI design of a modern trust and verification landing page, light mode, clean white background. Large bold typography reading 'Know exactly what you’re buying'. A prominent search bar for IMEI numbers. A floating digital certificate with an emerald green score ring. Professional, precise, African tech startup style, minimal."
2.  **Verification Form:** "Mobile UI design for a smartphone verification app. Step-by-step form, light mode. Showing upload boxes for phone photos and receipts. Large emerald green sticky 'Continue' button at the bottom. Clean, trust-inspiring, modern."
3.  **Admin Queue:** "Desktop UI design of a dark mode administrative dashboard for reviewing smartphone verification cases. Pure black and charcoal background. A dense data table with columns for device model, masked IMEI, and colorful pill-shaped status badges. High contrast, operational, serious, featuring vibrant red accents."
4.  **Case Detail:** "Desktop UI design of a forensic tech review dashboard, dark mode. A sticky right panel featuring a 270-degree emerald green circular gauge showing a score of 92. The main area contains technical device diagnostics and a grid of evidence photos. Complex, data-dense, technical."
5.  **Certificate:** "Mobile UI design of a digital smartphone authenticity certificate. Pure white background, looks like an official financial document. Features a bright red vector wax seal, an emerald green trust score gauge, and a QR code. Clean, shareable, printable."

## 7. Risks to Avoid

*   **Overusing Red:** Do not use the brand red for primary CTAs like "Submit" or "Next". This will create cognitive dissonance where users feel they are making a destructive action. Reserve red strictly for errors and the brand logo/seal.
*   **E-commerce Clichés:** Avoid rounded, bouncy UI elements, gradient buttons, or "shopping" iconography. The UI must feel like infrastructure, not a store.
*   **Poor Contrast in Dark Mode:** When using the `#0F0F0F` and `#151515` backgrounds, ensure muted text (`#AAAAAA`) is legible. Boost text lightness if necessary to maintain accessibility.
*   **Unexplained Scores:** Never render the Trust Score ring without contextual text nearby (e.g., "Based on 14 passed checks"). A standalone number lacks authority.
*   **Cluttered Mobile Views:** The public request form will handle complex uploads (photos, screenshots). Keep the mobile layout strictly single-column and generous with vertical spacing to prevent accidental taps.
