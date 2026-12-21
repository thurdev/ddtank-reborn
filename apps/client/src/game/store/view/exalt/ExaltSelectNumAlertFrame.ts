// Gerado de `store/view/exalt/ExaltSelectNumAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { StrengthSelectNumAlertFrame } from "../strength/StrengthSelectNumAlertFrame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";

export class ExaltSelectNumAlertFrame extends StrengthSelectNumAlertFrame {
  constructor() {
    super();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("store.Exalt.autoSplit.inputNumber"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._btn1 = ComponentFactory.Instance.creat("ddtstore.SellLeftAlerBt1");
    this._btn2 = ComponentFactory.Instance.creat("ddtstore.SellLeftAlerBt2");
    this._btn2.x = 237;
    this._btn2.y = 88;
    this._txtExplain = ComponentFactory.Instance.creatBitmap("asset.ddtstore.exaltRockNum");
    PositionUtils.setPos(this._txtExplain, "asset.ddtstore.strengthNumTxtPos");
    this._inputBg = ComponentFactory.Instance.creat("ddtstore.SellLeftAlerInputTextBG");
    this._inputText = ComponentFactory.Instance.creat("ddtstore.SellLeftAlerInputText");
    this._inputText.restrict = "0-9";
    this.addToContent(this._txtExplain);
    this.addToContent(this._inputBg);
    this.addToContent(this._btn1);
    this.addToContent(this._btn2);
    this.addToContent(this._inputText);
  }

}
$class(ExaltSelectNumAlertFrame, "store.view.exalt.ExaltSelectNumAlertFrame");
