// Gerado de `game/interfaces/ICommandedAble.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export interface ICommandedAble {
  readonly commandList: Dictionary;
  initCommand(): void;
  command(param1: string, param2: any): boolean;
}
export const ICommandedAble = $interface("game.interfaces.ICommandedAble");
