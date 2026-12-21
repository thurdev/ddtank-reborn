// Gerado de `littleGame/menu/SwitchButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SwitchButton extends Sprite {
  declare _back: DisplayObject;
  declare _fore: DisplayObject;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = this.addChild(ComponentFactory.Instance.creatComponentByStylename("littleGame.SwitchButton.back"));
    this._fore = this.addChild(ComponentFactory.Instance.creatBitmap("asset.littleGame.menu.switchBtn2"));
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOut(event: MouseEvent): void {
    this._fore.visible = false;
  }

  __mouseOver(event: MouseEvent): void {
    this._fore.visible = true;
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  set mode(val: number) {
    val |= 0;
    DisplayUtils.setFrame(this._back, val);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._fore);
    this._fore = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SwitchButton, "littleGame.menu.SwitchButton", {
  implements: [Disposeable],
  fields(this: SwitchButton) {
    this._back ??= null;
    this._fore ??= null;
  },
  describe: "a:mode:int:writeonly",
});
