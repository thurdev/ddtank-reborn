// Gerado de `gemstone/items/GemstoneLeftViewTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GemstoneTipVO } from "../info/GemstoneTipVO";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Image } from "../../com/pickgliss/ui/image/Image";

export class GemstoneLeftViewTip extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare _tempData: any;
  declare _titleTxt: FilterFrameText;
  declare _curPropertyTxt: FilterFrameText;
  declare _nextTxt: FilterFrameText;
  declare _nextPropertyTxt: FilterFrameText;
  declare _line1: Image;
  declare _line2: Image;

  constructor() {
    super();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("gemstone.tipBG");
    this.tipbackgound = this._bg;
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.tipTxt1");
    this.addChild(this._titleTxt);
    this._line1 = ComponentFactory.Instance.creatComponentByStylename("gemstone.line1");
    this.addChild(this._line1);
    this._curPropertyTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.tipTxt2");
    this.addChild(this._curPropertyTxt);
    this._line2 = ComponentFactory.Instance.creatComponentByStylename("gemstone.line2");
    this.addChild(this._line2);
    this._nextTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.nextTxt");
    this._nextTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.nextLevel");
    this.addChild(this._nextTxt);
    this._nextPropertyTxt = ComponentFactory.Instance.creatComponentByStylename("gemstone.tipTxt3");
    this.addChild(this._nextPropertyTxt);
  }

  set tipData(param1: any) {
    this._tempData = param1;
    if (!this._tempData) {
      return;
    }
    this.updateView();
  }

  get tipData(): any {
    return this._tempData;
  }

  updateView(): void {
    var tempTextFormat: any = null;
    var tempTextFormat2: any = null;
    var tempData: GemstoneTipVO = $as(this._tempData, GemstoneTipVO);
    var addAttackStr: string = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenAddAttack");
    var rdcDamageStr: string = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenReduceDamage");
    switch (int(tempData.gemstoneType) - 1) {
      case 0:
        tempTextFormat = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF5");
        tempTextFormat2 = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF5");
        if (tempData.level == 6) {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstone");
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AtcAdd", tempData.increase + addAttackStr);
        }
        else {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.redGemstoneAtc2", tempData.level);
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AtcAdd", tempData.increase);
        }
        if (tempData.level + 1 == 6) {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AtcAdd", tempData.nextIncrease + addAttackStr);
        }
        else {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AtcAdd", tempData.nextIncrease);
        }
        break;
      case 1:
        tempTextFormat = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF6");
        tempTextFormat2 = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF6");
        if (tempData.level == 6) {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstone");
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.DefAdd", tempData.increase + rdcDamageStr);
        }
        else {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.bluGemstoneDef2", tempData.level);
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.DefAdd", tempData.increase);
        }
        if (tempData.level + 1 == 6) {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.DefAdd", tempData.nextIncrease + rdcDamageStr);
        }
        else {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.DefAdd", tempData.nextIncrease);
        }
        break;
      case 2:
        tempTextFormat = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF7");
        tempTextFormat2 = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF7");
        if (tempData.level == 6) {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstone");
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AgiAdd", tempData.increase + addAttackStr);
        }
        else {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.greGemstoneAgi2", tempData.level);
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AgiAdd", tempData.increase);
        }
        if (tempData.level + 1 == 6) {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AgiAdd", tempData.nextIncrease + addAttackStr);
        }
        else {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.AgiAdd", tempData.nextIncrease);
        }
        break;
      case 3:
        tempTextFormat = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF8");
        tempTextFormat2 = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF8");
        if (tempData.level == 6) {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstone");
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.LukAdd", tempData.increase + rdcDamageStr);
        }
        else {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.yelGemstoneLuk2", tempData.level);
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.LukAdd", tempData.increase);
        }
        if (tempData.level + 1 == 6) {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.LukAdd", tempData.nextIncrease + rdcDamageStr);
        }
        else {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.LukAdd", tempData.nextIncrease);
        }
        break;
      case 4:
        tempTextFormat = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF8_1");
        tempTextFormat2 = ComponentFactory.Instance.model.getSet("gemstone.Tip.TF8_1");
        if (tempData.level == 6) {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstone");
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.BloodAdd", tempData.increase + rdcDamageStr);
        }
        else {
          this._titleTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.purpleGemstoneLuk2", tempData.level);
          this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.BloodAdd", tempData.increase);
        }
        if (tempData.level + 1 == 6) {
          this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.BloodAdd", tempData.nextIncrease + rdcDamageStr);
          break;
        }
        this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.BloAdd", tempData.nextIncrease);
        break;
    }
    if (tempData.level == 0) {
      this._curPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.inactive");
    }
    if (tempData.level >= 6) {
      this._nextPropertyTxt.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.fullLevel");
    }
    this._titleTxt.setTextFormat(tempTextFormat);
    this._curPropertyTxt.setTextFormat(tempTextFormat);
    this._nextPropertyTxt.setTextFormat(tempTextFormat2);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._titleTxt);
    this._titleTxt = null;
    ObjectUtils.disposeObject(this._curPropertyTxt);
    this._curPropertyTxt = null;
    ObjectUtils.disposeObject(this._nextTxt);
    this._nextTxt = null;
    ObjectUtils.disposeObject(this._nextPropertyTxt);
    this._nextPropertyTxt = null;
    ObjectUtils.disposeObject(this._line1);
    this._line1 = null;
    ObjectUtils.disposeObject(this._line2);
    this._line2 = null;
    super.dispose();
  }

}
$class(GemstoneLeftViewTip, "gemstone.items.GemstoneLeftViewTip", {
  fields(this: GemstoneLeftViewTip) {
    this._bg ??= null;
    this._tempData ??= null;
    this._titleTxt ??= null;
    this._curPropertyTxt ??= null;
    this._nextTxt ??= null;
    this._nextPropertyTxt ??= null;
    this._line1 ??= null;
    this._line2 ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
