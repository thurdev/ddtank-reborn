// Gerado de `petsBag/petsAdvanced/PetsPropItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class PetsPropItem extends Sprite {
  declare _propNameArr: any[];
  declare _propNameTxt: FilterFrameText;
  declare _propValueTxt: FilterFrameText;
  declare _risingStarAddedPropValueTxt: FilterFrameText;
  declare _evolutionAddedPropValueTxt: FilterFrameText;
  declare _viewType: number;
  declare _numMc: MovieClip;
  declare _isPlayComplete: boolean;
  declare _propValue: number;
  declare _addedProValue: number;
  declare _index: number;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._viewType = param1;
    this.initView();
  }

  initView(): void {
    this._propNameTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._propNameTxt);
    this._propValueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propValueTxt");
    this.addChild(this._propValueTxt);
    if (this._viewType == 1) {
      this._risingStarAddedPropValueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.addedPropValueTxt");
      this.addChild(this._risingStarAddedPropValueTxt);
    }
    else {
      this._evolutionAddedPropValueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.addedPropValueTxt");
      this.addChild(this._evolutionAddedPropValueTxt);
    }
  }

  setData(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 = +param3;
    this._index = param1;
    this._propValue = param2;
    this._addedProValue = param3;
    if (!this._isPlayComplete) {
      return;
    }
    this._propNameTxt.text = LanguageMgr.GetTranslation(this._propNameArr[param1]);
    if (this._viewType == 1) {
      this._propValueTxt.text = "+" + param2;
      this._risingStarAddedPropValueTxt.text = "（+" + param3.toFixed(1) + "）";
    }
    else {
      this._propValueTxt.text = "" + param2;
      this._evolutionAddedPropValueTxt.text = "+" + int(param3);
    }
  }

  playNumMc(): void {
    var _loc1_: number = 0;
    if (this._viewType == 1) {
      _loc1_ = this._propValueTxt.text.length - 1;
    }
    else {
      _loc1_ = this._propValueTxt.text.length;
    }
    this._numMc = ComponentFactory.Instance.creat("petsBag.advanced.numMc" + _loc1_);
    this._numMc.x = this._propValueTxt.x + 13 + 4.5 * (5 - _loc1_);
    this._numMc.y = this._propValueTxt.y + 2;
    this.addChild(this._numMc);
    this._isPlayComplete = false;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterHandler"));
  }

  __enterHandler(param1: Event): void {
    if (this._numMc.currentFrame >= 23) {
      this._isPlayComplete = true;
      this.setData(this._index, this._propValue, this._addedProValue);
      this.removeChild(this._numMc);
      this._numMc = null;
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterHandler"));
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._propNameTxt);
    this._propNameTxt = null;
    ObjectUtils.disposeObject(this._propValueTxt);
    this._propValueTxt = null;
    ObjectUtils.disposeObject(this._risingStarAddedPropValueTxt);
    this._risingStarAddedPropValueTxt = null;
    ObjectUtils.disposeObject(this._evolutionAddedPropValueTxt);
    this._evolutionAddedPropValueTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsPropItem, "petsBag.petsAdvanced.PetsPropItem", {
  implements: [Disposeable],
  fields(this: PetsPropItem) {
    this._propNameArr ??= null;
    this._propNameTxt ??= null;
    this._propValueTxt ??= null;
    this._risingStarAddedPropValueTxt ??= null;
    this._evolutionAddedPropValueTxt ??= null;
    this._viewType ??= 0;
    this._numMc ??= null;
    this._isPlayComplete = true;
    this._propValue ??= 0;
    this._addedProValue ??= NaN;
    this._index ??= 0;
    this._propNameArr = ["MaxHp", "attack", "defence", "agility", "luck"];
  },
});
