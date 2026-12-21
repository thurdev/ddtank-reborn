// Gerado de `CrossFrameItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML } from "@ddt/flash/as3";
import { FrameByFrameItem } from "./FrameByFrameItem";
import { BitmapRendItem } from "./BitmapRendItem";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { BitmapRendMode } from "./BitmapRendMode";
import { PropertyChangeEvent } from "./mx/events/PropertyChangeEvent";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class CrossFrameItem extends FrameByFrameItem {
  declare _frames: number[];

  constructor($width: number, $height: number, source: BitmapData, frames: number[] = null, $rendmode: string = "original", autoStop: boolean = false) {
    $width = +$width; $height = +$height;
    var i: number = 0;
    super($width, $height, source, $rendmode, autoStop);
    this._type = BitmapRendItem.CROSS_FRAME;
    if (frames == null) {
      frames = [];
      for (i = 0; i < this._len; i++) {
        frames.push(i);
      }
    }
    this.invalid(frames);
    this._frames = frames;
    this._len = this._frames.length;
  }

  get copyInfo(): any[] {
    if (this._moveInfo) {
      this.x = this._moveInfo[this._index % this._moveInfo.length].x;
      this.y = this._moveInfo[this._index % this._moveInfo.length].y;
    }
    if (this.scaleX == 1) {
      return [this._source, this._rects[this._frames[this._index]], new Point(this.x, this.y)];
    }
    return [this._source, new Rectangle(this.x, this.y, this._itemWidth, this._itemHeight), new Point(-this.x - this._rects[this._frames[this._index]].x - this._itemWidth, this.y)];
  }

  invalid(value: number[]): void {
    var i: number = 0;
    var endFrame: number = 0;
    for (i of $each(value)) {
      if (i > endFrame) {
        endFrame = i;
      }
    }
    if (this._rects && this._rects.length <= endFrame) {
      throw new Error("帧数超出了图片的大小");
    }
  }

  set _896505829source(value: BitmapData) {
    super.source = value;
    this.invalid(this._frames);
  }

  update(): void {
    if (this._realRender && this.rendMode == BitmapRendMode.ORIGINAL) {
      this.bitmapData.lock();
      this.bitmapData.fillRect(this._selfRect, 0);
      this.bitmapData.copyPixels(this._source, this._rects[this._frames[this._index]], this._offset, null, null, true);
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

  get frames(): number[] {
    return this._frames.concat();
  }

  set _1266514778frames(value: number[]) {
    if (this._frames == value) {
      return;
    }
    this.invalid(value);
    this._frames = value;
    this._len = this._frames.length;
  }

  get typeToString(): string {
    return "跳帧位图影片";
  }

  toXml(): XML {
    var result: XML = new XML("<asset/>");
    result.setAttribute("type", this.type);
    result.setAttribute("width", this._itemWidth);
    result.setAttribute("height", this._itemHeight);
    result.setAttribute("resource", this._sourceName);
    result.setAttribute("frames", this._frames.toString());
    result.setAttribute("x", this.x);
    result.setAttribute("y", this.y);
    result.setAttribute("name", this.name);
    result.setAttribute("rendMode", this.rendMode);
    return result;
  }

  set source(param1: BitmapData) {
    var _loc2_: any = this.source;
    if (_loc2_ !== param1) {
      this._896505829source = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "source", _loc2_, param1));
      }
    }
  }

  set frames(param1: number[]) {
    var _loc2_: any = this.frames;
    if (_loc2_ !== param1) {
      this._1266514778frames = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "frames", _loc2_, param1));
      }
    }
  }

  get source(): any { return super.source; }
}
$class(CrossFrameItem, "CrossFrameItem", {
  fields(this: CrossFrameItem) {
    this._frames ??= null;
  },
  describe: "a:_896505829source:flash.display::BitmapData:writeonly;a:frames:__AS3__.vec::Vector.<int>:readwrite;a:typeToString:String:readonly;a:source:flash.display::BitmapData:writeonly",
});
