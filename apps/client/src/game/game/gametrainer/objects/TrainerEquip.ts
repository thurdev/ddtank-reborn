// Gerado de `game/gametrainer/objects/TrainerEquip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class TrainerEquip extends PhysicalObj {
  declare _equip: MovieClip;

  constructor(param1: number, param2: number = 1, param3: number = 1, param4: number = 1, param5: number = 1, param6: number = 1) {
    param1 |= 0; param2 |= 0; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    super(param1, param2, param3, param4, param5, param6);
    this.init();
  }

  init(): void {
    var _loc1_: string = !!PlayerManager.Instance.Self.Sex ? "asset.trainer.TrainerManEquipAsset" : "asset.trainer.TrainerWomanEquipAsset";
    this._equip = ComponentFactory.Instance.creat(_loc1_);
    this.addChild(this._equip);
  }

  dispose(): void {
    if (this._equip && this._equip.parent) {
      this._equip.parent.removeChild(this._equip);
    }
    this._equip = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TrainerEquip, "game.gametrainer.objects.TrainerEquip", {
  fields(this: TrainerEquip) {
    this._equip ??= null;
  },
});
