// Gerado de `consortion/view/selfConsortia/BadgeTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { QualityType } from "../../../ddt/data/goods/QualityType";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BadgeTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _line1: Image;
  declare _line2: Image;
  declare _nameTxt: FilterFrameText;
  declare _desTxt: FilterFrameText;
  declare _validDateTxt: FilterFrameText;
  declare _tipdata: any;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.BadgeTipBg");
    this.addChild(this._bg);
    this._line1 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._line2 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    PositionUtils.setPos(this._line1, "asset.core.badgeTipLinePos1");
    PositionUtils.setPos(this._line2, "asset.core.badgeTipLinePos2");
    this._line2.width = 154;
    this._line1.width = 154;
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("core.badgeTipNameTxt");
    this._desTxt = ComponentFactory.Instance.creatComponentByStylename("core.badgeTip.DescriptionTxt");
    this._validDateTxt = ComponentFactory.Instance.creatComponentByStylename("core.badgeTipItemDateTxt");
    this.addChild(this._line1);
    this.addChild(this._line2);
    this.addChild(this._nameTxt);
    this.addChild(this._desTxt);
    this.addChild(this._validDateTxt);
  }

  get tipData(): any {
    return this._tipdata;
  }

  set tipData(param1: any) {
    var _loc2_: Date = null;
    var _loc3_: number = NaN;
    this._tipdata = param1;
    this._nameTxt.text = this._tipdata.name;
    this._nameTxt.textColor = uint(QualityType.QUALITY_COLOR[4]);
    this._desTxt.text = LanguageMgr.GetTranslation("core.badgeTip.description", this._tipdata.LimitLevel);
    if (this._tipdata.ValidDate) {
      this._validDateTxt.visible = true;
      this._line2.visible = true;
      this._bg.height = 135;
      if (this._tipdata.buyDate) {
        _loc2_ = this._tipdata.buyDate;
        _loc3_ = _loc2_.time + this._tipdata.ValidDate * 24 * 60 * 60 * 1000 - TimeManager.Instance.Now().time;
        this._validDateTxt.text = LanguageMgr.GetTranslation("tank.view.emailII.EmailIIStripView.validity") + Math.ceil(_loc3_ / TimeManager.DAY_TICKS).toString() + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
      }
      else {
        this._validDateTxt.text = LanguageMgr.GetTranslation("ddt.consortion.skillTip.validity", this._tipdata.ValidDate + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day"));
      }
    }
    else {
      this._bg.height = 90;
      this._line2.visible = false;
      this._validDateTxt.visible = false;
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._line1);
    this._line1 = null;
    ObjectUtils.disposeObject(this._line2);
    this._line2 = null;
    ObjectUtils.disposeObject(this._nameTxt);
    this._nameTxt = null;
    ObjectUtils.disposeObject(this._desTxt);
    this._desTxt = null;
    ObjectUtils.disposeObject(this._validDateTxt);
    this._validDateTxt = null;
    this._tipdata = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadgeTip, "consortion.view.selfConsortia.BadgeTip", {
  implements: [ITip, Disposeable],
  fields(this: BadgeTip) {
    this._bg ??= null;
    this._line1 ??= null;
    this._line2 ??= null;
    this._nameTxt ??= null;
    this._desTxt ??= null;
    this._validDateTxt ??= null;
    this._tipdata ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
