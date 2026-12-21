// Gerado de `littleGame/view/LittleSoundButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LittleSoundButton extends Sprite {
  declare _back: DisplayObject;
  declare _state: number;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    this.mouseChildren = false;
    this.configUI();
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOut(event: MouseEvent): void {
    this.filters = null;
  }

  __mouseOver(event: MouseEvent): void {
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("littleGame.SoundBack");
    this.addChild(this._back);
  }

  get state(): number {
    return this._state;
  }

  set state(value: number) {
    value |= 0;
    if (this._state == value) {
      return;
    }
    this._state = value;
    DisplayUtils.setFrame(this._back, this._state);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

}
$class(LittleSoundButton, "littleGame.view.LittleSoundButton", {
  implements: [Disposeable],
  fields(this: LittleSoundButton) {
    this._back ??= null;
    this._state = -1;
  },
  describe: "a:state:int:readwrite",
});
