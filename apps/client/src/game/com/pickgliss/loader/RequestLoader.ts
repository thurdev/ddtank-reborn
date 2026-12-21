// Gerado de `com/pickgliss/loader/RequestLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TextLoader } from "./TextLoader";
import { BaseLoader } from "./BaseLoader";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class RequestLoader extends TextLoader {
  constructor(param1: number, param2: string, param3: URLVariables = null, param4: string = "GET") {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  get type(): number {
    return BaseLoader.REQUEST_LOADER;
  }

}
$class(RequestLoader, "com.pickgliss.loader.RequestLoader", {
  describe: "a:type:int:readonly",
});
