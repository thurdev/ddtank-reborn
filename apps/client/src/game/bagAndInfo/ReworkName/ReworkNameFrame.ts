// Gerado de `bagAndInfo/ReworkName/ReworkNameFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m, XML, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { setTimeout } from "@ddt/flash/utils/functions";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { RequestVairableCreater } from "../../ddt/utils/RequestVairableCreater";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { ReworkNameAnalyzer } from "../../ddt/data/analyze/ReworkNameAnalyzer";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import type { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class ReworkNameFrame extends Frame {
  declare _tittleField: FilterFrameText;
  declare _nicknameInput: FilterFrameText;
  declare _inputBackground: Bitmap;
  declare _resultField: FilterFrameText;
  declare _checkButton: BaseButton;
  declare _submitButton: TextButton;
  declare _available: boolean;
  declare _nicknameDetail: string;
  declare _resultDefaultFormat: TextFormat;
  declare _avialableFormat: TextFormat;
  declare _unAviableFormat: TextFormat;
  declare _disEnabledFilters: any[];
  declare _complete: boolean;
  declare _path: string;
  declare _bagType: number;
  declare _place: number;
  declare _maxChars: number;
  declare _state: string;
  declare _isCanRework: boolean;

  static readonly Close: string = "close";
  static readonly ReworkDone: string = "ReworkDone";
  static readonly Aviable: string = "aviable";
  static readonly Unavialbe: string = "unaviable";
  static readonly Input: string = "input";

  constructor() {
    super();
    this.escEnable = true;
    this.enterEnable = true;
    this.configUi();
    this.addEvent();
  }

  configUi(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.view.ReworkNameView.reworkName");
    this._resultDefaultFormat = ComponentFactory.Instance.model.getSet("bagAndInfo.reworkname.ResultDefaultTF");
    this._avialableFormat = ComponentFactory.Instance.model.getSet("bagAndInfo.reworkname.ResultAvailableTF");
    this._unAviableFormat = ComponentFactory.Instance.model.getSet("bagAndInfo.reworkname.ResultUnAvailableTF");
    this._inputBackground = ComponentFactory.Instance.creatBitmap("bagAndInfo.reworkname.backgound_input");
    this.addToContent(this._inputBackground);
    this._tittleField = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.ReworkNameTittle");
    this._tittleField.text = LanguageMgr.GetTranslation("tank.view.ReworkNameView.inputName");
    this.addToContent(this._tittleField);
    this._resultField = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.ReworkNameCheckResult");
    this._resultField.defaultTextFormat = this._resultDefaultFormat;
    this._resultField.text = this._nicknameDetail;
    this.addToContent(this._resultField);
    this._nicknameInput = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.NicknameInput");
    this.addToContent(this._nicknameInput);
    this._checkButton = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.CheckButton");
    this.addToContent(this._checkButton);
    this._submitButton = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.reworkname.SubmitButton");
    this._submitButton.text = LanguageMgr.GetTranslation("tank.view.ReworkNameView.okLabel");
    this.addToContent(this._submitButton);
    this._submitButton.enable = false;
    this._submitButton.filters = this._disEnabledFilters;
  }

  addEvent(): void {
    this._nicknameInput.addEventListener("change", $m(this, "__onInputChange"));
    this._checkButton.addEventListener("click", $m(this, "__onCheckClick"));
    this._submitButton.addEventListener("click", $m(this, "__onSubmitClick"));
    this.addEventListener("response", $m(this, "__onResponse"));
    this.addEventListener("addedToStage", $m(this, "__onToStage"));
  }

  removeEvent(): void {
    this._nicknameInput.removeEventListener("change", $m(this, "__onInputChange"));
    this._checkButton.removeEventListener("click", $m(this, "__onCheckClick"));
    this._submitButton.removeEventListener("click", $m(this, "__onSubmitClick"));
    this.removeEventListener("response", $m(this, "__onResponse"));
    this.removeEventListener("addedToStage", $m(this, "__onToStage"));
  }

  __onToStage(param1: Event): void {
    this.removeEventListener("addedToStage", $m(this, "__onToStage"));
    StageReferance.stage.focus = this._nicknameInput;
    setTimeout($m(this._nicknameInput, "setFocus"), 100);
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (int(param1.responseCode)) {
      case 0:
      case 1:
      case 4:
        this.close();
        break;
      case 2:
      case 3:
        if (this._submitButton.enable) {
          this.__onSubmitClick(null);
          break;
        }
    }
  }

  __onInputChange(param1: Event): void {
    this.state = "input";
    if (this.state != "input") {
      this.state = "input";
    }
    if (!this._nicknameInput.text || this._nicknameInput.text == "") {
      this._submitButton.enable = false;
      this._submitButton.filters = this._disEnabledFilters;
    }
    else {
      this._submitButton.enable = true;
      this._submitButton.filters = null;
    }
  }

  __onCheckClick(param1: MouseEvent): void {
    if (this.complete) {
      SoundManager.instance.play("008");
      this._isCanRework = false;
      if (this.nameInputCheck()) {
        this.createCheckLoader($m(this, "checkNameCallBack"));
      }
      else {
        this.visibleCheckText();
      }
    }
  }

  visibleCheckText(): void {
    this.state = "input";
    this._resultField.text = this._nicknameDetail;
  }

  __onSubmitClick(param1: MouseEvent): void {
    if (this.complete) {
      SoundManager.instance.play("008");
      this._isCanRework = false;
      if (this._nicknameInput.text == "") {
        this.setCheckTxt(LanguageMgr.GetTranslation("tank.view.ReworkNameView.inputName"));
      }
      if (!this.nameInputCheck()) {
        this.visibleCheckText();
        return;
      }
      this.createCheckLoader($m(this, "submitCheckCallBack"));
    }
  }

  setCheckTxt(param1: string): void {
    if (param1 == LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.setCheckTxt")) {
      this.state = "aviable";
      this._isCanRework = true;
    }
    else {
      this.state = "unaviable";
    }
    this._resultField.text = param1;
  }

  __onLoadError(param1: LoaderEvent): void {
    this.complete = true;
    this.state = "unaviable";
    param1.loader.removeEventListener("loadError", $m(this, "__onLoadError"));
  }

  createCheckLoader(param1: Function): BaseLoader {
    var _loc3_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc3_, "id", PlayerManager.Instance.Self.ID);
    $dset(_loc3_, "bagType", this._bagType);
    $dset(_loc3_, "place", this._place);
    $dset(_loc3_, "NickName", this._nicknameInput.text);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(this._path), 6, _loc3_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("choosecharacter.LoadCheckName.m");
    _loc2_.analyzer = new ReworkNameAnalyzer(param1);
    _loc2_.addEventListener("loadError", $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
    this.complete = false;
    return _loc2_;
  }

  checkNameCallBack(param1: ReworkNameAnalyzer): void {
    this.complete = true;
    var _loc2_: XML = param1.result;
    this.setCheckTxt(String(_loc2_.attribute("message")));
  }

  reworkNameComplete(): void {
    this.complete = true;
    SoundManager.instance.play("047");
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.ReworkNameView.reworkNameComplete"), LanguageMgr.GetTranslation("ok"));
    _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
    this.close();
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener("response", $m(this, "__onAlertResponse"));
    switch (int(param1.responseCode)) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
        _loc2_.dispose();
    }
    StageReferance.stage.focus = this._nicknameInput;
  }

  submitCheckCallBack(param1: ReworkNameAnalyzer): void {
    var _loc3_: any = null;
    this.complete = true;
    var _loc2_: XML = param1.result;
    this.setCheckTxt(String(_loc2_.attribute("message")));
    if (this.nameInputCheck() && this._isCanRework) {
      _loc3_ = this._nicknameInput.text;
      SocketManager.Instance.out.sendUseReworkName(this._bagType, this._place, _loc3_);
      this.reworkNameComplete();
    }
  }

  __onFrameResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener("response", $m(this, "__onFrameResponse"));
    _loc2_.dispose();
    this.state = "input";
  }

  nameInputCheck(): boolean {
    var _loc1_: any = null;
    if (this._nicknameInput.text != "") {
      if (FilterWordManager.isGotForbiddenWords(this._nicknameInput.text, "name")) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.name"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.IsNullorEmpty(this._nicknameInput.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.space"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      if (FilterWordManager.containUnableChar(this._nicknameInput.text)) {
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.string"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
        _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
        return false;
      }
      return true;
    }
    _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.input"), LanguageMgr.GetTranslation("ok"), "", false, false, false, 2);
    _loc1_.addEventListener("response", $m(this, "__onAlertResponse"));
    return false;
  }

  initialize(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._bagType = param1;
    this._place = param2;
  }

  get state(): string {
    return this._state;
  }

  set state(param1: string) {
    if (this._state != param1) {
      this._state = param1;
      if (this._state == "aviable") {
        this._resultField.defaultTextFormat = this._avialableFormat;
        this._resultField.setTextFormat(this._avialableFormat, 0, this._resultField.length);
      }
      else if (this._state == "unaviable") {
        this._resultField.defaultTextFormat = this._unAviableFormat;
        this._resultField.setTextFormat(this._unAviableFormat, 0, this._resultField.length);
      }
      else {
        this._resultField.defaultTextFormat = this._resultDefaultFormat;
        this._resultField.setTextFormat(this._resultDefaultFormat, 0, this._resultField.length);
        this._resultField.text = this._nicknameDetail;
        this._isCanRework = true;
      }
    }
  }

  get complete(): boolean {
    return this._complete;
  }

  set complete(param1: boolean) {
    if (this._complete != param1) {
      this._complete = param1;
      if (this._complete) {
        if (!this._nicknameInput.text || this._nicknameInput.text == "") {
          this._submitButton.enable = false;
          this._submitButton.filters = this._disEnabledFilters;
        }
        else {
          this._submitButton.enable = true;
          this._submitButton.filters = null;
        }
      }
      else {
        this._submitButton.enable = false;
        this._submitButton.filters = this._disEnabledFilters;
      }
    }
  }

  close(): void {
    this.dispatchEvent(new Event("complete"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._tittleField) {
      ObjectUtils.disposeObject(this._tittleField);
      this._tittleField = null;
    }
    if (this._resultField) {
      ObjectUtils.disposeObject(this._resultField);
      this._resultField = null;
    }
    if (this._nicknameInput) {
      ObjectUtils.disposeObject(this._nicknameInput);
      this._nicknameInput = null;
    }
    if (this._checkButton) {
      ObjectUtils.disposeObject(this._checkButton);
      this._checkButton = null;
    }
    if (this._submitButton) {
      ObjectUtils.disposeObject(this._submitButton);
      this._submitButton = null;
    }
    if (this._inputBackground) {
      ObjectUtils.disposeObject(this._inputBackground);
      this._inputBackground = null;
    }
    this._resultDefaultFormat = null;
    this._avialableFormat = null;
    this._disEnabledFilters = null;
    super.dispose();
  }

}
$class(ReworkNameFrame, "bagAndInfo.ReworkName.ReworkNameFrame", {
  fields(this: ReworkNameFrame) {
    this._tittleField ??= null;
    this._nicknameInput ??= null;
    this._inputBackground ??= null;
    this._resultField ??= null;
    this._checkButton ??= null;
    this._submitButton ??= null;
    this._available = true;
    this._nicknameDetail ??= null;
    this._resultDefaultFormat ??= null;
    this._avialableFormat ??= null;
    this._unAviableFormat ??= null;
    this._disEnabledFilters ??= null;
    this._complete = true;
    this._path = "NickNameCheck.ashx";
    this._bagType ??= 0;
    this._place ??= 0;
    this._maxChars ??= 0;
    this._state ??= null;
    this._isCanRework ??= false;
    this._nicknameDetail = LanguageMgr.GetTranslation("choosecharacter.ChooseCharacterView.check_txt");
    this._disEnabledFilters = [ComponentFactory.Instance.model.getSet("bagAndInfo.reworkname.ButtonDisenable")];
  },
  describe: "a:state:String:readwrite;a:complete:Boolean:readwrite",
});
