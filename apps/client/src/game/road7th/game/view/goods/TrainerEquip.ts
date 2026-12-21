// Gerado de `road7th/game/view/goods/TrainerEquip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../../phy/object/PhysicalObj";
import { Trainer } from "../../../Trainer";
import { ClassUtils } from "../../../utils/ClassUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class TrainerEquip extends PhysicalObj {
  declare _equipAsset: MovieClip;

  constructor(id: number = 100001, layerType: number = 1, mass: number = 1, gravityFactor: number = 1, windFactor: number = 1, airResitFactor: number = 1) {
    id |= 0; layerType |= 0; mass = +mass; gravityFactor = +gravityFactor; windFactor = +windFactor; airResitFactor = +airResitFactor;
    super(id, layerType, mass, gravityFactor, windFactor, airResitFactor);
    this.init();
  }

  init(): void {
    if (Trainer.self.sex == "male") {
      this._equipAsset = ClassUtils.CreatInstance("asset.trainer.TrainerManEquipAsset");
    }
    else {
      this._equipAsset = ClassUtils.CreatInstance("asset.trainer.TrainerWomanEquipAsset");
    }
    this.addChild(this._equipAsset);
  }

  dispose(): void {
    if (Boolean(this._equipAsset) && Boolean(this._equipAsset.parent)) {
      this._equipAsset.parent.removeChild(this._equipAsset);
    }
    this._equipAsset = null;
    super.dispose();
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(TrainerEquip, "road7th.game.view.goods.TrainerEquip", {
  fields(this: TrainerEquip) {
    this._equipAsset ??= null;
  },
});
