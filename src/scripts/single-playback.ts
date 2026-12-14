// Only one video plays at a time: starting a Vimeo embed or a native <video> with
// controls pauses every other one on the page. Decorative autoplay loops are left alone.
// Uses Vimeo's postMessage player API, so no SDK is loaded.

const VIMEO_ORIGIN = 'https://player.vimeo.com';

const vimeoFrames = () =>
  [...document.querySelectorAll<HTMLIFrameElement>('iframe[src^="https://player.vimeo.com/"]')];

const nativeVideos = () =>
  [...document.querySelectorAll<HTMLVideoElement>('video')].filter((v) => !v.loop);

const post = (frame: HTMLIFrameElement, data: object) =>
  frame.contentWindow?.postMessage(JSON.stringify(data), VIMEO_ORIGIN);

function pauseAllExcept(current: HTMLIFrameElement | HTMLVideoElement) {
  for (const f of vimeoFrames()) if (f !== current) post(f, { method: 'pause' });
  for (const v of nativeVideos()) if (v !== current && !v.paused) v.pause();
}

const subscribe = (frame: HTMLIFrameElement) => post(frame, { method: 'addEventListener', value: 'play' });

window.addEventListener('message', (e) => {
  if (e.origin !== VIMEO_ORIGIN) return;
  let data: { event?: string } = {};
  try {
    data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
  } catch {
    return;
  }
  const frame = vimeoFrames().find((f) => f.contentWindow === e.source);
  if (!frame) return;
  if (data.event === 'ready') subscribe(frame);
  else if (data.event === 'play') pauseAllExcept(frame);
});

// Players that finished loading before this script ran have already sent "ready".
vimeoFrames().forEach(subscribe);

for (const v of nativeVideos()) v.addEventListener('play', () => pauseAllExcept(v));
