// Gerado de `ddt/states/IStateCreator.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { BaseStateView } from "./BaseStateView";

export interface IStateCreator {
  create(param1: string): BaseStateView;
  createAsync(param1: string, param2: Function): void;
}
export const IStateCreator = $interface("ddt.states.IStateCreator");
