// Gerado de `fightLib/IFightLibCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export interface IFightLibCommand extends IEventDispatcher {
  excute(): void;
  finish(): void;
  undo(): void;
  dispose(): void;
}
export const IFightLibCommand = $interface("fightLib.IFightLibCommand", [IEventDispatcher]);
