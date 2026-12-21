// Gerado de `farm/viewx/newPet/NewPetViewFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { NewPetShowItem } from "./NewPetShowItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PetconfigAnalyzer } from "../../../ddt/data/analyze/PetconfigAnalyzer";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { NewPetSkillPanel } from "./NewPetSkillPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { PetInfo } from "../../../pet/date/PetInfo";

export class NewPetViewFrame extends Frame {
  declare _newPetItem: NewPetShowItem;
  declare _PetSkillPnl: NewPetSkillPanel;
  declare _yeziBmp: Bitmap;
  declare _huawen1: Bitmap;
  declare _huawen2: Bitmap;
  declare _huawen3: Bitmap;
  declare _huawen4: Bitmap;
  declare _titleBmp: Bitmap;
  declare _petSkillTxt: FilterFrameText;
  declare _petComeTxt: FilterFrameText;
  declare _newPetDesc: FilterFrameText;
  declare _newPetSkillBg: ScaleBitmapImage;
  declare _newPetLvTxt: FilterFrameText;

  constructor() {
    super();
    this.initEvent();
    this.initView();
  }

  initView(): void {
    this._titleBmp = ComponentFactory.Instance.creatBitmap("assets.farm.newPetCome");
    this.addToContent(this._titleBmp);
    this._huawen1 = ComponentFactory.Instance.creatBitmap("assets.farm.newPetHuawen");
    this._huawen1.x = 20;
    this._huawen1.y = 15;
    this._huawen2 = ComponentFactory.Instance.creatBitmap("assets.farm.newPetHuawen");
    this._huawen2.rotation = 90;
    this._huawen2.x = 203;
    this._huawen2.y = 15;
    this._huawen3 = ComponentFactory.Instance.creatBitmap("assets.farm.newPetHuawen");
    this._huawen3.rotation = 180;
    this._huawen3.x = 203;
    this._huawen3.y = 135;
    this._huawen4 = ComponentFactory.Instance.creatBitmap("assets.farm.newPetHuawen");
    this._huawen4.rotation = -90;
    this._huawen4.x = 20;
    this._huawen4.y = 135;
    this.addToContent(this._huawen1);
    this.addToContent(this._huawen2);
    this.addToContent(this._huawen3);
    this.addToContent(this._huawen4);
    this._newPetSkillBg = ComponentFactory.Instance.creatComponentByStylename("farm.newPetSkill.bg");
    this.addToContent(this._newPetSkillBg);
    this._PetSkillPnl = ComponentFactory.Instance.creat("farm.petSkillPnl");
    this._PetSkillPnl.scrollVisble = false;
    this.addToContent(this._PetSkillPnl);
    this._petSkillTxt = ComponentFactory.Instance.creatComponentByStylename("farm.pet.newPetSkillTxt");
    this._petSkillTxt.text = LanguageMgr.GetTranslation("ddt.farm.newPet.SkillTxt");
    this.addToContent(this._petSkillTxt);
    this._petComeTxt = ComponentFactory.Instance.creatComponentByStylename("farm.pet.newPetComeTxt");
    this._petComeTxt.text = LanguageMgr.GetTranslation("ddt.farm.newPet.Come");
    this.addToContent(this._petComeTxt);
    this._newPetDesc = ComponentFactory.Instance.creatComponentByStylename("farm.pet.newPetDescTxt");
    this._newPetDesc.text = PetconfigAnalyzer.PetCofnig.NewPetDescribe;
    this.addToContent(this._newPetDesc);
    this._newPetLvTxt = ComponentFactory.Instance.creatComponentByStylename("farm.pet.newPetLvTxt");
    this._newPetLvTxt.text = LanguageMgr.GetTranslation("ddt.farm.newPet.LvTxt");
    this.addToContent(this._newPetLvTxt);
  }

  set petInfo(param1: PetInfo) {
    if (!this._newPetItem) {
      this._newPetItem = new NewPetShowItem(param1);
      this._newPetItem.x = 69;
      this._newPetItem.y = 25;
      this.addToContent(this._newPetItem);
    }
    this._PetSkillPnl.itemInfo = param1.skills;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
        TweenMax.to(this, 0.2, { "x": 250, "onComplete": $m(this, "OnTweenComplete") });
    }
  }

  OnTweenComplete(): void {
    this.dispatchEvent(new Event("newPetFrameClose"));
    this.dispose();
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._huawen1) {
      ObjectUtils.disposeObject(this._huawen1);
    }
    this._huawen1 = null;
    if (this._huawen2) {
      ObjectUtils.disposeObject(this._huawen2);
    }
    this._huawen2 = null;
    if (this._huawen3) {
      ObjectUtils.disposeObject(this._huawen3);
    }
    this._huawen3 = null;
    if (this._huawen4) {
      ObjectUtils.disposeObject(this._huawen4);
    }
    this._huawen4 = null;
    if (this._PetSkillPnl) {
      ObjectUtils.disposeObject(this._PetSkillPnl);
    }
    this._PetSkillPnl = null;
    if (this._newPetItem) {
      ObjectUtils.disposeObject(this._newPetItem);
    }
    this._newPetItem = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NewPetViewFrame, "farm.viewx.newPet.NewPetViewFrame", {
  fields(this: NewPetViewFrame) {
    this._newPetItem ??= null;
    this._PetSkillPnl ??= null;
    this._yeziBmp ??= null;
    this._huawen1 ??= null;
    this._huawen2 ??= null;
    this._huawen3 ??= null;
    this._huawen4 ??= null;
    this._titleBmp ??= null;
    this._petSkillTxt ??= null;
    this._petComeTxt ??= null;
    this._newPetDesc ??= null;
    this._newPetSkillBg ??= null;
    this._newPetLvTxt ??= null;
  },
  describe: "a:petInfo:pet.date::PetInfo:writeonly",
});
