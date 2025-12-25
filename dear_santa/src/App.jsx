import { useState } from "react";
import SantaIntro from "./components/santa/SantaIntro";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && (
        <SantaIntro onEnter={() => setShowIntro(false)} />
      )}

      {!showIntro && (
        <MainLayout>
          <div className="h-screen flex items-center justify-center">
            🎄 DearSanta World Starts Here 🎅
          </div>
        </MainLayout>
      )}
    </>
  );
}
