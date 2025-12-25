import { useParallax } from "../../hooks/useParallax";

export default function ParallaxLayer({ image, speed, zIndex }) {
  const y = useParallax(speed);

  return (
    <div
  className="absolute inset-0 bg-no-repeat bg-bottom bg-cover"
  style={{
    backgroundImage: `url(${image})`,
    transform: `translateY(${y}px)`,
    zIndex,
  }}
/>
  );
}
