// Gerado de `ComplexItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML } from "@ddt/flash/as3";
import { BitmapRendItem } from "./BitmapRendItem";
import { BitmapRendMode } from "./BitmapRendMode";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import type { FrameByFrameItem } from "./FrameByFrameItem";

export class ComplexItem extends BitmapRendItem {
  declare _items: BitmapRendItem[];
  declare item: BitmapRendItem;
  declare tempcopyInfo: any[];

  constructor($width: number, $height: number, $rendmode: string = "original", pixelSnapping: string = "auto", smoothing: boolean = false) {
    $width = +$width; $height = +$height;
    super($width, $height, $rendmode, pixelSnapping, smoothing);
    this._type = BitmapRendItem.COMPLEX;
    this._items = [];
  }

  addItem(item: FrameByFrameItem): void {
    this._items.push(item);
    if (this.rendMode == BitmapRendMode.COPY_PIXEL) {
      item.scaleX = this.scaleX;
    }
  }

  removeItem(item: FrameByFrameItem): void {
    var index: number = this._items.indexOf(item);
    if (index > -1) {
      this._items.splice(index, 1);
    }
  }

  set scaleX(value: number) {
    value = +value;
    var item: BitmapRendItem = null;
    super.scaleX = value;
    if (this.rendMode == BitmapRendMode.COPY_PIXEL) {
      for (item of $each(this._items)) {
        item.scaleX = this.scaleX;
      }
    }
  }

  update(): void {
    var item: BitmapRendItem = null;
    var i: number = 0;
    if (this._realRender && this.rendMode != BitmapRendMode.COPY_PIXEL) {
      this.bitmapData.lock();
      this.bitmapData.fillRect(this._selfRect, 0);
      for (i = 0; i < this._items.length; i++) {
        item = this._items[i];
        this.bitmapData.copyPixels(item.copyInfo[0], item.copyInfo[1], item.copyInfo[2], null, null, true);
      }
      this.bitmapData.unlock();
    }
  }

  get copyInfo(): any[] {
    var rect: Rectangle = null;
    var result: any[] = [];
    for (var i: number = 0; i < this._items.length; i++) {
      this.item = this._items[i];
      this.tempcopyInfo = this.item.copyInfo;
      result.push(this.tempcopyInfo[0]);
      if (this.scaleX == 1) {
        result.push(this.tempcopyInfo[1]);
        result.push(new Point(this.x + this.item.x, this.y + this.item.y));
      }
      else {
        rect = (this.tempcopyInfo[1] as Rectangle);
        result.push(new Rectangle(this.x + this.item.x, this.y + this.item.y, rect.width, rect.height));
        result.push(new Point(-this.x + this.tempcopyInfo[2].x, this.y + this.tempcopyInfo[2].y));
      }
    }
    return result;
  }

  dispose(): void {
    super.dispose();
    this._items = null;
    this.item = null;
    this.tempcopyInfo = null;
  }

  get typeToString(): string {
    return "复杂位图影片";
  }

  toXml(): XML {
    var it: BitmapRendItem = null;
    var result: XML = new XML("<asset></asset>");
    for (var i: number = 0; i < this._items.length; i++) {
      it = this._items[i];
      result.appendChild(it.toXml());
    }
    result.setAttribute("width", this._itemWidth);
    result.setAttribute("height", this._itemHeight);
    result.setAttribute("name", this.name);
    result.setAttribute("type", this._type);
    result.setAttribute("x", this.x);
    result.setAttribute("y", this.y);
    result.setAttribute("rendMode", this.rendMode);
    return result;
  }

  get scaleX(): any { return super.scaleX; }
}
$class(ComplexItem, "ComplexItem", {
  fields(this: ComplexItem) {
    this._items ??= null;
    this.item ??= null;
    this.tempcopyInfo ??= null;
  },
  describe: "a:scaleX:Number:writeonly;a:typeToString:String:readonly",
});
