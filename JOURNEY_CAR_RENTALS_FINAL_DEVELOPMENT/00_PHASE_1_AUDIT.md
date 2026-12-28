# Phase 1 — Existing Project Audit & Brand Foundation Plan

**Workspace:** `c:\Users\Kishore\Desktop\journeycarentals-logo`  
**Original Archive (UNTOUCHED):** `JOURNEY_CAR_RENTALS_BRAND_IDENTITY/`  
**New Development Directory:** `JOURNEY_CAR_RENTALS_FINAL_DEVELOPMENT/`

---

## 1. Environment & Tooling Verification
- **Adobe Illustrator 2027 (`31.0.0`):** Installed, running, COM & ExtendScript verified (`AI_VER=31.0.0`).
- **Adobe Photoshop 2027 (`28.1.0`):** Installed, ExtendScript execution verified (`PS_OK 28.1.0`).
- **Installed Brand Fonts (Illustrator):** `CenturyGothic`, `CenturyGothic-Bold`, `AcuminConcept` (Full family incl. Wide/Cond), `SourceSansRoman` / `SourceSansItalic`, `MinionConceptRoman` / `MinionVariableConcept`, `Bahnschrift`, `SegoeUI` / `SegoeUIVariable`.
- **New Working Directory Created:**
  - `01_LOGO_IDENTITY/`
  - `02_BRAND_VISUAL_SYSTEM/`
  - `03_CORPORATE_STATIONERY/`
  - `04_MARKETING_CAMPAIGN/`
  - `05_PHOTOSHOP_MOCKUPS/`
  - `06_DIGITAL_ASSETS/`
  - `07_PRESENTATION_BOARD/`
  - `08_FINAL_EXPORTS/`

---

## 2. Verified Brand Facts (`https://www.journeycarrentals.in/`)
*(Extracted from public HTML + JSON-LD + `brand-logo.webp`. Note: live Chrome DevTools browser preview timed out waiting for remote debugging approval.)*

- **Brand Name:** Journey Car Rentals (`journeycarrentals.in`)
- **Services:** Chauffeur-driven outstation one-way/round-trip cabs, airport transfers (`MAA`, `BLR`, `COK`), hourly rentals, Innova Crysta, Force Urbania & Tempo Traveller, ghat-road experienced chauffeurs.
- **Service Area:** Tamil Nadu (`TN`), Kerala (`KL`), Karnataka (`KA`), Andhra Pradesh (`AP`), Puducherry (`PY`).
- **Verified Routes (site keywords):** Coimbatore–Ooty, Chennai–Pondicherry, Bengaluru–Mysuru, Kochi–Munnar (plus Kodaikanal referenced in repo docs).
- **Verified Contacts:** `+91 95666 67165` · `+91 88706 53525` · WhatsApp booking · 24/7 (`Mo-Su 00:00–23:59`).
- **Positioning & Claims:** Guaranteed 0% surge pricing, transparent per-km billing (`₹12/km – ₹48/km` in JSON-LD).
- **Not Found (never invent):** No official email address, physical street address, social handles, or mobile app links (`App Store` / `Play Store`). Keep placeholders marked `[...]` where required.
- **Current Live Site Visual Identity:** Black `#0A0A0A`, Red `#DC2626`, Light Grey `#F5F5F5`, Google Fonts `Urbanist` + `Lato`, white `J` + red curved arrow mark (`brand-logo.webp`).

---

## 3. Comparison of Existing Versions (All Preserved Untouched)
*(Repository contains versions **v3–v7**; v1 & v2 are not present in the repo.)*

| Version | Location | Mark & Typography | Palette | Deliverables Present |
|---|---|---|---|---|
| **v3** | `01_Logo_System/JCR_Logo_Identity_System.ai` + `02`–`06` | Fastback coupe roof + winding-road `O` + 3-bar `E` + `JCR` monogram | Midnight Navy `#0C1B2A`, Champagne Gold `#C5A265`, Petrol Slate, Warm Ivory | Complete suite: Logo, Visual System, CMYK Stationery, Signage, Posters, Digital, A2 Board (AI-only) |
| **v4** | `01_Logo_System/JCR_Luxury_Minimal_v4.ai` | Typography-first `JOURNEY` + Horizon Portal `O` (no roof, normal `E`) | Obsidian `#0B0B0C`, Alabaster `#F7F5F0`, Champagne Gold `#C9A86A` | 6-slide logo system + digital SVGs/PNGs (AI-only) |
| **v5** | `08_Evohomes_Style_Identity/` | Angular polygonal carved `JOURNEY` | Royal Cobalt `#04115C`, Warm Bone `#ECE7DC`, Glacier Blue `#C7D6F5` | 12-slide Behance case study + flat mockups + digital SVGs/PNGs (AI-only) |
| **v6** | `09_v6_Smooth_Royal_Identity/` | Smooth Titlecase `Journey` + dotted lowercase `j` emblem | Royal Cobalt, Warm Bone, Glacier Blue | 10-slide case study + flat mockups + digital SVGs/PNGs (AI-only) |
| **v7 (Latest)** | `10_v7_Uppercase_J_Royal_Identity/` | Smooth Titlecase `Journey` + dot-free bold **Uppercase `J`**, Glacier Blue horizon cap bar & inner parallel lane arc | Royal Cobalt `#04115C`, Midnight Abyss `#020A38`, Electric Cobalt `#152D94`, Warm Bone `#ECE7DC`, Glacier Blue `#C7D6F5`, Pure White `#FFFFFF` | 10-slide case study + flat mockups + digital SVGs/PNGs (AI-only) |

