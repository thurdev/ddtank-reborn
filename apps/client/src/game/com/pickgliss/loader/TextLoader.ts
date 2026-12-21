// Gerado de `com/pickgliss/loader/TextLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseLoader } from "./BaseLoader";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { Event } from "@ddt/flash/events/Event";

export class TextLoader extends BaseLoader {
  static TextLoaderKey: string = null;

  constructor(param1: number, param2: string, param3: URLVariables = null, param4: string = "GET") {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  get content(): any {
    return this._loader.data;
  }

  __onDataLoadComplete(param1: Event): void {
    this.removeEvent();
    this._loader.close();
    if (this.analyzer) {
      this.analyzer.analyzeCompleteCall = $m(this, "fireCompleteEvent");
      this.analyzer.analyzeErrorCall = $m(this, "fireErrorEvent");
      this.analyzer.analyze(this._loader.data);
    }
    else {
      this.fireCompleteEvent();
    }
  }

  getLoadDataFormat(): string {
    return URLLoaderDataFormat.TEXT;
  }

  get type(): number {
    return BaseLoader.TEXT_LOADER;
  }

}
$class(TextLoader, "com.pickgliss.loader.TextLoader", {
  describe: "a:content:*:readonly;a:type:int:readonly",
});
