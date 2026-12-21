// Gerado de `org/bytearray/display/ScaleBitmap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Matrix } from "@ddt/flash/geom/Matrix";

export class ScaleBitmap extends Bitmap {
  declare _originalBitmap: BitmapData;
  declare _scale9Grid: Rectangle;

  constructor(param1: BitmapData = null, param2: string = "auto", param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
    this._originalBitmap = param1.clone();
  }

  set bitmapData(param1: BitmapData) {
    if (this._originalBitmap) {
      this._originalBitmap.dispose();
    }
    this._originalBitmap = param1.clone();
    if (this._scale9Grid != null) {
      if (!this.validGrid(this._scale9Grid)) {
        this._scale9Grid = null;
      }
      this.setSize(param1.width, param1.height);
    }
    else {
      this.assignBitmapData(this._originalBitmap.clone());
    }
  }

  dispose(): void {
    if (this._originalBitmap) {
      this._originalBitmap.dispose();
    }
    this._originalBitmap = null;
    this.bitmapData.dispose();
    if (this._scale9Grid) {
      this._scale9Grid = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  getOriginalBitmapData(): BitmapData {
    return this._originalBitmap;
  }

  set height(param1: number) {
    param1 = +param1;
    if (param1 != this.height) {
      this.setSize(this.width, param1);
    }
  }

  get scale9Grid(): Rectangle {
    return this._scale9Grid;
  }

  set scale9Grid(param1: Rectangle) {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (this._scale9Grid == null && param1 != null || this._scale9Grid != null && !this._scale9Grid.equals(param1)) {
      if (param1 == null) {
        _loc2_ = this.width;
        _loc3_ = this.height;
        this._scale9Grid = null;
        this.assignBitmapData(this._originalBitmap.clone());
        this.setSize(_loc2_, _loc3_);
      }
      else {
        if (!this.validGrid(param1)) {
          throw new Error("#001 - The _scale9Grid does not match the original BitmapData");
        }
        this._scale9Grid = param1.clone();
        this.resizeBitmap(this.width, this.height);
        this.scaleX = 1;
        this.scaleY = 1;
      }
    }
  }

  setSize(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    if (this._scale9Grid == null) {
      super.width = param1;
      super.height = param2;
    }
    else {
      param1 = Math.max(param1, this._originalBitmap.width - this._scale9Grid.width);
      param2 = Math.max(param2, this._originalBitmap.height - this._scale9Grid.height);
      this.resizeBitmap(param1, param2);
    }
  }

  set width(param1: number) {
    param1 = +param1;
    if (param1 != this.width) {
      this.setSize(param1, this.height);
    }
  }

  resizeBitmap(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    var _loc8_: Rectangle = null;
    var _loc9_: Rectangle = null;
    var _loc12_: number = 0;
    var _loc3_: BitmapData = new BitmapData(param1, param2, true, 0);
    var _loc4_: any[] = [0, this._scale9Grid.top, this._scale9Grid.bottom, this._originalBitmap.height];
    var _loc5_: any[] = [0, this._scale9Grid.left, this._scale9Grid.right, this._originalBitmap.width];
    var _loc6_: any[] = [0, this._scale9Grid.top, param2 - (this._originalBitmap.height - this._scale9Grid.bottom), param2];
    var _loc7_: any[] = [0, this._scale9Grid.left, param1 - (this._originalBitmap.width - this._scale9Grid.right), param1];
    var _loc10_: Matrix = new Matrix();
    var _loc11_: number = 0;
    while (_loc11_ < 3) {
      _loc12_ = 0;
      while (_loc12_ < 3) {
        _loc8_ = new Rectangle(_loc5_[_loc11_], _loc4_[_loc12_], _loc5_[_loc11_ + 1] - _loc5_[_loc11_], _loc4_[_loc12_ + 1] - _loc4_[_loc12_]);
        _loc9_ = new Rectangle(_loc7_[_loc11_], _loc6_[_loc12_], _loc7_[_loc11_ + 1] - _loc7_[_loc11_], _loc6_[_loc12_ + 1] - _loc6_[_loc12_]);
        _loc10_.identity();
        _loc10_.a = _loc9_.width / _loc8_.width;
        _loc10_.d = _loc9_.height / _loc8_.height;
        _loc10_.tx = _loc9_.x - _loc8_.x * _loc10_.a;
        _loc10_.ty = _loc9_.y - _loc8_.y * _loc10_.d;
        _loc3_.draw(this._originalBitmap, _loc10_, null, null, _loc9_, this.smoothing);
        _loc12_++;
      }
      _loc11_++;
    }
    this.assignBitmapData(_loc3_);
  }

  assignBitmapData(param1: BitmapData): void {
    super.bitmapData.dispose();
    super.bitmapData = param1;
  }

  validGrid(param1: Rectangle): boolean {
    return param1.right <= this._originalBitmap.width && param1.bottom <= this._originalBitmap.height;
  }

  get bitmapData(): any { return super.bitmapData; }
  get height(): any { return super.height; }
  get width(): any { return super.width; }
}
$class(ScaleBitmap, "org.bytearray.display.ScaleBitmap", {
  implements: [Disposeable],
  fields(this: ScaleBitmap) {
    this._originalBitmap ??= null;
    this._scale9Grid = null;
  },
  describe: "a:bitmapData:flash.display::BitmapData:writeonly;a:height:Number:writeonly;a:scale9Grid:flash.geom::Rectangle:readwrite;a:width:Number:writeonly",
});
