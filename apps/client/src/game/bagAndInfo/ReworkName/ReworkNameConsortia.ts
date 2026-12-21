// Gerado de `bagAndInfo/ReworkName/ReworkNameConsortia.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, XML } from "@ddt/flash/as3";
import { ReworkNameFrame } from "./ReworkNameFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { Event } from "@ddt/flash/events/Event";
import type { ReworkNameAnalyzer } from "../../ddt/data/analyze/ReworkNameAnalyzer";

//import flash.external.ExternalInterface;
export class ReworkNameConsortia extends ReworkNameFrame {
  constructor() {
    super();
    this._path = "ConsortiaNameCheck.ashx";
    this._nicknameDetail = LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert");
  }

  configUi(): void {
    super.configUi();
    this.titleText = LanguageMgr.GetTranslation("tank.view.ReworkNameView.consortiaReworkName");
    this._tittleField.text = LanguageMgr.GetTranslation("tank.view.ReworkNameView.consortiaInputName");
    this._resultField.text = LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert");
    if (this._nicknameInput) {
      ObjectUtils.disposeObject(this._nicknameInput);
      this._nicknameInput = null;
    }
    this._nicknameInput = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.ConsortiaInput");
    this.addToContent(this._nicknameInput);
  }

  __onInputChange(param1: Event): void {
    super.__onInputChange(param1);
    StringHelper.checkTextFieldLength(this._nicknameInput, 12);
  }

  nameInputCheck(): boolean {
    var _loc1_: any = null;
    if (this._nicknameInput.text != "") {
      if (FilterWordManager.isGotForbiddenWords(this._nicknameInput.text, "name")) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.RenameFrame.Consortia.FailWord"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.IsNullorEmpty(this._nicknameInput.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.RenameFrame.Consortia.space"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.containUnableChar(this._nicknameInput.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.RenameFrame.Consortia.string"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      return true;
    }
    _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.RenameFrame.Consortia.input"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
    _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
    return false;
  }

  setCheckTxt(param1: string): void {
    //ExternalInterface.call("console.log", "param1", param1);
    if (param1 == LanguageMgr.GetTranslation("tank.view.ConsortiaReworkNameView.consortiaNameAlert4")) {
      this.state = "aviable";
      this._isCanRework = true;
    }
    else {
      this.state = "unaviable";
    }
    this._resultField.text = param1;
  }

  submitCheckCallBack(param1: ReworkNameAnalyzer): void {
    var _loc3_: any = null;
    this.complete = true;
    var _loc2_: XML = param1.result;
    this.setCheckTxt(String(_loc2_.attribute("message")));
    if (this.nameInputCheck() && this._isCanRework) {
      _loc3_ = this._nicknameInput.text;
      SocketManager.Instance.out.sendUseConsortiaReworkName(PlayerManager.Instance.Self.ConsortiaID, this._bagType, this._place, _loc3_);
      this.reworkNameComplete();
    }
  }

}
$class(ReworkNameConsortia, "bagAndInfo.ReworkName.ReworkNameConsortia");
