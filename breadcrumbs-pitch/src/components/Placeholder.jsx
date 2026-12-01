import Icon from "./Icon.jsx";

// Shows an image when `src` is set; otherwise a clearly-labelled dashed placeholder.
export default function Placeholder({ src, alt = "", label = "Add image", icon = "camera", round = false, className = "", style }) {
  if (src) {
    return <img src={src} alt={alt} className={`ph-img ${round ? "round" : ""} ${className}`} style={style} />;
  }
  return (
    <div className={`ph ${round ? "round" : ""} ${className}`} style={style} role="img" aria-label={label}>
      <Icon name={icon} size={round ? 34 : 30} />
      <span>{label}</span>
    </div>
  );
}
