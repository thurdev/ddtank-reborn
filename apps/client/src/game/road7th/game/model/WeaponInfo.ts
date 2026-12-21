// Gerado de `road7th/game/model/WeaponInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class WeaponInfo {
  declare _armMaxAngle: number;
  declare _armMinAngle: number;

  constructor() {
    $init(this);
  }

  get armMaxAngle(): number {
    return this._armMaxAngle;
  }

  set armMaxAngle(value: number) {
    value = +value;
    if (this._armMaxAngle == value) {
      return;
    }
    this._armMaxAngle = value;
  }

  get armMinAngle(): number {
    return this._armMinAngle;
  }

  set armMinAngle(value: number) {
    value = +value;
    if (this._armMinAngle == value) {
      return;
    }
    this._armMinAngle = value;
  }

}
$class(WeaponInfo, "road7th.game.model.WeaponInfo", {
  fields(this: WeaponInfo) {
    this._armMaxAngle ??= NaN;
    this._armMinAngle = 30;
  },
  describe: "a:armMaxAngle:Number:readwrite;a:armMinAngle:Number:readwrite",
});
