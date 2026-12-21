// Gerado de `auctionHouse/view/IMenuItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export interface IMenuItem extends IEventDispatcher {
  readonly info: any;
  x: number;
  y: number;
  isOpen: boolean;
  enable: boolean;
}
export const IMenuItem = $interface("auctionHouse.view.IMenuItem", [IEventDispatcher]);
