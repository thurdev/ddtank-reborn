// Gerado de `farm/viewx/helper/HelperBuyAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class HelperBuyAlertFrame extends BaseAlerFrame {
  declare _bgTilte: DisplayObject;
  declare _alertTip: FilterFrameText;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.helper.buyTxt");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 65;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.refreshPetAlertBtnPos");
    this.info = _loc1_;
    this.moveEnable = false;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bgTilte = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    this.addChild(this._bgTilte);
    PositionUtils.setPos(this._bgTilte, "farm.refreshPetAlertTitlePos");
    this._alertTip = ComponentFactory.Instance.creatComponentByStylename("farm.text.refreshPetAlertTips");
    this.addToContent(this._alertTip);
    PositionUtils.setPos(this._alertTip, "farm.helper.alertTipPos");
    this._alertTip.text = LanguageMgr.GetTranslation("ddt.farms.helper.buyTxt1");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  __framePesponse(param1: FrameEvent): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
    }
    this.dispose();
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  dispose(): void {
    if (this._bgTilte) {
      ObjectUtils.disposeObject(this._bgTilte);
      this._bgTilte = null;
    }
    if (this._alertTip) {
      ObjectUtils.disposeObject(this._alertTip);
      this._alertTip = null;
    }
    super.dispose();
  }

}
$class(HelperBuyAlertFrame, "farm.viewx.helper.HelperBuyAlertFrame", {
  fields(this: HelperBuyAlertFrame) {
    this._bgTilte ??= null;
    this._alertTip ??= null;
  },
});
