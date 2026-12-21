// Gerado de `road7th/game/view/goods/TrainerWeapon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../../phy/object/PhysicalObj";
import { ClassUtils } from "../../../utils/ClassUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class TrainerWeapon extends PhysicalObj {
  declare _weaponAsset: MovieClip;

  constructor(id: number = 100001, layerType: number = 1, mass: number = 1, gravityFactor: number = 1, windFactor: number = 1, airResitFactor: number = 1) {
    id |= 0; layerType |= 0; mass = +mass; gravityFactor = +gravityFactor; windFactor = +windFactor; airResitFactor = +airResitFactor;
    super(id, layerType, mass, gravityFactor, windFactor, airResitFactor);
    this.init();
  }

  init(): void {
    this._weaponAsset = ClassUtils.CreatInstance("asset.trainer.TrainerWeaponAsset");
    this.addChild(this._weaponAsset);
  }

  dispose(): void {
    if (Boolean(this._weaponAsset) && Boolean(this._weaponAsset.parent)) {
      this._weaponAsset.parent.removeChild(this._weaponAsset);
    }
    this._weaponAsset = null;
    super.dispose();
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(TrainerWeapon, "road7th.game.view.goods.TrainerWeapon", {
  fields(this: TrainerWeapon) {
    this._weaponAsset ??= null;
  },
});
