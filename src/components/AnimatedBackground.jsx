export default function AnimatedBackground() {
  return (
    <div className="hero-bg-animation">
      {/* Floating blurry shapes */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>

      {/* Focal ambient rotating shape */}
      <div className="shape-focus"></div>

      {/* Geometric shapes */}
      <div className="geo-shape geo-1"></div>
      <div className="geo-shape geo-2"></div>

      {/* Rising particles */}
      <div className="particles">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>
    </div>
  );
}
