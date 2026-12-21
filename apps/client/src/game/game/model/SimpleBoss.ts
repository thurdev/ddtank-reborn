// Gerado de `game/model/SimpleBoss.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TurnedLiving } from "./TurnedLiving";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";

export class SimpleBoss extends TurnedLiving {
  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
  }

  shoot(param1: any[], param2: CrazyTankSocketEvent): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.SHOOT, 0, 0, param1, param2));
  }

  beginNewTurn(): void {
    this.isAttacking = false;
  }

}
$class(SimpleBoss, "game.model.SimpleBoss");
