// Gerado de `ddt/data/OpitionEnum.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PlayerManager } from "../manager/PlayerManager";

export class OpitionEnum {
  static readonly RefusedBeFriend: number = 1;
  static readonly RefusedPrivateChat: number = 4;
  static readonly IsShowPetSprite: number = 64;

  constructor() {
    $init(this);
  }

  static setOpitionState(param1: boolean, param2: number): number {
    param2 |= 0;
    var _loc3_: number = PlayerManager.Instance.Self.OptionOnOff;
    if (param1) {
      _loc3_ |= param2;
    }
    else {
      _loc3_ = ~param2 & _loc3_;
    }
    return _loc3_;
  }

}
$class(OpitionEnum, "ddt.data.OpitionEnum");
