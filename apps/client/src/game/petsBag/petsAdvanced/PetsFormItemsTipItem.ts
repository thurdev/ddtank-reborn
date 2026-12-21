// Gerado de `petsBag/petsAdvanced/PetsFormItemsTipItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class PetsFormItemsTipItem extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _valueTxt: FilterFrameText;
  declare _type: number;
  declare _isActive: boolean;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.initView();
  }

  initView(): void {
    this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsTip.valueTxt" + this._type);
    this.addChild(this._valueTxt);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsTip.commonTxt");
    this._nameTxt.text = LanguageMgr.GetTranslation("petsBag.form.petsTips" + this._type);
    this.addChild(this._nameTxt);
    this._nameTxt.y = this._valueTxt.y;
  }

  set isActive(param1: boolean) {
    this._isActive = param1;
  }

  set value(param1: string) {
    var _loc2_: number = 0;
    if (this._type == 1) {
      _loc2_ = !!this._isActive ? int(int(this._type + 1)) : int(int(this._type));
      ObjectUtils.disposeObject(this._valueTxt);
      this._valueTxt = null;
      this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsTip.valueTxt" + _loc2_);
      this._valueTxt.x = 72;
      this._valueTxt.y = 40;
      this.addChild(this._valueTxt);
    }
    this._valueTxt.text = param1;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._nameTxt);
    this._nameTxt = null;
    ObjectUtils.disposeObject(this._valueTxt);
    this._valueTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsFormItemsTipItem, "petsBag.petsAdvanced.PetsFormItemsTipItem", {
  implements: [Disposeable],
  fields(this: PetsFormItemsTipItem) {
    this._nameTxt ??= null;
    this._valueTxt ??= null;
    this._type ??= 0;
    this._isActive ??= false;
  },
  describe: "a:isActive:Boolean:writeonly;a:value:String:writeonly",
});
