// Gerado de `lanternriddles/LanternRiddlesManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { LanternriddlesPackageType } from "./data/LanternriddlesPackageType";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ChatData } from "../ddt/view/chat/ChatData";
import { ChatInputView } from "../ddt/view/chat/ChatInputView";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ChatFormats } from "../ddt/view/chat/ChatFormats";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ShowTipManager } from "../com/pickgliss/ui/ShowTipManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import type { LanternRiddlesView } from "./view/LanternRiddlesView";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LanternEvent } from "./event/LanternEvent";
import type { LanternDataAnalyzer } from "./data/LanternDataAnalyzer";

export class LanternRiddlesManager extends EventDispatcher {
  declare _isBegin: boolean;
  declare _lanternView: LanternRiddlesView;
  declare _questionInfo: any;

  static loadComplete: boolean = false;
  static useFirst: boolean = true;
  static _instance: LanternRiddlesManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): LanternRiddlesManager {
    if (!LanternRiddlesManager._instance) {
      LanternRiddlesManager._instance = new LanternRiddlesManager();
    }
    return LanternRiddlesManager._instance;
  }

  setup(): void {
    this.initEvent();
  }

  initEvent(): void {
    //DdtActivityIconManager.Instance.addEventListener(LanternEvent.LANTERN_SETTIME,this.__onSetLanternTime);
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LANTERNRIDDLES_BEGIN, $m(this, "__onAddLanternIcon"));
  }

  __onAddLanternIcon(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = param1._cmd;
    var _loc4_: CrazyTankSocketEvent = null;
    switch (_loc3_) {
      case LanternriddlesPackageType.LANTERNRIDDLES_BEGIN:
        this.openOrclose(_loc2_);
        break;
      case LanternriddlesPackageType.LANTERNRIDDLES_QUESTION:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.LANTERNRIDDLES_QUESTION, _loc2_);
        break;
      case LanternriddlesPackageType.LANTERNRIDDLES_RANKINFO:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.LANTERNRIDDLES_RANKINFO, _loc2_);
        break;
      case LanternriddlesPackageType.LANTERNRIDDLES_SKILL:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.LANTERNRIDDLES_SKILL, _loc2_);
        break;
      case LanternriddlesPackageType.LANTERNRIDDLES_ANSWERRESULT:
        _loc4_ = new CrazyTankSocketEvent(CrazyTankSocketEvent.LANTERNRIDDLES_ANSWERRESULT, _loc2_);
        break;
      case LanternriddlesPackageType.LANTERNRIDDLES_BEGINTIPS:
        this.onBeginTips(_loc2_);
    }
    if (_loc4_) {
      this.dispatchEvent(_loc4_);
    }
  }

  onBeginTips(param1: PackageIn): void {
    var _loc2_: number = param1.readInt();
    if (StateManager.currentStateType != StateType.FIGHTING) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("lanternRiddles.view.beginTipsText", _loc2_));
    }
    var _loc3_: ChatData = new ChatData();
    _loc3_.channel = ChatInputView.GM_NOTICE;
    _loc3_.msg = LanguageMgr.GetTranslation("lanternRiddles.view.beginTipsText", _loc2_);
    ChatManager.Instance.chat(_loc3_);
  }

  openOrclose(param1: PackageIn): void {
    this._isBegin = param1.readBoolean();
    if (this._isBegin) {
      this.smallBugleTips();
      this.showLanternBtn();
    }
    else {
      this.deleteLanternBtn();
    }
  }

  smallBugleTips(): void {
    var _loc1_: ChatData = new ChatData();
    _loc1_.type = ChatFormats.CLICK_LANTERN_BEGIN;
    _loc1_.channel = ChatInputView.CROSS_NOTICE;
    _loc1_.msg = LanguageMgr.GetTranslation("hall.view.LanternBegin");
    ChatManager.Instance.chat(_loc1_);
  }

  showLanternBtn(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LANTERNRIDDLES, true);
  }

  onLanternShow(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.show();
  }

  __onSetLanternTime(param1: LanternEvent): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LANTERNRIDDLES, true, param1.Time);
  }

  deleteLanternBtn(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LANTERNRIDDLES, false);
  }

  questionInfo(param1: LanternDataAnalyzer): void {
    this._questionInfo = param1.data;
  }

  get info(): any {
    return this._questionInfo;
  }

  show(): void {
    if (!this._isBegin) {
      ShowTipManager.Instance.showTip(LanguageMgr.GetTranslation("lanternRiddles.view.activityExpired"));
      return;
    }
    if (LanternRiddlesManager.loadComplete) {
      this.showLanternFrame();
    }
    else if (LanternRiddlesManager.useFirst) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LANTERN_RIDDLES);
    }
  }

  hide(): void {
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    if (this._lanternView != null) {
      this._lanternView.dispose();
      this._lanternView = null;
    }
  }

  removeEvent(): void {
    //DdtActivityIconManager.Instance.removeEventListener(LanternEvent.LANTERN_SETTIME,this.__onSetLanternTime);
  }

  __complainShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LANTERN_RIDDLES) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleSmallLoading.Instance.hide();
      LanternRiddlesManager.loadComplete = true;
      LanternRiddlesManager.useFirst = false;
      this.show();
    }
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LANTERN_RIDDLES) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
  }

  showLanternFrame(): void {
    this._lanternView = ComponentFactory.Instance.creatComponentByStylename("view.LanternRiddlesView");
    this._lanternView.show();
  }

  checkMoney(param1: number): boolean {
    param1 |= 0;
    if (PlayerManager.Instance.Self.Money < param1) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  get isBegin(): boolean {
    return this._isBegin;
  }

}
$class(LanternRiddlesManager, "lanternriddles.LanternRiddlesManager", {
  fields(this: LanternRiddlesManager) {
    this._isBegin ??= false;
    this._lanternView ??= null;
    this._questionInfo ??= null;
  },
  describe: "a:info:Object:readonly;a:isBegin:Boolean:readonly",
});
