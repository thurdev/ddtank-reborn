// Gerado de `game/actions/FocusInLivingAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import type { GameLiving } from "../objects/GameLiving";

export class FocusInLivingAction extends BaseAction {
  declare _gameLiving: GameLiving;

  constructor(param1: GameLiving) {
    super();
    this._gameLiving = param1;
  }

  execute(): void {
    if (this._gameLiving) {
      this._gameLiving.needFocus(0, 0, { "priority": 3 });
    }
    this._isFinished = true;
    this._gameLiving = null;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this.execute();
  }

}
$class(FocusInLivingAction, "game.actions.FocusInLivingAction", {
  fields(this: FocusInLivingAction) {
    this._gameLiving ??= null;
  },
});
