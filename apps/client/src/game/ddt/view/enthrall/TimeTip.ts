// Gerado de `ddt/view/enthrall/TimeTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class TimeTip extends Component {
  declare bg: Bitmap;
  declare info_txt: FilterFrameText;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.bg = ComponentFactory.Instance.creat("asset.core.view.enthrall.TipBG");
    this.addChild(this.bg);
    this.info_txt = ComponentFactory.Instance.creat("core.view.enthrall.TipTimeText");
    this.addChild(this.info_txt);
  }

}
$class(TimeTip, "ddt.view.enthrall.TimeTip", {
  fields(this: TimeTip) {
    this.bg ??= null;
    this.info_txt ??= null;
  },
  describe: "v:info_txt:com.pickgliss.ui.text::FilterFrameText",
});
