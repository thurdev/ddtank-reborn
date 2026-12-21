// Gerado de `petsBag/view/item/PetHappyTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { PetInfo } from "../../../pet/date/PetInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PetHappyBar } from "../PetHappyBar";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";

export class PetHappyTip extends BaseTip {
  declare _happyValueLbl: FilterFrameText;
  declare _happyValueTxt: FilterFrameText;
  declare _happyHeartLbl: FilterFrameText;
  declare _happyHeartTxt: FilterFrameText;
  declare _happyDesc: FilterFrameText;
  declare _splitImg: ScaleBitmapImage;
  declare _bg: ScaleBitmapImage;
  declare _container: Sprite;
  declare _info: PetInfo;
  declare LEADING: number;

  constructor() {
    super();
  }

  init(): void {
    this.initView();
  }

  initView(): void {
    this._happyValueLbl = ComponentFactory.Instance.creatComponentByStylename("petsBag.petHappyTip.happyValueLbl");
    this._happyValueLbl.text = LanguageMgr.GetTranslation("ddt.pets.petHapyyStatus");
    this._happyValueTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.petHappyTip.happyValueTxt");
    this._happyHeartLbl = ComponentFactory.Instance.creatComponentByStylename("petsBag.petHappyTip.happyHeartLbl");
    this._happyHeartLbl.text = LanguageMgr.GetTranslation("ddt.pets.petHapyyheart");
    this._happyHeartTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.petHappyTip.happyHeartTxt");
    this._happyDesc = ComponentFactory.Instance.creatComponentByStylename("petsBag.petHappyTip.happyDesc");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._splitImg = ComponentFactory.Instance.creatComponentByStylename("petTips.line");
    this._container = new Sprite();
    this._container.addChild(this._happyValueLbl);
    this._container.addChild(this._happyValueTxt);
    this._container.addChild(this._happyHeartLbl);
    this._container.addChild(this._happyHeartTxt);
    this._container.addChild(this._happyDesc);
    this._container.addChild(this._splitImg);
    super.init();
    this.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._container);
    this._container.mouseEnabled = false;
    this._container.mouseChildren = false;
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  set tipData(param1: any) {
    this._info = $as(param1, PetInfo);
    this.updateView();
  }

  get tipData(): any {
    return this._info;
  }

  updateView(): void {
    this._happyValueTxt.text = this.happyPercent().toPrecision(3) + "%";
    this._happyHeartTxt.text = this.getPetStatusArray()[this._info.PetHappyStar];
    this._happyDesc.text = this._info.PetHappyStar > 0 ? LanguageMgr.GetTranslation("ddt.pets.petHappyDesc", PetHappyBar.petPercentArray[this._info.PetHappyStar]) : LanguageMgr.GetTranslation("ddt.pets.petUnFight");
    this.fixPos();
    this._bg.width = this._container.width + 10;
    this._bg.height = this._container.height + 20;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  fixPos(): void {
    this._happyValueTxt.x = this._happyValueLbl.x + this._happyValueLbl.textWidth + this.LEADING;
    this._happyValueTxt.y = this._happyValueLbl.y;
    this._happyHeartLbl.x = this._happyValueLbl.x;
    this._happyHeartLbl.y = this._happyValueLbl.y + this._happyValueLbl.textHeight + this.LEADING;
    this._happyHeartTxt.x = this._happyHeartLbl.x + this._happyHeartLbl.textWidth + this.LEADING;
    this._happyHeartTxt.y = this._happyHeartLbl.y;
    this._splitImg.y = this._happyHeartLbl.y + this._happyHeartLbl.textHeight + this.LEADING * 2;
    this._happyDesc.y = this._splitImg.y + this._splitImg.height + this.LEADING * 2;
    this._happyDesc.x = this._happyValueLbl.x;
  }

  getPetStatusArray(): any[] {
    return LanguageMgr.GetTranslation("ddt.petsBag.petStatus").split("||");
  }

  happyPercent(): number {
    var _loc1_: number = 0;
    if (this._info) {
      _loc1_ = this._info.Hunger / PetHappyBar.fullHappyValue * 100;
    }
    return _loc1_;
  }

  dispose(): void {
    this._info = null;
    if (this._happyValueLbl) {
      ObjectUtils.disposeObject(this._happyValueLbl);
      this._happyValueLbl = null;
    }
    if (this._happyValueTxt) {
      ObjectUtils.disposeObject(this._happyValueTxt);
      this._happyValueTxt = null;
    }
    if (this._happyHeartLbl) {
      ObjectUtils.disposeObject(this._happyHeartLbl);
      this._happyHeartLbl = null;
    }
    if (this._happyHeartTxt) {
      ObjectUtils.disposeObject(this._happyHeartTxt);
      this._happyHeartTxt = null;
    }
    if (this._happyDesc) {
      ObjectUtils.disposeObject(this._happyDesc);
      this._happyDesc = null;
    }
    if (this._splitImg) {
      ObjectUtils.disposeObject(this._splitImg);
      this._splitImg = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
      this._container = null;
    }
    super.dispose();
  }

}
$class(PetHappyTip, "petsBag.view.item.PetHappyTip", {
  fields(this: PetHappyTip) {
    this._happyValueLbl ??= null;
    this._happyValueTxt ??= null;
    this._happyHeartLbl ??= null;
    this._happyHeartTxt ??= null;
    this._happyDesc ??= null;
    this._splitImg ??= null;
    this._bg ??= null;
    this._container ??= null;
    this._info ??= null;
    this.LEADING = 5;
  },
  describe: "a:tipData:Object:readwrite",
});
