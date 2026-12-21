// Gerado de `ddt/view/common/church/ChurchProposeResponseFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerInfoViewControl } from "../../../../bagAndInfo/info/PlayerInfoViewControl";
import { SocketManager } from "../../../manager/SocketManager";
import { StringHelper } from "../../../../road7th/utils/StringHelper";
import { ChatManager } from "../../../manager/ChatManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextArea } from "../../../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";

export class ChurchProposeResponseFrame extends BaseAlerFrame {
  declare _spouseID: number;
  declare _spouseName: string;
  declare _love: string;
  declare _bg: Bitmap;
  declare _loveTxt: TextArea;
  declare _answerId: number;
  declare _name_txt: FilterFrameText;
  declare _btnLookEquip: BaseButton;
  declare _alertInfo: AlertInfo;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.view.common.church.ProposeResponseFrame.titleText");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("accept");
    this._alertInfo.cancelLabel = LanguageMgr.GetTranslation("refuse");
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.ProposeResponseAsset");
    this.addToContent(this._bg);
    this._name_txt = ComponentFactory.Instance.creat("common.church.txtChurchProposeResponseAsset");
    this.addToContent(this._name_txt);
    this._btnLookEquip = ComponentFactory.Instance.creat("common.church.btnLookEquipAsset");
    this._btnLookEquip.addEventListener(MouseEvent.CLICK, $m(this, "__lookEquip"));
    this.addToContent(this._btnLookEquip);
    this._loveTxt = ComponentFactory.Instance.creat("common.church.txtChurchProposeResponseMsgAsset");
    this.addToContent(this._loveTxt);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.__cancel();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  get answerId(): number {
    return this._answerId;
  }

  set answerId(param1: number) {
    param1 |= 0;
    this._answerId = param1;
  }

  get love(): string {
    return this._love;
  }

  set love(param1: string) {
    this._love = param1;
    this._loveTxt.text = !!Boolean(this._love) ? this._love : "";
  }

  get spouseName(): string {
    return this._spouseName;
  }

  set spouseName(param1: string) {
    this._spouseName = param1;
    this._name_txt.text = this._spouseName + LanguageMgr.GetTranslation("ddt.view.common.church.ProposeResponse");
  }

  get spouseID(): number {
    return this._spouseID;
  }

  set spouseID(param1: number) {
    param1 |= 0;
    this._spouseID = param1;
  }

  __lookEquip(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerInfoViewControl.viewByID(this.spouseID);
  }

  confirmSubmit(): void {
    SocketManager.Instance.out.sendProposeRespose(true, this.spouseID, this.answerId);
    this.dispose();
  }

  __cancel(): void {
    SocketManager.Instance.out.sendProposeRespose(false, this.spouseID, this.answerId);
    var _loc1_: string = StringHelper.rePlaceHtmlTextField(LanguageMgr.GetTranslation("tank.view.common.church.ProposeResponseFrame.msg", this.spouseName));
    ChatManager.Instance.sysChatRed(_loc1_);
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    this._loveTxt = null;
    ObjectUtils.disposeObject(this._name_txt);
    this._name_txt = null;
    ObjectUtils.disposeObject(this._btnLookEquip);
    this._btnLookEquip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchProposeResponseFrame, "ddt.view.common.church.ChurchProposeResponseFrame", {
  fields(this: ChurchProposeResponseFrame) {
    this._spouseID ??= 0;
    this._spouseName ??= null;
    this._love ??= null;
    this._bg ??= null;
    this._loveTxt ??= null;
    this._answerId ??= 0;
    this._name_txt ??= null;
    this._btnLookEquip ??= null;
    this._alertInfo ??= null;
  },
  describe: "a:answerId:int:readwrite;a:love:String:readwrite;a:spouseName:String:readwrite;a:spouseID:int:readwrite",
});