---

## 4. What Will Be Retained (from `v7` Foundation)
- Core **Titlecase `Journey` + Uppercase `J` Emblem** direction (dot-free, rounded horizon cap & inner lane arc — also honours the heritage of the live site's `J`-led mark while elevating it beyond taxi clichés).
- Approved **Royal Cobalt `#04115C` / Warm Bone `#ECE7DC` / Glacier Blue `#C7D6F5`** palette (+ Midnight Abyss `#020A38`, Electric Cobalt `#152D94`, Pure White `#FFFFFF`).
- **Century Gothic / Source Sans / Bahnschrift** typographic system (web match: `Urbanist` + `Lato`).
- Geometric brand pattern language (`J` curves, horizon capsules, open wheel lanes).
- Existing high-resolution blank photography plates (`storefront_dusk.jpg`, `billboard_royal.jpg`, `cards_royal_bone.jpg`, `suv_studio_bone.jpg`, `hero_suv_ghat.jpg`, `executive_sedan_airport.jpg`, `keyfob_luxury_blank.jpg`) — copied safely into the new workspace if reused.

---

## 5. Issues Identified & Planned Improvements
1. **Vector Craftsmanship (`v7` SVG audit):**
   - `v7`'s `J` stem/curve is a **27-segment unexpanded `polyline`** (`stroke-width: 10.856`) — rebuild as true **smooth cubic Bézier outlined compound paths** matching the optical weight of `ourney`.
   - The horizon cap bar overlaps the vertical stem without optical separation, producing **dark overlap patches** on Bone/Glacier tiles (`04_v7_Emblem_and_Favicon.png`) and **low contrast** on the reversed Warm Bone logo (`03_v7_Logo_Variations.png`). Fix with clean optical knockout/seam construction and higher-contrast reversed/monochrome variants.
   - Re-balance the `CAR RENTALS` subtitle weight (`Regular` → tuned `Medium`/wide-tracked optical alignment with `ourney`).
2. **Complete Missing Logo Identity Sheets:**
   - Primary, Secondary (horizontal + stacked + compact), Standalone Symbol (`J`), Wordmark, Combination Mark, Monogram (`JCR` / `J`), Favicon (`16/32/48/180/512`), Construction Grid & Clear Space, Minimum Sizes (px & mm), Positive/Negative/B&W, Correct vs. Incorrect Usage.
3. **Complete Missing Brand Visual System:**
   - Verified HEX/RGB/CMYK color specs, typography hierarchy, refined brand patterns, custom vector iconography set, and photography direction.
4. **Add Complete Print-Ready CMYK Stationery (missing in `v7`):**
   - Business Card (89×51 mm front/back), A4 Letterhead (210×297 mm), DL Envelope (220×110 mm front/back), Corporate Folder (440×310 mm spread), Chauffeur/Staff ID Card (54×85.6 mm) — 3 mm bleed, crop marks, 5 mm safe margin.
5. **Add Complete Marketing & Advertising Campaign (missing in `v7`):**
   - Promotional Poster, Advertising Poster, Instagram Post (`1:1` + `4:5`), Facebook Post, Brand Awareness Post, Service Promotion Post, Instagram Story (`9:16`), Billboard (`3:1`), Digital Ad Banners (web hero + leaderboard + skyscraper/square).
6. **Add Complete Digital Assets:**
   - Web logo lockups, favicons, social profile avatars, social cover banners, digital ad exports. (App icon only if confirmed.)
7. **Replace Flat Illustrator Overlays with Genuine Photoshop (`.psd`) Mockups:**
   - Editable layered `.psd` files using **Smart Objects** linked/placed from Illustrator artwork, perspective transforms, realistic shadows, ambient reflections, foil/emboss textures.
   - Add missing real-world mockups: stationery desk set, car doors & vehicle fleet branding, outdoor commercial poster frame, corporate folder & brochure.
8. **Build Flagship A2 Landscape (`594×420 mm`) Presentation Board:**
   - Uniting Illustrator vector systems with Photoshop realistic mockups, editable in both `.ai` and `.psd` + print PDF, PNG, JPG.
   - *Pending:* Confirm Nexus Autos layout reference image (not attached / not in repo).
