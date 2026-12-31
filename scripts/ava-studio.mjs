#!/usr/bin/env node
/**
 * VetTV News — Ava Sterling AI Co-Host Studio CLI
 *
 * Subcommands:
 *   extract-refs  Extract canonical PNG reference frames and lossless WAV/MP3 audio from an MP4.
 *   flow-pack     Render a copy-pasteable Google Flow prompt pack from a beat manifest JSON.
 *   render-veo    Generate 9:16 beat clips via Gemini / Veo REST API (requires GEMINI_API_KEY).
 *   compose       Stitch clips / base video / master still, mux audio, and burn in the exact
 *                 canonical Ava Sterling disclosure badge + lower-third captions via FFmpeg.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const DEFAULT_MODEL = "veo-3.1-generate-preview";
const DEFAULT_TITLE = "Ava Sterling | VetTV AI Co-Host";
const DEFAULT_SUBTITLE = "AI-generated persona";
const DEFAULT_REF = "PROMPTS/ava/ava_master_9x16_clean.png";

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positionals.push(token);
    }
  }
  return { command: positionals[0] || "help", positionals, flags };
}

function loadDotEnv(envPath = path.resolve(".env")) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function findBinary(name) {
  const exe = process.platform === "win32" ? `${name}.exe` : name;
  const check = spawnSync(process.platform === "win32" ? "where" : "which", [name], {
    encoding: "utf8",
  });
  if (check.status === 0 && check.stdout.trim()) {
    const first = check.stdout.trim().split(/\r?\n/)[0].trim();
    if (first && fs.existsSync(first)) return first;
  }

  if (process.platform === "win32") {
    const localAppData = process.env.LOCALAPPDATA || "";
    const wingetLink = path.join(localAppData, "Microsoft", "WinGet", "Links", exe);
    if (fs.existsSync(wingetLink)) return wingetLink;

    const pkgRoot = path.join(localAppData, "Microsoft", "WinGet", "Packages");
    if (fs.existsSync(pkgRoot)) {
      const entries = fs.readdirSync(pkgRoot, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory() || !entry.name.toLowerCase().includes("ffmpeg")) continue;
        const found = findFileRecursive(path.join(pkgRoot, entry.name), exe, 4);
        if (found) return found;
      }
    }
  }

  throw new Error(
    `Could not find "${name}" on PATH. On Windows, install it with: winget install -e --id Gyan.FFmpeg`
  );
}

function findFileRecursive(dir, targetName, maxDepth) {
  if (maxDepth < 0 || !fs.existsSync(dir)) return null;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.toLowerCase() === targetName.toLowerCase()) {
      return full;
    }
    if (entry.isDirectory()) {
      const hit = findFileRecursive(full, targetName, maxDepth - 1);
      if (hit) return hit;
    }
  }
  return null;
}

function runBin(bin, args, opts = {}) {
  const result = spawnSync(bin, args, {
    encoding: "utf8",
    stdio: opts.stdio || "pipe",
    cwd: opts.cwd || process.cwd(),
  });
  if (result.status !== 0) {
    const detail = (result.stderr || result.stdout || "").trim().slice(-1500);
    throw new Error(`${path.basename(bin)} exited with code ${result.status}.\n${detail}`);
  }
  return result;
}

function probeMedia(ffprobe, filePath) {
  const res = runBin(ffprobe, [
    "-v", "error",
    "-print_format", "json",
    "-show_format",
    "-show_streams",
    filePath,
  ]);
  const data = JSON.parse(res.stdout);
  const video = data.streams?.find((s) => s.codec_type === "video") || null;
  const audio = data.streams?.find((s) => s.codec_type === "audio") || null;
  return {
    duration: Number.parseFloat(data.format?.duration || video?.duration || audio?.duration || "0"),
    width: video?.width || null,
    height: video?.height || null,
    videoCodec: video?.codec_name || null,
    frameRate: video?.r_frame_rate || null,
    audioCodec: audio?.codec_name || null,
    sampleRate: audio?.sample_rate ? Number(audio.sample_rate) : null,
    channels: audio?.channels || null,
  };
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function srtTimeToAss(srtTime) {
  // 00:00:04,200 -> 0:00:04.20
  const m = srtTime.trim().match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);
  if (!m) return "0:00:00.00";
  const hours = String(Number(m[1]));
  const mins = m[2];
  const secs = m[3];
  const centis = String(Math.floor(Number(m[4]) / 10)).padStart(2, "0");
  return `${hours}:${mins}:${secs}.${centis}`;
}

function secondsToAss(sec) {
  const clamped = Math.max(0, sec);
  const hours = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = Math.floor(clamped % 60);
  const centis = Math.floor((clamped - Math.floor(clamped)) * 100);
  return `${hours}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
}

function escapeAssText(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/\r?\n/g, "\\N");
}

function parseSrt(content) {
  const blocks = content.replace(/^\uFEFF/, "").trim().split(/\r?\n\r?\n+/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trimEnd());
    if (lines.length < 2) continue;
    let timeIdx = 0;
    if (/^\d+$/.test(lines[0].trim())) timeIdx = 1;
    const timing = lines[timeIdx];
    const match = timing?.match(/^(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})/);
    if (!match) continue;
    const text = lines.slice(timeIdx + 1).join("\n").trim();
    if (!text) continue;
    cues.push({
      start: srtTimeToAss(match[1]),
      end: srtTimeToAss(match[2]),
      text,
    });
  }
  return cues;
}

function buildOverlayAss({ width, height, duration, title, subtitle, srtPath }) {
  const titleSize = Math.round(height * 0.036); // ~69px on 1920h
  const titleOutline = Math.max(3, Math.round(height * 0.0032));
  const titleMarginV = Math.round(height * 0.078);

  const subHeaderSize = Math.round(height * 0.022); // ~42px on 1920h
  const subHeaderOutline = Math.max(2, Math.round(height * 0.0022));
  const subHeaderMarginV = Math.round(height * 0.123);

  const captionSize = Math.round(height * 0.031); // ~60px on 1920h
  const captionOutline = Math.max(3, Math.round(height * 0.0030));
  const captionMarginV = Math.round(height * 0.195);
  const sideMargin = Math.round(width * 0.06);

  const endStamp = secondsToAss(Math.max(duration + 1, 60));

  const lines = [
    "[Script Info]",
    "ScriptType: v4.00+",
    `PlayResX: ${width}`,
    `PlayResY: ${height}`,
    "WrapStyle: 0",
    "ScaledBorderAndShadow: yes",
    "",
    "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    // Header Title (top center, Impact bold condensed, white w/ thick black border)
    `Style: AvaTitle,Impact,${titleSize},&H00FFFFFF,&H00FFFFFF,&H00000000,&H66000000,0,0,0,0,96,100,0.4,0,1,${titleOutline},1.5,8,${sideMargin},${sideMargin},${titleMarginV},1`,
    // Header Subtitle (directly below title, clean bold white w/ crisp black outline)
    `Style: AvaSub,Arial,${subHeaderSize},&H00FFFFFF,&H00FFFFFF,&H00000000,&H66000000,-1,0,0,0,100,100,0.3,0,1,${subHeaderOutline},1.2,8,${sideMargin},${sideMargin},${subHeaderMarginV},1`,
    // Lower-third Captions (bottom center, Impact bold condensed, white w/ thick black outline)
    `Style: AvaCaption,Impact,${captionSize},&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,96,100,0.3,0,1,${captionOutline},2.0,2,${sideMargin},${sideMargin},${captionMarginV},1`,
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
  ];

  if (title) {
    lines.push(`Dialogue: 2,0:00:00.00,${endStamp},AvaTitle,,0,0,0,,${escapeAssText(title)}`);
  }
  if (subtitle) {
    lines.push(`Dialogue: 2,0:00:00.00,${endStamp},AvaSub,,0,0,0,,${escapeAssText(subtitle)}`);
  }

  if (srtPath && fs.existsSync(srtPath)) {
    const cues = parseSrt(fs.readFileSync(srtPath, "utf8"));
    for (const cue of cues) {
      lines.push(`Dialogue: 1,${cue.start},${cue.end},AvaCaption,,0,0,0,,${escapeAssText(cue.text)}`);
    }
  }

  return lines.join("\n") + "\n";
}

function cmdExtractRefs(flags) {
  const video = flags.video;
  const outDir = flags.out;
  if (!video || !outDir) {
    throw new Error("Usage: extract-refs --video <input.mp4> --out <dir> [--frames 2,4,8] [--extract-audio]");
  }
  const absVideo = path.resolve(video);
  const absOut = path.resolve(outDir);
  if (!fs.existsSync(absVideo)) throw new Error(`Video not found: ${absVideo}`);

  const ffmpeg = findBinary("ffmpeg");
  const ffprobe = findBinary("ffprobe");
  ensureDir(absOut);

  const meta = probeMedia(ffprobe, absVideo);
  console.log("Source media:", JSON.stringify({ file: absVideo, ...meta }, null, 2));

  const frameTimes = String(flags.frames || "2,4,8")
    .split(",")
    .map((s) => Number.parseFloat(s.trim()))
    .filter((n) => Number.isFinite(n) && n >= 0 && (meta.duration <= 0 || n < meta.duration));

  const baseName = path.basename(absVideo, path.extname(absVideo)).replace(/\s+/g, "_");
  const saved = [];

  for (const sec of frameTimes) {
    const tag = String(sec).padStart(2, "0");
    const target = path.join(absOut, `${baseName}_frame_${tag}s.png`);
    runBin(ffmpeg, ["-y", "-ss", String(sec), "-i", absVideo, "-frames:v", "1", target]);
    saved.push(target);
    console.log(`Saved frame: ${target}`);
  }

  if (flags["extract-audio"]) {
    const wavPath = path.join(absOut, `${baseName}_voice.wav`);
    const mp3Path = path.join(absOut, `${baseName}_voice.mp3`);
    runBin(ffmpeg, ["-y", "-i", absVideo, "-vn", "-acodec", "pcm_s16le", "-ar", "48000", "-ac", "2", wavPath]);
    runBin(ffmpeg, ["-y", "-i", absVideo, "-vn", "-acodec", "libmp3lame", "-b:a", "192k", "-ar", "48000", mp3Path]);
    saved.push(wavPath, mp3Path);
    console.log(`Saved audio: ${wavPath}`);
    console.log(`Saved audio: ${mp3Path}`);
  }

  console.log(`Extracted ${saved.length} asset(s) to ${absOut}`);
}

function cmdFlowPack(flags) {
  const planPath = flags.plan;
  if (!planPath) {
    throw new Error("Usage: flow-pack --plan <beats.json> [--out <output.md>]");
  }
  const absPlan = path.resolve(planPath);
  const plan = JSON.parse(fs.readFileSync(absPlan, "utf8"));

  const md = [
    `# Google Flow Prompt Pack — ${plan.title || plan.id}`,
    "",
    "## Setup Checklist (Google AI Ultra)",
    `- **Aspect Ratio:** \`${plan.aspectRatio || "9:16"}\``,
    `- **Model:** Veo (Frames to Video **or** Ingredients to Video)`,
    `- **Start Frame:** \`${plan.character?.masterFrame || DEFAULT_REF}\``,
    `- **Character Sheet (optional Ingredient):** \`${plan.character?.characterSheet || "PROMPTS/ava/ava_character_sheet.png"}\``,
    `- **Voice Direction:** ${plan.voiceDirection || "Warm, bright, friendly conversational feminine voice."}`,
    `- **Negative Constraints:** ${plan.character?.negativeConstraints || "No text, no captions, no watermarks, no hair down."}`,
    "",
    "## Beats",
    "",
  ];

  const clipArgs = [];
  for (const beat of plan.beats || []) {
    const clipFile = `tmp/clips/${beat.id}.mp4`;
    clipArgs.push(clipFile);
    md.push(`### ${beat.label || beat.id} (${beat.durationSeconds}s)`);
    if (beat.script) md.push(`- **Script:** ${beat.script}`);
    if (beat.gestureCue) md.push(`- **Gesture Cue:** ${beat.gestureCue}`);
    md.push("", "```text", beat.prompt, "```", "");
  }

  md.push(
    "## Post-Process & Brand Compose Command",
    "",
    "After downloading the beat clips from Google Flow into `tmp/clips/`, run:",
    "",
    "```powershell",
    `npm run ava:compose -- --clips "${clipArgs.join(",")}"${plan.audio ? ` --audio "${plan.audio}"` : ""}${plan.subtitles ? ` --srt "${plan.subtitles}"` : ""} --title "${plan.overlay?.title || DEFAULT_TITLE}" --subtitle "${plan.overlay?.subtitle || DEFAULT_SUBTITLE}" --out "tmp/${plan.id}_final.mp4"`,
    "```",
    ""
  );

  const output = md.join("\n");
  if (flags.out) {
    const absOut = path.resolve(flags.out);
    ensureDir(path.dirname(absOut));
    fs.writeFileSync(absOut, output, "utf8");
    console.log(`Wrote Google Flow prompt pack to ${absOut}`);
  } else {
    console.log(output);
  }
}

function guessMime(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "image/png";
}

async function pollOperation(opName, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/${opName}`;
  for (let attempt = 1; attempt <= 60; attempt++) {
    await new Promise((r) => setTimeout(r, 10000));
    const res = await fetch(url, { headers: { "x-goog-api-key": apiKey } });
    if (!res.ok) {
      throw new Error(`Poll failed (${res.status}): ${(await res.text()).slice(0, 400)}`);
    }
    const body = await res.json();
    if (body.done) {
      if (body.error) {
        throw new Error(`Veo generation error: ${JSON.stringify(body.error)}`);
      }
      return body;
    }
    console.log(`  ...still rendering (attempt ${attempt}/60)`);
  }
  throw new Error(`Timed out waiting for Veo operation: ${opName}`);
}

async function cmdRenderVeo(flags) {
  loadDotEnv();
  const planPath = flags.plan;
  if (!planPath) {
    throw new Error("Usage: render-veo --plan <beats.json> [--ref <png>] [--out <dir>] [--model <name>] [--aspect 9:16] [--dry-run] [--auto-compose]");
  }
  const absPlan = path.resolve(planPath);
  const plan = JSON.parse(fs.readFileSync(absPlan, "utf8"));
  const refPath = path.resolve(flags.ref || plan.character?.masterFrame || DEFAULT_REF);
  const outDir = path.resolve(flags.out || path.join("tmp", "clips"));
  const model = String(flags.model || DEFAULT_MODEL);
  const aspectRatio = String(flags.aspect || plan.aspectRatio || "9:16");
  const dryRun = Boolean(flags["dry-run"]);

  if (!fs.existsSync(refPath)) {
    throw new Error(`Reference image not found: ${refPath}`);
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predictLongRunning`;
  const beats = plan.beats || [];
  if (!beats.length) throw new Error(`No beats found in ${absPlan}`);

  const summary = {
    endpoint,
    model,
    aspectRatio,
    referenceImage: refPath,
    referenceMime: guessMime(refPath),
    referenceBytes: fs.statSync(refPath).size,
    outputDir: outDir,
    beats: beats.map((b) => ({
      id: b.id,
      durationSeconds: b.durationSeconds,
      outputFile: path.join(outDir, `${b.id}.mp4`),
      promptPreview: b.prompt.slice(0, 120) + (b.prompt.length > 120 ? "..." : ""),
    })),
  };

  if (dryRun) {
    console.log("DRY RUN — Gemini/Veo request plan (no API call made):");
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to your environment or .env, or use --dry-run / Google Flow (flow-pack)."
    );
  }

  ensureDir(outDir);
  const imageBase64 = fs.readFileSync(refPath).toString("base64");
  const mimeType = guessMime(refPath);
  const generatedClips = [];

  for (const beat of beats) {
    const outFile = path.join(outDir, `${beat.id}.mp4`);
    console.log(`Submitting beat "${beat.id}" (${beat.durationSeconds}s) to ${model}...`);
    const payload = {
      instances: [
        {
          prompt: beat.prompt,
          image: {
            bytesBase64Encoded: imageBase64,
            mimeType,
          },
        },
      ],
      parameters: {
        aspectRatio,
        durationSeconds: Math.min(8, Math.max(4, Number(beat.durationSeconds) || 8)),
      },
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`Veo submit failed for ${beat.id} (${res.status}): ${(await res.text()).slice(0, 500)}`);
    }

    const op = await res.json();
    if (!op.name) {
      throw new Error(`Unexpected Veo response (missing operation name): ${JSON.stringify(op).slice(0, 400)}`);
    }
    console.log(`  Operation started: ${op.name}`);
    const done = await pollOperation(op.name, apiKey);

    const sample =
      done.response?.generateVideoResponse?.generatedSamples?.[0] ||
      done.response?.generatedSamples?.[0];
    const uri = sample?.video?.uri;
    const b64 = sample?.video?.bytesBase64Encoded;

    if (b64) {
      fs.writeFileSync(outFile, Buffer.from(b64, "base64"));
    } else if (uri) {
      const dl = await fetch(uri, { headers: { "x-goog-api-key": apiKey } });
      if (!dl.ok) throw new Error(`Failed downloading clip for ${beat.id}: HTTP ${dl.status}`);
      const buf = Buffer.from(await dl.arrayBuffer());
      fs.writeFileSync(outFile, buf);
    } else {
      throw new Error(`Completed operation for ${beat.id} had no video URI or base64 payload.`);
    }

    console.log(`  Saved clip: ${outFile}`);
    generatedClips.push(outFile);
  }

  const finalOut = path.join(outDir, `${plan.id || "ava"}_final.mp4`);
  if (flags["auto-compose"]) {
    cmdCompose({
      clips: generatedClips.join(","),
      audio: plan.audio,
      srt: plan.subtitles,
      title: plan.overlay?.title || DEFAULT_TITLE,
      subtitle: plan.overlay?.subtitle || DEFAULT_SUBTITLE,
      out: finalOut,
    });
  } else {
    console.log(
      `\nAll beats rendered! Compose with:\nnpm run ava:compose -- --clips "${generatedClips.join(",")}"${plan.audio ? ` --audio "${plan.audio}"` : ""}${plan.subtitles ? ` --srt "${plan.subtitles}"` : ""} --out "${finalOut}"`
    );
  }
}

function cmdCompose(flags) {
  const outPath = flags.out;
  if (!outPath) {
    throw new Error(
      "Usage: compose --out <out.mp4> (--clips a.mp4,b.mp4 | --video base.mp4 | --image master.png) [--audio voice.wav] [--srt subs.srt] [--title ...] [--subtitle ...] [--duration sec] [--width 1080] [--height 1920] [--fps 30]"
    );
  }
  const hasClips = Boolean(flags.clips);
  const hasVideo = Boolean(flags.video);
  const hasImage = Boolean(flags.image);
  if ([hasClips, hasVideo, hasImage].filter(Boolean).length !== 1) {
    throw new Error("Provide exactly one input mode: --clips, --video, or --image.");
  }

  const ffmpeg = findBinary("ffmpeg");
  const ffprobe = findBinary("ffprobe");
  const absOut = path.resolve(outPath);
  ensureDir(path.dirname(absOut));

  const width = Number.parseInt(flags.width || "1080", 10);
  const height = Number.parseInt(flags.height || "1920", 10);
  const fps = Number.parseInt(flags.fps || "30", 10);
  const title = flags.title !== undefined ? String(flags.title) : DEFAULT_TITLE;
  const subtitle = flags.subtitle !== undefined ? String(flags.subtitle) : DEFAULT_SUBTITLE;

  const absAudio = flags.audio ? path.resolve(flags.audio) : null;
  if (absAudio && !fs.existsSync(absAudio)) throw new Error(`Audio file not found: ${absAudio}`);

  const absSrt = flags.srt ? path.resolve(flags.srt) : null;
  if (absSrt && !fs.existsSync(absSrt)) throw new Error(`SRT file not found: ${absSrt}`);

  let targetDuration = flags.duration ? Number.parseFloat(flags.duration) : 0;
  if (!targetDuration && absAudio) {
    targetDuration = probeMedia(ffprobe, absAudio).duration;
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ava-compose-"));
  try {
    const assFileName = "overlays.ass";
    const assFullPath = path.join(tmpDir, assFileName);
    const assFilter = `subtitles=${assFileName}`;

    const args = ["-y"];
    let filterComplex = "";
    let hasNativeAudio = false;

    if (hasClips) {
      const clipList = String(flags.clips)
        .split(",")
        .map((c) => path.resolve(c.trim()))
        .filter(Boolean);
      if (!clipList.length) throw new Error("No valid clip paths supplied to --clips.");
      for (const c of clipList) {
        if (!fs.existsSync(c)) throw new Error(`Clip not found: ${c}`);
      }

      let sumDuration = 0;
      let allHaveAudio = true;
      for (const c of clipList) {
        const meta = probeMedia(ffprobe, c);
        sumDuration += meta.duration;
        if (!meta.audioCodec) allHaveAudio = false;
        args.push("-i", c);
      }
      if (!targetDuration) targetDuration = sumDuration;
      hasNativeAudio = !absAudio && allHaveAudio;

      const scaleParts = clipList.map(
        (_, i) =>
          `[${i}:v]scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},setsar=1,fps=${fps},format=yuv420p[v${i}]`
      );
      const concatInputs = clipList
        .map((_, i) => (hasNativeAudio ? `[v${i}][${i}:a]` : `[v${i}]`))
        .join("");
      const concatOut = hasNativeAudio ? "[vcat][acat]" : "[vcat]";
      filterComplex = [
        ...scaleParts,
        `${concatInputs}concat=n=${clipList.length}:v=1:a=${hasNativeAudio ? 1 : 0}${concatOut}`,
        `[vcat]${assFilter}[vout]`,
      ].join(";");

      if (absAudio) args.push("-i", absAudio);
    } else if (hasVideo) {
      const absVideo = path.resolve(flags.video);
      if (!fs.existsSync(absVideo)) throw new Error(`Video not found: ${absVideo}`);
      const meta = probeMedia(ffprobe, absVideo);
      if (!targetDuration) targetDuration = meta.duration;
      hasNativeAudio = !absAudio && Boolean(meta.audioCodec);

      args.push("-stream_loop", "-1", "-i", absVideo);
      if (absAudio) args.push("-i", absAudio);

      filterComplex = `[0:v]scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height},setsar=1,fps=${fps},format=yuv420p,${assFilter}[vout]`;
    } else if (hasImage) {
      const absImage = path.resolve(flags.image);
      if (!fs.existsSync(absImage)) throw new Error(`Image not found: ${absImage}`);
      if (!targetDuration) targetDuration = 25;

      const totalFrames = Math.max(1, Math.ceil(targetDuration * fps));
      // Subtle studio breathing push-in (1.00 -> 1.045) keeping face nicely centered
      args.push("-loop", "1", "-framerate", String(fps), "-i", absImage);
      if (absAudio) args.push("-i", absAudio);

      const zoomExpr = `1+0.045*(on/${totalFrames})`;
      const preW = Math.round(width * 1.12);
      const preH = Math.round(height * 1.12);
      filterComplex = [
        `[0:v]scale=${preW}:${preH}:force_original_aspect_ratio=increase,crop=${preW}:${preH},`,
        `zoompan=z='${zoomExpr}':x='iw/2-(iw/zoom/2)':y='ih*0.36-(ih/zoom*0.36)':d=1:s=${width}x${height}:fps=${fps},`,
        `setsar=1,format=yuv420p,${assFilter}[vout]`,
      ].join("");
    }

    const assContent = buildOverlayAss({
      width,
      height,
      duration: targetDuration || 25,
      title,
      subtitle,
      srtPath: absSrt,
    });
    fs.writeFileSync(assFullPath, assContent, "utf8");

    args.push("-filter_complex", filterComplex, "-map", "[vout]");

    if (absAudio) {
      const audioInputIdx = hasClips ? String(flags.clips).split(",").filter(Boolean).length : 1;
      args.push("-map", `${audioInputIdx}:a:0`, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2");
    } else if (hasNativeAudio && hasClips) {
      args.push("-map", "[acat]", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2");
    } else if (hasNativeAudio && hasVideo) {
      args.push("-map", "0:a:0", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2");
    }

    if (targetDuration > 0) {
      args.push("-t", targetDuration.toFixed(3));
    }

    args.push(
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "20",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      absOut
    );

    console.log(`Rendering ${absOut} (${width}x${height} @ ${fps}fps, ~${targetDuration.toFixed(2)}s)...`);
    runBin(ffmpeg, args, { cwd: tmpDir });

    const outMeta = probeMedia(ffprobe, absOut);
    console.log("Rendered output verified:", JSON.stringify({ file: absOut, bytes: fs.statSync(absOut).size, ...outMeta }, null, 2));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function printHelp() {
  console.log(`Ava Sterling Studio CLI (VetTV News)

Commands:
  extract-refs --video <mp4> --out <dir> [--frames 2,4,8] [--extract-audio]
  flow-pack    --plan <beats.json> [--out <md>]
  render-veo   --plan <beats.json> [--ref <png>] [--out <dir>] [--model ${DEFAULT_MODEL}] [--aspect 9:16] [--dry-run] [--auto-compose]
  compose      --out <mp4> (--clips a.mp4,b.mp4 | --video base.mp4 | --image master.png) [--audio voice.wav] [--srt subs.srt] [--title "..."] [--subtitle "..."] [--duration sec] [--width 1080] [--height 1920] [--fps 30]
`);
}

async function main() {
  const { command, flags } = parseArgs(process.argv.slice(2));
  switch (command) {
    case "extract-refs":
      cmdExtractRefs(flags);
      break;
    case "flow-pack":
      cmdFlowPack(flags);
      break;
    case "render-veo":
      await cmdRenderVeo(flags);
      break;
    case "compose":
      cmdCompose(flags);
      break;
    case "help":
    case "--help":
    case "-h":
      printHelp();
      break;
    default:
      console.error(`Unknown command: ${command}`);
      printHelp();
      process.exit(1);
  }
}

main().catch((err) => {
  console.error(`ERROR: ${err.message}`);
  process.exit(1);
});
