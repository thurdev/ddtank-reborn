// Gerado de `game/actions/SelfSkipAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import type { LocalPlayer } from "../model/LocalPlayer";

export class SelfSkipAction extends BaseAction {
  declare _info: LocalPlayer;

  constructor(param1: LocalPlayer) {
    super();
    this._info = param1;
  }

  prepare(): void {
    GameInSocketOut.sendGameSkipNext(this._info.shootTime);
  }

}
$class(SelfSkipAction, "game.actions.SelfSkipAction", {
  fields(this: SelfSkipAction) {
    this._info ??= null;
  },
});
