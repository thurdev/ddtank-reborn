// Gerado de `game/actions/PlayerBeatAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { GameLocalPlayer } from "../objects/GameLocalPlayer";
import type { GamePlayer } from "../objects/GamePlayer";

export class PlayerBeatAction extends BaseAction {
  declare _player: GamePlayer;
  declare _count: number;

  constructor(param1: GamePlayer) {
    super();
    this._player = param1;
    this._count = 0;
  }

  prepare(): void {
    this._player.body.doAction(GameCharacter.HIT);
    this._player.map.setTopPhysical(this._player);
    if ($is(this._player, GameLocalPlayer)) {
      (this._player as GameLocalPlayer).aim.visible = false;
    }
  }

  execute(): void {
    ++this._count;
    if (this._count >= 50) {
      if ($is(this._player, GameLocalPlayer)) {
        (this._player as GameLocalPlayer).aim.visible = true;
      }
      this._isFinished = true;
    }
  }

}
$class(PlayerBeatAction, "game.actions.PlayerBeatAction", {
  fields(this: PlayerBeatAction) {
    this._player ??= null;
    this._count ??= 0;
  },
});
