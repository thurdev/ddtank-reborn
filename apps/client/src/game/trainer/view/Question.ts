// Gerado de `trainer/view/Question.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";

export class Question extends Frame {
  declare imgTxtBg: ScaleBitmapImage;
  declare txtTitle: FilterFrameText;
  declare txtTip: FilterFrameText;
  declare txtAward: FilterFrameText;
  declare vbox: VBox;
  declare _imgBg: ScaleBitmapImage;

  constructor() {
    super();
    this.initView$Question();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._imgBg = null;
    this.imgTxtBg = null;
    this.txtTip = null;
    this.txtAward = null;
    this.txtTitle = null;
    this.vbox = null;
    super.dispose();
  }

  initView$Question(): void {
    this._imgBg = ComponentFactory.Instance.creat("trainer.question.bg");
    this.addToContent(this._imgBg);
    this.imgTxtBg = ComponentFactory.Instance.creat("trainer.question.txtBg");
    this.addToContent(this.imgTxtBg);
    this.txtTip = ComponentFactory.Instance.creat("trainer.question.tip");
    this.addToContent(this.txtTip);
    this.txtAward = ComponentFactory.Instance.creat("trainer.question.award");
    this.addToContent(this.txtAward);
    this.txtTitle = ComponentFactory.Instance.creat("trainer.question.title");
    this.addToContent(this.txtTitle);
    this.vbox = ComponentFactory.Instance.creat("trainer.question.vbox");
    this.addToContent(this.vbox);
  }

}
$class(Question, "trainer.view.Question", {
  fields(this: Question) {
    this.imgTxtBg ??= null;
    this.txtTitle ??= null;
    this.txtTip ??= null;
    this.txtAward ??= null;
    this.vbox ??= null;
    this._imgBg ??= null;
  },
});
