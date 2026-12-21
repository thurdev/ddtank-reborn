// Gerado de `ddt/view/SNSFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SharedManager } from "../manager/SharedManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { PathManager } from "../manager/PathManager";
import { AcademyManager } from "../manager/AcademyManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { ServerManager } from "../manager/ServerManager";
import { PlayerManager } from "../manager/PlayerManager";
import { SocketManager } from "../manager/SocketManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { MessageTipManager } from "../manager/MessageTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";

export class SNSFrame extends BaseAlerFrame {
  declare _inputBG: Bitmap;
  declare _SNSFrameBg1: Scale9CornerImage;
  declare _shareBtn: TextButton;
  declare _visibleBtn: SelectedCheckButton;
  declare _text: FilterFrameText;
  declare _textinput: FilterFrameText;
  declare _alertInfo: AlertInfo;
  declare _textInputBgPoint: Point;
  declare _inputText: TextArea;
  declare typeId: number;
  declare backgroundServerTxt: string;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.view.SnsFrame.titleText"), LanguageMgr.GetTranslation("ddt.view.SnsFrame.shareBtnText"), LanguageMgr.GetTranslation("cancel"), true, true);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._inputBG = ComponentFactory.Instance.creatBitmap("ddt.view.SNSFrameBg");
    this.addToContent(this._inputBG);
    this._inputText = ComponentFactory.Instance.creatComponentByStylename("Microcobol.inputText");
    this.addToContent(this._inputText);
    this._textInputBgPoint = ComponentFactory.Instance.creatCustomObject("core.SNSFramePoint");
    this._inputText.x = this._textInputBgPoint.x;
    this._inputText.y = this._textInputBgPoint.y;
    if (this._inputText) {
      StageReferance.stage.focus = this._inputText.textField;
    }
    this._text = ComponentFactory.Instance.creat("core.SNSFrameViewText");
    this.addToContent(this._text);
    this._visibleBtn = ComponentFactory.Instance.creatComponentByStylename("core.SNSFrameCheckBox");
    this._visibleBtn.text = LanguageMgr.GetTranslation("ddt.view.SnsFrame.visibleBtnText");
    this._visibleBtn.selected = SharedManager.Instance.autoSnsSend;
    this.addToContent(this._visibleBtn);
  }

  _getStr(): string {
    var _loc1_: string = "";
    switch (this.typeId) {
      case 1:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextI");
        break;
      case 2:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextII");
        break;
      case 3:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextIII");
        break;
      case 4:
      case 6:
      case 7:
      case 8:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextIV");
        break;
      case 5:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextV");
        break;
      case 9:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextVI");
        break;
      case 10:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextVII");
        break;
      case 11:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextVIII");
        break;
      default:
        _loc1_ = LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextIV");
    }
    return _loc1_;
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._inputText.addEventListener(MouseEvent.CLICK, $m(this, "_clickInputText"));
    this._visibleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__visibleBtnClick"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "_clickStage"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._inputText.removeEventListener(MouseEvent.CLICK, $m(this, "_clickInputText"));
    if (this._visibleBtn) {
      this._visibleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__visibleBtnClick"));
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "_clickStage"));
  }

  _clickInputText(param1: MouseEvent): void {
    this._inputText.removeEventListener(MouseEvent.CLICK, $m(this, "_clickInputText"));
    this._inputText.text = "";
  }

  _clickStage(param1: MouseEvent): void {
    if (this._inputText.text == "" && StageReferance.stage.focus != this._inputText.textField) {
      this._inputText.text = this._getStr();
    }
  }

  __shareBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendDynamic();
  }

  __visibleBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.autoSnsSend = this._visibleBtn.selected;
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("close"));
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.sendDynamic();
        this.dispatchEvent(new Event("submit"));
    }
  }

  set receptionistTxt(param1: string) {
    if (this._text.text == param1) {
      return;
    }
    this._text.text = param1;
  }

  show(): void {
    if (SharedManager.Instance.allowSnsSend || !PathManager.CommunityExist()) {
      this.dispose();
      return;
    }
    if (AcademyManager.Instance.isFighting()) {
      return;
    }
    if (SharedManager.Instance.autoSnsSend) {
      this.sendDynamic();
    }
    else {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    }
    if (this._inputText) {
      this._inputText.text = this._getStr();
    }
  }

  sendDynamic(): void {
    var _loc1_: URLVariables = new URLVariables();
    _loc1_.typeId = this.typeId;
    _loc1_.playerTest = this._getStr();
    switch (_loc1_.typeId) {
      case 6:
      case 7:
      case 8:
        _loc1_.typeId = 4;
        break;
      case 9:
      case 10:
      case 11:
        _loc1_.typeId -= 3;
    }
    _loc1_.serverId = ServerManager.Instance.AgentID;
    _loc1_.fuid = PlayerManager.Instance.Account.Account;
    _loc1_.inviteCaption = this.backgroundServerTxt;
    if (this._inputText) {
      _loc1_.playerTest = this._inputText.text;
    }
    _loc1_.ran = Math.random();
    SocketManager.Instance.out.sendSnsMsg(this.typeId);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getSnsPath(), BaseLoader.REQUEST_LOADER, _loc1_);
    LoaderManager.Instance.startLoad(_loc2_);
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("socialContact.microcobol.succeed"));
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    ObjectUtils.disposeObject(this._text);
    this._text = null;
    this._inputText = null;
    ObjectUtils.disposeObject(this._textinput);
    this._textinput = null;
    ObjectUtils.disposeObject(this._shareBtn);
    this._shareBtn = null;
    ObjectUtils.disposeObject(this._visibleBtn);
    this._visibleBtn = null;
    ObjectUtils.disposeObject(this._inputBG);
    this._inputBG = null;
    ObjectUtils.disposeObject(this._SNSFrameBg1);
    this._SNSFrameBg1 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SNSFrame, "ddt.view.SNSFrame", {
  fields(this: SNSFrame) {
    this._inputBG ??= null;
    this._SNSFrameBg1 ??= null;
    this._shareBtn ??= null;
    this._visibleBtn ??= null;
    this._text ??= null;
    this._textinput ??= null;
    this._alertInfo ??= null;
    this._textInputBgPoint ??= null;
    this._inputText ??= null;
    this.typeId ??= 0;
    this.backgroundServerTxt ??= null;
  },
  describe: "v:typeId:int;v:backgroundServerTxt:String;a:receptionistTxt:String:writeonly",
});
