// Gerado de `quest/InfoCollectView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, $toXML, XML } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { IconButton } from "../com/pickgliss/ui/controls/IconButton";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { Event } from "@ddt/flash/events/Event";

export class InfoCollectView extends Sprite {
  declare Type: number;
  declare _dataLabel: FilterFrameText;
  declare _validateLabel: FilterFrameText;
  declare _inputData: FilterFrameText;
  declare _inputValidate: FilterFrameText;
  declare _dataAlert: FilterFrameText;
  declare _valiAlert: FilterFrameText;
  declare _submitBtn: IconButton;
  declare _sendBtn: IconButton;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.addLabel();
    this._inputData = ComponentFactory.Instance.creat("core.quest.infoCollect.InputData");
    this._sendBtn = ComponentFactory.Instance.creatComponentByStylename("core.quest.infoCollect.SubmitBtn");
    this._sendBtn.y = this._dataLabel.y = this._inputData.y;
    this._dataAlert = ComponentFactory.Instance.creat("core.quest.infoCollect.Alert");
    this._inputValidate = ComponentFactory.Instance.creat("core.quest.infoCollect.InputValidate");
    this._validateLabel = ComponentFactory.Instance.creat("core.quest.infoCollect.Label");
    this._validateLabel.text = LanguageMgr.GetTranslation("ddt.quest.collectInfo.validate");
    this._submitBtn = ComponentFactory.Instance.creatComponentByStylename("core.quest.infoCollect.CheckBtn");
    this._submitBtn.y = this._validateLabel.y = this._inputValidate.y;
    this._valiAlert = ComponentFactory.Instance.creat("core.quest.infoCollect.Result");
    this.addChild(this._inputData);
    this.addChild(this._dataLabel);
    this.addChild(this._inputValidate);
    this.addChild(this._dataAlert);
    this.addChild(this._validateLabel);
    this.addChild(this._sendBtn);
    this.addChild(this._submitBtn);
    this.addChild(this._valiAlert);
    this._inputData.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__onDataFocusOut"));
    this._sendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onSendBtn"));
    this._submitBtn.addEventListener(MouseEvent.CLICK, $m(this, "_onSubmitBtn"));
    this.modifyView();
  }

  modifyView(): void {
    this._inputData.restrict = "0-9";
  }

  addLabel(): void {
    this._dataLabel = ComponentFactory.Instance.creat("core.quest.infoCollect.Label");
    this._dataLabel.text = LanguageMgr.GetTranslation("ddt.quest.collectInfo.phone");
  }

  validate(): void {
    this.alert("ddt.quest.collectInfo.validateSend");
  }

  __onSendBtn(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (this._inputData.text.length < 1) {
      this.alert("ddt.quest.collectInfo.noPhone");
      return;
    }
    if (this._inputData.text.length > 11) {
      this.alert("ddt.quest.collectInfo.phoneNumberError");
      return;
    }
    this.sendData();
  }

  _onSubmitBtn(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.sendValidate();
  }

  sendData(): void {
    var _loc1_: number = PlayerManager.Instance.Self.ID;
    var _loc2_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc2_, "selfid", _loc1_);
    $dset(_loc2_, "input", this._inputData.text);
    $dset(_loc2_, "rnd", Math.random());
    this.fillArgs(_loc2_);
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SendActiveKeySystem.ashx"), BaseLoader.REQUEST_LOADER, _loc2_);
    _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onDataLoad"));
    LoaderManager.Instance.startLoad(_loc3_);
  }

  fillArgs(param1: URLVariables): URLVariables {
    $dset(param1, "phone", param1["input"]);
    return param1;
  }

  __onDataLoad(param1: LoaderEvent): void {
    var _loc2_: XML = $toXML(param1.loader.content);
    var _loc3_: string = String(_loc2_.attribute("value"));
    if (_loc3_ == "true") {}
    this.dalert(String(_loc2_.attribute("message")));
  }

  __onLoadError(param1: LoaderEvent): void {
  }

  __onDataFocusOut(param1: Event): void {
    this.alert(this.updateHelper(this._inputData.text));
  }

  updateHelper(param1: string): string {
    if (param1.length > 11) {
      return "ddt.quest.collectInfo.phoneNumberError";
    }
    return "";
  }

  dalert(param1: string): void {
    this._dataAlert.text = param1;
  }

  alert(param1: string): void {
    this._dataAlert.text = LanguageMgr.GetTranslation(param1);
  }

  dalertVali(param1: string): void {
    this._valiAlert.text = param1;
  }

  alertVali(param1: string): void {
    this._valiAlert.text = LanguageMgr.GetTranslation(param1);
  }

  sendValidate(): void {
    if (this._inputValidate.text.length < 1) {
      this.alertVali("ddt.quest.collectInfo.noValidate");
      return;
    }
    if (this._inputValidate.text.length < 6) {
      this.alertVali("ddt.quest.collectInfo.validateError");
      return;
    }
    if (this._inputValidate.text.length > 6) {
      this.alertVali("ddt.quest.collectInfo.validateError");
      return;
    }
    SocketManager.Instance.out.sendCollectInfoValidate(this.Type, this._inputValidate.text);
  }

  dispose(): void {
    this._inputData.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__onDataFocusOut"));
    this._sendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onSendBtn"));
    this._submitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_onSubmitBtn"));
    ObjectUtils.disposeObject(this._dataLabel);
    this._dataLabel = null;
    ObjectUtils.disposeObject(this._validateLabel);
    this._validateLabel = null;
    ObjectUtils.disposeObject(this._inputData);
    this._inputData = null;
    ObjectUtils.disposeObject(this._inputValidate);
    this._inputValidate = null;
    ObjectUtils.disposeObject(this._valiAlert);
    this._valiAlert = null;
    ObjectUtils.disposeObject(this._submitBtn);
    this._submitBtn = null;
    ObjectUtils.disposeObject(this._sendBtn);
    this._sendBtn = null;
  }

}
$class(InfoCollectView, "quest.InfoCollectView", {
  implements: [Disposeable],
  fields(this: InfoCollectView) {
    this.Type = 2;
    this._dataLabel ??= null;
    this._validateLabel ??= null;
    this._inputData ??= null;
    this._inputValidate ??= null;
    this._dataAlert ??= null;
    this._valiAlert ??= null;
    this._submitBtn ??= null;
    this._sendBtn ??= null;
  },
  describe: "v:Type:int",
});
