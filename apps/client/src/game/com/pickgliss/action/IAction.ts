// Gerado de `com/pickgliss/action/IAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";

export interface IAction {
  act(): void;
  setCompleteFun(param1: Function): void;
  readonly acting: boolean;
  cancel(): void;
}
export const IAction = $interface("com.pickgliss.action.IAction");
