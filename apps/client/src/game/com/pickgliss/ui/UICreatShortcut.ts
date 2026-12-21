// Gerado de `com/pickgliss/ui/UICreatShortcut.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "./ComponentFactory";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TextField } from "@ddt/flash/text/TextField";

export class UICreatShortcut {
  constructor() {
    $init(this);
  }

  static creatAndAdd(param1: string = "", param2: DisplayObjectContainer = null): any {
    var _loc3_: DisplayObject = ComponentFactory.Instance.creat(param1);
    return param2.addChild(_loc3_);
  }

  static creatTextAndAdd(param1: string = "", param2: string = "", param3: DisplayObjectContainer = null): any {
    var _loc4_: TextField = ComponentFactory.Instance.creat(param1);
    _loc4_.text = param2;
    return param3.addChild(_loc4_);
  }

}
$class(UICreatShortcut, "com.pickgliss.ui.UICreatShortcut");
