import React, { useState } from "react";
import { FaPlay } from "react-icons/fa";
import videos from "@utils/siteSettings/video-testimonials.json";

const VideoTestimonialsSection: React.FC = () => {
  // The YouTube player only loads once a visitor presses play.
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section className="lg-section" id="video-testimonials">
      <div className="lg-container">
        <div className="lg-section-head">
          <span className="lg-eyebrow-plain">VIDEO TESTIMONIALS</span>
          <h2 className="lg-section-title">
            Hear It From <em>Our Patients</em>
          </h2>
          <p className="lg-section-sub">
            Patient stories and treatments from our clinic, on video.
          </p>
        </div>

        <div className="lg-video-grid">
          {videos.map((v) => (
            <article className="lg-video-card" key={v.id}>
              <div className="lg-video-frame">
                {playing === v.id ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                    title={v.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(v.id)}
                    aria-label={`Play video: ${v.title}`}
                  >
                    <img src={v.poster} alt="" loading="lazy" />
                    <span className="lg-video-play"><FaPlay /></span>
                  </button>
                )}
              </div>
              <div className="lg-video-body">
                <span>{v.tag}</span>
                <h3>{v.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonialsSection;
