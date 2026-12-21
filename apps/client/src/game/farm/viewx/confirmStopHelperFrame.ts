// Gerado de `farm/viewx/confirmStopHelperFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { FarmModelController } from "../FarmModelController";
import { FarmEvent } from "../event/FarmEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class confirmStopHelperFrame extends BaseAlerFrame {
  declare _addBtn: BaseButton;
  declare _removeBtn: BaseButton;
  declare _msgTxt: FilterFrameText;
  declare _bgTitle: DisplayObject;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.stopHelperComfirm");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 65;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.confirmStopHelperFramePos");
    this.info = _loc1_;
    this.intView();
    this.initEvent();
  }

  intView(): void {
    this._bgTitle = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    this.addChild(this._bgTitle);
    PositionUtils.setPos(this._bgTitle, PositionUtils.creatPoint("farm.confirmStopHelperFrameTitlePos"));
    this._msgTxt = ComponentFactory.Instance.creat("farm.killCrop.msgtext");
    this._msgTxt.text = LanguageMgr.GetTranslation("ddt.farms.stopHelperComfirmText");
    this.addToContent(this._msgTxt);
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
        FarmModelController.instance.dispatchEvent(new FarmEvent(FarmEvent.CONFIRM_STOP_HELPER));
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
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
      this._addBtn = null;
    }
    if (this._removeBtn) {
      ObjectUtils.disposeObject(this._removeBtn);
      this._removeBtn = null;
    }
    if (this._bgTitle) {
      ObjectUtils.disposeObject(this._bgTitle);
      this._bgTitle = null;
    }
    super.dispose();
  }

}
$class(confirmStopHelperFrame, "farm.viewx.confirmStopHelperFrame", {
  fields(this: confirmStopHelperFrame) {
    this._addBtn ??= null;
    this._removeBtn ??= null;
    this._msgTxt ??= null;
    this._bgTitle ??= null;
  },
});
