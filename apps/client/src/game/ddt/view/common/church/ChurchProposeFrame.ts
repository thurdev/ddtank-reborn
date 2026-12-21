// Gerado de `ddt/view/common/church/ChurchProposeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { PathManager } from "../../../manager/PathManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { BagInfo } from "../../../data/BagInfo";
import { FilterWordManager } from "../../../utils/FilterWordManager";
import { SocketManager } from "../../../manager/SocketManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextArea } from "../../../../com/pickgliss/ui/text/TextArea";
import type { SelectedIconButton } from "../../../../com/pickgliss/ui/controls/SelectedIconButton";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ChurchBuyRingFrame } from "./ChurchBuyRingFrame";

export class ChurchProposeFrame extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _alertInfo: AlertInfo;
  declare _txtInfo: TextArea;
  declare _chkSysMsg: SelectedIconButton;
  declare _maxChar: FilterFrameText;
  declare _buyRingFrame: ChurchBuyRingFrame;
  declare _spouseID: number;
  declare useBugle: boolean;

  constructor() {
    super();
    this.initialize();
    this.addEvent();
  }

  get spouseID(): number {
    return this._spouseID;
  }

  set spouseID(param1: number) {
    param1 |= 0;
    this._spouseID = param1;
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.ProposeAsset");
    this.addToContent(this._bg);
    this._txtInfo = ComponentFactory.Instance.creat("common.church.txtChurchProposeFrameAsset");
    this._txtInfo.maxChars = 300;
    this.addToContent(this._txtInfo);
    this._chkSysMsg = ComponentFactory.Instance.creat("common.church.chkChurchProposeFrameAsset");
    this._chkSysMsg.selected = true;
    this.addToContent(this._chkSysMsg);
    this._maxChar = ComponentFactory.Instance.creat("common.church.churchProposeMaxCharAsset");
    this._maxChar.text = "300";
    this.addToContent(this._maxChar);
    this.useBugle = this._chkSysMsg.selected;
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._chkSysMsg.addEventListener(Event.SELECT, $m(this, "__checkClick"));
    this._chkSysMsg.addEventListener(MouseEvent.CLICK, $m(this, "getFocus"));
    this._txtInfo.addEventListener(Event.CHANGE, $m(this, "__input"));
    this._txtInfo.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStages"));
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
        if (PathManager.solveChurchEnable()) {
          this.confirmSubmit();
        }
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._chkSysMsg.removeEventListener(Event.CHANGE, $m(this, "__checkClick"));
    this._chkSysMsg.removeEventListener(MouseEvent.CLICK, $m(this, "getFocus"));
    this._txtInfo.removeEventListener(Event.CHANGE, $m(this, "__input"));
    this._txtInfo.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStages"));
  }

  __checkClick(param1: Event): void {
    SoundManager.instance.play("008");
    this.useBugle = this._chkSysMsg.selected;
  }

  getFocus(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.stage) {
      this.stage.focus = this;
    }
  }

  __addToStages(param1: Event): void {
    this._txtInfo.stage.focus = this._txtInfo;
    this._txtInfo.text = "";
  }

  __input(param1: Event): void {
    var _loc2_: number = this._txtInfo.text.length;
    this._maxChar.text = String(300 - _loc2_);
  }

  confirmSubmit(): void {
    var _loc1_: string = null;
    if (!PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).findFistItemByTemplateId(11103)) {
      _loc1_ = FilterWordManager.filterWrod(this._txtInfo.text);
      this._buyRingFrame = ComponentFactory.Instance.creat("common.church.ChurchBuyRingFrame");
      this._buyRingFrame.addEventListener(Event.CLOSE, $m(this, "buyRingFrameClose"));
      this._buyRingFrame.spouseID = this.spouseID;
      this._buyRingFrame.proposeStr = _loc1_;
      this._buyRingFrame.useBugle = this._chkSysMsg.selected;
      this._buyRingFrame.show();
      this.dispose();
      return;
    }
    this.sendPropose();
  }

  sendPropose(): void {
    var _loc1_: string = FilterWordManager.filterWrod(this._txtInfo.text);
    SocketManager.Instance.out.sendPropose(this._spouseID, _loc1_, this.useBugle);
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  buyRingFrameClose(param1: Event): void {
    if (this._buyRingFrame) {
      this._buyRingFrame.removeEventListener(Event.CLOSE, $m(this, "buyRingFrameClose"));
      if (this._buyRingFrame.parent) {
        this._buyRingFrame.parent.removeChild(this._buyRingFrame);
      }
      this._buyRingFrame.dispose();
    }
    this._buyRingFrame = null;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.bitmapData.dispose();
      this._bg.bitmapData = null;
    }
    this._bg = null;
    this._txtInfo = null;
    if (this._chkSysMsg) {
      if (this._chkSysMsg.parent) {
        this._chkSysMsg.parent.removeChild(this._chkSysMsg);
      }
      this._chkSysMsg.dispose();
    }
    this._chkSysMsg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchProposeFrame, "ddt.view.common.church.ChurchProposeFrame", {
  fields(this: ChurchProposeFrame) {
    this._bg ??= null;
    this._alertInfo ??= null;
    this._txtInfo ??= null;
    this._chkSysMsg ??= null;
    this._maxChar ??= null;
    this._buyRingFrame ??= null;
    this._spouseID ??= 0;
    this.useBugle ??= false;
  },
  describe: "a:spouseID:int:readwrite",
});
