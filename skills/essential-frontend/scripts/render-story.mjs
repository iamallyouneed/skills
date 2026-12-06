import { closeSync, lstatSync, openSync, realpathSync, unlinkSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const [input, destination, ...flags] = process.argv.slice(2);
if (!input || !destination || !flags.every((flag) => flag === '--wide')) {
  console.error('Usage: render-story.mjs <scratch/story.html> <scratch/new-video.mp4> [--wide]');
  process.exit(2);
}

const story = realpathSync(resolve(input));
const folder = dirname(story);
const video = resolve(destination);
if (realpathSync(dirname(video)) !== folder || !video.toLowerCase().endsWith('.mp4')) {
  throw new Error('The MP4 destination must be in the story’s scratch folder.');
}

const frames = join(folder, '.story-frames');
const output = join(folder, basename(video));
const lock = join(folder, '.essential-story.lock');

function alreadyExists(path) {
  try {
    lstatSync(path);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

const lockFd = openSync(lock, 'wx');
try {
  if (alreadyExists(frames) || alreadyExists(output)) {
    throw new Error('Choose an unused scratch folder and MP4 name.');
  }
  const script = fileURLToPath(new URL('../vendor/unslop/scripts/story.mjs', import.meta.url));
  const render = spawnSync(process.execPath, [script, story, output, ...flags], { stdio: 'inherit' });
  if (render.error) throw render.error;
  process.exitCode = render.status ?? 1;
} finally {
  closeSync(lockFd);
  unlinkSync(lock);
}
