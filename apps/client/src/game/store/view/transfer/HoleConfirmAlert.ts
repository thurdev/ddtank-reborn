// Gerado de `store/view/transfer/HoleConfirmAlert.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class HoleConfirmAlert extends BaseAlerFrame {
  declare _state1: boolean;
  declare _state2: boolean;
  declare _beforeCheck: SelectedCheckButton;
  declare _afterCheck: SelectedCheckButton;
  declare _textField: FilterFrameText;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    var _loc3_: AlertInfo = new AlertInfo();
    _loc3_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc3_.cancelLabel = LanguageMgr.GetTranslation("cancel");
    _loc3_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    this.info = _loc3_;
    this.addEvent();
    if (param1 == -1) {
      this._beforeCheck.enable = false;
    }
    else {
      this._beforeCheck.selected = param1 == 1 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
    if (param2 == -1) {
      this._afterCheck.enable = false;
    }
    else {
      this._afterCheck.selected = param2 == 1 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
  }

  init(): void {
    super.init();
    this._beforeCheck = ComponentFactory.Instance.creatComponentByStylename("store.transfer.HoleBeforeCheck");
    this.addToContent(this._beforeCheck);
    this._afterCheck = ComponentFactory.Instance.creatComponentByStylename("store.transfer.HoleAfterCheck");
    this.addToContent(this._afterCheck);
    this._textField = ComponentFactory.Instance.creatComponentByStylename("store.transfer.HoleTipLabel");
    this._textField.htmlText = LanguageMgr.GetTranslation("store.view.transfer.HoleLabel");
    this.addToContent(this._textField);
  }

  addEvent(): void {
    this._beforeCheck.addEventListener(Event.SELECT, $m(this, "__selectChanged"));
    this._afterCheck.addEventListener(Event.SELECT, $m(this, "__selectChanged"));
  }

  __selectChanged(param1: Event): void {
    SoundManager.instance.play("008");
    var _loc2_: SelectedCheckButton = $as(param1.currentTarget, SelectedCheckButton);
    if (_loc2_ == this._beforeCheck) {
      this._state1 = this._beforeCheck.selected;
    }
    else if (_loc2_ == this._afterCheck) {
      this._state2 = this._beforeCheck.selected;
    }
  }

  removeEvent(): void {
    this._beforeCheck.removeEventListener(Event.SELECT, $m(this, "__selectChanged"));
    this._afterCheck.removeEventListener(Event.SELECT, $m(this, "__selectChanged"));
  }

  get state1(): boolean {
    return this._beforeCheck.enable && this._beforeCheck.selected;
  }

  get state2(): boolean {
    return this._afterCheck.enable && this._afterCheck.selected;
  }

  dispose(): void {
    this.removeEvent();
    if (this._beforeCheck) {
      ObjectUtils.disposeObject(this._beforeCheck);
      this._beforeCheck = null;
    }
    if (this._afterCheck) {
      ObjectUtils.disposeObject(this._afterCheck);
      this._afterCheck = null;
    }
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
      this._textField = null;
    }
    super.dispose();
  }

}
$class(HoleConfirmAlert, "store.view.transfer.HoleConfirmAlert", {
  fields(this: HoleConfirmAlert) {
    this._state1 ??= false;
    this._state2 ??= false;
    this._beforeCheck ??= null;
    this._afterCheck ??= null;
    this._textField ??= null;
  },
  describe: "a:state1:Boolean:readonly;a:state2:Boolean:readonly",
});
