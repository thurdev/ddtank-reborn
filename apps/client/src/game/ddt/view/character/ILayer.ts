// Gerado de `ddt/view/character/ILayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IColorEditable } from "./IColorEditable";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export interface ILayer extends IColorEditable {
  info: ItemTemplateInfo;
  getContent(): DisplayObject;
  dispose(): void;
  load(param1: Function): void;
  currentEdit: number;
  readonly width: number;
  readonly height: number;
  readonly isComplete: boolean;
}
export const ILayer = $interface("ddt.view.character.ILayer", [IColorEditable]);
