// src/components/GameCanvas.jsx
import { useEffect, useRef } from "react";
import GameManager from "../game/GameManager";

export default function GameCanvas() {
  const gameRef = useRef(null);

  useEffect(() => {
    if (!gameRef.current) {
      gameRef.current = new GameManager("game-container");
    }

    return () => {
      gameRef.current?.destroy();
      gameRef.current = null;
    };
  }, []);

  return <div id="game-container" className="w-full h-full" />;
}
