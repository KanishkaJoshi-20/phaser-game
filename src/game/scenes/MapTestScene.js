import Phaser from "phaser";

export default class MapTestScene extends Phaser.Scene {
  constructor() {
    super("MapTestScene");
  }

  preload() {
  this.load.tilemapTiledJSON(
    "cityMap",
    "assets/maps/cityMap.json"
  );

  this.load.image(
    "galletcity_tiles",
    "assets/tiles/galletcity_tiles.png"
  );
}

  create() {
  const map = this.make.tilemap({ key: "cityMap" });

  const tileset = map.addTilesetImage(
    "galletcity_tiles",
    "galletcity_tiles"
  );

  if (!tileset) {
    console.error("Tileset not found!");
    return;
  }

  const roads = map.createLayer("Roads", tileset, 0, 0);
  const sidewalk = map.createLayer("SideWalk", tileset, 0, 0);
  const buildings = map.createLayer("Buildings", tileset, 0, 0);

  const collisionLayer = map.createLayer("Collision", tileset, 0, 0);
  if (collisionLayer) {
    collisionLayer.setVisible(false);
  }
}
}