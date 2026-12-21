// Gerado de `com/pickgliss/ui/core/IViewprot.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IDisplayObject } from "../../../../flash/display/IDisplayObject";
import type { IntDimension } from "../../geom/IntDimension";
import type { IntPoint } from "../../geom/IntPoint";
import type { IntRectangle } from "../../geom/IntRectangle";
import type { Component } from "./Component";

export interface IViewprot extends IDisplayObject {
  verticalUnitIncrement: number;
  verticalBlockIncrement: number;
  horizontalUnitIncrement: number;
  horizontalBlockIncrement: number;
  setViewportTestSize(param1: IntDimension): void;
  getExtentSize(): IntDimension;
  getViewSize(): IntDimension;
  viewPosition: IntPoint;
  scrollRectToVisible(param1: IntRectangle): void;
  addStateListener(param1: Function, param2?: number, param3?: boolean): void;
  removeStateListener(param1: Function): void;
  getViewportPane(): Component;
}
export const IViewprot = $interface("com.pickgliss.ui.core.IViewprot", [IDisplayObject]);
