// Gerado de `game/gametrainer/objects/TrainerWeapon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class TrainerWeapon extends PhysicalObj {
  declare _weaponAsset: MovieClip;

  constructor(param1: number, param2: number = 1, param3: number = 1, param4: number = 1, param5: number = 1, param6: number = 1) {
    param1 |= 0; param2 |= 0; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    super(param1, param2, param3, param4, param5, param6);
    this.init();
  }

  init(): void {
    this._weaponAsset = ComponentFactory.Instance.creat("asset.trainer.TrainerWeaponAsset");
    this.addChild(this._weaponAsset);
  }

  dispose(): void {
    if (this._weaponAsset && this._weaponAsset.parent) {
      this._weaponAsset.parent.removeChild(this._weaponAsset);
    }
    this._weaponAsset = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TrainerWeapon, "game.gametrainer.objects.TrainerWeapon", {
  fields(this: TrainerWeapon) {
    this._weaponAsset ??= null;
  },
});
