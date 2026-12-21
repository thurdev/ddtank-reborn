// Gerado de `farm/view/compose/ConfirmComposeAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { SelectComposeItemEvent } from "./event/SelectComposeItemEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ConfirmComposeAlertFrame extends BaseAlerFrame {
  declare _minBtn: BaseButton;
  declare _maxBtn: BaseButton;
  declare _addBtn: BaseButton;
  declare _removeBtn: BaseButton;
  declare _inputNumBg: DisplayObject;
  declare _inputTxt: FilterFrameText;
  declare _inputNum: number;
  declare _bgTitle: DisplayObject;

  static readonly MaxNum: number = 999;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.composeComfirmNumPnlTitle");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 65;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.confirmComposeAlertBtnPos");
    this.info = _loc1_;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bgTitle = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    this.addChild(this._bgTitle);
    PositionUtils.setPos(this._bgTitle, PositionUtils.creatPoint("farm.confirmComposeAlertTitlePos"));
    this._inputNumBg = ComponentFactory.Instance.creat("farmHouse.confimCompose.inputBG");
    this.addToContent(this._inputNumBg);
    this._inputTxt = ComponentFactory.Instance.creat("farmHouse.text.composeNum");
    this.addToContent(this._inputTxt);
    this._inputTxt.restrict = "0-9";
    this._inputTxt.text = this._inputNum.toString();
    this._minBtn = ComponentFactory.Instance.creat("farmHouse.houseCompose.minBtn");
    this.addToContent(this._minBtn);
    this._maxBtn = ComponentFactory.Instance.creat("farmHouse.houseCompose.maxBtn");
    this.addToContent(this._maxBtn);
    this._addBtn = ComponentFactory.Instance.creat("farmHouse.houseCompose.addBtn");
    this.addToContent(this._addBtn);
    this._removeBtn = ComponentFactory.Instance.creat("farmHouse.houseCompose.removeBtn");
    this.addToContent(this._removeBtn);
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CLICK_COOK_BTN);
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._inputTxt.addEventListener(Event.CHANGE, $m(this, "__inputCheck"));
    this._minBtn.addEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._maxBtn.addEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._addBtn.addEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._removeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
  }

  __framePesponse(param1: FrameEvent): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.COMPOSE_COUNT, this._inputTxt.text));
    }
    this.dispose();
  }

  __inputCheck(param1: Event): void {
    this._inputNum = int(this._inputTxt.text);
    if (this._inputNum > ConfirmComposeAlertFrame.MaxNum) {
      this._inputNum = ConfirmComposeAlertFrame.MaxNum;
    }
    else if (this._inputNum < 1) {
      this._inputNum = 1;
    }
    this._inputTxt.text = String(this._inputNum);
  }

  checkInput(): void {
    if (this._inputNum > ConfirmComposeAlertFrame.MaxNum) {
      this._inputNum = ConfirmComposeAlertFrame.MaxNum;
    }
    else if (this._inputNum < 1) {
      this._inputNum = 1;
    }
    this._inputTxt.text = this._inputNum.toString();
  }

  __changeInputNumber(param1: MouseEvent): void {
    switch (param1.currentTarget) {
      case this._maxBtn:
        this._inputNum = ConfirmComposeAlertFrame.MaxNum;
        break;
      case this._minBtn:
        this._inputNum = 1;
        break;
      case this._addBtn:
        ++this._inputNum;
        break;
      case this._removeBtn:
        --this._inputNum;
    }
    this.checkInput();
  }

  set maxCount(param1: number) {
    param1 |= 0;
    this._inputNum = param1;
    this._inputTxt.text = this._inputNum.toString();
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._inputTxt.removeEventListener(Event.CHANGE, $m(this, "__inputCheck"));
    this._minBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._maxBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._addBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
    this._removeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__changeInputNumber"));
  }

  dispose(): void {
    this.removeEvent();
    this._inputNum = 1;
    if (this._minBtn) {
      ObjectUtils.disposeObject(this._minBtn);
      this._minBtn = null;
    }
    if (this._inputTxt) {
      ObjectUtils.disposeObject(this._inputTxt);
      this._inputTxt = null;
    }
    if (this._inputNumBg) {
      ObjectUtils.disposeObject(this._inputNumBg);
      this._inputNumBg = null;
    }
    if (this._removeBtn) {
      ObjectUtils.disposeObject(this._removeBtn);
      this._removeBtn = null;
    }
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
      this._addBtn = null;
    }
    if (this._maxBtn) {
      ObjectUtils.disposeObject(this._maxBtn);
      this._maxBtn = null;
    }
    super.dispose();
  }

}
$class(ConfirmComposeAlertFrame, "farm.view.compose.ConfirmComposeAlertFrame", {
  fields(this: ConfirmComposeAlertFrame) {
    this._minBtn ??= null;
    this._maxBtn ??= null;
    this._addBtn ??= null;
    this._removeBtn ??= null;
    this._inputNumBg ??= null;
    this._inputTxt ??= null;
    this._inputNum = 1;
    this._bgTitle ??= null;
  },
  describe: "a:maxCount:int:writeonly",
});
