// Gerado de `ddt/view/academyCommon/graduate/MasterGraduate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ApprenticeGraduate } from "./ApprenticeGraduate";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";

export class MasterGraduate extends ApprenticeGraduate {
  declare _name: string;

  constructor() {
    super();
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.MasterGraduate");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.submitLabel");
    this._alertInfo.showCancel = false;
    this.info = this._alertInfo;
    this._textBG = ComponentFactory.Instance.creatBitmap("asset.academyCommon.Graduate.graduateTitle");
    this.addToContent(this._textBG);
    this._tieleText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.ApprenticeGraduate.titleText");
    this.addToContent(this._tieleText);
    this._explainText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.MasterGraduate.explainText");
    this.addToContent(this._explainText);
    this._nameLabel = ComponentFactory.Instance.model.getSet("academyCommon.graduate.ApprenticeGraduate.explainTextLabelTF");
  }

  setName(param1: string): void {
    this._name = param1;
    this.update();
  }

  update(): void {
    this._tieleText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.MasterGraduate.title", this._name);
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.graduate.MasterGraduate.explain");
    this._tieleText.setTextFormat(this._nameLabel, 6, this._name.length + 6);
    this._explainText.setTextFormat(this._nameLabel, 5, 9);
    this._explainText.setTextFormat(this._nameLabel, 16, 17);
  }

}
$class(MasterGraduate, "ddt.view.academyCommon.graduate.MasterGraduate", {
  implements: [Disposeable],
  fields(this: MasterGraduate) {
    this._name ??= null;
  },
});
