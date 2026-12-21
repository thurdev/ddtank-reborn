// Gerado de `com/wirelust/as3zlib/DeflateConfig.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DeflateConfig {
  declare good_length: number;
  declare max_lazy: number;
  declare nice_length: number;
  declare max_chain: number;
  declare func: number;

  constructor(param1: number, param2: number, param3: number, param4: number, param5: number) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    $init(this);
    this.good_length = param1;
    this.max_lazy = param2;
    this.nice_length = param3;
    this.max_chain = param4;
    this.func = param5;
  }

}
$class(DeflateConfig, "com.wirelust.as3zlib.DeflateConfig", {
  fields(this: DeflateConfig) {
    this.good_length ??= 0;
    this.max_lazy ??= 0;
    this.nice_length ??= 0;
    this.max_chain ??= 0;
    this.func ??= 0;
  },
  describe: "v:good_length:int;v:max_lazy:int;v:nice_length:int;v:max_chain:int;v:func:int",
});
