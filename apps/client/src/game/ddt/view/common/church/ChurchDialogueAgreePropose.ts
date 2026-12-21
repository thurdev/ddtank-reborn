// Gerado de `ddt/view/common/church/ChurchDialogueAgreePropose.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { StateManager } from "../../../manager/StateManager";
import { StateType } from "../../../states/StateType";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class ChurchDialogueAgreePropose extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare isShowed: boolean;
  declare _alertInfo: AlertInfo;
  declare _msgInfo: string;
  declare _name_txt: FilterFrameText;

  constructor() {
    super();
    this.initialize();
  }

  get msgInfo(): string {
    return this._msgInfo;
  }

  set msgInfo(param1: string) {
    this._msgInfo = param1;
    this._name_txt.text = this._msgInfo;
    this.isShowed = false;
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.view.common.church.ProposeResponseFrame.titleText");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("tank.view.common.church.DialogueAgreePropose.okLabel");
    this._alertInfo.cancelLabel = LanguageMgr.GetTranslation("tank.view.common.church.DialogueAgreePropose.cancelLabel");
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.AgreeProposeAsset");
    this.addToContent(this._bg);
    this._name_txt = ComponentFactory.Instance.creat("common.church.churchDialogueAgreeProposeUserNameAsset");
    this._name_txt.width = 120;
    this.addToContent(this._name_txt);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    SoundManager.instance.play("008");
    StateManager.setState(StateType.CHURCH_ROOM_LIST);
    this.dispose();
  }

  show(): void {
    SoundManager.instance.play("018");
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.isShowed = true;
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._alertInfo = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._name_txt);
    this._name_txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchDialogueAgreePropose, "ddt.view.common.church.ChurchDialogueAgreePropose", {
  fields(this: ChurchDialogueAgreePropose) {
    this._bg ??= null;
    this.isShowed = true;
    this._alertInfo ??= null;
    this._msgInfo ??= null;
    this._name_txt ??= null;
  },
  describe: "v:isShowed:Boolean;a:msgInfo:String:readwrite",
});
