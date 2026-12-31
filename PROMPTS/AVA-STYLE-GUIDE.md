# Ava Sterling — Canonical Style Bible & Google Flow / Veo Pipeline

This guide locks **Ava Sterling** (VetTV News AI Co-Host for `https://news.vettvstudios.com`) to the canonical **0:20 `ava 1.mp4` look** so every daily social short stays visually consistent across **Google Flow (Veo)**, the **Gemini/Veo API**, and our local **`ffmpeg` compositor**.

---

## 1. Canonical Reference Assets (`PROMPTS/ava/`)

| File | Purpose |
|---|---|
| `PROMPTS/ava/ava_master_9x16_clean.png` | **Primary Start Frame (9:16, text-free)** — Use in Google Flow **Frames to Video** and Veo API `image` input. |
| `PROMPTS/ava/ava_character_sheet.png` | **4-Panel Identity Sheet (text-free)** — Pair with the master frame in Google Flow **Ingredients to Video** to lock face, bun, and wardrobe across angles. |
| `PROMPTS/ava/ava2-beats.json` | Beat manifest for re-shooting `ava 2.mp4` (25s *Fallout 2: Mutants Rising* + *Dolphin 2612* news brief). |
| `PROMPTS/ava/ava2.srt` | Verified captions matching `ava 2.mp4`'s exact 25.0s audio track. |

> **Important:** Keep all AI-generated start frames and reference sheets **100% free of text, badges, captions, and watermarks**. Burn in the disclosure header and captions **last** using `npm run ava:compose` so typography stays razor-sharp and identical on every post.

---

## 2. Locked Visual Identity (Do Not Drift)

- **Established Social Persona:** Ava Sterling (`https://www.facebook.com/avasterlingxo23`) — keep exact facial identity and proportions consistent across VetTV News social posts and her existing social profile.
- **Subject:** Mid-20s woman, exact `ava 1.mp4` facial structure and fuller curvy build (38DD bust proportions as established in `ava 1.mp4` and on Facebook), natural sun-kissed skin with light freckles across nose bridge and cheeks, vivid blue-green eyes, soft dark eyebrows, natural light-pink lips, warm welcoming smile.
- **Hair (Strict Lock):** Blonde hair with slightly darker warm-blonde roots in a **messy, voluminous high top bun / updo** with loose curled face-framing tendrils along both sides of her face and neck.
- **Wardrobe & Jewelry:** Tailored **black single-breasted blazer** worn open over a fitted **white scoop-neck camisole/top**, delicate **thin gold chain necklace** resting near collarbone, small **gold huggie hoop earrings**.
- **Studio Set (`ava 1.mp4` Standard):**
  - Dark matte **purple-indigo** back wall.
  - Right bookshelf lit with bright **cyan/teal LED** under-shelf strips: **4 upright colorful retro Game Boys** (white/gray, mint-teal, red, lime-green), glowing pixel Pac-Man ghost lamp, rows of retro boxed cartridges, handheld console below.
  - Left side: glowing beige **1990s CRT monitor** running a colorful 16-bit pixel-art platformer with magenta/purple neon backlighting, framed retro pixel-art poster above it, and a small **warm glowing amber/orange orb lamp** on the far left edge.
- **Camera & Lighting:** Vertical **9:16** eye-level vlog medium close-up (chest-up, leaving clean headroom in the top 20% for the disclosure overlay). Soft flattering warm-neutral key light on face with natural eye catchlights + cool purple/cyan ambient rim light, subtle 35mm depth of field.
- **Voice & Tone:** Warm, bright, friendly, clearly feminine young-adult conversational broadcast voice (matching the redone `ava 1.mp4` audio). Natural cadence, never flat or robotic.

### Negative Constraints (Always Exclude)
- NO hair worn down or loose (that was the drifted `ava 2.mp4` draft).
- NO warm sunset window, bookshelf plants, or wooden home-office background.
- NO baked-in text, captions, watermarks, UI overlays, or news tickers.
- NO wardrobe changes, heavy makeup changes, jump cuts, or aggressive zoom.

---

## 3. AI Disclosure & Caption Standard

Every published social video burns in these exact overlays via `scripts/ava-studio.mjs compose`:

- **Top Center Header (Safe Zone ~9% from top):**
  - Line 1: `Ava Sterling | VetTV AI Co-Host` (Impact / bold condensed white, thick black stroke)
  - Line 2: `AI-generated persona` (bold white, clean black stroke directly beneath Line 1)
