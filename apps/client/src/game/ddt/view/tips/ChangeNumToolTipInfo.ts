// Gerado de `ddt/view/tips/ChangeNumToolTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ChangeNumToolTipInfo {
  declare currentTxt: FilterFrameText;
  declare title: string;
  declare current: number;
  declare total: number;
  declare content: string;

  constructor() {
    $init(this);
  }

}
$class(ChangeNumToolTipInfo, "ddt.view.tips.ChangeNumToolTipInfo", {
  fields(this: ChangeNumToolTipInfo) {
    this.currentTxt ??= null;
    this.title ??= null;
    this.current ??= 0;
    this.total ??= 0;
    this.content ??= null;
  },
  describe: "v:currentTxt:com.pickgliss.ui.text::FilterFrameText;v:title:String;v:current:int;v:total:int;v:content:String",
});
