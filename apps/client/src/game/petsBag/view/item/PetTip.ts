// Gerado de `petsBag/view/item/PetTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { PetInfo } from "../../../pet/date/PetInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PetconfigAnalyzer } from "../../../ddt/data/analyze/PetconfigAnalyzer";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";

export class PetTip extends BaseTip {
  declare _name: FilterFrameText;
  declare _descTxt: FilterFrameText;
  declare _attackLbl: FilterFrameText;
  declare _attackTxt: FilterFrameText;
  declare _defenceLbl: FilterFrameText;
  declare _defenceTxt: FilterFrameText;
  declare _HPLbl: FilterFrameText;
  declare _HPTxt: FilterFrameText;
  declare _agilitykLbl: FilterFrameText;
  declare _agilityTxt: FilterFrameText;
  declare _luckLbl: FilterFrameText;
  declare _luckTxt: FilterFrameText;
  declare _splitImg: ScaleBitmapImage;
  declare _splitImg2: ScaleBitmapImage;
  declare _bg: ScaleBitmapImage;
  declare _container: Sprite;
  declare _info: PetInfo;
  declare LEADING: number;

  constructor() {
    super();
  }

  init(): void {
    this._name = ComponentFactory.Instance.creat("farm.text.PetName");
    this._attackLbl = ComponentFactory.Instance.creat("farm.text.petTipName");
    this._attackLbl.text = LanguageMgr.GetTranslation("attack") + ":";
    this._attackTxt = ComponentFactory.Instance.creat("farm.text.petTipValue");
    this._defenceLbl = ComponentFactory.Instance.creat("farm.text.petTipName");
    this._defenceLbl.text = LanguageMgr.GetTranslation("defence") + ":";
    this._defenceTxt = ComponentFactory.Instance.creat("farm.text.petTipValue");
    this._HPLbl = ComponentFactory.Instance.creat("farm.text.petTipName");
    this._HPLbl.text = LanguageMgr.GetTranslation("MaxHp") + ":";
    this._HPTxt = ComponentFactory.Instance.creat("farm.text.petTipValue");
    this._agilitykLbl = ComponentFactory.Instance.creat("farm.text.petTipName");
    this._agilitykLbl.text = LanguageMgr.GetTranslation("agility") + ":";
    this._agilityTxt = ComponentFactory.Instance.creat("farm.text.petTipValue");
    this._luckLbl = ComponentFactory.Instance.creat("farm.text.petTipName");
    this._luckLbl.text = LanguageMgr.GetTranslation("luck") + ":";
    this._luckTxt = ComponentFactory.Instance.creat("farm.text.petTipValue");
    this._descTxt = ComponentFactory.Instance.creat("farm.text.petDesc");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._splitImg = ComponentFactory.Instance.creatComponentByStylename("petTips.line");
    this._splitImg2 = ComponentFactory.Instance.creatComponentByStylename("petTips.line");
    this._container = new Sprite();
    this._container.addChild(this._name);
    this._container.addChild(this._attackLbl);
    this._container.addChild(this._attackTxt);
    this._container.addChild(this._defenceLbl);
    this._container.addChild(this._defenceTxt);
    this._container.addChild(this._HPLbl);
    this._container.addChild(this._HPTxt);
    this._container.addChild(this._agilitykLbl);
    this._container.addChild(this._agilityTxt);
    this._container.addChild(this._luckLbl);
    this._container.addChild(this._luckTxt);
    this._container.addChild(this._descTxt);
    this._container.addChild(this._splitImg);
    this._container.addChild(this._splitImg2);
    super.init();
    this.tipbackgound = this._bg;
  }

  fixPos(): void {
    this._splitImg.y = this._name.y + this._name.textHeight + this.LEADING * 1.5;
    this._HPLbl.y = this._splitImg.y + this._splitImg.height + this.LEADING;
    this._HPTxt.y = this._HPLbl.y;
    this._HPTxt.x = this._HPLbl.x + this._HPLbl.textWidth + this.LEADING;
    this._attackLbl.y = this._HPLbl.y + this._HPLbl.textHeight + this.LEADING;
    this._attackTxt.x = this._attackLbl.x + this._attackLbl.textWidth + this.LEADING;
    this._attackTxt.y = this._attackLbl.y;
    this._defenceLbl.y = this._attackLbl.y + this._agilitykLbl.textHeight + this.LEADING;
    this._defenceTxt.y = this._defenceLbl.y;
    this._defenceTxt.x = this._defenceLbl.x + this._defenceLbl.textWidth + this.LEADING;
    this._agilitykLbl.y = this._defenceLbl.y + this._defenceLbl.textHeight + this.LEADING;
    this._agilityTxt.y = this._agilitykLbl.y;
    this._agilityTxt.x = this._agilitykLbl.x + this._agilitykLbl.textWidth + this.LEADING;
    this._luckLbl.y = this._agilitykLbl.y + this._agilitykLbl.textHeight + this.LEADING;
    this._luckTxt.y = this._luckLbl.y;
    this._luckTxt.x = this._luckLbl.x + this._luckLbl.textWidth + this.LEADING;
    this._splitImg2.y = this._luckTxt.y + this._luckTxt.textHeight + this.LEADING * 1.5;
    this._descTxt.y = this._splitImg2.y + this._splitImg2.height + this.LEADING * 1.5;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._container);
    this._container.mouseEnabled = false;
    this._container.mouseChildren = false;
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get tipData(): any {
    return this._info;
  }

