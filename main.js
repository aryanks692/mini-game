import Phaser from "phaser"
import { LoadingScene } from "./scenes/LoadingScene.js"
import { TitleScene } from "./scenes/TitleScene.js"
import { GameScene } from "./scenes/GameScene.js"
import { VictoryScene } from "./scenes/VictoryScene.js"
import { GameOverScene } from "./scenes/GameOverScene.js"
import { PauseScene } from "./scenes/PauseScene.js"
import { screenSize, debugConfig } from "./gameConfig.json"

const config = {
  type: Phaser.AUTO,
  width: screenSize.width.value,
  height: screenSize.height.value,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: {
      fps: 120,
      debug: debugConfig.debug.value,
    },
  },
  scene: [LoadingScene, TitleScene, GameScene, VictoryScene, GameOverScene, PauseScene],
}

export default new Phaser.Game(config)
