// Gerado de `FrameByFrameItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, int } from "@ddt/flash/as3";
import { BitmapRendItem } from "./BitmapRendItem";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { PixelSnapping } from "@ddt/flash/display/PixelSnapping";
import { BitmapRendMode } from "./BitmapRendMode";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class FrameByFrameItem extends BitmapRendItem {
  declare _source: BitmapData;
  declare _autoStop: boolean;
  declare _rects: Rectangle[];
  declare _moveInfo: Point[];
  declare _index: number;
  declare _offset: Point;
  declare _len: number;
  declare _sourceName: string;

  constructor($width: number, $height: number, source: BitmapData, $rendmode: string = "original", autoStop: boolean = false) {
    $width = +$width; $height = +$height;
    super($width, $height, $rendmode, PixelSnapping.NEVER, false);
    this._type = BitmapRendItem.FRAME_BY_FRAME;
    this._source = source;
    this._autoStop = autoStop;
    this._offset = new Point();
    this.initRectangles();
    this._len = this._rects.length;
  }

  set source(value: BitmapData) {
    if (this._source == value) {
      return;
    }
    this._source = value;
    this.initRectangles();
    this._len = this._rects.length;
  }

  get sourceName(): string {
    return this._sourceName;
  }

  set sourceName(value: string) {
    this._sourceName = value;
  }

  get source(): BitmapData {
    return this._source;
  }

  dispose(): void {
    super.dispose();
    this._source = null;
  }

  initRectangles(): void {
    var j: number = 0;
    this._rects = [];
    var rowNum: number = int(Math.ceil(this._source.width / this._itemWidth));
    var lineNum: number = int(Math.ceil(this._source.height / this._itemHeight));
    for (var i: number = 1; i <= lineNum; i++) {
      for (j = 1; j <= rowNum; j++) {
        this._rects.push(new Rectangle((j - 1) * this._itemWidth, (i - 1) * this._itemHeight, this._itemWidth, this._itemHeight));
      }
    }
  }

  get totalFrames(): number {
    return this._len;
  }

  get copyInfo(): any[] {
    if (this.scaleX == 1) {
      return [this._source, this._rects[this._index], new Point(this.x, this.y)];
    }
    return [this._source, new Rectangle(this.x, this.y, this._itemWidth, this._itemHeight), new Point(-this._rects[this._index].x - this.x - this._itemWidth, this.y)];
  }

  reset(): void {
    this._index = 0;
  }

  set moveInfo(value: Point[]) {
    this._moveInfo = value;
  }

  update(): void {
    if (this._realRender && this.rendMode == BitmapRendMode.ORIGINAL) {
      this.bitmapData.lock();
      this.bitmapData.fillRect(this._selfRect, 0);
      this.bitmapData.copyPixels(this._source, this._rects[this._index], this._offset, null, null, true);
      this.bitmapData.unlock();
    }
    if (this._moveInfo) {
      this.x = this._moveInfo[this._index % this._moveInfo.length].x;
      this.y = this._moveInfo[this._index % this._moveInfo.length].y;
    }
    ++this._index;
    if (this._index >= this._len) {
      if (this._autoStop) {
        this.stop();
      }
      this._index = 0;
    }
  }

  get autoStop(): boolean {
    return this._autoStop;
  }

  set autoStop(value: boolean) {
    this._autoStop = value;
  }

  toXml(): XML {
    var result: XML = new XML("<asset/>");
    result.setAttribute("type", this.type);
    result.setAttribute("width", this._itemWidth);
    result.setAttribute("height", this._itemHeight);
    result.setAttribute("resource", this._sourceName);
    result.setAttribute("rendMode", this.rendMode);
    return result;
  }

  get typeToString(): string {
    return "逐帧位图影片";
  }

}
$class(FrameByFrameItem, "FrameByFrameItem", {
  fields(this: FrameByFrameItem) {
    this._source ??= null;
    this._autoStop ??= false;
    this._rects ??= null;
    this._moveInfo ??= null;
    this._index = 0;
    this._offset ??= null;
    this._len ??= 0;
    this._sourceName ??= null;
  },
  describe: "a:source:flash.display::BitmapData:readwrite;a:sourceName:String:readwrite;a:totalFrames:int:readonly;a:moveInfo:__AS3__.vec::Vector.<flash.geom::Point>:writeonly;a:autoStop:Boolean:readwrite;a:typeToString:String:readonly",
});
