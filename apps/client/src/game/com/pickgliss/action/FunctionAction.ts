// Gerado de `com/pickgliss/action/FunctionAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";

export class FunctionAction extends BaseAction {
  declare _fun: Function;

  constructor(param1: Function) {
    super();
    this._fun = param1;
  }

  act(): void {
    this._fun();
  }

}
$class(FunctionAction, "com.pickgliss.action.FunctionAction", {
  fields(this: FunctionAction) {
    this._fun ??= null;
  },
});
