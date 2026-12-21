// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaSubmitTaskFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { ConsortionModelControl } from "../../../ConsortionModelControl";
import { ConsortiaTaskEvent } from "./ConsortiaTaskEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { ConsortiaTaskModel } from "./ConsortiaTaskModel";
import { LeavePageManager } from "../../../../ddt/manager/LeavePageManager";
import type { TextButton } from "../../../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ConsortiaTaskInfo } from "./ConsortiaTaskInfo";

export class ConsortiaSubmitTaskFrame extends BaseAlerFrame {
  declare _myResetBtn: TextButton;
  declare _myOkBtn: TextButton;
  declare _itemTxtI: FilterFrameText;
  declare _itemTxtII: FilterFrameText;
  declare _itemTxtIII: FilterFrameText;

  static RESET_MONEY: number = 500;
  static SUBMIT_RICHES: number = 5000;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.submitLabel = LanguageMgr.GetTranslation("consortia.task.releaseTable");
    _loc1_.title = LanguageMgr.GetTranslation("consortia.task.releasetitle");
    _loc1_.showCancel = false;
    _loc1_.showSubmit = false;
    _loc1_.enterEnable = false;
    _loc1_.escEnable = false;
    this.info = _loc1_;
    var _loc2_: ScaleBitmapImage = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTaskBG");
    this._myResetBtn = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.reset");
    this._myOkBtn = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.ok");
    this._myResetBtn.text = LanguageMgr.GetTranslation("consortia.task.resetTable");
    this._myOkBtn.text = LanguageMgr.GetTranslation("consortia.task.okTable");
    this._itemTxtI = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.itemTxtI");
    this._itemTxtII = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.itemTxtII");
    this._itemTxtIII = ComponentFactory.Instance.creatComponentByStylename("consortion.submitTask.itemTxtIII");
    this.addToContent(_loc2_);
    this.addToContent(this._myResetBtn);
    this.addToContent(this._myOkBtn);
    this.addToContent(this._itemTxtI);
    this.addToContent(this._itemTxtII);
    this.addToContent(this._itemTxtIII);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    ConsortionModelControl.Instance.TaskModel.addEventListener(ConsortiaTaskEvent.GETCONSORTIATASKINFO, $m(this, "__getTaskInfo"));
    this._myResetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__resetClick"));
    this._myOkBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    ConsortionModelControl.Instance.TaskModel.removeEventListener(ConsortiaTaskEvent.GETCONSORTIATASKINFO, $m(this, "__getTaskInfo"));
    this._myResetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__resetClick"));
    this._myOkBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
  }

  __response(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      ObjectUtils.disposeObject(this);
    }
  }

  __resetClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("consortia.task.resetTable"), LanguageMgr.GetTranslation("consortia.task.resetContent"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
  }

  __okClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.SUMBIT_TASK);
  }

  _responseI(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.Money < ConsortiaSubmitTaskFrame.RESET_MONEY) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopItem.Money"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
      }
      else {
        SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.RESET_TASK);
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

  __getTaskInfo(param1: ConsortiaTaskEvent): void {
    if (param1.value == ConsortiaTaskModel.RESET_TASK) {
      this.taskInfo = ConsortionModelControl.Instance.TaskModel.taskInfo;
    }
    else if (param1.value == ConsortiaTaskModel.SUMBIT_TASK) {
      ObjectUtils.disposeObject(this);
    }
  }

  set taskInfo(param1: ConsortiaTaskInfo) {
    this._itemTxtI.text = "1 .  " + param1.itemList[0]["content"];
    this._itemTxtII.text = "2 .  " + param1.itemList[1]["content"];
    this._itemTxtIII.text = "3 .  " + param1.itemList[2]["content"];
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    if (this._myResetBtn) {
      ObjectUtils.disposeObject(this._myResetBtn);
    }
    this._myResetBtn = null;
    if (this._myOkBtn) {
      ObjectUtils.disposeObject(this._myOkBtn);
    }
    this._myOkBtn = null;
    if (this._itemTxtI) {
      ObjectUtils.disposeObject(this._itemTxtI);
    }
    this._itemTxtI = null;
    if (this._itemTxtII) {
      ObjectUtils.disposeObject(this._itemTxtII);
    }
    this._itemTxtII = null;
    if (this._itemTxtIII) {
      ObjectUtils.disposeObject(this._itemTxtIII);
    }
    this._itemTxtIII = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortiaSubmitTaskFrame, "consortion.view.selfConsortia.consortiaTask.ConsortiaSubmitTaskFrame", {
  fields(this: ConsortiaSubmitTaskFrame) {
    this._myResetBtn ??= null;
    this._myOkBtn ??= null;
    this._itemTxtI ??= null;
    this._itemTxtII ??= null;
    this._itemTxtIII ??= null;
  },
  describe: "a:taskInfo:consortion.view.selfConsortia.consortiaTask::ConsortiaTaskInfo:writeonly",
});
