// Gerado de `road7th/loader/DataLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { Log } from "../debug/Log";
import type { URLRequest } from "@ddt/flash/net/URLRequest";

export class DataLoader extends URLLoader {
  declare _request: URLRequest;
  declare _tryCount: number;

  constructor(request: URLRequest = null) {
    var $pre__request: URLRequest = null;
    $pre__request = request;
    super(...$pre(new.target, { "_request": $pre__request }, [request]) as [any]);
    $init(this);
  }

  load(request: URLRequest): void {
    this._request = request;
    super.load(request);
    ++this._tryCount;
  }

  get url(): string {
    return this._request == null ? "" : this._request.url;
  }

  tryAgain(): void {
    Log.toTrace("DataLoader__tryAgain:" + this.url);
    this.load(this._request);
  }

  get tryCount(): number {
    return this._tryCount;
  }

}
$class(DataLoader, "road7th.loader.DataLoader", {
  fields(this: DataLoader) {
    this._request ??= null;
    this._tryCount = 0;
  },
  describe: "a:url:String:readonly;a:tryCount:int:readonly",
});
