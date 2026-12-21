// Gerado de `ddt/interfaces/ICell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import { IDragable } from "./IDragable";
import { IAcceptDrag } from "./IAcceptDrag";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export interface ICell extends IEventDispatcher, IDragable, IAcceptDrag, ITipedDisplay {
  info: ItemTemplateInfo;
  getContent(): Sprite;
  dispose(): void;
  locked: boolean;
}
export const ICell = $interface("ddt.interfaces.ICell", [IEventDispatcher, IDragable, IAcceptDrag, ITipedDisplay]);
