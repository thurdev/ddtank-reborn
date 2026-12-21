// Gerado de `farm/viewx/ConfirmHelperMoneyAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FarmModelController } from "../FarmModelController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Image } from "../../com/pickgliss/ui/image/Image";

export class ConfirmHelperMoneyAlertFrame extends BaseAlerFrame {
  declare _addBtn: BaseButton;
  declare _removeBtn: BaseButton;
  declare _bg3: Scale9CornerImage;
  declare _timeTxt: FilterFrameText;
  declare _payTxt: FilterFrameText;
  declare _bgTitle: DisplayObject;
  declare _secondBtnGroup: SelectedButtonGroup;
  declare _oneBtn: SelectedCheckButton;
  declare _twoBtn: SelectedCheckButton;
  declare _showPayMoneyBG: Image;
  declare _showPayMoney: FilterFrameText;
  declare payNum: number;
  declare _moneyConfirm: BaseAlerFrame;
  declare _money: number;
  declare _outFun: Function;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.helperMoneyComfirmPnlTitle");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 115;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.confirmHelperMoneyAlertBtnPos");
    this.info = _loc1_;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bgTitle = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    this.addChild(this._bgTitle);
    PositionUtils.setPos(this._bgTitle, PositionUtils.creatPoint("farm.confirmHelperMoneyAlertTitlePos"));
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("farm.confirmHelperMoneyAlertFrame.bg3");
    this.addToContent(this._bg3);
    this._timeTxt = ComponentFactory.Instance.creat("farm.helperMoney.timeText");
    this._timeTxt.text = LanguageMgr.GetTranslation("ddt.farms.helperMoneyComfirm.timeText");
    this.addToContent(this._timeTxt);
    this._payTxt = ComponentFactory.Instance.creat("farm.helperMoney.payText");
    this._payTxt.text = LanguageMgr.GetTranslation("ddt.farms.helperMoneyComfirm.payText");
    this.addToContent(this._payTxt);
    this._secondBtnGroup = new SelectedButtonGroup(false);
    this._oneBtn = ComponentFactory.Instance.creatComponentByStylename("confirmHelperMoneyAlertFrame.selectOne");
    this.addToContent(this._oneBtn);
    this._secondBtnGroup.addSelectItem(this._oneBtn);
    this._twoBtn = ComponentFactory.Instance.creatComponentByStylename("confirmHelperMoneyAlertFrame.selectTwo");
    this.addToContent(this._twoBtn);
    this._secondBtnGroup.addSelectItem(this._twoBtn);
    this._secondBtnGroup.selectIndex = 0;
    this._oneBtn.text = LanguageMgr.GetTranslation("ddt.farms.confirmHelperMoneyAlertFrame.selectOneText");
    this._twoBtn.text = LanguageMgr.GetTranslation("ddt.farms.confirmHelperMoneyAlertFrame.selectTwoText");
    this._showPayMoney = ComponentFactory.Instance.creat("confirmHelperMoneyAlertFrame.showPayMoneyTxt");
    this.addToContent(this._showPayMoney);
    this.upPayMoneyText();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._secondBtnGroup.addEventListener(Event.CHANGE, $m(this, "__upPayNum"));
  }

  __framePesponse(param1: FrameEvent): void {
    var _loc2_: number = 0;
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        _loc2_ = 0;
        switch (this._secondBtnGroup.selectIndex) {
          case 0:
            _loc2_ = FarmModelController.instance.model.payAutoTimeToWeek;
            break;
          case 1:
            _loc2_ = FarmModelController.instance.model.payAutoTimeToMonth;
        }
        if (this.checkMoney(false, this.payNum)) {
          return;
        }
        if (PlayerManager.Instance.Self.Money < this.payNum) {
          this._moneyConfirm = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          this._moneyConfirm.moveEnable = false;
          this._moneyConfirm.addEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler"));
        }
        else {
          FarmModelController.instance.helperRenewMoney(_loc2_, false);
        }
        break;
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this.dispose();
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    this._outFun = param3;
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __moneyConfirmHandler(param1: FrameEvent): void {
    this._moneyConfirm.removeEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler"));
    this._moneyConfirm.dispose();
    this._moneyConfirm = null;
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        LeavePageManager.leaveToFillPath();
    }
  }

  __upPayNum(param1: Event): void {
    SoundManager.instance.play("008");
    this.upPayMoneyText();
  }

  upPayMoneyText(): void {
    this.payNum = 0;
    switch (this._secondBtnGroup.selectIndex) {
      case 0:
        this.payNum = FarmModelController.instance.model.payAutoMoneyToWeek;
        break;
      case 1:
        this.payNum = FarmModelController.instance.model.payAutoMoneyToMonth;
    }
    this._showPayMoney.htmlText = LanguageMgr.GetTranslation("ddt.farms.confirmHelperMoneyAlertFrame.payMoneyShow", this.payNum);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    if (this._secondBtnGroup) {
      this._secondBtnGroup.removeEventListener(Event.CHANGE, $m(this, "__upPayNum"));
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._timeTxt) {
      ObjectUtils.disposeObject(this._timeTxt);
      this._timeTxt = null;
    }
    if (this._showPayMoney) {
      ObjectUtils.disposeObject(this._showPayMoney);
    }
    this._showPayMoney = null;
    if (this._secondBtnGroup) {
      ObjectUtils.disposeObject(this._secondBtnGroup);
    }
    this._secondBtnGroup = null;
    if (this._oneBtn) {
      ObjectUtils.disposeObject(this._oneBtn);
    }
    this._oneBtn = null;
    if (this._twoBtn) {
      ObjectUtils.disposeObject(this._twoBtn);
    }
    this._twoBtn = null;
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
    }
    this._addBtn = null;
    if (this._removeBtn) {
      ObjectUtils.disposeObject(this._removeBtn);
    }
    this._removeBtn = null;
    if (this._bgTitle) {
      ObjectUtils.disposeObject(this._bgTitle);
    }
    this._bgTitle = null;
    if (this._bg3) {
      ObjectUtils.disposeObject(this._bg3);
    }
    this._bg3 = null;
    super.dispose();
  }

}
$class(ConfirmHelperMoneyAlertFrame, "farm.viewx.ConfirmHelperMoneyAlertFrame", {
  fields(this: ConfirmHelperMoneyAlertFrame) {
    this._addBtn ??= null;
    this._removeBtn ??= null;
    this._bg3 ??= null;
    this._timeTxt ??= null;
    this._payTxt ??= null;
    this._bgTitle ??= null;
    this._secondBtnGroup ??= null;
    this._oneBtn ??= null;
    this._twoBtn ??= null;
    this._showPayMoneyBG ??= null;
    this._showPayMoney ??= null;
    this.payNum = 0;
    this._moneyConfirm ??= null;
    this._money ??= 0;
    this._outFun ??= null;
  },
});
