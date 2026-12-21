// Gerado de `game/actions/PickBoxAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is } from "@ddt/flash/as3";
import { SimpleBox } from "../objects/SimpleBox";
import type { GamePlayer } from "../objects/GamePlayer";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";

export class PickBoxAction {
  declare executed: boolean;
  declare _time: number;
  declare _boxid: number;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this._time = param2;
    this._boxid = param1;
  }

  get time(): number {
    return this._time;
  }

  execute(param1: GamePlayer): void {
    this.executed = true;
    var _loc2_: PhysicalObj = param1.map.getPhysical(this._boxid);
    if ($is(_loc2_, SimpleBox)) {
      (_loc2_ as SimpleBox).pickByLiving(param1.info);
    }
  }

}
$class(PickBoxAction, "game.actions.PickBoxAction", {
  fields(this: PickBoxAction) {
    this.executed = false;
    this._time ??= 0;
    this._boxid ??= 0;
  },
  describe: "v:executed:Boolean;a:time:int:readonly",
});
