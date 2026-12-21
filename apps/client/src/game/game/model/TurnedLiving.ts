// Gerado de `game/model/TurnedLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Living } from "./Living";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LivingEvent } from "../../ddt/events/LivingEvent";

export class TurnedLiving extends Living {
  declare _isAttacking: boolean;
  declare _fightBuffs: Dictionary;

  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
  }

  get isAttacking(): boolean {
    return this._isAttacking;
  }

  set isAttacking(param1: boolean) {
    if (this._isAttacking == param1) {
      return;
    }
    this._isAttacking = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.ATTACKING_CHANGED));
  }

  beginNewTurn(): void {
    super.beginNewTurn();
    this.isAttacking = false;
    this._fightBuffs = new Dictionary();
  }

  die(param1: boolean = true): void {
    if (this.isLiving) {
      if (this._isAttacking) {
        this.stopAttacking();
      }
      super.die(param1);
    }
  }

  hasState(param1: number): boolean {
    param1 |= 0;
    return this._fightBuffs.get(param1) != null;
  }

  addState(param1: number, param2: string = ""): void {
    param1 |= 0;
    if (param1 != 0) {
      this._fightBuffs.set(param1, true);
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.ADD_STATE, param1, 0, param2));
  }

  startAttacking(): void {
    this.isAttacking = true;
  }

  stopAttacking(): void {
    this.isAttacking = false;
  }

  dispose(): void {
    this._fightBuffs = null;
    super.dispose();
  }

}
$class(TurnedLiving, "game.model.TurnedLiving", {
  fields(this: TurnedLiving) {
    this._isAttacking = false;
    this._fightBuffs ??= null;
  },
  describe: "a:isAttacking:Boolean:readwrite",
});
