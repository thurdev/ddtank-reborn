// Gerado de `ddt/view/chat/ChatScrollBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { Point } from "@ddt/flash/geom/Point";

export class ChatScrollBar extends Sprite {
  declare _currentIndex: number;
  declare _rowsOfScreen: number;
  declare _length: number;
  declare _height: number;
  declare _moveBtn: Sprite;
  declare _bitDB: BitmapData;
  declare _isDrag: boolean;
  declare _backFun: Function;

  constructor(param1: Function) {
    super();
    $init(this);
    this._backFun = param1;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bitDB = ComponentFactory.Instance.creatBitmapData("asset.core.scroll.thumbV2");
    this._moveBtn = new Sprite();
    this._moveBtn.buttonMode = true;
    this._moveBtn.filters = [new GlowFilter(6705447, 0.9)];
    this.addChild(this._moveBtn);
  }

  initEvent(): void {
    this._moveBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
  }

  removeEvent(): void {
    this._moveBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDown"));
    if (this.stage.hasEventListener(MouseEvent.MOUSE_UP)) {
      this.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    }
    if (this.stage.hasEventListener(MouseEvent.MOUSE_MOVE)) {
      this.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    }
  }

  __mouseDown(param1: MouseEvent): void {
    this._isDrag = true;
    this.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    this.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    this._moveBtn.startDrag(false, new Rectangle(0, 0, 0, this._height - this._moveBtn.height));
  }

  __mouseUp(param1: MouseEvent): void {
    this._isDrag = false;
    this.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    this.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseMove"));
    this._moveBtn.stopDrag();
  }

  __mouseMove(param1: MouseEvent): void {
    var _loc2_: number = 0;
    if (this._length > this._rowsOfScreen) {
      _loc2_ = this._length - this._rowsOfScreen - int(this._moveBtn.y / ((this._height - this._moveBtn.height) / (this._length - this._rowsOfScreen)));
      if (_loc2_ != this._currentIndex) {
        this._backFun(this._moveBtn.y + this._moveBtn.height + 1 >= this._height ? 0 : _loc2_);
      }
    }
  }

  drawBackground(): void {
    this.graphics.clear();
    this.graphics.beginFill(0, 0.5);
    this.graphics.drawRoundRect(4, 1, 4, this._height, 4, 4);
    this.graphics.endFill();
  }

  draw(): void {
    var _loc1_: number = NaN;
    if (this._length > this._rowsOfScreen) {
      _loc1_ = this._rowsOfScreen / this._length * this._height;
      this.drawThumb(_loc1_);
      this._moveBtn.y = this._height - this._moveBtn.height - this._currentIndex * (1 / (this._length - this._rowsOfScreen)) * (this._height - _loc1_);
    }
    else {
      this._moveBtn.graphics.clear();
    }
  }

  drawThumb(param1: number): void {
    param1 = +param1;
    var _loc2_: Matrix = new Matrix();
    var _loc3_: BitmapData = new BitmapData(12, 8);
    var _loc4_: BitmapData = new BitmapData(12, 8);
    var _loc5_: BitmapData = new BitmapData(12, 8);
    _loc3_.copyPixels(this._bitDB, new Rectangle(0, 0, 12, 8), new Point(0, 0));
    _loc4_.copyPixels(this._bitDB, new Rectangle(0, 8, 12, 8), new Point(0, 0));
    _loc5_.copyPixels(this._bitDB, new Rectangle(0, this._bitDB.height - 8, 12, 8), new Point(0, 0));
    this._moveBtn.graphics.clear();
    this._moveBtn.graphics.beginBitmapFill(_loc3_, _loc2_, false);
    this._moveBtn.graphics.drawRect(0, 0, 12, 8);
    this._moveBtn.graphics.beginBitmapFill(_loc4_, _loc2_);
    this._moveBtn.graphics.drawRect(0, 8, 12, param1 - 16);
    _loc2_.ty = param1 - 9;
    this._moveBtn.graphics.beginBitmapFill(_loc5_, _loc2_, false);
    this._moveBtn.graphics.drawRect(0, param1 - 9, 12, 8);
    this._moveBtn.graphics.endFill();
  }

  set length(param1: number) {
    param1 |= 0;
    if (this._length != param1) {
      this._length = param1;
      this.draw();
    }
  }

  set currentIndex(param1: number) {
    param1 |= 0;
    if (this._currentIndex != param1 && !this._isDrag) {
      this._currentIndex = param1 + this._rowsOfScreen > this._length ? int(int(this._length - this._rowsOfScreen)) : int(int(param1));
      this.draw();
    }
  }

  set Height(param1: number) {
    param1 = +param1;
    if (this._height != param1) {
      this._height = param1;
      this.drawBackground();
    }
  }

  dispose(): void {
    this.removeEvent();
    this._moveBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChatScrollBar, "ddt.view.chat.ChatScrollBar", {
  implements: [Disposeable],
  fields(this: ChatScrollBar) {
    this._currentIndex ??= 0;
    this._rowsOfScreen = 16;
    this._length ??= 0;
    this._height ??= NaN;
    this._moveBtn ??= null;
    this._bitDB ??= null;
    this._isDrag = false;
    this._backFun ??= null;
  },
  describe: "a:length:int:writeonly;a:currentIndex:int:writeonly;a:Height:Number:writeonly",
});
