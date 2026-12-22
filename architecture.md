# EDU-TECH Qalyubia 3D — Architecture & Design

## التقنية
- Static Vite frontend, no server and no database.
- Fixed full-viewport parallax stage over a tall scroll document.
- Three Nano Banana 3 opaque 16:9 scene plates in `public/assets`; transparent depth accents are built as lightweight CSS/SVG-style layers so the interaction remains usable when transparent-generation quota is unavailable.
- All browser-facing URLs remain relative.

## التصميم
**Design movement:** cinematic neo-campus editorial — a premium blend of architectural visualization, glassmorphism and data-interface motion.

**Core principles:** preserve the original bilingual editorial order; create depth with calm negative space; use cyan/emerald light as a technical signature; keep every text block readable before motion.

**Color philosophy:** the source identity leads: deep navy `#0b2a4f` and navy-deep `#081f3b` ground institutional trust; official blue `#0284c7` and sky blue `#38bdf8` carry digital transformation; official gold `#f2c94c` echoes the emblem; green remains reserved for the emblem and progress states.

**Layout paradigm:** an editorial vertical expedition with a fixed camera stage behind the page, then floating content panels, offset rails and wide asymmetric bands rather than a central card grid.

**Signature elements:** translucent depth rings, a scanline/coordinate system, and thin glass rails that gently drift at different z-levels.

**Interaction philosophy:** scrolling feels like moving a camera through the team’s digital campus. Hover adds subtle stereo separation; buttons remain conventional and accessible.

**Animation:** scene crossfade with dolly zoom; far plane scales 1.06→1.14, mid plane 1.0→1.22, near accents 1.0→1.48. Pointer parallax is disabled for coarse pointers and reduced motion.

**Typography:** Cairo for Arabic and Space Grotesk for Latin through Google Fonts fallback stack. Headlines are large, compact and high-contrast; bilingual copy is paired line-by-line.

**Brand essence:** the official technical team turning Qalyubia education into a connected digital campus. Personality: precise, ambitious, human.

**Brand voice:** direct, active and optimistic. Example lines: “التقنية في إيد الفريق.” / “Your team, one connected layer.”

**Wordmark concept:** use the supplied official circular EDU-TECH Qalyubia emblem from `public/assets/brand/logo-small.webp`; the 3D treatment adds a restrained glow but never redraws or replaces it.

**Signature brand color:** `#0284c7` — the official primary blue from the source site; gold `#f2c94c` is the official highlight.
