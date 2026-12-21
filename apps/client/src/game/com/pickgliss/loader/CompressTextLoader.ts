// Gerado de `com/pickgliss/loader/CompressTextLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m } from "@ddt/flash/as3";
import { BaseLoader } from "./BaseLoader";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { TextLoader } from "./TextLoader";
import type { Event } from "@ddt/flash/events/Event";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class CompressTextLoader extends BaseLoader {
  declare _deComressedText: string;

  constructor(param1: number, param2: string, param3: URLVariables = null, param4: string = "GET") {
    param1 |= 0;
    if (param3 == null) {
      param3 = new URLVariables();
    }
    if (param3["rnd"] == null) {
      $dset(param3, "rnd", TextLoader.TextLoaderKey);
    }
    super(param1, param2, param3, param4);
  }

  __onDataLoadComplete(param1: Event): void {
    this.removeEvent();
    this._loader.close();
    var _loc2_: ByteArray = this._loader.data;
    _loc2_.uncompress();
    _loc2_.position = 0;
    this._deComressedText = _loc2_.readUTFBytes(_loc2_.bytesAvailable);
    if (this.analyzer) {
      this.analyzer.analyzeCompleteCall = $m(this, "fireCompleteEvent");
      this.analyzer.analyzeErrorCall = $m(this, "fireErrorEvent");
      this.analyzer.analyze(this._deComressedText);
    }
    else {
      this.fireCompleteEvent();
    }
  }

  get content(): any {
    return this._deComressedText;
  }

  get type(): number {
    return BaseLoader.COMPRESS_TEXT_LOADER;
  }

}
$class(CompressTextLoader, "com.pickgliss.loader.CompressTextLoader", {
  fields(this: CompressTextLoader) {
    this._deComressedText ??= null;
  },
  describe: "a:content:*:readonly;a:type:int:readonly",
});
