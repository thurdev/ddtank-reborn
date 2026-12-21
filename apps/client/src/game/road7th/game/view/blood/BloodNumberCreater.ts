// Gerado de `road7th/game/view/blood/BloodNumberCreater.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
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
    for (var i: number = 0; i < 10; i++) {
      this.redData.push(ComponentFactory.Instance.creatBitmapData("asset.game.bloodNUm" + i + "Asset"));
      this.greenData.push(ComponentFactory.Instance.creatBitmapData("asset.game.bloodNUma" + i + "Asset"));
    }
  }

  createGreenNum(value: number): Bitmap {
    value |= 0;
    return new Bitmap(this.greenData[value]);
  }

  createRedNum(value: number): Bitmap {
    value |= 0;
    return new Bitmap(this.redData[value]);
  }

  dispose(): void {
    for (var i: number = 0; i < 10; i++) {
      this.redData[i].dispose();
      this.redData[i] = null;
      this.greenData[i].dispose();
      this.greenData[i] = null;
    }
  }

}
$class(BloodNumberCreater, "road7th.game.view.blood.BloodNumberCreater", {
  fields(this: BloodNumberCreater) {
    this.greenData ??= null;
    this.redData ??= null;
  },
});
