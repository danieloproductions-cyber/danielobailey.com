// Keep every play link usable on YouTube without JavaScript. Load the
// embedded player only when a visitor chooses to watch or jump to a chapter.
const player = document.querySelector('#player');
const youtube = document.querySelector('#youtube');

function playInterview(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = new URL(event.currentTarget.href);
  const start = parseInt(link.searchParams.get('t'), 10) || 0;
  const video = link.searchParams.get('v');
  const frame = document.createElement('iframe');
  frame.title = 'The Daniel Show with Timothy Ferris';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = 'https://www.youtube-nocookie.com/embed/' + video + '?autoplay=1&playsinline=1&start=' + start;

  event.preventDefault();
  youtube.href = link.href;
  player.replaceChildren(frame);
  frame.focus({ preventScroll: true });
  player.scrollIntoView({ block: 'nearest' });
}

document.querySelectorAll('.poster, #chapters a').forEach(link => {
  link.addEventListener('click', playInterview);
});

// If the archive's WebP rendition is unavailable, try the original scan.
const portrait = document.querySelector('.portrait img');
if (portrait) {
  const useOriginal = () => { portrait.src = portrait.parentElement.href; };
  if (portrait.complete && !portrait.naturalWidth) useOriginal();
  else portrait.addEventListener('error', useOriginal, { once: true });
}
