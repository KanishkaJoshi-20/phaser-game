// src/game/GameManager.js
import Phaser from "phaser";
import MapTestScene from "./scenes/MapTestScene";

export default class GameManager {
  constructor(containerId) {
    this.game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: "game-container",
      width: 800,
      height: 500,
      parent: containerId,
      backgroundColor: "#000000",
      scene: [MapTestScene],
    });
  }

  destroy() {
    this.game.destroy(true);
  }
}
