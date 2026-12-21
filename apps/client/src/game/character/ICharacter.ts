// Gerado de `character/ICharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface, XML } from "@ddt/flash/as3";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { BaseAction } from "./action/BaseAction";
import type { Point } from "@ddt/flash/geom/Point";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export interface ICharacter extends IEventDispatcher {
  label: string;
  hasAction(param1: string): boolean;
  doAction(param1: string): void;
  addAction(param1: BaseAction): void;
  removeAction(param1: string): void;
  readonly itemWidth: number;
  readonly itemHeight: number;
  dispose(): void;
  toXml(): XML;
  readonly type: number;
  readonly actions: any[];
  readonly registerPoint: Point;
  readonly rect: Rectangle;
  getActionFrames(param1: string): number;
  soundEnabled: boolean;
  realRender: boolean;
}
export const ICharacter = $interface("character.ICharacter", [IEventDispatcher]);
