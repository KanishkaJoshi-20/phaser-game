// src/pages/GamePage.jsx
import GameCanvas from "../components/GameCanvas";

export default function GamePage() {
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <GameCanvas />
    </div>
  );
}
