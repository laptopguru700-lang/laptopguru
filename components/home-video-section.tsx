import { Reveal } from "./reveal";

export function HomeVideoSection() {
  return (
    <section className="home-video-section section-pad">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> LAPTOP GURU VIDEO</p>
            <h2>
              Get to know
              <br />
              <span>our repair centre.</span>
            </h2>
          </div>
          <p className="section-intro">
            Watch the Laptop Guru promotional video and explore the shop.
          </p>
        </Reveal>
        <Reveal className="home-video-player" delay={80}>
          <video
            aria-label="Laptop Guru promotional video"
            controls
            playsInline
            preload="metadata"
            poster="/laptop-guru-workshop.jpeg"
          >
            <source
              src="/laptop-guru-ad-new-voice.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML video.
          </video>
        </Reveal>
      </div>
    </section>
  );
}
