// Gerado de `petsBag/view/RePetNameFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class RePetNameFrame extends BaseAlerFrame {
  declare _inputBackground: DisplayObject;
  declare _alertInfo: AlertInfo;
  declare _inputText: FilterFrameText;
  declare _inputLbl: FilterFrameText;
  declare _alertTxt: FilterFrameText;
  declare _alertTxt2: FilterFrameText;
  declare _petName: string;

  static readonly RENAME_NEED_MONEY: number = 1900;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  get petName(): string {
    return this._petName;
  }

  initView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.pets.rePetNameTitle"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._inputBackground = ComponentFactory.Instance.creat("petsBag.repetName.inputBG");
    this._inputText = ComponentFactory.Instance.creat("petsBag.text.inputPetName");
    this._alertTxt = ComponentFactory.Instance.creat("petsBag.text.rePetNameAlert");
    this._alertTxt2 = ComponentFactory.Instance.creat("petsBag.text.rePetNameAlert2");
    this._inputLbl = ComponentFactory.Instance.creat("petsBag.text.inputPetNameLbl");
    this.addToContent(this._inputLbl);
    this.addToContent(this._inputBackground);
    this.addToContent(this._inputText);
    this.addToContent(this._alertTxt);
    this.addToContent(this._alertTxt2);
    this._inputLbl.text = LanguageMgr.GetTranslation("ddt.pets.reInputPetName");
    this._alertTxt.text = LanguageMgr.GetTranslation("ddt.pets.rePetNameAlertContonet");
    this._alertTxt2.text = RePetNameFrame.RENAME_NEED_MONEY.toString();
  }

  initEvent(): void {
    this._inputText.addEventListener(Event.CHANGE, $m(this, "__inputChange"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
  }

  removeEvent(): void {
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "__inputChange"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
  }

  __getFocus(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
    this._inputText.setFocus();
  }

  __onSubmitClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.nameInputCheck()) {
      this._petName = this._inputText.text;
      super.__onSubmitClick(param1);
      return;
    }
  }

  __onCancelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    super.__onCancelClick(param1);
    this.dispose();
  }

  __onCloseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    super.__onCloseClick(param1);
    this.dispose();
  }

  __inputChange(param1: Event): void {
    StringHelper.checkTextFieldLength(this._inputText, 14);
  }

  getStrActualLen(param1: string): number {
    return param1.replace(/[^\x00-\xff]/g, "xx").length;
  }

  nameInputCheck(): boolean {
    var _loc1_: BaseAlerFrame = null;
    if (this._inputText.text != "") {
      if (FilterWordManager.isGotForbiddenWords(this._inputText.text, "name")) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.name"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.IsNullorEmpty(this._inputText.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.space"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.containUnableChar(this._inputText.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.string"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
        return false;
      }
      return true;
    }
    _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.input"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    return false;
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        _loc2_.dispose();
    }
    StageReferance.stage.focus = this._inputText;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvent();
    if (this._alertTxt) {
      ObjectUtils.disposeObject(this._alertTxt);
      this._alertTxt = null;
    }
    if (this._alertTxt2) {
      ObjectUtils.disposeObject(this._alertTxt2);
      this._alertTxt2 = null;
    }
    if (this._inputLbl) {
      ObjectUtils.disposeObject(this._inputLbl);
      this._inputLbl = null;
    }
    if (this._inputText) {
      ObjectUtils.disposeObject(this._inputText);
      this._inputText = null;
    }
    if (this._inputBackground) {
      ObjectUtils.disposeObject(this._inputBackground);
      this._inputBackground = null;
    }
    ObjectUtils.disposeAllChildren(this);
    this._petName = "";
    super.dispose();
  }

}
$class(RePetNameFrame, "petsBag.view.RePetNameFrame", {
  fields(this: RePetNameFrame) {
    this._inputBackground ??= null;
    this._alertInfo ??= null;
    this._inputText ??= null;
    this._inputLbl ??= null;
    this._alertTxt ??= null;
    this._alertTxt2 ??= null;
    this._petName = "";
  },
  describe: "a:petName:String:readonly",
});