- **Lower-Third Captions (Safe Zone ~22% from bottom):**
  - Bold condensed white text, thick black outline (`Outline=3`), subtle drop shadow, max 2 short lines per cue, no opaque box.

---

## 4. Google Flow Workflow (Included in Google AI Ultra — Zero Extra API Cost)

1. Open **Google Flow** and create a **9:16 Portrait** project using **Veo**.
2. Choose **one** mode:
   - **Best for exact `ava 1.mp4` studio match:** **Frames to Video** → upload `PROMPTS/ava/ava_master_9x16_clean.png` as the **Start Frame**.
   - **Best for angle/gesture variety:** **Ingredients to Video** → upload **both** `PROMPTS/ava/ava_master_9x16_clean.png` and `PROMPTS/ava/ava_character_sheet.png`.
3. Generate each beat clip (~8s each) using the prompts below (or run `npm run ava:flow-pack -- --plan PROMPTS/ava/ava2-beats.json` for any new episode).
4. Download the generated beat clips (e.g., `beat-01.mp4`, `beat-02.mp4`, `beat-03.mp4`, `beat-04.mp4`).
5. Run `npm run ava:compose` (Section 6) to stitch the clips, mux your audio (e.g., `ava2_voice.wav`), and burn in the exact `ava 1.mp4` header + `.srt` captions.

### Daily News Master Prompt Template

```text
Vertical 9:16 single-shot vlog video continuing seamlessly from the exact start frame. Same woman (Ava Sterling): messy blonde high bun with loose curled face-framing tendrils, light freckles, vivid blue-green eyes, black blazer open over white scoop-neck top, thin gold chain necklace, small gold huggie hoops. Same dark purple-indigo retro Game Boy studio with cyan LED shelves, 4 colorful Game Boys, glowing pixel ghost lamp, retro cartridges on the right, glowing CRT monitor running a 16-bit pixel platformer on the left, warm amber orb lamp on far left edge. {{GESTURE_CUES}} Fixed eye-level tripod camera with subtle organic breathing. {{VOICE_TONE}} saying: "{{SCRIPT_LINES}}" — No on-screen text, no captions, no overlays, no watermarks, no hair down, no background change.
```

---

## 5. Ready-to-Paste `ava 2.mp4` Re-Shoot Prompts (Fallout 2 + Dolphin 2612)

Use `PROMPTS/ava/ava_master_9x16_clean.png` as the **Start Frame** for all 4 beats, then stitch and mux with `ava2_voice.wav` + `PROMPTS/ava/ava2.srt`.

### Beat 1 (`00:00–00:08` — Intro & Fallout 2 Hook)
> Vertical 9:16 single-shot vlog video continuing seamlessly from the exact start frame. Same woman (Ava Sterling): messy blonde high bun with loose curled face-framing tendrils, light freckles, vivid blue-green eyes, black blazer open over white scoop-neck top, thin gold chain necklace, small gold huggie hoops. Same dark purple-indigo retro Game Boy studio with cyan LED shelves, 4 colorful Game Boys, glowing pixel ghost lamp, retro cartridges on the right, glowing CRT monitor running a 16-bit pixel platformer on the left, warm amber orb lamp on far left edge. She speaks warmly and naturally straight to camera with expressive micro-movements, blinking, a friendly welcoming smile, a subtle nod, and one light natural hand gesture at chest height. Fixed eye-level tripod camera with only minimal organic handheld breathing. Warm, bright, friendly conversational feminine voice saying: "I'm Ava, VetTV's AI co-host — here's your retro news. Fallout 2 just got a brand-new campaign: Mutants Rising is out after twenty-three years," — No on-screen text, no captions, no overlays, no watermarks, no hair down, no background change.

