// Gerado de `ddt/view/tips/PetSkillCellTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class PetSkillCellTip extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare name_txt: FilterFrameText;
  declare ballType_txt: FilterFrameText;
  declare _lostLbl: FilterFrameText;
  declare _lostTxt: FilterFrameText;
  declare _descLbl: FilterFrameText;
  declare _descTxt: FilterFrameText;
  declare _coolDownTxt: FilterFrameText;
  declare _splitImg: ScaleBitmapImage;
  declare _splitImg2: ScaleBitmapImage;
  declare _tempData: PetSkillTemplateInfo;
  declare _container: Sprite;
  declare LEADING: number;

  constructor() {
    super();
  }

  init(): void {
    this.name_txt = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.name");
    this.ballType_txt = ComponentFactory.Instance.creat("core.petskillTip.ballTypeTxt");
    this._lostLbl = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.lostLbl");
    this._lostLbl.text = LanguageMgr.GetTranslation("ddt.pets.skillTipLost");
    this._lostTxt = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.lostTxt");
    this._descLbl = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.descLbl");
    this._descLbl.text = LanguageMgr.GetTranslation("ddt.pets.skillTipDesc");
    this._descTxt = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.descTxt");
    this._coolDownTxt = ComponentFactory.Instance.creat("petsBag.PetSkillCellTip.coolDownTxt");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._splitImg = ComponentFactory.Instance.creatComponentByStylename("petTips.line");
    this._splitImg2 = ComponentFactory.Instance.creatComponentByStylename("petTips.line");
    this._container = new Sprite();
    this._container.addChild(this.name_txt);
    this._container.addChild(this.ballType_txt);
    this._container.addChild(this._lostLbl);
    this._container.addChild(this._lostTxt);
    this._container.addChild(this._descLbl);
    this._container.addChild(this._descTxt);
    this._container.addChild(this._coolDownTxt);
    this._container.addChild(this._splitImg);
    this._container.addChild(this._splitImg2);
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

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    this._tempData = $as(param1, PetSkillTemplateInfo);
    if (!this._tempData) {
      return;
    }
    this.updateView();
  }

  updateView(): void {
    this.name_txt.text = StringHelper.trim(this._tempData.Name) + "(" + (!!this._tempData.isActiveSkill ? LanguageMgr.GetTranslation("core.petskillTip.activeSkill") : LanguageMgr.GetTranslation("core.petskillTip.passiveSkill")) + ")";
    if (this._tempData.isActiveSkill) {
      this.ballType_txt.text = LanguageMgr.GetTranslation("core.petskillTip.balltype" + this._tempData.BallType);
    }
    else {
      this.ballType_txt.text = "";
    }
    this._lostTxt.text = LanguageMgr.GetTranslation("ddt.pets.skillTipMagicValue", this._tempData.CostMP);
    this._descTxt.text = this._tempData.Description;
    this._coolDownTxt.text = LanguageMgr.GetTranslation("tank.game.actions.cooldown") + ": " + this._tempData.ColdDown + LanguageMgr.GetTranslation("tank.game.actions.turn");
    this.fixPos();
    this._bg.width = this._container.width + 15;
    this._bg.height = this._container.height + 15;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  fixPos(): void {
    this.ballType_txt.x = this.name_txt.x;
    this.ballType_txt.y = this.name_txt.y + this.name_txt.textHeight + this.LEADING * 2;
    this._splitImg.y = this.ballType_txt.y + this.ballType_txt.textHeight + this.LEADING;
    this._lostLbl.y = this._splitImg.y + this._splitImg.height + this.LEADING;
    this._lostLbl.x = this.ballType_txt.x;
    this._lostTxt.x = this._lostLbl.x + this._lostLbl.textWidth + this.LEADING;
    this._lostTxt.y = this._lostLbl.y;
    this._descLbl.x = this.ballType_txt.x;
    this._descLbl.y = this._lostTxt.y + this._lostTxt.textHeight + this.LEADING;
    this._descTxt.x = this._descLbl.x + this._descLbl.textWidth + this.LEADING;
    this._descTxt.y = this._descLbl.y;
    this._splitImg2.y = this._descTxt.y + this._descTxt.textHeight + this.LEADING * 2;
    this._coolDownTxt.x = this.ballType_txt.x;
    this._coolDownTxt.y = this._splitImg2.y + this._splitImg2.height + this.LEADING;
  }

  dispose(): void {
    this._tempData = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
      this._container = null;
    }
    if (this._splitImg2) {
      ObjectUtils.disposeObject(this._splitImg2);
      this._splitImg2 = null;
    }
    if (this._splitImg) {
      ObjectUtils.disposeObject(this._splitImg);
      this._splitImg = null;
    }
    if (this._descTxt) {
      ObjectUtils.disposeObject(this._descTxt);
      this._descTxt = null;
    }
    if (this._coolDownTxt) {
      ObjectUtils.disposeObject(this._coolDownTxt);
      this._coolDownTxt = null;
    }
    if (this.name_txt) {
      ObjectUtils.disposeObject(this.name_txt);
      this.name_txt = null;
    }
    if (this._lostLbl) {
      ObjectUtils.disposeObject(this._lostLbl);
      this._lostLbl = null;
    }
    if (this._lostTxt) {
      ObjectUtils.disposeObject(this._lostTxt);
      this._lostTxt = null;
    }
    if (this._descLbl) {
      ObjectUtils.disposeObject(this._descLbl);
      this._descLbl = null;
    }
    if (this.ballType_txt) {
      ObjectUtils.disposeObject(this.ballType_txt);
      this.ballType_txt = null;
    }
  }

}
$class(PetSkillCellTip, "ddt.view.tips.PetSkillCellTip", {
  fields(this: PetSkillCellTip) {
    this._bg ??= null;
    this.name_txt ??= null;
    this.ballType_txt ??= null;
    this._lostLbl ??= null;
    this._lostTxt ??= null;
    this._descLbl ??= null;
    this._descTxt ??= null;
    this._coolDownTxt ??= null;
    this._splitImg ??= null;
    this._splitImg2 ??= null;
    this._tempData ??= null;
    this._container ??= null;
    this.LEADING = 5;
  },
  describe: "a:tipData:Object:readwrite",
});
