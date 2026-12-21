// Gerado de `ddt/view/academyCommon/academyRequest/AcademyAnswerApprenticeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { AcademyAnswerMasterFrame } from "./AcademyAnswerMasterFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../../manager/SocketManager";
import type { Point } from "@ddt/flash/geom/Point";

export class AcademyAnswerApprenticeFrame extends AcademyAnswerMasterFrame {
  constructor() {
    super();
  }

  initContent(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame.title");
    this._alertInfo.showCancel = this._alertInfo.showSubmit = this._alertInfo.enterEnable = this.enterEnable = false;
    this.info = this._alertInfo;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("AcademyAnswerMasterFrame.inputPos");
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.inputBg");
    this.addToContent(this._inputBG);
    this._inputBG.y = _loc1_.x;
    this._messageText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.MessageText");
    this.addToContent(this._messageText);
    this._messageText.y = _loc1_.y;
    this._explainText = ComponentFactory.Instance.creat("academyCommon.academyRequest.explainText1");
    this.addToContent(this._explainText);
    this._nameLabel = ComponentFactory.Instance.model.getSet("academyCommon.academyRequest.explainNameTextTF");
    this._lookBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyAnswerApprenticeFrame.LookButton");
    this.addToContent(this._lookBtn);
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyAnswerApprenticeFrame.submitButton");
    this.addToContent(this._cancelBtn);
  }

  update(): void {
    this._messageText.text = this._message;
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyAnswerApprenticeFrame.AnswerApprentice", this._name);
    this._explainText.setTextFormat(this._nameLabel, AcademyAnswerMasterFrame.BINGIN_INDEX, this._name.length + AcademyAnswerMasterFrame.BINGIN_INDEX);
  }

  submit(): void {
    SocketManager.Instance.out.sendAcademyApprenticeConfirm(true, this._uid);
    this.dispose();
  }

  hide(): void {
    SocketManager.Instance.out.sendAcademyApprenticeConfirm(false, this._uid);
    this.dispose();
  }

}
$class(AcademyAnswerApprenticeFrame, "ddt.view.academyCommon.academyRequest.AcademyAnswerApprenticeFrame", {
  implements: [Disposeable],
});
