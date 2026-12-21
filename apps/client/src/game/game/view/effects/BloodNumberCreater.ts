// Gerado de `game/view/effects/BloodNumberCreater.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class BloodNumberCreater {
  declare greenData: BitmapData[];
  declare redData: BitmapData[];

  constructor() {
    $init(this);
    this.init();
  }

  init(): void {
    this.redData = [];
    this.greenData = [];
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      this.redData.push(ComponentFactory.Instance.creatBitmapData("asset.game.bloodNUm" + _loc1_ + "Asset"));
      this.greenData.push(ComponentFactory.Instance.creatBitmapData("asset.game.bloodNUma" + _loc1_ + "Asset"));
      _loc1_++;
    }
  }

  createGreenNum(param1: number): Bitmap {
    param1 |= 0;
    return new Bitmap(this.greenData[param1]);
  }

  createRedNum(param1: number): Bitmap {
    param1 |= 0;
    return new Bitmap(this.redData[param1]);
  }

  dispose(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      this.redData[_loc1_].dispose();
      this.redData[_loc1_] = null;
      this.greenData[_loc1_].dispose();
      this.greenData[_loc1_] = null;
      _loc1_++;
    }
  }

}
$class(BloodNumberCreater, "game.view.effects.BloodNumberCreater", {
  fields(this: BloodNumberCreater) {
    this.greenData ??= null;
    this.redData ??= null;
  },
});
