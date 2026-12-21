// Gerado de `ddt/view/chat/chatBall/ChatBallBackground.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";

export class ChatBallBackground extends MovieClip {
  declare paopaomc: MovieClip;
  declare _baseTextArea: Rectangle;
  declare _scale: number;
  declare _direction: Point;

  constructor(param1: MovieClip) {
    super();
    $init(this);
    this._scale = 1;
    this.paopaomc = param1;
    this.addChild(this.paopaomc);
    this.paopaomc.bg.rtTopPoint.parent.removeChild(this.paopaomc.bg.rtTopPoint);
    this._baseTextArea = new Rectangle(this.paopaomc.bg.rtTopPoint.x, this.paopaomc.bg.rtTopPoint.y, this.paopaomc.bg.rtTopPoint.width, this.paopaomc.bg.rtTopPoint.height);
    this.direction = new Point(-1, -1);
  }

  fitSize(param1: Point): void {
    var _loc2_: number = param1.x / this._baseTextArea.width;
    var _loc3_: number = param1.y / this._baseTextArea.height;
    if (_loc2_ > _loc3_) {
      this.scale = _loc2_;
    }
    else {
      this.scale = _loc3_;
    }
    this.update();
  }

  set direction(param1: Point) {
    if (this.x == 0) {
      this.x = -1;
    }
    if (this.y == 0) {
      this.y = -1;
    }
    if (this._direction == param1) {
      return;
    }
    this._direction = param1;
    if (this._direction == null) {
      return;
    }
    if (this._direction.x > 0) {
      this.paopaomc.scaleX = -this._scale;
    }
    else {
      this.paopaomc.scaleX = this._scale;
    }
    if (this._direction.y > 0) {
      this.paopaomc.scaleY = -this._scale;
    }
    else {
      this.paopaomc.scaleY = this._scale;
    }
    this.update();
  }

  get direction(): Point {
    return this._direction;
  }

  set scale(param1: number) {
    param1 = +param1;
    if (this._scale == param1) {
      return;
    }
    this._scale = param1;
    if (this.paopaomc.scaleX > 0) {
      this.paopaomc.scaleX = param1;
    }
    else {
      this.paopaomc.scaleX = -param1;
    }
    if (this.paopaomc.scaleY > 0) {
      this.paopaomc.scaleY = param1;
    }
    else {
      this.paopaomc.scaleY = -param1;
    }
    this.update();
  }

  get scale(): number {
    return this._scale;
  }

  get textArea(): Rectangle {
    var _loc1_: Rectangle = new Rectangle();
    if (this.paopaomc.scaleX > 0) {
      _loc1_.x = this._baseTextArea.x * this.scale;
    }
    else {
      _loc1_.x = -this._baseTextArea.right * this.scale;
    }
    if (this.paopaomc.scaleY > 0) {
      _loc1_.y = this._baseTextArea.y * this.scale;
    }
    else {
      _loc1_.y = -this._baseTextArea.bottom * this.scale;
    }
    _loc1_.width = this._baseTextArea.width * Math.abs(this.scale);
    _loc1_.height = this._baseTextArea.height * Math.abs(this.scale);
    return _loc1_;
  }

  drawTextArea(): void {
  }

  update(): void {
  }

  dispose(): void {
    this._baseTextArea = null;
    this.paopaomc = null;
  }

}
$class(ChatBallBackground, "ddt.view.chat.chatBall.ChatBallBackground", {
  fields(this: ChatBallBackground) {
    this.paopaomc ??= null;
    this._baseTextArea ??= null;
    this._scale ??= NaN;
    this._direction ??= null;
  },
  describe: "a:direction:flash.geom::Point:readwrite;a:textArea:flash.geom::Rectangle:readonly",
});
