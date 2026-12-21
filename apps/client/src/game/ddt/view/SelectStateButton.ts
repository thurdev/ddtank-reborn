// Gerado de `ddt/view/SelectStateButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SelectStateButton extends Sprite {
  declare _bg: DisplayObject;
  declare _overBg: DisplayObject;
  declare _gray: boolean;
  declare _enable: boolean;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.initEvents();
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHander"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__clickHander"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHander"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHander"));
  }

  __outHander(param1: MouseEvent): void {
    if (this.enable) {
      this._bg.visible = !this.selected;
      this._overBg.visible = this.selected;
    }
  }

  __overHandler(param1: MouseEvent): void {
    if (this.enable) {
      this._bg.visible = false;
      this._overBg.visible = true;
    }
  }

  __clickHander(param1: MouseEvent): void {
    if (!this._enable) {
      param1.stopImmediatePropagation();
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    this._selected = param1;
    this._bg.visible = !this._selected;
    this._overBg.visible = this._selected;
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    this._enable = param1;
  }

  get gray(): boolean {
    return this._gray;
  }

  set gray(param1: boolean) {
    this._gray = param1;
    if (this._gray) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
  }

  set backGround(param1: DisplayObject) {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    this._bg = param1;
    if (this._bg) {
      this.addChild(this._bg);
    }
  }

  set overBackGround(param1: DisplayObject) {
    if (this._overBg) {
      ObjectUtils.disposeObject(this._overBg);
      this._overBg = null;
    }
    this._overBg = param1;
    if (this._overBg) {
      this.addChild(this._overBg);
    }
  }

  dispose(): void {
  }

}
$class(SelectStateButton, "ddt.view.SelectStateButton", {
  implements: [Disposeable],
  fields(this: SelectStateButton) {
    this._bg ??= null;
    this._overBg ??= null;
    this._gray ??= false;
    this._enable ??= false;
    this._selected ??= false;
  },
  describe: "a:selected:Boolean:readwrite;a:enable:Boolean:readwrite;a:gray:Boolean:readwrite;a:backGround:flash.display::DisplayObject:writeonly;a:overBackGround:flash.display::DisplayObject:writeonly",
});
