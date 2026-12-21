// Gerado de `hamster/CursorManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Mouse } from "@ddt/flash/ui/Mouse";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CursorManager {
  declare _currentCursor: DisplayObject;

  static _instance: CursorManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): CursorManager {
    if (CursorManager._instance == null) {
      CursorManager._instance = new CursorManager();
    }
    return CursorManager._instance;
  }

  show(cursor: DisplayObject): void {
    if (cursor == this._currentCursor) {
      return;
    }
    if (Boolean(this._currentCursor)) {
      ObjectUtils.disposeObject(this._currentCursor);
    }
    this._currentCursor = cursor;
    (this._currentCursor as Sprite).mouseEnabled = false;
    (this._currentCursor as Sprite).mouseChildren = false;
    Mouse.hide();
    StageReferance.stage.addChild(this._currentCursor);
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMouseMove"));
  }

  hide(): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMouseMove"));
    if (Boolean(this._currentCursor)) {
      ObjectUtils.disposeObject(this._currentCursor);
    }
    this._currentCursor = null;
    Mouse.show();
  }

  __onMouseMove(evt: MouseEvent): void {
    this._currentCursor.x = StageReferance.stage.mouseX;
    this._currentCursor.y = StageReferance.stage.mouseY;
  }

}
$class(CursorManager, "hamster.CursorManager", {
  fields(this: CursorManager) {
    this._currentCursor ??= null;
  },
});
