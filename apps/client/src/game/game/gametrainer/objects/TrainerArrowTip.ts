// Gerado de `game/gametrainer/objects/TrainerArrowTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class TrainerArrowTip extends PhysicalObj {
  declare _bannerAsset: MovieClip;

  constructor(param1: number, param2: number = 1, param3: number = 1, param4: number = 1, param5: number = 1, param6: number = 1) {
    param1 |= 0; param2 |= 0; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    super(param1, param2, param3, param4, param5, param6);
    this.init();
  }

  init(): void {
    this._bannerAsset = ComponentFactory.Instance.creat("asset.trainer.TrainerArrowAsset");
    this.addChild(this._bannerAsset);
  }

  gotoAndStopII(param1: number): void {
    param1 |= 0;
    if (this._bannerAsset) {
      this._bannerAsset.gotoAndStop(param1);
    }
  }

  dispose(): void {
    if (this._bannerAsset) {
      if (this._bannerAsset.parent) {
        this._bannerAsset.parent.removeChild(this._bannerAsset);
      }
    }
    this._bannerAsset = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TrainerArrowTip, "game.gametrainer.objects.TrainerArrowTip", {
  fields(this: TrainerArrowTip) {
    this._bannerAsset ??= null;
  },
});
