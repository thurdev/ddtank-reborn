// Gerado de `road7th/interfaces/IProcessObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";

export interface IProcessObject extends Disposeable {
  onProcess: boolean;
  process(param1: number): void;
  readonly priority: number;
}
export const IProcessObject = $interface("road7th.interfaces.IProcessObject", [Disposeable]);
