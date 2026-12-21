// Gerado de `socialContact/copyBitmap/CopyBitmapMode.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";

export class CopyBitmapMode extends EventDispatcher {
  declare ponitID: number;
  declare _startX: number;
  declare _startY: number;
  declare _endX: number;
  declare _endY: number;

  static readonly CHANGE_MODE: string = "change_mode";

  constructor() {
    super();
    $init(this);
  }

  set startX(param1: number) {
    param1 |= 0;
    this._startX = param1;
    this.dispatchEvent(new Event(CopyBitmapMode.CHANGE_MODE));
  }

  get startX(): number {
    return this._startX;
  }

  set startY(param1: number) {
    param1 |= 0;
    this._startY = param1;
    this.dispatchEvent(new Event(CopyBitmapMode.CHANGE_MODE));
  }

  get startY(): number {
    return this._startY;
  }

  set endX(param1: number) {
    param1 |= 0;
    this._endX = param1;
    this.dispatchEvent(new Event(CopyBitmapMode.CHANGE_MODE));
  }

  get endX(): number {
    return this._endX;
  }

  set endY(param1: number) {
    param1 |= 0;
    this._endY = param1;
    this.dispatchEvent(new Event(CopyBitmapMode.CHANGE_MODE));
  }

  get endY(): number {
    return this._endY;
  }

}
$class(CopyBitmapMode, "socialContact.copyBitmap.CopyBitmapMode", {
  fields(this: CopyBitmapMode) {
    this.ponitID ??= 0;
    this._startX ??= 0;
    this._startY ??= 0;
    this._endX ??= 0;
    this._endY ??= 0;
  },
  describe: "v:ponitID:int;a:startX:int:readwrite;a:startY:int:readwrite;a:endX:int:readwrite;a:endY:int:readwrite",
});
