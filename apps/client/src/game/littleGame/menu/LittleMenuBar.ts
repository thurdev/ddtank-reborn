// Gerado de `littleGame/menu/LittleMenuBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SwitchButton } from "./SwitchButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LittleGameManager } from "../LittleGameManager";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Point } from "@ddt/flash/geom/Point";

export class LittleMenuBar extends Sprite {
  declare _back: DisplayObject;
  declare _returnButton: BaseButton;
  declare _switchButton: SwitchButton;
  declare _mode: number;

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatBitmap("asset.littleGame.menuBG");
    this.addChild(this._back);
    this._returnButton = ComponentFactory.Instance.creatComponentByStylename("littleGame.ReturnButton");
    this.addChild(this._returnButton);
    this._switchButton = new SwitchButton();
    this.addChild(this._switchButton);
    this._switchButton.mode = this._mode;
  }

  addEvent(): void {
    this._switchButton.addEventListener(MouseEvent.CLICK, $m(this, "__switchMode"));
    this._returnButton.addEventListener(MouseEvent.CLICK, $m(this, "__return"));
  }

  __return(event: MouseEvent): void {
    SoundManager.instance.play("008");
    LittleGameManager.Instance.leave();
  }

  __switchMode(event: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._mode == 1) {
      this._mode = 2;
      this.hide();
    }
    else {
      this._mode = 1;
      this.show();
    }
    this._switchButton.mode = this._mode;
  }

  hide(): void {
    var pos: Point = ComponentFactory.Instance.creatCustomObject("littleGame.menu.pos2");
    TweenLite.to(this, 0.3, { "x": pos.x });
  }

  show(): void {
    var pos: Point = ComponentFactory.Instance.creatCustomObject("littleGame.menu.pos1");
    TweenLite.to(this, 0.3, { "x": pos.x });
  }

  removeEvent(): void {
    this._switchButton.removeEventListener(MouseEvent.CLICK, $m(this, "__switchMode"));
    this._returnButton.removeEventListener(MouseEvent.CLICK, $m(this, "__return"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._switchButton);
    this._switchButton = null;
    ObjectUtils.disposeObject(this._returnButton);
    this._returnButton = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LittleMenuBar, "littleGame.menu.LittleMenuBar", {
  implements: [Disposeable],
  fields(this: LittleMenuBar) {
    this._back ??= null;
    this._returnButton ??= null;
    this._switchButton ??= null;
    this._mode = 1;
  },
});