### Beat 2 (`00:08–00:16` — Free Release & Platforms)
> Vertical 9:16 single-shot vlog video continuing seamlessly from the exact start frame. Same woman (Ava Sterling): messy blonde high bun with loose curled face-framing tendrils, light freckles, vivid blue-green eyes, black blazer open over white scoop-neck top, thin gold chain necklace, small gold huggie hoops. Same dark purple-indigo retro Game Boy studio with cyan LED shelves, 4 colorful Game Boys, glowing pixel ghost lamp, retro cartridges on the right, glowing CRT monitor running a 16-bit pixel platformer on the left, warm amber orb lamp on far left edge. Subtle animated pixel glow flickering gently on the CRT screen behind her. She speaks clearly and conversationally straight to camera with upbeat retro-gamer energy, natural eyebrow movement, light head tilt, and restrained expressive hand gestures listing platforms. Fixed eye-level tripod camera with subtle organic breathing. Warm, bright, friendly conversational feminine voice saying: "free, and it runs on PC, Mac, Linux, and mobile. Dolphin 2612 fixes that Adreno color bug on handhelds —" — No on-screen text, no captions, no overlays, no watermarks, no hair down, no background change.

### Beat 3 (`00:16–00:24` — Security Reminder)
> Vertical 9:16 single-shot vlog video continuing seamlessly from the exact start frame. Same woman (Ava Sterling): messy blonde high bun with loose curled face-framing tendrils, light freckles, vivid blue-green eyes, black blazer open over white scoop-neck top, thin gold chain necklace, small gold huggie hoops. Same dark purple-indigo retro Game Boy studio with cyan LED shelves, 4 colorful Game Boys, glowing pixel ghost lamp, retro cartridges on the right, glowing CRT monitor running a 16-bit pixel platformer on the left, warm amber orb lamp on far left edge. She delivers a helpful, earnest heads-up straight to camera, eyebrows lifting slightly for emphasis, then softens into a warm poised closing smile looking directly into the lens for the final moment. Fixed eye-level tripod camera with subtle organic breathing. Warm, bright, friendly conversational feminine voice saying: "and if you use their forum, reset your password." — No on-screen text, no captions, no overlays, no watermarks, no hair down, no background change.

### Beat 4 (`00:24–00:28` — Clean Outro Buffer, trimmed to `25.0s`)
> Vertical 9:16 single-shot vlog video continuing seamlessly from the exact start frame. Same woman (Ava Sterling) with messy blonde high bun, loose face-framing tendrils, black blazer over white scoop-neck top, thin gold necklace, in the identical dark purple-indigo retro Game Boy and glowing CRT studio. She holds warm friendly eye contact with the camera, gives a subtle knowing smile and soft nod while breathing naturally. No speech, no on-screen text, no captions, no watermarks, no camera cuts.

> **Voice Tip:** If you want **exact** audio continuity with the existing `ava 2.mp4` draft, pass `--audio ava2_voice.wav` to `npm run ava:compose`. If you prefer Veo's newly generated warm female voice matching `ava 1.mp4`, simply omit `--audio` so `compose` keeps the clips' native audio track.

---

## 6. Automated CLI Pipeline (`scripts/ava-studio.mjs`)

Requires **Node 22+** and **FFmpeg** (`winget install -e --id Gyan.FFmpeg`). Zero extra npm packages required.

```powershell
# 1. Extract canonical reference frames + lossless WAV/MP3 audio from any source MP4
npm run ava:extract -- --video "C:\Users\vettv\Downloads\ava 2.mp4" --out "tmp\ava-refs" --frames 2,4,8 --extract-audio

# 2. Print a copy-pasteable Google Flow prompt pack from any beat manifest JSON
npm run ava:flow-pack -- --plan "PROMPTS/ava/ava2-beats.json" --out "tmp\ava2-flow-pack.md"

# 3. Validate or render beats via the Gemini/Veo API (requires GEMINI_API_KEY in env or .env)
npm run ava:render-veo -- --plan "PROMPTS/ava/ava2-beats.json" --dry-run
npm run ava:render-veo -- --plan "PROMPTS/ava/ava2-beats.json" --out "tmp\clips" --auto-compose

# 4a. Compose Google Flow / Veo beat clips + exact ava 2.mp4 audio + ava 1.mp4 badge + SRT captions
npm run ava:compose -- `
  --clips "tmp\clips\beat-01.mp4,tmp\clips\beat-02.mp4,tmp\clips\beat-03.mp4,tmp\clips\beat-04.mp4" `
  --audio "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\audio\ava2_voice.wav" `
  --srt "PROMPTS/ava/ava2.srt" `
  --out "tmp\ava2_final.mp4"

# 4b. Instant style-proof preview from the locked 9:16 master still (subtle breathing zoom)
npm run ava:compose -- `
  --image "PROMPTS/ava/ava_master_9x16_clean.png" `
  --audio "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\audio\ava2_voice.wav" `
  --srt "PROMPTS/ava/ava2.srt" `
  --out "tmp\ava2_style_proof.mp4"
```

