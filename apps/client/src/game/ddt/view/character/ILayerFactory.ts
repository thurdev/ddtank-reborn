// Gerado de `ddt/view/character/ILayerFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { ILayer } from "./ILayer";

export interface ILayerFactory {
  createLayer(param1: ItemTemplateInfo, param2: boolean, param3?: string, param4?: string, param5?: boolean, param6?: number, param7?: string, param8?: string): ILayer;
}
export const ILayerFactory = $interface("ddt.view.character.ILayerFactory");
