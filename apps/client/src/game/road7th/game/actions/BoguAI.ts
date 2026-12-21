// Gerado de `road7th/game/actions/BoguAI.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { LivingActionType } from "./LivingActionType";
import { GameManager } from "../../manager/GameManager";
import type { Living } from "../model/Living";
import type { Point } from "@ddt/flash/geom/Point";

export class BoguAI {
  declare _living: Living;
  declare _oldPos: Point;

  constructor(living: Living, targetPt: Point) {
    $init(this);
    this._oldPos = living.pos;
    this._living = living;
    this._living.moveTo(1, targetPt, -1, true, LivingActionType.Walk, 3, LivingActionType.Stand, $m(this, "_goBack"));
  }

  _goBack(): void {
    this._living.moveTo(1, this._oldPos, -1, true, LivingActionType.Walk, 3, LivingActionType.Stand, $m(this, "_aiOver"));
  }

  _aiOver(): void {
    this._living.pos = this._oldPos;
    GameManager.Instance.nextTurn();
    this._living = null;
  }

}
$class(BoguAI, "road7th.game.actions.BoguAI", {
  fields(this: BoguAI) {
    this._living ??= null;
    this._oldPos = null;
  },
});
