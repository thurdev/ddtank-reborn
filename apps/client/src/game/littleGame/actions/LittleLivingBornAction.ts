// Gerado de `littleGame/actions/LittleLivingBornAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import type { LittleLiving } from "../model/LittleLiving";

export class LittleLivingBornAction extends LittleAction {
  declare _life: number;
  declare _lifeTime: number;

  constructor(living: LittleLiving, life: number = 10) {
    life |= 0;
    super();
    this._living = living;
  }

  prepare(): void {
    this._living.borning = true;
    this._life = this._living.bornLife;
    this._living.doAction("born");
    super.prepare();
  }

  execute(): void {
    ++this._lifeTime;
    if (this._lifeTime >= this._life) {
      this.finish();
    }
  }

  finish(): void {
    this._living.borning = false;
    this._living.stand();
    super.finish();
  }

}
$class(LittleLivingBornAction, "littleGame.actions.LittleLivingBornAction", {
  fields(this: LittleLivingBornAction) {
    this._life ??= 0;
    this._lifeTime ??= 0;
  },
});
