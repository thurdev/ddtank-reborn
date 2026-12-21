// Gerado de `com/pickgliss/loader/CompressRequestLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { CompressTextLoader } from "./CompressTextLoader";
import { BaseLoader } from "./BaseLoader";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class CompressRequestLoader extends CompressTextLoader {
  constructor(param1: number, param2: string, param3: URLVariables = null, param4: string = "GET") {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  get type(): number {
    return BaseLoader.COMPRESS_REQUEST_LOADER;
  }

}
$class(CompressRequestLoader, "com.pickgliss.loader.CompressRequestLoader", {
  describe: "a:type:int:readonly",
});
