// Gerado de `game/view/SpringArrowView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Shape } from "@ddt/flash/display/Shape";
import { DirectionMovingAnimation } from "../animations/DirectionMovingAnimation";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MapView } from "./map/MapView";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class SpringArrowView extends Sprite {
  declare _rect: Shape;
  declare _arrow: Bitmap;
  declare _map: MapView;
  declare _direction: string;
  declare _anit: DirectionMovingAnimation;
  declare _hand: MovieClip;
  declare _allowDrag: boolean;

  constructor(param1: string, param2: MapView = null) {
    super();
    $init(this);
    this._direction = param1;
    this.initView();
    this.initEvent();
    this._map = param2;
  }

  set allowDrag(param1: boolean) {
    this._allowDrag = param1;
  }

  initView(): void {
    this._rect = new Shape();
    this._rect.graphics.beginFill(0, 1);
    this._rect.graphics.drawRect(-66, -32, 132, 63);
    this._rect.graphics.endFill();
    this._rect.alpha = 0;
    this.addChild(this._rect);
    this._arrow = ComponentFactory.Instance.creatBitmap("asset.game.springArrowAsset");
    this._hand = ComponentFactory.Instance.creatCustomObject("asset.game.handHotAsset");
    this._hand.mouseChildren = false;
    this._hand.mouseEnabled = false;
    this.buttonMode = true;
    this.useHandCursor = true;
    switch (this._direction) {
      case DirectionMovingAnimation.LEFT:
        this._arrow.rotation = 180;
        this._arrow.x -= 20;
        this._hand.x = this._arrow.x - 22;
        this._hand.y = this._arrow.y - 28;
        this.x = this.width / 2 + 10;
        this.y = StageReferance.stageHeight / 2 + 10;
        break;
      case DirectionMovingAnimation.RIGHT:
        this.x = StageReferance.stageWidth - this.width / 2 - 60;
        this.y = StageReferance.stageHeight / 2;
        this._hand.x = this._arrow.x + 4;
        this._hand.y = this._arrow.y - 4;
        break;
      case DirectionMovingAnimation.UP:
        this._arrow.rotation = -90;
        this._rect.rotation = -90;
        this.x = StageReferance.stageWidth / 2;
        this.y = this.height / 2 + 20;
        this._hand.x = this._arrow.x;
        this._hand.y = this._arrow.y - 20;
        break;
      case DirectionMovingAnimation.DOWN:
        this._arrow.rotation = 90;
        this._rect.rotation = 90;
        this.x = StageReferance.stageWidth / 2;
        this.y = StageReferance.stageHeight - this.height / 2 - 90;
        this._hand.x = this._arrow.x - 30;
        this._hand.y = this._arrow.y;
    }
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"), false, 0, true);
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"), false, 0, true);
    this.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__down"), false, 0, true);
    this.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__up"), false, 0, true);
  }

  __over(param1: MouseEvent): void {
    this.addChild(this._arrow);
    this.addChild(this._hand);
  }

  __out(param1: MouseEvent): void {
    if (this._arrow.parent) {
      this._arrow.parent.removeChild(this._arrow);
    }
    if (this._hand.parent) {
      this._hand.parent.removeChild(this._hand);
    }
    if (this._anit) {
      this._anit.cancel();
      this._anit = null;
    }
  }

  __up(param1: MouseEvent): void {
    if (this._anit) {
      this._anit.cancel();
      this._anit = null;
    }
    this.addChild(this._hand);
  }

  __down(param1: MouseEvent): void {
    if (this._allowDrag) {
      this._anit = new DirectionMovingAnimation(this._direction);
      this._map.animateSet.addAnimation(this._anit);
      if (this._hand.parent) {
        this._hand.parent.removeChild(this._hand);
      }
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__down"));
    this.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__up"));
    this.removeChild(this._rect);
    this._rect = null;
    if (this._arrow.parent) {
      this.removeChild(this._arrow);
    }
    this._arrow.bitmapData.dispose();
    this._arrow = null;
    if (this._hand.parent) {
      this.removeChild(this._hand);
    }
    this._hand.stop();
    this._hand = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._map = null;
    this._anit = null;
  }

}
$class(SpringArrowView, "game.view.SpringArrowView", {
  fields(this: SpringArrowView) {
    this._rect ??= null;
    this._arrow ??= null;
    this._map ??= null;
    this._direction ??= null;
    this._anit ??= null;
    this._hand ??= null;
    this._allowDrag ??= false;
  },
  describe: "a:allowDrag:Boolean:writeonly",
});
