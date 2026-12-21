// Gerado de `petsBag/view/PetsBagOtherView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, int } from "@ddt/flash/as3";
import { PetsBagView } from "./PetsBagView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PetBagController } from "../controller/PetBagController";
import { PetFightPropertyData } from "../data/PetFightPropertyData";
import { PetsAdvancedManager } from "../petsAdvanced/PetsAdvancedManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PetHappyBar } from "./PetHappyBar";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { Event } from "@ddt/flash/events/Event";

export class PetsBagOtherView extends PetsBagView {
  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this._petSkillPnl = ComponentFactory.Instance.creat("petsBag.petSkillPnl", [true]);
    this.addChild(this._petSkillPnl);
    this._bgSkillPnl.width = 408;
    this._fightBtn.visible = false;
    PetBagController.instance().isOtherPetViewOpen = true;
  }

  set infoPlayer(param1: PlayerInfo) {
    if (this._infoPlayer == param1) {
      return;
    }
    this._infoPlayer = param1;
    if (!this._infoPlayer) {
      return;
    }
    this._petMoveScroll.infoPlayer = this._infoPlayer;
    this._currentPet = this.getFirstPet(this._infoPlayer);
    this.updatePetBagView();
  }

  updatePetBagView(): void {
    if (!this.hasPet) {
      this.mouseChildren = false;
      this.disableAllObj();
      this._petExpProgress.noPet();
    }
    var _loc1_: PetInfo = this._currentPet;
    this._petName.text = !!Boolean(_loc1_) ? _loc1_.Name : "";
    this._petExpProgress.setProgress(!!Boolean(_loc1_) ? Number(Number(_loc1_.GP)) : Number(Number(0)), !!Boolean(_loc1_) ? Number(Number(_loc1_.MaxGP)) : Number(Number(0)));
    this.updatePetsPropByEvolution();
    this._happyBarPet.info = _loc1_;
    this.updateSkill();
    this.updateProperByPetStatus();
    this.updatePetSatiation();
    this._showPet.update2(_loc1_);
  }

  __onChange(param1: Event): void {
    this._currentPet = PetBagController.instance().petModel.currentPetInfo;
    if (this._currentPet) {
      this.updatePetBagView();
    }
    this._petMoveScroll.updateSelect();
  }

  updatePetsPropByEvolution(): void {
    var _loc2_: PetFightPropertyData = null;
    var _loc1_: PetInfo = this._currentPet;
    for (_loc2_ of $each(PetsAdvancedManager.Instance.evolutionDataList)) {
      if (this._infoPlayer.evolutionGrade == 0) {
        this._currentGradeInfo = new PetFightPropertyData();
        break;
      }
      if (_loc2_.ID == this._infoPlayer.evolutionGrade) {
        this._currentGradeInfo = _loc2_;
        break;
      }
    }
    if (!this._currentGradeInfo) {
      this._currentGradeInfo = new PetFightPropertyData();
    }
    if (_loc1_) {
      this._attackPbtn.propValue = !!_loc1_.IsEquip ? int(int(_loc1_.Attack + this._currentGradeInfo.Attack)) : int(int(_loc1_.Attack));
      this._defencePbtn.propValue = !!_loc1_.IsEquip ? int(int(_loc1_.Defence + this._currentGradeInfo.Defence)) : int(int(_loc1_.Defence));
      this._HPPbtn.propValue = !!_loc1_.IsEquip ? int(int(_loc1_.Blood + this._currentGradeInfo.Blood)) : int(int(_loc1_.Blood));
      this._agilityPbtn.propValue = !!_loc1_.IsEquip ? int(int(_loc1_.Agility + this._currentGradeInfo.Agility)) : int(int(_loc1_.Agility));
      this._luckPbtn.propValue = !!_loc1_.IsEquip ? int(int(_loc1_.Luck + this._currentGradeInfo.Lucky)) : int(int(_loc1_.Luck));
    }
  }

  updatePetSatiation(): void {
    var _loc1_: number = 0;
    if (PetBagController.instance().petModel && this._currentPet) {
      _loc1_ = this._currentPet.PetHappyStar;
      if (this._currentPetHappyStar != _loc1_) {
        if (this._downArowText) {
          ObjectUtils.disposeObject(this._downArowText);
        }
        this._downArowText = null;
        if (_loc1_ == 1 || _loc1_ == 2) {
          this._downArowText = ComponentFactory.Instance.creatBitmap("assets.petsBag.downArowText" + this._downArowTextData[_loc1_]);
          this._downArowText.x = this._downArowImg.x + (this._downArowImg.width - this._downArowText.width) / 2;
          this._downArowText.y = this._downArowImg.y + this._downArowImg.height;
          this.addChild(this._downArowText);
          this.setDownArowVisible(true);
        }
        else {
          this.setDownArowVisible(false);
        }
        this._currentPetHappyStar = _loc1_;
      }
    }
    else {
      this.setDownArowVisible(false);
    }
  }

  updateSkill(): void {
    var _loc1_: PetInfo = this._currentPet;
    var _loc2_: any[] = !!Boolean(_loc1_) ? _loc1_.skills : [];
    if (this._petSkillPnl) {
      this._petSkillPnl.itemInfo = _loc2_;
    }
  }

  updateProperByPetStatus(param1: boolean = true): void {
    var _loc2_: number = NaN;
    var _loc3_: string = null;
    this.updatePropertyTip();
    if (this._currentPet) {
      _loc2_ = this._currentPet.Hunger / PetHappyBar.fullHappyValue;
      _loc3_ = "";
      this._attackPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.attactDetail");
      this._defencePbtn.detail = LanguageMgr.GetTranslation("ddt.pets.defenseDetail");
      this._agilityPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.agilityDetail");
      this._luckPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.luckDetail");
      this._HPPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.hpDetail");
      this._attackPbtn.propColor = 16774857;
      this._defencePbtn.propColor = 16774857;
      this._agilityPbtn.propColor = 16774857;
      this._luckPbtn.propColor = 16774857;
      this._HPPbtn.propColor = 16774857;
      this._attackPbtn.valueFilterString = 1;
      this._agilityPbtn.valueFilterString = 1;
      this._luckPbtn.valueFilterString = 1;
      this._HPPbtn.valueFilterString = 1;
      this._defencePbtn.valueFilterString = 1;
      if (_loc2_ < 0.8) {
        _loc3_ = this._currentPet.PetHappyStar > 0 ? LanguageMgr.GetTranslation("ddt.pets.petHappyDesc", PetHappyBar.petPercentArray[this._currentPet.PetHappyStar]) : LanguageMgr.GetTranslation("ddt.pets.petUnFight");
      }
      this._attackPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.attactDetail") + _loc3_;
      this._defencePbtn.detail = LanguageMgr.GetTranslation("ddt.pets.defenseDetail") + _loc3_;
      this._agilityPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.agilityDetail") + _loc3_;
      this._luckPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.luckDetail") + _loc3_;
      this._HPPbtn.detail = LanguageMgr.GetTranslation("ddt.pets.hpDetail") + _loc3_;
    }
  }

  dispose(): void {
    PetBagController.instance().isOtherPetViewOpen = false;
    super.dispose();
  }

}
$class(PetsBagOtherView, "petsBag.view.PetsBagOtherView", {
  describe: "a:infoPlayer:ddt.data.player::PlayerInfo:writeonly",
});