  set tipData(param1: any) {
    this._info = $as(param1, PetInfo);
    this.updateView();
  }

  updateView(): void {
    var _loc1_: string = LanguageMgr.GetTranslation("ddt.pets.growthText");
    this._name.text = String(this._info.Name);
    this._attackTxt.text = this._info.Attack > 0 ? String(this._info.Attack) + "(" + _loc1_ + (this._info.AttackGrow / PetconfigAnalyzer.PetCofnig.PropertiesRate).toFixed(1) + ")" : "";
    this._defenceTxt.text = this._info.Defence > 0 ? String(this._info.Defence) + "(" + _loc1_ + (this._info.DefenceGrow / PetconfigAnalyzer.PetCofnig.PropertiesRate).toFixed(1) + ")" : "";
    this._agilityTxt.text = this._info.Agility > 0 ? String(this._info.Agility) + "(" + _loc1_ + (this._info.AgilityGrow / PetconfigAnalyzer.PetCofnig.PropertiesRate).toFixed(1) + ")" : "";
    this._HPTxt.text = this._info.Blood > 0 ? String(this._info.Blood) + "(" + _loc1_ + (this._info.BloodGrow / PetconfigAnalyzer.PetCofnig.PropertiesRate).toFixed(1) + ")" : "";
    this._luckTxt.text = this._info.Luck > 0 ? String(this._info.Luck) + "(" + _loc1_ + (this._info.LuckGrow / PetconfigAnalyzer.PetCofnig.PropertiesRate).toFixed(1) + ")" : "";
    this._descTxt.text = String(this._info.Description);
    if (this._HPTxt.textWidth > this._HPTxt.width) {
      this._HPTxt.width = this._HPTxt.textWidth;
      this._container.width += 10;
    }
    this.fixPos();
    this._bg.width = this._container.width + 35;
    this._bg.height = this._container.height + 20;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  dispose(): void {
    this._info = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._splitImg2) {
      ObjectUtils.disposeObject(this._splitImg2);
      this._splitImg2 = null;
    }
    if (this._luckTxt) {
      ObjectUtils.disposeObject(this._luckTxt);
      this._luckTxt = null;
    }
    if (this._splitImg) {
      ObjectUtils.disposeObject(this._splitImg);
      this._splitImg = null;
    }
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
      this._container = null;
    }
    if (this._luckLbl) {
      ObjectUtils.disposeObject(this._luckLbl);
      this._luckLbl = null;
    }
    if (this._agilityTxt) {
      ObjectUtils.disposeObject(this._agilityTxt);
      this._agilityTxt = null;
    }
    if (this._agilitykLbl) {
      ObjectUtils.disposeObject(this._agilitykLbl);
      this._agilitykLbl = null;
    }
    if (this._HPLbl) {
      ObjectUtils.disposeObject(this._HPLbl);
      this._HPLbl = null;
    }
    if (this._HPTxt) {
      ObjectUtils.disposeObject(this._HPTxt);
      this._HPTxt = null;
    }
    if (this._defenceTxt) {
      ObjectUtils.disposeObject(this._defenceTxt);
      this._defenceTxt = null;
    }
    if (this._defenceLbl) {
      ObjectUtils.disposeObject(this._defenceLbl);
      this._defenceLbl = null;
    }
    if (this._attackTxt) {
      ObjectUtils.disposeObject(this._attackTxt);
      this._attackTxt = null;
    }
    if (this._attackLbl) {
      ObjectUtils.disposeObject(this._attackLbl);
      this._attackLbl = null;
    }
    if (this._descTxt) {
      ObjectUtils.disposeObject(this._descTxt);
      this._descTxt = null;
    }
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
      this._name = null;
    }
    super.dispose();
  }

}
$class(PetTip, "petsBag.view.item.PetTip", {
  fields(this: PetTip) {
    this._name ??= null;
    this._descTxt ??= null;
    this._attackLbl ??= null;
    this._attackTxt ??= null;
    this._defenceLbl ??= null;
    this._defenceTxt ??= null;
    this._HPLbl ??= null;
    this._HPTxt ??= null;
    this._agilitykLbl ??= null;
    this._agilityTxt ??= null;
    this._luckLbl ??= null;
    this._luckTxt ??= null;
    this._splitImg ??= null;
    this._splitImg2 ??= null;
    this._bg ??= null;
    this._container ??= null;
    this._info ??= null;
    this.LEADING = 5;
  },
  describe: "a:tipData:Object:readwrite",
});
