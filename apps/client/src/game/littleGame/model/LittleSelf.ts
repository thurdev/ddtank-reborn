// Gerado de `littleGame/model/LittleSelf.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $is } from "@ddt/flash/as3";
import { LittlePlayer } from "./LittlePlayer";
import { LittleSelfMoveAction } from "../actions/LittleSelfMoveAction";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { LittleAction } from "../actions/LittleAction";
import type { Node } from "../data/Node";

export class LittleSelf extends LittlePlayer {
  declare _inhaled$LittleSelf: boolean;

  constructor(self: SelfInfo, id: number, x: number, y: number, type: number) {
    id |= 0; x |= 0; y |= 0; type |= 0;
    super(self, id, x, y, type);
  }

  stand(): void {
    var action: LittleAction = null;
    for (action of $each(this._actionMgr._queue)) {
      if ($is(action, LittleSelfMoveAction)) {
        action.cancel();
      }
    }
  }

  collideByNode(node: Node): boolean {
    return false;
  }

  get isSelf(): boolean {
    return true;
  }

  toString(): string {
    return "LittleSelf_" + this.playerInfo.NickName;
  }

  getScore(score: number): void {
    score |= 0;
    this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.GetScore, score));
  }

  get inhaled(): boolean {
    return this._inhaled$LittleSelf;
  }

  set inhaled(value: boolean) {
    if (this._inhaled$LittleSelf == value) {
      return;
    }
    this._inhaled$LittleSelf = value;
    this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.InhaledChanged));
  }

}
$class(LittleSelf, "littleGame.model.LittleSelf", {
  fields(this: LittleSelf) {
    this._inhaled$LittleSelf = false;
  },
  describe: "a:isSelf:Boolean:readonly;a:inhaled:Boolean:readwrite",
});
