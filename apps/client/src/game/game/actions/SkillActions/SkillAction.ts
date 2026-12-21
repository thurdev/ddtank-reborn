// Gerado de `game/actions/SkillActions/SkillAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "../BaseAction";
import type { IAnimate } from "../../animations/IAnimate";

export class SkillAction extends BaseAction {
  declare _animate: IAnimate;
  declare _onComplete: Function;
  declare _onCompleteParams: any[];

  constructor(param1: IAnimate, param2: Function = null, param3: any[] = null) {
    super();
    this._animate = param1;
    this._onComplete = param2;
    this._onCompleteParams = param3;
  }

  execute(): void {
    if (this._animate != null) {
      if (this._animate.finish) {
        if (this._onComplete != null) {
          this._onComplete.apply(null, this._onCompleteParams);
        }
        this.finish();
      }
    }
    else {
      this.finish();
    }
  }

  finish(): void {
    this._isFinished = true;
  }

}
$class(SkillAction, "game.actions.SkillActions.SkillAction", {
  fields(this: SkillAction) {
    this._animate ??= null;
    this._onComplete ??= null;
    this._onCompleteParams ??= null;
  },
});
