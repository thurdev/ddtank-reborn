// Gerado de `flash/display/IDisplayObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { AccessibilityProperties } from "@ddt/flash/accessibility/AccessibilityProperties";
import type { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Stage } from "@ddt/flash/display/Stage";
import type { Transform } from "@ddt/flash/geom/Transform";
import type { Point } from "@ddt/flash/geom/Point";

export interface IDisplayObject extends IEventDispatcher {
  accessibilityProperties: AccessibilityProperties;
  alpha: number;
  blendMode: string;
  cacheAsBitmap: boolean;
  filters: any[];
  height: number;
  readonly loaderInfo: LoaderInfo;
  mask: DisplayObject;
  readonly mouseX: number;
  readonly mouseY: number;
  name: string;
  opaqueBackground: any;
  readonly parent: DisplayObjectContainer;
  readonly root: DisplayObject;
  rotation: number;
  scale9Grid: Rectangle;
  scaleX: number;
  scaleY: number;
  scrollRect: Rectangle;
  readonly stage: Stage;
  transform: Transform;
  visible: boolean;
  width: number;
  x: number;
  y: number;
  getBounds(param1: DisplayObject): Rectangle;
  getRect(param1: DisplayObject): Rectangle;
  globalToLocal(param1: Point): Point;
  hitTestObject(param1: DisplayObject): boolean;
  hitTestPoint(param1: number, param2: number, param3?: boolean): boolean;
  localToGlobal(param1: Point): Point;
  asDisplayObject(): DisplayObject;
}
export const IDisplayObject = $interface("flash.display.IDisplayObject", [IEventDispatcher]);
