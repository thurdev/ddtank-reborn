// Gerado de `road7th/game/actions/BombAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { BombActionType } from "./BombActionType";
import type { SimpleBomb } from "../object/SimpleBomb";
import type { GameInfo } from "../model/GameInfo";

export class BombAction {
  declare _time: number;
  declare _type: number;
  declare _param1: number;
  declare _param2: number;
  declare _param3: number;
  declare _param4: number;

  constructor(time: number, type: number, param1: number, param2: number, param3: number, param4: number) {
    time |= 0; type |= 0; param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    $init(this);
    this._time = time;
    this._type = type;
    this._param1 = param1;
    this._param2 = param2;
    this._param3 = param3;
    this._param4 = param4;
  }

  get time(): number {
    return this._time;
  }

  get type(): number {
    return this._type;
  }

  execute(ball: SimpleBomb, game: GameInfo): void {
    switch (this._type) {
      case BombActionType.BOMB:
        ball.x = this._param1;
        ball.y = this._param2;
        ball.bomb();
        break;
      case BombActionType.FLY_OUT:
        ball.die();
    }
  }

}
$class(BombAction, "road7th.game.actions.BombAction", {
  fields(this: BombAction) {
    this._time ??= 0;
    this._type ??= 0;
    this._param1 ??= 0;
    this._param2 ??= 0;
    this._param3 ??= 0;
    this._param4 ??= 0;
  },
  describe: "v:_param2:int;v:_param3:int;v:_param4:int;a:time:int:readonly;a:type:int:readonly",
});
