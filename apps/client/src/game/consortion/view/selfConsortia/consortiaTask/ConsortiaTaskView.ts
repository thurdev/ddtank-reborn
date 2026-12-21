// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaTaskView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { ConsortiaTaskModel } from "./ConsortiaTaskModel";
import { ConsortionModelControl } from "../../../ConsortionModelControl";
import { ConsortiaTaskEvent } from "./ConsortiaTaskEvent";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../../ddt/events/PlayerPropertyEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortiaDutyManager } from "../../../../ddt/manager/ConsortiaDutyManager";
import { ConsortiaDutyType } from "../../../../ddt/data/ConsortiaDutyType";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { ChatManager } from "../../../../ddt/manager/ChatManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../../../ddt/manager/LeavePageManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TimeManager } from "../../../../ddt/manager/TimeManager";
import type { ConsortiaMyTaskView } from "./ConsortiaMyTaskView";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScrollPanel } from "../../../../com/pickgliss/ui/controls/ScrollPanel";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../../com/pickgliss/ui/controls/TextButton";

export class ConsortiaTaskView extends Sprite {
  declare _myView: ConsortiaMyTaskView;
  declare _timeBG: Bitmap;
  declare _panel: ScrollPanel;
  declare _lastTimeTxt: FilterFrameText;
  declare _noTask: Bitmap;
  declare _timer: Timer;
  declare diff: number;
  declare _myReseBtn: TextButton;

  static RESET_MONEY: number = 500;
  static SUBMIT_RICHES: number = 5000;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._timeBG = ComponentFactory.Instance.creatBitmap("asset.conortionTask.timeBG");
    this._myView = ComponentFactory.Instance.creatCustomObject("ConsortiaMyTaskView");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("consortion.task.scrollpanel");
    this._lastTimeTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.lastTimeTxt");
    this._noTask = ComponentFactory.Instance.creatBitmap("asset.conortionTask.notask");
    this._myReseBtn = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.reset1");
    this._myReseBtn.text = LanguageMgr.GetTranslation("consortia.task.resetTable");
    this.addChild(this._timeBG);
    this.addChild(this._panel);
    this.addChild(this._lastTimeTxt);
    this.addChild(this._noTask);
    this.addChild(this._myReseBtn);
    this._panel.setView(this._myView);
    this._panel.invalidateViewport();
    this._noTask.visible = false;
    this._timeBG.visible = false;
    this._panel.visible = false;
    this._lastTimeTxt.visible = false;
    this._myReseBtn.visible = false;
    SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.GET_TASKINFO);
  }

  initEvents(): void {
    ConsortionModelControl.Instance.TaskModel.addEventListener(ConsortiaTaskEvent.GETCONSORTIATASKINFO, $m(this, "__getTaskInfo"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChange"));
    this._myReseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__resetClick"));
  }

  __propChange(param1: PlayerPropertyEvent): void {
    var _loc2_: number = 0;
    if (param1.changedProperties.get("Right") && ConsortionModelControl.Instance.TaskModel.taskInfo != null) {
      _loc2_ = PlayerManager.Instance.Self.Right;
      this._myReseBtn.visible = ConsortiaDutyManager.GetRight(_loc2_, ConsortiaDutyType._10_ChangeMan);
    }
  }

  __resetClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (ConsortionModelControl.Instance.TaskModel.taskInfo == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.stopTable"));
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("consortia.task.resetTable"), LanguageMgr.GetTranslation("consortia.task.resetContent"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
  }

  _responseI(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (ConsortionModelControl.Instance.TaskModel.taskInfo == null) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.stopTable"));
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("consortia.task.stopTable"));
      }
      else if (PlayerManager.Instance.Self.Money < ConsortiaTaskView.RESET_MONEY) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopItem.Money"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
      }
      else {
        SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.RESET_TASK);
        SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.SUMBIT_TASK);
      }
    }
    ObjectUtils.disposeObject($as(param1.currentTarget, BaseAlerFrame));
  }

  __onNoMoneyResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
    _loc2_.disposeChildren = true;
    _loc2_.dispose();
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  removeEvents(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerOne"));
    }
    ConsortionModelControl.Instance.TaskModel.removeEventListener(ConsortiaTaskEvent.GETCONSORTIATASKINFO, $m(this, "__getTaskInfo"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChange"));
  }

  __getTaskInfo(param1: ConsortiaTaskEvent): void {
    if (param1.value == ConsortiaTaskModel.GET_TASKINFO || param1.value == ConsortiaTaskModel.SUMBIT_TASK || param1.value == ConsortiaTaskModel.UPDATE_TASKINFO || param1.value == ConsortiaTaskModel.SUCCESS_FAIL) {
      if (ConsortionModelControl.Instance.TaskModel.taskInfo == null) {
        this.__noTask();
      }
      else {
        this.__showTask();
      }
    }
  }

  __showTask(): void {
    var _loc1_: number = PlayerManager.Instance.Self.Right;
    this._noTask.visible = false;
    this._timeBG.visible = true;
    this._panel.visible = true;
    this._lastTimeTxt.visible = true;
    this._myReseBtn.visible = ConsortiaDutyManager.GetRight(_loc1_, ConsortiaDutyType._10_ChangeMan);
    this._myView.taskInfo = ConsortionModelControl.Instance.TaskModel.taskInfo;
    this.__startTimer();
  }

  __noTask(): void {
    this._noTask.visible = true;
    this._timeBG.visible = false;
    this._panel.visible = false;
    this._lastTimeTxt.visible = false;
    this._myReseBtn.visible = false;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerOne"));
      this._timer = null;
    }
  }

  __startTimer(): void {
    var _loc1_: Date = ConsortionModelControl.Instance.TaskModel.taskInfo.beginTime;
    if (this._timer != null || _loc1_ == null) {
      return;
    }
    this.diff = ConsortionModelControl.Instance.TaskModel.taskInfo.time * 60 - int(TimeManager.Instance.TotalSecondToNow(_loc1_)) + 60;
    this._timer = new Timer(1000, this.diff);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerOne"));
    this._timer.start();
  }

  __timerOne(param1: TimerEvent): void {
    --this.diff;
    this._lastTimeTxt.text = LanguageMgr.GetTranslation("consortia.task.lasttime", int(this.diff / 60), int(this.diff % 60));
  }

  dispose(): void {
    this.removeEvents();
    if (this._myView) {
      ObjectUtils.disposeObject(this._myView);
    }
    this._myView = null;
    if (this._timeBG) {
      ObjectUtils.disposeObject(this._timeBG);
    }
    this._timeBG = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this._lastTimeTxt) {
      ObjectUtils.disposeObject(this._lastTimeTxt);
    }
    this._lastTimeTxt = null;
    if (this._noTask) {
      ObjectUtils.disposeObject(this._noTask);
    }
    this._noTask = null;
    if (this._myReseBtn) {
      ObjectUtils.disposeObject(this._myReseBtn);
    }
    this._myReseBtn = null;
    if (this._timer) {
      this._timer.stop();
      this._timer = null;
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortiaTaskView, "consortion.view.selfConsortia.consortiaTask.ConsortiaTaskView", {
  implements: [Disposeable],
  fields(this: ConsortiaTaskView) {
    this._myView ??= null;
    this._timeBG ??= null;
    this._panel ??= null;
    this._lastTimeTxt ??= null;
    this._noTask ??= null;
    this._timer ??= null;
    this.diff ??= NaN;
    this._myReseBtn ??= null;
  },
});
