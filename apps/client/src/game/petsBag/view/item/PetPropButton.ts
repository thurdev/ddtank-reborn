// Gerado de `petsBag/view/item/PetPropButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, uint } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { PropTxtTipInfo } from "../../../ddt/view/tips/PropTxtTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class PetPropButton extends Component {
  declare _propName: FilterFrameText;
  declare _propValue: FilterFrameText;
  declare _tipInfo: PropTxtTipInfo;
  declare _currentPropValue: number;
  declare _addedPropValue: number;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this._propName = ComponentFactory.Instance.creatComponentByStylename("petsBag.text.propName");
    this.addChild(this._propName);
    this._propValue = ComponentFactory.Instance.creatComponentByStylename("petsBag.text.propValue");
    this.addChild(this._propValue);
    this._propName.mouseEnabled = false;
    this._propValue.mouseEnabled = false;
    this._tipInfo = new PropTxtTipInfo();
  }

  set propName(param1: string) {
    this._propName.text = param1;
    this.fixPos();
  }

  set propValue(param1: number) {
    param1 |= 0;
    this._propValue.text = param1.toString();
    this.fixPos();
  }

  set propColor(param1: number) {
    param1 |= 0;
    var _loc2_: TextFormat = this._propValue.getTextFormat();
    _loc2_.color = param1;
    this._propValue.setTextFormat(_loc2_);
  }

  set valueFilterString(param1: number) {
    param1 |= 0;
    this._propValue.setFrame(param1);
  }

  fixPos(): void {
    this._propValue.x = 77;
  }

  get tipStyle(): string {
    return "core.PropTxtTips";
  }

  get tipData(): any {
    return this._tipInfo;
  }

  get color(): number {
    return this._tipInfo.color;
  }

  set color(param1: number) {
    param1 |= 0;
    this._tipInfo.color = uint(param1);
  }

  get property(): string {
    return this._tipInfo.property;
  }

  set property(param1: string) {
    this._tipInfo.property = "[" + param1 + "] " + this._currentPropValue + "+" + this._addedPropValue + "（" + LanguageMgr.GetTranslation("petsBag.petPropButtonTipSignTxt") + "）";
  }

  get currentPropValue(): number {
    return this._currentPropValue;
  }

  set currentPropValue(param1: number) {
    param1 |= 0;
    this._currentPropValue = param1;
  }

  get addedPropValue(): number {
    return this._addedPropValue;
  }

  set addedPropValue(param1: number) {
    param1 |= 0;
    this._addedPropValue = param1;
  }

  get detail(): string {
    return this._tipInfo.detail;
  }

  set detail(param1: string) {
    this._tipInfo.detail = param1;
  }

  dispose(): void {
    this._tipInfo = null;
    ObjectUtils.disposeObject(this._propName);
    this._propName = null;
    ObjectUtils.disposeObject(this._propValue);
    this._propValue = null;
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
  }

  set tipStyle(value: any) { super.tipStyle = value; }
  set tipData(value: any) { super.tipData = value; }
}
$class(PetPropButton, "petsBag.view.item.PetPropButton", {
  fields(this: PetPropButton) {
    this._propName ??= null;
    this._propValue ??= null;
    this._tipInfo ??= null;
    this._currentPropValue ??= 0;
    this._addedPropValue ??= 0;
  },
  describe: "a:propName:String:writeonly;a:propValue:int:writeonly;a:propColor:int:writeonly;a:valueFilterString:int:writeonly;a:tipStyle:String:readonly;a:tipData:Object:readonly;a:color:int:readwrite;a:property:String:readwrite;a:currentPropValue:int:readwrite;a:addedPropValue:int:readwrite;a:detail:String:readwrite",
});
