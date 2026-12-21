// Gerado de `farm/viewx/ConfirmKillCropAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SelectComposeItemEvent } from "../view/compose/event/SelectComposeItemEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ConfirmKillCropAlertFrame extends BaseAlerFrame {
  declare _addBtn: BaseButton;
  declare _removeBtn: BaseButton;
  declare _msgTxt: FilterFrameText;
  declare _bgTitle: DisplayObject;
  declare _cropName: string;
  declare _fieldId: number;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.killCropComfirmNumPnlTitle");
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
    this._msgTxt = ComponentFactory.Instance.creat("farm.killCrop.msgtext");
    this.addToContent(this._msgTxt);
  }

  cropName(param1: string, param2: boolean = false): void {
    this._cropName = param1;
    if (param2) {
      this._msgTxt.text = LanguageMgr.GetTranslation("ddt.farms.comfirmKillCropMsg2", this._cropName);
    }
    else {
      this._msgTxt.text = LanguageMgr.GetTranslation("ddt.farms.comfirmKillCropMsg", this._cropName);
    }
  }

  set fieldId(param1: number) {
    param1 |= 0;
    this._fieldId = param1;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  __framePesponse(param1: FrameEvent): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.KILLCROP_CLICK, this._fieldId));
        break;
      case FrameEvent.CLOSE_CLICK:
        break;
      case FrameEvent.CANCEL_CLICK:
    }
    this.dispose();
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._msgTxt) {
      ObjectUtils.disposeObject(this._msgTxt);
      this._msgTxt = null;
    }
    super.dispose();
  }

}
$class(ConfirmKillCropAlertFrame, "farm.viewx.ConfirmKillCropAlertFrame", {
  fields(this: ConfirmKillCropAlertFrame) {
    this._addBtn ??= null;
    this._removeBtn ??= null;
    this._msgTxt ??= null;
    this._bgTitle ??= null;
    this._cropName ??= null;
    this._fieldId = -1;
  },
  describe: "a:fieldId:int:writeonly",
});
