// Gerado de `com/wirelust/as3zlib/JZlib.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class JZlib {
  declare version: string;

  static Z_NO_COMPRESSION: number = 0;
  static Z_BEST_SPEED: number = 1;
  static Z_BEST_COMPRESSION: number = 9;
  static Z_DEFAULT_COMPRESSION: number = -1;
  static Z_FILTERED: number = 1;
  static Z_HUFFMAN_ONLY: number = 2;
  static Z_DEFAULT_STRATEGY: number = 0;
  static Z_NO_FLUSH: number = 0;
  static Z_PARTIAL_FLUSH: number = 1;
  static Z_SYNC_FLUSH: number = 2;
  static Z_FULL_FLUSH: number = 3;
  static Z_FINISH: number = 4;
  static Z_OK: number = 0;
  static Z_STREAM_END: number = 1;
  static Z_NEED_DICT: number = 2;
  static Z_ERRNO: number = -1;
  static Z_STREAM_ERROR: number = -2;
  static Z_DATA_ERROR: number = -3;
  static Z_MEM_ERROR: number = -4;
  static Z_BUF_ERROR: number = -5;
  static Z_VERSION_ERROR: number = -6;

  constructor() {
    $init(this);
  }

  static get version(): string {
    return JZlib.version;
  }

}
$class(JZlib, "com.wirelust.as3zlib.JZlib", {
  fields(this: JZlib) {
    this.version = "1.0.2";
  },
  describe: "v:version:String",
});
