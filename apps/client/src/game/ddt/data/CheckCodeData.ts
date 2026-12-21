// Gerado de `ddt/data/CheckCodeData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class CheckCodeData {
  declare pic: Bitmap;

  constructor() {
    $init(this);
  }

}
$class(CheckCodeData, "ddt.data.CheckCodeData", {
  fields(this: CheckCodeData) {
    this.pic ??= null;
  },
  describe: "v:pic:flash.display::Bitmap",
});
