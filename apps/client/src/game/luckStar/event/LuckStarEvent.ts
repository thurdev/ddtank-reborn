// Gerado de `luckStar/event/LuckStarEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LuckStarEvent extends Event {
  declare code: number;

  static readonly LUCKYSTAR_EVENT: string = "luckystarevent";
  static readonly CELL_ACTION_COMPLETE: number = 4;
  static readonly GOODS: number = 0;
  static readonly COINS: number = 1;
  static readonly NEW_REWARD_LIST: number = 2;

  constructor(param1: number) {
    param1 |= 0;
    var $pre_code: number = 0;
    $pre_code = param1;
    super(...$pre(new.target, { "code": $pre_code }, [LuckStarEvent.LUCKYSTAR_EVENT]) as [any]);
    $init(this);
  }

}
$class(LuckStarEvent, "luckStar.event.LuckStarEvent", {
  fields(this: LuckStarEvent) {
    this.code ??= 0;
  },
  describe: "v:code:int",
});
