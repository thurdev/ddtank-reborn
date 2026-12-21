// Gerado de `petsBag/view/RefreshPetAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";

export class RefreshPetAlertFrame extends BaseAlerFrame {
  declare _bgTitle: DisplayObject;
  declare _alertTips: FilterFrameText;
  declare _alertTips2: FilterFrameText;
  declare _refreshSelBtn: SelectedCheckButton;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.refreshPetsAlert");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 65;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.refreshPetAlertBtnPos");
    this.info = _loc1_;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bgTitle = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    this.addChild(this._bgTitle);
    PositionUtils.setPos(this._bgTitle, PositionUtils.creatPoint("farm.refreshPetAlertTitlePos"));
    this._alertTips = ComponentFactory.Instance.creatComponentByStylename("farm.text.refreshPetAlertTips");
    this.addToContent(this._alertTips);
    this._alertTips2 = ComponentFactory.Instance.creatComponentByStylename("farm.text.refreshPetAlertTips2");
    this.addToContent(this._alertTips2);
    this._alertTips.text = LanguageMgr.GetTranslation("ddt.farms.refreshPetsAlertContonet");
    this._alertTips2.text = String(PetconfigAnalyzer.PetCofnig.AdoptRefereshCost) + LanguageMgr.GetTranslation("money");
    this._refreshSelBtn = ComponentFactory.Instance.creatComponentByStylename("farm.refreshPet.selectBtn");
    this.addToContent(this._refreshSelBtn);
    this._refreshSelBtn.text = LanguageMgr.GetTranslation("ddt.farms.refreshPetsNOAlert");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._refreshSelBtn.addEventListener(Event.SELECT, $m(this, "__noAlertTip"));
  }

  __noAlertTip(param1: Event): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.isRefreshPet = this._refreshSelBtn.selected;
    SharedManager.Instance.isRefreshBand = false;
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
        return;
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  dispose(): void {
    if (this._bgTitle) {
      ObjectUtils.disposeObject(this._bgTitle);
      this._bgTitle = null;
    }
    if (this._refreshSelBtn) {
      ObjectUtils.disposeObject(this._refreshSelBtn);
      this._refreshSelBtn = null;
    }
    if (this._alertTips2) {
      ObjectUtils.disposeObject(this._alertTips2);
      this._alertTips2 = null;
    }
    if (this._alertTips) {
      ObjectUtils.disposeObject(this._alertTips);
      this._alertTips = null;
    }
    super.dispose();
  }

}
$class(RefreshPetAlertFrame, "petsBag.view.RefreshPetAlertFrame", {
  fields(this: RefreshPetAlertFrame) {
    this._bgTitle ??= null;
    this._alertTips ??= null;
    this._alertTips2 ??= null;
    this._refreshSelBtn ??= null;
  },
});
