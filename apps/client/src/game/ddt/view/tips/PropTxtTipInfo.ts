// Gerado de `ddt/view/tips/PropTxtTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PropTxtTipInfo {
  declare color: number;
  declare property: string;
  declare detail: string;

  constructor() {
    $init(this);
  }

}
$class(PropTxtTipInfo, "ddt.view.tips.PropTxtTipInfo", {
  fields(this: PropTxtTipInfo) {
    this.color = 16777215;
    this.property = "";
    this.detail = "";
  },
  describe: "v:color:uint;v:property:String;v:detail:String",
});
