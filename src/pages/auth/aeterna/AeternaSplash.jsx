import { Logo, Wordmark } from './AeternaLogo';

export default function AeternaSplash() {
  return (
    <section className="screen splash">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <div className="brand">
        <Logo />
        <Wordmark className="wordmark" />
        <div className="tagline">BUILD BEYOND</div>
        <div className="loading-area" role="status">
          <div className="loader" />
          <p>INITIALIZING EXPERIENCE</p>
          <div className="progress" aria-hidden="true"><i /></div>
        </div>
      </div>
      <div className="bottom-text">
        <span>INNOVATION</span>
        <span className="separator">•</span>
        <span>BEYOND LIMITS</span>
      </div>
    </section>
  );
}
