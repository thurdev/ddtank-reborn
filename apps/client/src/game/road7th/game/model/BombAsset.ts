// Gerado de `road7th/game/model/BombAsset.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BombAsset {
  declare crater: Bitmap;
  declare craterBrink: Bitmap;

  constructor() {
    $init(this);
  }

  dispose(): void {
    if (Boolean(this.crater) && Boolean(this.crater.bitmapData)) {
      this.crater.bitmapData.dispose();
      this.crater = null;
    }
    if (Boolean(this.craterBrink) && Boolean(this.craterBrink.bitmapData)) {
      this.craterBrink.bitmapData.dispose();
      this.craterBrink = null;
    }
  }

}
$class(BombAsset, "road7th.game.model.BombAsset", {
  fields(this: BombAsset) {
    this.crater ??= null;
    this.craterBrink ??= null;
  },
  describe: "v:crater:flash.display::Bitmap;v:craterBrink:flash.display::Bitmap",
});
