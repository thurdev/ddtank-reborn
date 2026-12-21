// Gerado de `BitmapRendItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, XML } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { BitmapRendMode } from "./BitmapRendMode";
import { Event } from "@ddt/flash/events/Event";
import { Point } from "@ddt/flash/geom/Point";
import { PropertyChangeEvent } from "./mx/events/PropertyChangeEvent";

export class BitmapRendItem extends Bitmap {
  declare _925155509reference: number;
  declare _playing: boolean;
  declare _rendMode: string;
  declare _itemWidth: number;
  declare _itemHeight: number;
  declare _selfRect: Rectangle;
  declare _totalFrames: number;
  declare _type: number;
  declare _disposed: boolean;
  declare _realRender: boolean;

  static readonly BASE: number = -1;
  static readonly FRAME_BY_FRAME: number = 0;
  static readonly CROSS_FRAME: number = 1;
  static readonly COMPLEX: number = 2;

  constructor(itemWidth: number, itemHeight: number, $rendmode: string = "original", pixelSnapping: string = "auto", smoothing: boolean = false) {
    itemWidth = +itemWidth; itemHeight = +itemHeight;
    var $pre__rendMode: string = null;
    $pre__rendMode = $rendmode;
    var $pre__itemWidth: number = NaN;
    $pre__itemWidth = itemWidth;
    var $pre__itemHeight: number = NaN;
    $pre__itemHeight = itemHeight;
    var bmd: BitmapData = null;
    if ($pre__rendMode == BitmapRendMode.ORIGINAL) {
      bmd = new BitmapData($pre__itemWidth, $pre__itemHeight, true, 0);
    }
    super(...$pre(new.target, { "_rendMode": $pre__rendMode, "_itemWidth": $pre__itemWidth, "_itemHeight": $pre__itemHeight }, [bmd, pixelSnapping, smoothing]) as [any, any, any]);
    $init(this);
    this.addEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
  }

  set _2146088563itemWidth(value: number) {
    value = +value;
    if (this._itemWidth == value) {
      return;
    }
    this._itemWidth = value;
    this.bitmapData = new BitmapData(this._itemWidth, this._itemHeight, true, 0);
  }

  set _1671241242itemHeight(value: number) {
    value = +value;
    if (this._itemHeight == value) {
      return;
    }
    this._itemHeight = value;
    this.bitmapData = new BitmapData(this._itemWidth, this._itemHeight, true, 0);
  }

  get totalFrames(): number {
    return this._totalFrames;
  }

  onEnterFrame(evt: Event): void {
    if (this._playing) {
      this.update();
    }
  }

  play(): void {
    this._playing = true;
  }

  stop(): void {
    this._playing = false;
  }

  reset(): void {
  }

  get copyInfo(): any[] {
    return [this.bitmapData, this._selfRect, new Point(this.x, this.y)];
  }

  update(): void {
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.stop();
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
    this.bitmapData.dispose();
    this._disposed = true;
  }

  get rendMode(): string {
    return this._rendMode;
  }

  get itemWidth(): number {
    return this._itemWidth;
  }

  get itemHeight(): number {
    return this._itemHeight;
  }

  toXml(): XML {
    return new XML();
  }

  get type(): number {
    return this._type;
  }

  get typeToString(): string {
    return "baseBitmapRendItem";
  }

  get realRender(): boolean {
    return this._realRender;
  }

  set _2032707372realRender(value: boolean) {
    this._realRender = value;
  }

  get reference(): number {
    return this._925155509reference;
  }

  set reference(param1: number) {
    param1 |= 0;
    var _loc2_: any = this._925155509reference;
    if (_loc2_ !== param1) {
      this._925155509reference = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "reference", _loc2_, param1));
      }
    }
  }

  set itemWidth(param1: number) {
    param1 = +param1;
    var _loc2_: any = this.itemWidth;
    if (_loc2_ !== param1) {
      this._2146088563itemWidth = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "itemWidth", _loc2_, param1));
      }
    }
  }

  set itemHeight(param1: number) {
    param1 = +param1;
    var _loc2_: any = this.itemHeight;
    if (_loc2_ !== param1) {
      this._1671241242itemHeight = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "itemHeight", _loc2_, param1));
      }
    }
  }

  set realRender(param1: boolean) {
    var _loc2_: any = this.realRender;
    if (_loc2_ !== param1) {
      this._2032707372realRender = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "realRender", _loc2_, param1));
      }
    }
  }

}
$class(BitmapRendItem, "BitmapRendItem", {
  fields(this: BitmapRendItem) {
    this._925155509reference = 0;
    this._playing = true;
    this._rendMode ??= null;
    this._itemWidth ??= NaN;
    this._itemHeight ??= NaN;
    this._selfRect ??= null;
    this._totalFrames ??= 0;
    this._type ??= 0;
    this._disposed ??= false;
    this._realRender = true;
    this._selfRect = new Rectangle(0, 0, this._itemWidth, this._itemHeight);
    this._totalFrames = 1;
  },
  describe: "a:totalFrames:int:readonly;a:rendMode:String:readonly;a:itemWidth:Number:readwrite;a:itemHeight:Number:readwrite;a:type:int:readonly;a:typeToString:String:readonly;a:realRender:Boolean:readwrite;a:reference:int:readwrite",
});
