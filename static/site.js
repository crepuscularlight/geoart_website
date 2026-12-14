const copyButton = document.getElementById('copy');
copyButton?.addEventListener('click', async () => {
  const code = document.getElementById('bibtex');
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = 'Citation copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C (or Command+C) to copy.';
  }
});
const videos = [...document.querySelectorAll('#comparison-videos video')];
const playButton = document.getElementById('play-comparison');
const restartButton = document.getElementById('restart-comparison');
const comparisonStatus = document.getElementById('comparison-status');
if (videos.length && playButton && restartButton) {
  document.querySelector('.comparison-controls').hidden = false;
  const updateLabel = () => {
    playButton.textContent = videos.some(video => !video.paused) ? 'Pause all' : 'Play all';
  };
  const playAll = async () => {
    const results = await Promise.allSettled(videos.map(video => video.play()));
    if (results.some(result => result.status === 'rejected')) {
      videos.forEach(video => video.pause());
      comparisonStatus.textContent = 'Playback could not start. Use the controls on each video.';
    } else {
      comparisonStatus.textContent = '';
    }
    updateLabel();
  };
  playButton.addEventListener('click', async () => {
    if (videos.some(video => !video.paused)) {
      videos.forEach(video => video.pause());
    } else {
      const time = Math.min(...videos.map(video => video.currentTime));
      videos.forEach(video => { video.currentTime = time; });
      await playAll();
    }
    updateLabel();
  });
  restartButton.addEventListener('click', async () => {
    videos.forEach(video => { video.currentTime = 0; });
    await playAll();
  });
  videos.forEach(video => {
    video.addEventListener('play', updateLabel);
    video.addEventListener('pause', updateLabel);
  });
}
