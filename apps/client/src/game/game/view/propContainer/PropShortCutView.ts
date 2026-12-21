// Gerado de `game/view/propContainer/PropShortCutView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";

export class PropShortCutView extends Sprite {
  declare _btn0: SimpleBitmapButton;
  declare _btn1: SimpleBitmapButton;
  declare _btn2: SimpleBitmapButton;
  declare _index: number;

  constructor() {
    super();
    $init(this);
    this._btn0 = ComponentFactory.Instance.creatComponentByStylename("asset.game.deletePropBtn1");
    this.addChild(this._btn0);
    this._btn1 = ComponentFactory.Instance.creatComponentByStylename("asset.game.deletePropBtn2");
    this.addChild(this._btn1);
    this._btn2 = ComponentFactory.Instance.creatComponentByStylename("asset.game.deletePropBtn3");
    this.addChild(this._btn2);
    this.addEvent();
    this.setPropCloseVisible(0, false);
    this.setPropCloseVisible(1, false);
    this.setPropCloseVisible(2, false);
  }

  setPropCloseVisible(param1: number, param2: boolean): void {
    param1 >>>= 0;
    this["_btn" + param1.toString()].alpha = !!param2 ? 1 : 0;
  }

  setPropCloseEnabled(param1: number, param2: boolean): void {
    param1 >>>= 0;
    this["_btn" + param1.toString()].mouseEnabled = param2;
  }

  addEvent(): void {
    this._btn0.addEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn1.addEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn2.addEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn0.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn1.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn2.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn0.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._btn1.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._btn2.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  removeEvent(): void {
    this._btn0.removeEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn1.removeEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn2.removeEventListener(MouseEvent.CLICK, $m(this, "__throw"));
    this._btn0.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn1.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn2.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this._btn0.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._btn1.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._btn2.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  __throw(param1: MouseEvent): void {
    if (($as(param1.target, SimpleBitmapButton)).alpha == 0) {
      return;
    }
    switch (param1.target) {
      case this._btn0:
        this._index = 0;
        break;
      case this._btn1:
        this._index = 1;
        break;
      case this._btn2:
        this._index = 2;
    }
    SoundManager.instance.play("008");
    this.deleteProp();
  }

  deleteProp(): void {
    GameInSocketOut.sendThrowProp(this._index);
    SoundManager.instance.play("008");
    this.stage.focus = null;
  }

  __over(param1: MouseEvent): void {
    ($as(param1.target, SimpleBitmapButton)).alpha = 1;
  }

  __out(param1: MouseEvent): void {
    ($as(param1.target, SimpleBitmapButton)).alpha = 0;
  }

  dispose(): void {
    this.removeEvent();
    this._btn0.dispose();
    this._btn0 = null;
    this._btn1.dispose();
    this._btn1 = null;
    this._btn2.dispose();
    this._btn2 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PropShortCutView, "game.view.propContainer.PropShortCutView", {
  fields(this: PropShortCutView) {
    this._btn0 ??= null;
    this._btn1 ??= null;
    this._btn2 ??= null;
    this._index ??= 0;
  },
});
