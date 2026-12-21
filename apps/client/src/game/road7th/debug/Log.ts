// Gerado de `road7th/debug/Log.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { TextField } from "@ddt/flash/text/TextField";
import { DropShadowFilter } from "@ddt/flash/filters/DropShadowFilter";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class Log {
  static _debugField: TextField = null;
  static _enabled: boolean = false;

  constructor() {
    $init(this);
  }

  static initialize(mainStage: DisplayObjectContainer): void {
    var format: any = null;
    if (!Log._enabled) {
      Log._debugField = new TextField();
      Log._debugField.mouseEnabled = false;
      Log._debugField.filters = [new DropShadowFilter(3, 30, 0, 1, 3, 3)];
      Log._debugField.wordWrap = true;
      Log._debugField.multiline = true;
      format = new TextFormat(null, 12, 16777215);
      Log._debugField.defaultTextFormat = format;
      Log._debugField.width = mainStage.stage.stageWidth;
      Log._debugField.height = mainStage.stage.stageHeight;
      mainStage.addChild(Log._debugField);
      Log._enabled = true;
    }
  }

  static toTrace(c: any): void {
    if (Log._enabled) {
      Log._debugField.appendText(c == null ? "null" : c.toString() + "\n");
      Log._debugField.scrollV = Log._debugField.bottomScrollV;
    }
  }

}
$class(Log, "road7th.debug.Log");
