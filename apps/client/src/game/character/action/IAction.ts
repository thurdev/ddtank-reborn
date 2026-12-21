// Gerado de `character/action/IAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export interface IAction {
  reset(): void;
  readonly isEnd: boolean;
  readonly asset: DisplayObject;
  readonly priority: number;
  readonly nextAction: string;
  readonly name: string;
  dispose(): void;
  readonly len: number;
}
export const IAction = $interface("character.action.IAction");
