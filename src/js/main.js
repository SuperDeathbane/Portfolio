document.querySelectorAll("video[data-video-src]").forEach((video) => {
  const source = video.dataset.videoSrc;

  if (source) {
    video.src = source;
  }
});