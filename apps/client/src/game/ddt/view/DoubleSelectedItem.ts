// Gerado de `ddt/view/DoubleSelectedItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class DoubleSelectedItem extends Sprite {
  declare _isBind: boolean;
  declare _selectedBandBtn: SelectedCheckButton;
  declare _selectedBtn: SelectedCheckButton;
  declare _group1: SelectedButtonGroup;
  declare _bandMoneyTxt: FilterFrameText;
  declare _moneyTxt: FilterFrameText;
  declare _back: MovieClip;

  static readonly NOBIND: number = 1;
  static readonly BIND: number = 0;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._back = ComponentFactory.Instance.creat("asset.core.stranDown");
    this._back.x = 0;
    this._back.y = 0;
    this.addChild(this._back);
    this._isBind = true;
    this._selectedBandBtn = ComponentFactory.Instance.creatComponentByStylename("vip.core.selectBtn");
    this._selectedBandBtn.x = 37;
    this._selectedBandBtn.y = -16;
    this._selectedBandBtn.selected = true;
    this._selectedBandBtn.mouseEnabled = false;
    this.addChild(this._selectedBandBtn);
    this._selectedBtn = ComponentFactory.Instance.creatComponentByStylename("vip.core.selectBtn");
    this._selectedBtn.x = -80;
    this._selectedBtn.y = -16;
    this.addChild(this._selectedBtn);
    this._group1 = new SelectedButtonGroup();
    this._group1.addSelectItem(this._selectedBandBtn);
    this._group1.addSelectItem(this._selectedBtn);
    this._bandMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("vip.core.bandMoney");
    this._bandMoneyTxt.text = LanguageMgr.GetTranslation("consortion.skillFrame.richesText3");
    this._bandMoneyTxt.x = 25;
    this._bandMoneyTxt.y = -8;
    this.addChild(this._bandMoneyTxt);
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("vip.core.bandMoney");
    this._moneyTxt.text = LanguageMgr.GetTranslation("createConsortionFrame.ticketText.Text2");
    this._moneyTxt.x = -108;
    this._moneyTxt.y = -8;
    this.addChild(this._moneyTxt);
    this.initEvents();
  }

  initEvents(): void {
    this._group1.addEventListener(Event.CHANGE, $m(this, "changeHander"));
  }

  changeHander(param1: Event): void {
    var _loc2_: number = this._group1.selectIndex;
    switch (_loc2_) {
      case DoubleSelectedItem.BIND:
        this._isBind = true;
        this._selectedBtn.mouseEnabled = true;
        this._selectedBandBtn.mouseEnabled = false;
        this._selectedBtn.selected = false;
        this._selectedBandBtn.selected = true;
        break;
      case DoubleSelectedItem.NOBIND:
        this._isBind = false;
        this._selectedBtn.mouseEnabled = false;
        this._selectedBandBtn.mouseEnabled = true;
        this._selectedBandBtn.selected = false;
        this._selectedBtn.selected = true;
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get isBind(): boolean {
    return this._isBind;
  }

  dispose(): void {
    this._group1.dispose();
    this._group1.removeEventListener(Event.CHANGE, $m(this, "changeHander"));
    this._isBind = false;
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
  }

}
$class(DoubleSelectedItem, "ddt.view.DoubleSelectedItem", {
  fields(this: DoubleSelectedItem) {
    this._isBind ??= false;
    this._selectedBandBtn ??= null;
    this._selectedBtn ??= null;
    this._group1 ??= null;
    this._bandMoneyTxt ??= null;
    this._moneyTxt ??= null;
    this._back ??= null;
  },
  describe: "a:isBind:Boolean:readonly",
});
