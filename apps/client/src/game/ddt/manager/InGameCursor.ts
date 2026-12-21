// Gerado de `ddt/manager/InGameCursor.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Mouse } from "@ddt/flash/ui/Mouse";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class InGameCursor extends EventDispatcher {
  declare _setuped: boolean;

  static readonly LOADING_CURSOR_CLASS: string = "cursor.LoadingCursor";
  static _instance: InGameCursor = null;
  static _disabled: boolean = false;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static set disabled(param1: boolean) {
    InGameCursor._disabled = param1;
  }

  static get Instance(): InGameCursor {
    if (InGameCursor._instance == null) {
      InGameCursor._instance = new InGameCursor();
    }
    return InGameCursor._instance;
  }

  static hide(): void {
    Mouse.hide();
    if (InGameCursor._disabled) {
      return;
    }
  }

  static show(): void {
    Mouse.show();
    if (InGameCursor._disabled) {
      return;
    }
  }

  set cursorType(param1: string) {
  }

}
$class(InGameCursor, "ddt.manager.InGameCursor", {
  fields(this: InGameCursor) {
    this._setuped ??= false;
  },
  describe: "a:cursorType:String:writeonly",
});
