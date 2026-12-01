// Generic phone frame (matches the 393 × 852 Figma frame ratio).
export default function Phone({ children, width = 320, className = "", style }) {
  const height = Math.round((width * 852) / 393);
  return (
    <div className={`phone ${className}`} style={{ width, height, ...style }}>
      <div className="phone-screen">
        <div className="phone-notch" />
        {children}
      </div>
    </div>
  );
}
