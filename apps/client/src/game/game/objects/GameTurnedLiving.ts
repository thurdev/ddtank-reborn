// Gerado de `game/objects/GameTurnedLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { GameLiving } from "./GameLiving";
import { TurnedLiving } from "../model/TurnedLiving";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { SmallLiving } from "../view/smallMap/SmallLiving";

export class GameTurnedLiving extends GameLiving {
  constructor(param1: TurnedLiving) {
    super(param1);
  }

  get turnedLiving(): TurnedLiving {
    return $as(this._info, TurnedLiving);
  }

  initListener(): void {
    super.initListener();
    this.turnedLiving.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
  }

  removeListener(): void {
    super.removeListener();
    this.turnedLiving.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
  }

  __attackingChanged(param1: LivingEvent): void {
    (this._smallView as SmallLiving).isAttacking = this.turnedLiving.isAttacking;
  }

  die(): void {
    this.turnedLiving.isAttacking = false;
    super.die();
  }

}
$class(GameTurnedLiving, "game.objects.GameTurnedLiving", {
  describe: "a:turnedLiving:game.model::TurnedLiving:readonly",
});
