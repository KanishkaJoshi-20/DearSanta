import ParallaxLayer from "./ParallaxLayer";

import sky from "../../assets/images/background/sky.webp";
import moon from "../../assets/images/background/moon.png";
import mountain from "../../assets/images/background/mountain.jpg";
import tree from "../../assets/images/background/tree.png";
import house from "../../assets/images/background/house.png";

export default function ParallaxScene() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-sky-900">
      
      <ParallaxLayer image={sky} speed={0.1} zIndex={1} />
      <ParallaxLayer image={moon} speed={0.15} zIndex={2} />
      <ParallaxLayer image={mountain} speed={0.25} zIndex={3} />
      <ParallaxLayer image={tree} speed={0.4} zIndex={4} />
      <ParallaxLayer image={house} speed={0.55} zIndex={5} />

    </div>
  );
}