### Hybrid Google Flow + Local RTX 3050 Face-Lock Workflow (Best Overall — Full-Body Motion + Live CRT + Exact `ava 1.mp4` Face)
For the highest-realism VetTV News shorts — **real shoulders, hand gestures, closer curvy framing, live animated retro gameplay on the CRT monitor, AND Ava's exact `ava 1.mp4` face** (zero cloud prominent-person blocks):

1. In **Google Flow**, generate a **Flow-native** closer chest-up portrait (`Nano Banana 3`, `9:16`, `0` credits) and animate it (`Deep thinking` + `Omni 1.2 Flash`, `9:16`, `x1`) requesting natural full-body movement and live 16-bit retro gameplay on the CRT monitor. Download the raw `.mp4`.
2. Lock Ava's canonical **6-photo Facebook identity embedding** (`ava_facebook_master.npy`, averaged from `facebook.com/avasterlingxo23`) locally onto every frame using `facelock_ava.py` (`InsightFace buffalo_l` + `inswapper_128.onnx` + `GFPGANv1.4` on RTX 3050 CUDA):
   ```powershell
   $vpy = "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\LivePortrait\.venv\Scripts\python.exe"
   & $vpy "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\facelock_ava.py" `
     --embedding "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\models\ava_facebook_master.npy" `
     --video "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\clips\ava2_flow_v2_raw.mp4" `
     --out "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\clips\ava2_facebook_locked_raw.mp4" `
     --gfpgan-weight 0.45 `
     --det-size 320
   ```
   *(To regenerate `ava_facebook_master.npy` from new reference photos, pass `--source a.jpg,b.jpg,... --save-embedding ...\ava_facebook_master.npy`.)*
3. Burn in the canonical VetTV disclosure header and silence-synced `.srt` captions via `npm run ava:compose`:
   ```powershell
   Set-Location "C:\Users\vettv\.gemini\antigravity\scratch\cloudflare-migration\vettv-news"
   npm run ava:compose -- `
     --video "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\clips\ava2_facebook_locked_raw.mp4" `
     --srt "PROMPTS/ava/ava2_hybrid.srt" `
     --out "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\renders\ava2_facebook_ava_final.mp4"
   ```

### Local RTX 3050 LivePortrait Face-Lock Workflow (0 Flow Credits Backup)
When you want **100% exact `ava 1.mp4` facial identity and established proportions** (bypassing Google Flow's false-positive prominent-person filter), drive `ava_master_9x16_clean.png` locally with `render_natural_ava.py` inside `KwaiVGI/LivePortrait` (`C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\LivePortrait`). It **locks head scale constant** (0% ballooning), **removes crooked baseline tilt**, **smooths pitch/yaw/roll** with Savitzky-Golay filtering, and uses a wider `scale=2.65` crop so her messy blonde bun and neck move cohesively with her face:

```powershell
# 1. Re-render any talking-head driving .pkl onto ava_master_9x16_clean.png (natural pose + constant head scale)
$env:PATH = "$env:LOCALAPPDATA\Microsoft\WinGet\Links;$env:PATH"
Set-Location "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\LivePortrait"
.\.venv\Scripts\python.exe render_natural_ava.py `
  -s "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\refs\ava_master_9x16_clean.png" `
  -d "C:\Users\vettv\Downloads\ava 2.pkl" `
  -o "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\clips\ava2_liveportrait_natural_raw.mp4"

# (First time with a brand-new driving .mp4, generate its .pkl template via inference.py once first.)

# 2. Compose the exact VetTV disclosure header + synced captions + audio
Set-Location "C:\Users\vettv\.gemini\antigravity\scratch\cloudflare-migration\vettv-news"
npm run ava:compose -- `
  --video "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\clips\ava2_liveportrait_natural_raw.mp4" `
  --audio "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\audio\ava2_voice.wav" `
  --srt "PROMPTS/ava/ava2.srt" `
  --out "C:\Users\vettv\.gemini\antigravity\scratch\ava-studio\renders\ava2_exact_ava1_final.mp4"
```

> **Tip:** Runs in **~2 minutes** for 600 frames (`25s @ 24 fps`) in `FP16` well inside the MSI laptop's **RTX 3050 4 GB VRAM** budget.
