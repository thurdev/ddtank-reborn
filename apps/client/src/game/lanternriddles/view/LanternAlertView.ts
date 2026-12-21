// Gerado de `lanternriddles/view/LanternAlertView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanternEvent } from "../event/LanternEvent";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Event } from "@ddt/flash/events/Event";

export class LanternAlertView extends BaseAlerFrame {
  declare _tipInfo: FilterFrameText;
  declare _checkBtn: SelectedCheckButton;

  constructor() {
    super();
    this.info = new AlertInfo(LanguageMgr.GetTranslation("tips"));
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._tipInfo = ComponentFactory.Instance.creatComponentByStylename("lantern.view.alertText");
    this.addToContent(this._tipInfo);
    this._checkBtn = ComponentFactory.Instance.creatComponentByStylename("lantern.view.selectBtn");
    this._checkBtn.text = LanguageMgr.GetTranslation("ddt.farms.refreshPetsNOAlert");
    this.addToContent(this._checkBtn);
  }

  initEvent(): void {
    this._checkBtn.addEventListener("select", $m(this, "__noAlertTip"));
  }

  get notShowAgain(): boolean {
    return this._checkBtn.selected;
  }

  __noAlertTip(param1: Event): void {
    SoundManager.instance.play("008");
    var _loc2_: LanternEvent = new LanternEvent("lanternSelect");
    _loc2_.flag = this._checkBtn.selected;
    this.dispatchEvent(_loc2_);
  }

  set text(param1: string) {
    this._tipInfo.text = param1;
  }

  removeEvent(): void {
    if (this._checkBtn) {
      this._checkBtn.removeEventListener("select", $m(this, "__noAlertTip"));
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._tipInfo) {
      this._tipInfo.dispose();
      this._tipInfo = null;
    }
    if (this._checkBtn) {
      this._checkBtn.dispose();
      this._checkBtn = null;
    }
    super.dispose();
  }

}
$class(LanternAlertView, "lanternriddles.view.LanternAlertView", {
  fields(this: LanternAlertView) {
    this._tipInfo ??= null;
    this._checkBtn ??= null;
  },
  describe: "a:notShowAgain:Boolean:readonly;a:text:String:writeonly",
});
