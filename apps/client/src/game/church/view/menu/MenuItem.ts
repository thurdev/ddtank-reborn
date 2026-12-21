// Gerado de `church/view/menu/MenuItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class MenuItem extends Sprite {
  declare _textFormat1: TextFormat;
  declare _textFormat2: TextFormat;
  declare _label: FilterFrameText;
  declare _bg: ScaleFrameImage;
  declare _enable: boolean;

  constructor(param1: string = "") {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creat("church.room.listGuestListMenuItemBgAsset");
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this._label = ComponentFactory.Instance.creat("church.room.listGuestListMenuItemInfoAsset");
    this._label.text = !!Boolean(param1) ? param1 : "";
    this.addChild(this._label);
    this._textFormat1 = ComponentFactory.Instance.model.getSet("church.textFormat14");
    this._textFormat2 = ComponentFactory.Instance.model.getSet("church.textFormat15");
    this.mouseChildren = false;
    this.buttonMode = true;
    this.useHandCursor = true;
    this.enable = true;
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__rollOver"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__rollOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__rollOver"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__rollOut"));
  }

  __rollOver(param1: MouseEvent): void {
    this._bg.setFrame(2);
  }

  __rollOut(param1: MouseEvent): void {
    this._bg.setFrame(1);
  }

  __mouseClick(param1: MouseEvent): void {
    if (this._enable) {
      this.dispatchEvent(new Event("menuClick"));
    }
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    if (this._enable != param1) {
      this._enable = param1;
      this.mouseEnabled = param1;
      this._bg.setFrame(1);
      if (param1) {
        this._label.setTextFormat(this._textFormat1);
      }
      else {
        this._label.setTextFormat(this._textFormat2);
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    this._textFormat1 = null;
    this._textFormat2 = null;
    if (this._label) {
      if (this._label.parent) {
        this._label.parent.removeChild(this._label);
      }
      this._label.dispose();
    }
    this._label = null;
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.dispose();
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MenuItem, "church.view.menu.MenuItem", {
  implements: [Disposeable],
  fields(this: MenuItem) {
    this._textFormat1 ??= null;
    this._textFormat2 ??= null;
    this._label ??= null;
    this._bg ??= null;
    this._enable = false;
  },
  describe: "a:enable:Boolean:readwrite",
});
