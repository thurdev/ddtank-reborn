// Gerado de `church/view/weddingRoomList/DivorcePromptFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { QuestDescTextAnalyz } from "../../../quest/QuestDescTextAnalyz";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { ComponentSetting } from "../../../com/pickgliss/ui/ComponentSetting";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class DivorcePromptFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _infoText: FilterFrameText;
  declare isOpenDivorce: boolean;

  static _instance: DivorcePromptFrame = null;

  constructor() {
    super();
    this.initialize();
  }

  static get Instance(): DivorcePromptFrame {
    if (DivorcePromptFrame._instance == null) {
      DivorcePromptFrame._instance = ComponentFactory.Instance.creatComponentByStylename("DivorcePromptFrame");
    }
    return DivorcePromptFrame._instance;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.tip"), LanguageMgr.GetTranslation("church.view.weddingRoomList.DivorcePromptFrame.yes"), LanguageMgr.GetTranslation("church.view.weddingRoomList.DivorcePromptFrame.no"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("DivorcePromptFrameText");
    var _loc1_: string = LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.frameInfo");
    _loc1_ = _loc1_.replace(/XXXX/g, "<font COLOR=\'#FF0000\'>" + PlayerManager.Instance.Self.SpouseName + "</font>");
    _loc1_ = QuestDescTextAnalyz.start(_loc1_);
    this._infoText.htmlText = _loc1_;
    this.addToContent(this._infoText);
  }

  show(): void {
    if (PlayerManager.Instance.Self.SpouseName != null && PlayerManager.Instance.Self.SpouseName != "") {
      SocketManager.Instance.out.sendMateTime(PlayerManager.Instance.Self.SpouseID);
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MATE_ONLINE_TIME, $m(this, "__mateTimeA"));
      SharedManager.Instance.divorceBoolean = false;
      SharedManager.Instance.save();
    }
  }

  __mateTimeA(param1: CrazyTankSocketEvent): void {
    var _loc2_: Date = param1.pkg.readDate();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MATE_ONLINE_TIME, $m(this, "__mateTimeA"));
    var _loc3_: Date = new Date();
    var _loc4_: number = int((_loc3_.valueOf() - _loc2_.valueOf()) / (60 * 60000));
    if (_loc4_ > 720) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    else {
      this.dispose();
    }
  }

  removeView(): void {
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.isOpenDivorce = true;
        this.dispose();
        StateManager.setState(StateType.CHURCH_ROOM_LIST);
        ComponentSetting.SEND_USELOG_ID(6);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._infoText) {
      ObjectUtils.disposeObject(this._infoText);
    }
    this._infoText = null;
    this.removeEvent();
    this.removeView();
  }

}
$class(DivorcePromptFrame, "church.view.weddingRoomList.DivorcePromptFrame", {
  fields(this: DivorcePromptFrame) {
    this._alertInfo ??= null;
    this._infoText ??= null;
    this.isOpenDivorce = false;
  },
  describe: "v:isOpenDivorce:Boolean",
});
