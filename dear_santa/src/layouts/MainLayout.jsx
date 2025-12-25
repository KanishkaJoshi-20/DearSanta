import ParallaxScene from "../components/parallax/ParallaxScene";

export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      
      {/* Snowfall (later) */}
      {/* <Snowfall /> */}

      {/* Parallax World (later) */}
      <ParallaxScene />

      {/* Flying Santa (later) */}
      {/* <SantaFly /> */}

      {/* Page Content */}
      <main className="relative z-10">
        {children}
      </main>

    </div>
  );
}
