// Gerado de `game/actions/ChangeBallAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import type { Player } from "../model/Player";

export class ChangeBallAction extends BaseAction {
  declare _player: Player;
  declare _currentBomb: number;
  declare _isSpecialSkill: boolean;

  constructor(param1: Player, param2: boolean, param3: number) {
    param3 |= 0;
    super();
    this._player = param1;
    this._currentBomb = param3;
    this._isSpecialSkill = param2;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    if (!this._player.isExist) {
      return;
    }
    this._player.isSpecialSkill = this._isSpecialSkill;
    this._player.currentBomb = this._currentBomb;
    if (this._player.isSpecialSkill) {
      this._player.addState(-1);
    }
  }

}
$class(ChangeBallAction, "game.actions.ChangeBallAction", {
  fields(this: ChangeBallAction) {
    this._player ??= null;
    this._currentBomb ??= 0;
    this._isSpecialSkill ??= false;
  },
});
