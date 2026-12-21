// Gerado de `totem/view/TotemLeftWindowPropertyTxtView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TotemLeftWindowPropertyTxtView extends Sprite {
  declare _levelTxtList: FilterFrameText[];
  declare _txtArray: any[];

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this._levelTxtList = [];
    var _loc1_: number = 1;
    while (_loc1_ <= 7) {
      this._levelTxtList.push(ComponentFactory.Instance.creatComponentByStylename("totem.totemWindow.propertyName" + _loc1_));
      _loc1_++;
    }
    var _loc2_: string = LanguageMgr.GetTranslation("ddt.totem.sevenProperty");
    this._txtArray = _loc2_.split(",");
  }

  show(param1: any[]): void {
    var _loc2_: number = 0;
    _loc2_ = 0;
    _loc2_ = 0;
    _loc2_ = 0;
    _loc2_ = 0;
    while (_loc2_ < 7) {
      this._levelTxtList[_loc2_].x = param1[_loc2_].x - 48;
      this._levelTxtList[_loc2_].y = Number(param1[_loc2_].y + 22);
      this.addChild(this._levelTxtList[_loc2_]);
      _loc2_++;
    }
  }

  refreshLayer(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < 7) {
      this._levelTxtList[_loc2_].text = LanguageMgr.GetTranslation("ddt.totem.totemWindow.propertyLvTxt", param1, this._txtArray[_loc2_]);
      _loc2_++;
    }
  }

  scaleTxt(param1: number): void {
    param1 = +param1;
    var _loc2_: number = 0;
    _loc2_ = 0;
    _loc2_ = 0;
    if (!this._levelTxtList) {
      return;
    }
    var _loc3_: number = this._levelTxtList.length;
    _loc2_ = 0;
    while (_loc2_ < _loc3_) {
      this._levelTxtList[_loc2_].scaleX = param1;
      this._levelTxtList[_loc2_].scaleY = param1;
      this._levelTxtList[_loc2_].x -= 5;
      _loc2_++;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._levelTxtList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftWindowPropertyTxtView, "totem.view.TotemLeftWindowPropertyTxtView", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowPropertyTxtView) {
    this._levelTxtList ??= null;
    this._txtArray ??= null;
  },
});
