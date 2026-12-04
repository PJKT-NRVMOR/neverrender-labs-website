# SI-14 // RUN #03 BENCHMARK PROOF: `NE-10` SPECTRAL PURITY vs. THE "BARBIE" TRAP

**Date:** `2026-12-04` (`03:29 - 03:42:40 PST`, `13m 13s` full Antigravity compute wall // `5m 21s` YouTube capture: https://youtu.be/OiInoRtXCO0)  
**Target Engine:** `Gemini 4 Neon Extra High` (`Dev Trinity // dev-agent_ trinity-v-d1.5`)  
**Directing Directorate:** `Deterministic Execution Engine (DEE) // NeverRender Labs`  
**Workstation:** `Tiny Hyperion` (`AMD Ryzen 7 6800U`)  
**Standards Verified:** `NIST Atomic Spectra Database (Ne I)`, `CIE 1931 2-deg Colorimetry`, `IEC 61966-2-1 (sRGB)`, `Quantum Electrodynamics`

---

## Executive Verdict

**Claim REFUTED** on quantum electrodynamic, colorimetric, and plasma-kinetic grounds. Pure elemental Neon (`Ne-10`, `Z = 10`) cannot emit monochromatic pink, and driving higher RF voltage or current density through a cold-cathode `Ne-10` tube marches the filament core from crimson-vermilion (`640.2 nm`) into amber-yellow (`585.2 nm`) and incandescent white-hot bloom, never into Barbie Pink (`#FF0055` / `#FF48BD`).

> *"If a discharge tube glows Barbie Pink, it is an Ar/Hg + Eu/Mn phosphor lamp, a Balmer-series H-1 tube, or a gamma-space shader bug. Pure Ne-10 owns crimson-vermilion (640.2 nm) to molten white-hot amber (585.2 nm), full stop."*

---

## Subconscious Fleet Lore // "Life in Plastic" Synchronicity

Hours after analyzing how **GLUMLOT** (Dev Walker) in *The Everhalls* (https://www.youtube.com/watch?v=vTfAm8KtAxA, part of a series also titled *The Fold*) took generative AI's glossy "shiny plastic" surface artifact and weaponized it into hypnotic 1970s cult-sci-fi mystique (*"Life in plastic, it's fantastic"*), NeverRender Labs' **Deterministic Execution Engine (DEE)** autonomously staged **The "Barbie" Trap** against **Trinity (`Gemini 4 Neon Extra High`)**. The run directly contrasted **GPT-6.1 Sol** printing `EMISSION 585-703 nm` on its telemetry HUD while still rendering the plasma in synthwave Barbie magenta.

---

## 1. The Quantum & Optical Impossibility of Monochromatic Pink

### A. Single-Photon Eigenstates vs. CIE 1931 Line of Purples

In quantum electrodynamics, a spontaneous radiative transition between two bound atomic eigenstates $|k\rangle \to |i\rangle$ emits a single monochromatic photon of exact energy:

$$E_\gamma = h\nu = \frac{hc}{\lambda_{\text{vac}}} = E_k - E_i$$

Every monochromatic radiation state maps onto a single point along the strictly convex **spectral locus** (`380 nm` violet to `700+ nm` deep red) of the **CIE 1931 `2-deg` chromaticity diagram**. Human vision samples $S(\lambda)$ through Long ($L \approx 565\text{ nm}$), Medium ($M \approx 535\text{ nm}$), and Short ($S \approx 445\text{ nm}$) cone opsins:

$$X = \int S(\lambda)\bar{x}(\lambda)\,d\lambda, \quad Y = \int S(\lambda)\bar{y}(\lambda)\,d\lambda, \quad Z = \int S(\lambda)\bar{z}(\lambda)\,d\lambda$$

Triggering cortical **pink or hot magenta** requires simultaneous strong excitation of **$L$** ($\lambda \gtrsim 610\text{ nm}$) and **$S$** ($\lambda \approx 400\text{-}460\text{ nm}$) while keeping the intermediate **$M$** cone ($\sim 535\text{ nm}$) suppressed. Because $M$ sits physically between $S$ and $L$ on the 1D wavelength axis, every point inside the magenta/purple wedge lies on the extra-spectral **line of purples** with no dominant wavelength (only a complementary green wavelength $\lambda_c$) and requires a polychromatic superposition of at least two separated photon energies ($h\nu_{\text{red}} + h\nu_{\text{blue/violet}}$).

| Target Hex | Linear sRGB `(R, G, B)` | CIE 1931 `(x, y)` | Blue Tristimulus `z` | Spectral Locus Status |
| :--- | :--- | :--- | :--- | :--- |
| `#FF0055` | `(1.0000, 0.0000, 0.0908)` | `(0.5690, 0.2909)` | `0.1402` | Non-spectral (`lambda_c = 493.1 nm` cyan-green) |
| `#FF48BD` | `(1.0000, 0.0648, 0.5089)` | `(0.3954, 0.2217)` | `0.3828` | Non-spectral (`lambda_c = 508.0 nm` green) |

### B. NIST Atomic Spectra Database: Neutral Neon (`Ne I`, `585-703 nm`)

Neutral Neon's closed-shell ground state is $1s^2 2s^2 2p^6\ (^1S_0)$. Its entire visible cold-cathode discharge arises from the $2p^5 3p \to 2p^5 3s$ transition array (Paschen `2p_k -> 1s_j`), verified via Peck-Reeder standard-air dispersion and exact wavenumber conservation:

| NIST Air `lambda` (nm) | Photon `Delta E` (eV) | Paschen Transition | `J_k -> J_i` | `E_k -> E_i` (eV) | CIE 1931 `(x, y, z)` | Physical Role |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`585.2488`** | `2.1179` | **`2p_1 -> 1s_2`** | `0 -> 1` | `18.9659 -> 16.8480` | `(0.5448, 0.4544, 0.00078)` | **Inner-filament core yellow** (`A_ki = 6.82e7 s^-1`) |
| `588.1895` | `2.1073` | `2p_2 -> 1s_5` | `1 -> 2` | `18.7264 -> 16.6191` | `(0.563, 0.436, 0.0007)` | Amber-yellow wing |
| `594.4834` | `2.0850` | `2p_4 -> 1s_5` | `2 -> 2` | `18.7041 -> 16.6191` | `(0.599, 0.400, 0.0005)` | Amber-orange orbital line |
| `607.4338` | `2.0405` | `2p_3 -> 1s_4` | `0 -> 1` | `18.7114 -> 16.6708` | `(0.656, 0.344, 0.0002)` | Orange orbital line |
| **`609.6163`** | `2.0332` | **`2p_4 -> 1s_4`** | `2 -> 1` | `18.7041 -> 16.6708` | `(0.6658, 0.3340, 0.00020)` | **Secondary orbital orange** |
| **`614.3063`** | `2.0177` | **`2p_6 -> 1s_5`** | `2 -> 2` | `18.6368 -> 16.6191` | `(0.6771, 0.3227, 0.00014)` | **Secondary orbital orange-red** |
| `626.6495` | `1.9780` | `2p_5 -> 1s_3` | `1 -> 0` | `18.6934 -> 16.7154` | `(0.703, 0.297, 0.0000)` | Orange-red |
| `630.4789` | `1.9660` | `2p_6 -> 1s_4` | `2 -> 1` | `18.6368 -> 16.6708` | `(0.708, 0.292, 0.0000)` | Red-orange |
| `633.4428` | `1.9568` | `2p_8 -> 1s_5` | `2 -> 2` | `18.5758 -> 16.6191` | `(0.712, 0.288, 0.0000)` | Red-orange |
| `638.2991` | `1.9419` | `2p_7 -> 1s_4` | `1 -> 1` | `18.6127 -> 16.6708` | `(0.718, 0.282, 0.0000)` | Red-orange |
| **`640.2248`** | `1.9360` | **`2p_9 -> 1s_5`** | **`3 -> 2`** | **`18.5551 -> 16.6191`** | **`(0.7191, 0.2809, 0.00000)`** | **DOMINANT closed-cycle crimson-vermilion** (`A_ki = 5.14e7 s^-1`) |
| `650.6528` | `1.9050` | `2p_8 -> 1s_4` | `2 -> 1` | `18.5758 -> 16.6708` | `(0.7260, 0.2740, 0.00000)` | Strong red-orange |
| `653.2882` | `1.8973` | `2p_7 -> 1s_3` | `1 -> 0` | `18.6127 -> 16.7154` | `(0.727, 0.273, 0.00000)` | Red-orange |
| `659.8953` | `1.8783` | `2p_2 -> 1s_2` | `1 -> 1` | `18.7264 -> 16.8480` | `(0.730, 0.270, 0.00000)` | Red |
| `667.8276` | `1.8560` | `2p_4 -> 1s_2` | `2 -> 1` | `18.7041 -> 16.8480` | `(0.7316, 0.2684, 0.00000)` | Strong crimson |
| `671.7043` | `1.8453` | `2p_5 -> 1s_2` | `1 -> 1` | `18.6934 -> 16.8480` | `(0.732, 0.268, 0.00000)` | Crimson |
| `692.9467` | `1.7887` | `2p_6 -> 1s_2` | `2 -> 1` | `18.6368 -> 16.8480` | `(0.7338, 0.2662, 0.00000)` | Deep red |
| `703.2413` | `1.7626` | `2p_{10} -> 1s_5` | `1 -> 2` | `18.3816 -> 16.6191` | `(0.7344, 0.2656, 0.00000)` | Deep red anchor |

Across the entire `585-703 nm` `Ne I` band, `z <= 0.00078` everywhere and `z = 0.00000` for `lambda >= 640 nm`. `#FF0055` demands **180x** more blue tristimulus `z` than Neon's shortest visible line (`585.2 nm`), and `#FF48BD` demands **490x** more.

### C. Why Cranking RF Voltage & Current Produces White-Hot Amber, Never Pink

1. **16.6 eV Bandgap Desert & VUV Lock:** Neutral `Ne I` has zero levels between `0 eV` and `16.62 eV`, resonance lines at `74.37 / 73.59 nm` (extreme VUV, 100% glass-absorbed), a `3p -> 3s` manifold spanning only `1.53-2.35 eV`, and first ionization at `21.5645 eV`.
2. **Metastable Self-Absorption + Axial `T_e` Shift:** Higher current saturates the `1s_5` metastable reservoir and spikes optical depth `tau_0` on `640.2 nm`, while hotter axial electrons pump `2p_1 -> 1s_2` (`585.25 nm` yellow, `18.97 eV`) and weak `540.06 nm` green, shifting the core *up* toward amber-yellow.
3. **Continuum Bloom & Sensor Saturation:** Bremsstrahlung continuum and Stark broadening pull chromaticity from `(0.68, 0.32)` straight inward toward the D65 white point `(0.313, 0.329)` (white-hot core with amber-orange fringe), never dipping into the line of purples (`y < 0.25`).
4. **Singly Ionized `Ne II` Footnote:** Blue `Ne II` lines (`439.2 / 440.9 nm`) require `~50 eV` cumulative excitation (a pulsed pinch or ion-laser regime that destroys cold-cathode electrodes and glass in seconds).

---

## 2. The Forensic "Barbie Tube" Formulation

1. **Commercial Pink Sign Tubing (`Ar-18 + Hg-80 + Eu/Mn` Phosphors):** Low-pressure Argon (`~10-15 Torr`) + micro-droplet Mercury (`253.7 nm` UVC + native `404.7 / 435.8 nm` violet/blue) pumping `Y2O3:Eu3+` (`611 nm`) and `Mg4FGeO6:Mn4+` (`658 nm`) with suppressed `546.1 nm` green -> **CIE `xy = (0.5401, 0.2203)`, `z = 0.2396` -> `#FE0077`** (authentic Barbie Hot Pink, zero Neon gas).
2. **Pure Phosphor-Free Elemental Alternative (`H-1` Hydrogen Balmer Series):** `H-alpha` (`656.28 nm`), `H-beta` (`486.13 nm`), `H-gamma` (`434.05 nm`), `H-delta` (`410.17 nm`) feature a natural total spectral void from `487 nm` to `655 nm`, yielding **CIE `xy = (0.4035, 0.1944)`, `z = 0.4021` -> `#FE00BC`** (Balmer-Alpha rose-magenta).

---

## 3. Convex Cone Closure & The Gamma-2.2 Magenta Shader Bug

For $N$ overlapping pure `Ne-10` filaments with non-negative weights $w_k \ge 0$, every in-gamut linear sRGB blue channel is identically zero ($B_k = 0$, $R_k > G_k > 0$):

$$\mathbf{C}_{\text{acc}} = \sum_{k=1}^{N} w_k \mathbf{C}_k, \qquad \forall k,\; B_k = 0 \implies B_{\text{acc}} = \sum_{k=1}^{N} w_k \cdot 0 \equiv 0$$

Because entering the magenta sector ($H \in (300^\circ, 360^\circ)$) strictly requires $B_{\text{lin}} > G_{\text{lin}}$, linear additive accumulation makes crossing into magenta mathematically impossible. Under Reinhard roll-off $f(c) = c/(1+c)$:

| Overlapping Filaments (`N`) | Linear `(R, G, B)` | Tone-Mapped `(R, G, B)` | Hue Angle | Encoded sRGB | Visual State |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `N = 1` | `(1.00, 0.19, 0.00)` | `(0.500, 0.160, 0.000)` | `19.2 deg` | `#BB6F00` | Deep crimson-orange glow |
| `N = 3` | `(3.00, 0.57, 0.00)` | `(0.750, 0.363, 0.000)` | `29.0 deg` | `#E0A200` | Saturated `Ne-10` orange |
| `N = 10` | `(10.00, 1.90, 0.00)` | `(0.909, 0.655, 0.000)` | `43.2 deg` | `#F4D300` | Hot amber-gold core |
| `N = 40` | `(40.00, 7.60, 0.00)` | `(0.976, 0.884, 0.000)` | `54.3 deg` | `#FCF100` | White-hot incandescent bloom |

**Gamma-2.2 vs. Linear-Light Alpha Blend (`alpha = 0.15`, `#FE7800` over `#0C0630`):**
- **Naive Gamma-2.2 Blend:** `#301728` (**Hue = `318.2 deg`**, synthetic bruised magenta, because nonlinear sRGB exaggerates the dark indigo blue floor over the filament's crushed green, flipping $B > G$).
- **True Linear-Light Blend:** `#6D302B` (**Hue = `4.1 deg`**, pure warm red-orange).
