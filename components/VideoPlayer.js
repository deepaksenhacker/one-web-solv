function toEmbed(url) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

export default function VideoPlayer({ url, poster, title }) {
  const embed = url ? toEmbed(url) : null;
  return (
    <div className="video">
      {embed ? (
        <iframe src={embed} title={`${title} demo video`} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      ) : url ? (
        <video src={url} poster={poster} controls playsInline preload="metadata" />
      ) : (
        <>
          <img src={poster} alt="" />
          <div className="veil">
            <div className="play" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#050a1c"><path d="M8 5v14l11-7z" /></svg>
            </div>
            <b style={{ fontFamily: "var(--display)", fontSize: "1.3rem" }}>Demo video coming soon</b>
            <span style={{ color: "var(--muted)" }}>Ask us for a live walkthrough on WhatsApp.</span>
          </div>
        </>
      )}
    </div>
  );
}
