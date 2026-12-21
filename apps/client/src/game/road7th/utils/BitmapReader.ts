// Gerado de `road7th/utils/BitmapReader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Loader } from "@ddt/flash/display/Loader";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class BitmapReader extends EventDispatcher {
  declare loader: Loader;
  declare bitmap: Bitmap;

  constructor() {
    super();
    $init(this);
  }

  readByteArray(param1: ByteArray): void {
    this.loader = new Loader();
    this.loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "dataComplete"));
    this.loader.loadBytes(param1);
  }

  dataComplete(param1: Event): void {
    this.bitmap = param1.target.content;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(BitmapReader, "road7th.utils.BitmapReader", {
  fields(this: BitmapReader) {
    this.loader ??= null;
    this.bitmap ??= null;
  },
  describe: "v:bitmap:flash.display::Bitmap",
});
