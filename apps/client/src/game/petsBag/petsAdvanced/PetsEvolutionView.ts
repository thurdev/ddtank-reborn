// Gerado de `petsBag/petsAdvanced/PetsEvolutionView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { PetsAdvancedView } from "./PetsAdvancedView";
import { PetFightPropertyData } from "../data/PetFightPropertyData";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { Event } from "@ddt/flash/events/Event";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class PetsEvolutionView extends PetsAdvancedView {
  declare _attackTxt: FilterFrameText;
  declare _attackAddedTxt: FilterFrameText;
  declare _defenceTxt: FilterFrameText;
  declare _defenceAddedTxt: FilterFrameText;
  declare _agilityTxt: FilterFrameText;
  declare _agilityAddedTxt: FilterFrameText;
  declare _luckTxt: FilterFrameText;
  declare _luckAddedTxt: FilterFrameText;
  declare _hpTxt: FilterFrameText;
  declare _hpAddedTxt: FilterFrameText;
  declare _txt: FilterFrameText;
  declare _evolutionGradeTxt: FilterFrameText;
  declare _currentGradeInfo: PetFightPropertyData;
  declare _nextGradeInfo: PetFightPropertyData;

  constructor() {
    super(2);
  }

  initView(): void {
    super.initView();
    PositionUtils.setPos(this._vBox, "petsBag.evolution.vBoxPos");
    this._evolutionGradeTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.evolutionGradeTxt");
    this.addChild(this._evolutionGradeTxt);
    this._evolutionGradeTxt.text = "LV." + this._self.evolutionGrade;
    this._attackTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._attackTxt);
    this._attackTxt.text = LanguageMgr.GetTranslation("attack");
    PositionUtils.setPos(this._attackTxt, "petsBag.evolution.attackPos");
    this._attackAddedTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.propValueTxt");
    this.addChild(this._attackAddedTxt);
    this._attackAddedTxt.x = 94;
    this._attackAddedTxt.y = this._attackTxt.y;
    this._attackAddedTxt.text = "0";
    this._defenceTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._defenceTxt);
    this._defenceTxt.text = LanguageMgr.GetTranslation("defence");
    PositionUtils.setPos(this._defenceTxt, "petsBag.evolution.defencePos");
    this._defenceAddedTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.propValueTxt");
    this.addChild(this._defenceAddedTxt);
    this._defenceAddedTxt.x = 94;
    this._defenceAddedTxt.y = this._defenceTxt.y;
    this._defenceAddedTxt.text = "0";
    this._agilityTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._agilityTxt);
    this._agilityTxt.text = LanguageMgr.GetTranslation("agility");
    PositionUtils.setPos(this._agilityTxt, "petsBag.evolution.agilityPos");
    this._agilityAddedTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.propValueTxt");
    this.addChild(this._agilityAddedTxt);
    this._agilityAddedTxt.x = 94;
    this._agilityAddedTxt.y = this._agilityTxt.y;
    this._agilityAddedTxt.text = "0";
    this._luckTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._luckTxt);
    this._luckTxt.text = LanguageMgr.GetTranslation("luck");
    PositionUtils.setPos(this._luckTxt, "petsBag.evolution.hurtPos");
    this._luckAddedTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.propValueTxt");
    this.addChild(this._luckAddedTxt);
    this._luckAddedTxt.x = 237;
    this._luckAddedTxt.y = this._luckTxt.y;
    this._luckAddedTxt.text = "0";
    this._hpTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.propNameTxt");
    this.addChild(this._hpTxt);
    this._hpTxt.text = LanguageMgr.GetTranslation("MaxHp");
    PositionUtils.setPos(this._hpTxt, "petsBag.evolution.hpPos");
    this._hpAddedTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.propValueTxt");
    this.addChild(this._hpAddedTxt);
    this._hpAddedTxt.x = 237;
    this._hpAddedTxt.y = this._hpTxt.y;
    this._hpAddedTxt.text = "0";
    this._txt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.Txt");
    this.addChild(this._txt);
    this._txt.text = LanguageMgr.GetTranslation("ddt.pets.evolution.helpTxt");
    if (this._self.evolutionGrade >= PetsAdvancedManager.Instance.evolutionDataList.length) {
      this._btn.enable = false;
    }
  }

  initData(): void {
    super.initData();
    this.updateData();
  }

  updateData(): void {
    var _loc1_: PetFightPropertyData = null;
    var _loc8_: any[] = null;
    for (_loc1_ of $each(PetsAdvancedManager.Instance.evolutionDataList)) {
      if (this._self.evolutionGrade == 0) {
        this._currentGradeInfo = new PetFightPropertyData();
      }
      if (_loc1_.ID == this._self.evolutionGrade) {
        this._currentGradeInfo = _loc1_;
      }
      else if (_loc1_.ID == this._self.evolutionGrade + 1) {
        this._nextGradeInfo = _loc1_;
      }
    }
    if (this._currentGradeInfo == null) {
      return;
    }
    var _loc2_: number = !!this._petInfo.IsEquip ? int(int(this._petInfo.Blood + this._currentGradeInfo.Blood)) : int(int(this._petInfo.Blood));
    var _loc3_: number = !!this._petInfo.IsEquip ? int(int(this._petInfo.Attack + this._currentGradeInfo.Attack)) : int(int(this._petInfo.Attack));
    var _loc4_: number = !!this._petInfo.IsEquip ? int(int(this._petInfo.Defence + this._currentGradeInfo.Defence)) : int(int(this._petInfo.Defence));
    var _loc5_: number = !!this._petInfo.IsEquip ? int(int(this._petInfo.Agility + this._currentGradeInfo.Agility)) : int(int(this._petInfo.Agility));
    var _loc6_: number = !!this._petInfo.IsEquip ? int(int(this._petInfo.Luck + this._currentGradeInfo.Lucky)) : int(int(this._petInfo.Luck));
    var _loc7_: any[] = [_loc2_, _loc3_, _loc4_, _loc5_, _loc6_];
    if (this._self.evolutionGrade >= PetsAdvancedManager.Instance.evolutionDataList.length) {
      this._tip.tipData = "0/0";
      this._progress.maxAdvancedGrade();
      _loc8_ = [0, 0, 0, 0, 0];
    }
    else if (this._nextGradeInfo) {
      this._progress.max = this._nextGradeInfo.Exp - this._currentGradeInfo.Exp;
      this._progress.setProgress(this._self.evolutionExp - this._currentGradeInfo.Exp);
      _loc8_ = [this._nextGradeInfo.Blood - this._currentGradeInfo.Blood, this._nextGradeInfo.Attack - this._currentGradeInfo.Attack, this._nextGradeInfo.Defence - this._currentGradeInfo.Defence, this._nextGradeInfo.Agility - this._currentGradeInfo.Agility, this._nextGradeInfo.Lucky - this._currentGradeInfo.Lucky];
    }
    var _loc9_: number = 0;
    while (_loc9_ < this._itemVector.length) {
      this._itemVector[_loc9_].setData(_loc9_, _loc7_[_loc9_], _loc8_[_loc9_]);
      _loc9_++;
    }
    this.setAddedTxt();
  }

  setAddedTxt(): void {
    this._attackAddedTxt.text = "" + this._currentGradeInfo.Attack;
    this._defenceAddedTxt.text = "" + this._currentGradeInfo.Defence;
    this._agilityAddedTxt.text = "" + this._currentGradeInfo.Agility;
    this._luckAddedTxt.text = "" + this._currentGradeInfo.Lucky;
    this._hpAddedTxt.text = "" + this._currentGradeInfo.Blood;
  }

  __enterFrame(param1: Event): void {
    if (!this._gradeMc) {
      return;
    }
    if (this._gradeMc.currentFrame >= 19) {
      this._gradeMc.stop();
      this.removeChild(this._gradeMc);
      this._gradeMc = null;
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this.updateData();
      this._evolutionGradeTxt.text = "LV." + this._self.evolutionGrade;
      this._petsBasicInfoView.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.STARORGRADE_MOVIE_COMPLETE));
      this.playNumMovie();
    }
  }

  addEvent(): void {
    super.addEvent();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_EVOLUTION, $m(this, "__evolutionHandler"));
  }

  __evolutionHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      this._btn.enable = false;
      PetsAdvancedManager.Instance.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.EVOLUTION_COMPLETE));
    }
    this._bagCell.updateCount();
    this._progress.setProgress(this._self.evolutionExp - this._currentGradeInfo.Exp, _loc3_);
  }

  removeEvent(): void {
    super.removeEvent();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_EVOLUTION, $m(this, "__evolutionHandler"));
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    super.dispose();
  }

}
$class(PetsEvolutionView, "petsBag.petsAdvanced.PetsEvolutionView", {
  fields(this: PetsEvolutionView) {
    this._attackTxt ??= null;
    this._attackAddedTxt ??= null;
    this._defenceTxt ??= null;
    this._defenceAddedTxt ??= null;
    this._agilityTxt ??= null;
    this._agilityAddedTxt ??= null;
    this._luckTxt ??= null;
    this._luckAddedTxt ??= null;
    this._hpTxt ??= null;
    this._hpAddedTxt ??= null;
    this._txt ??= null;
    this._evolutionGradeTxt ??= null;
    this._currentGradeInfo ??= null;
    this._nextGradeInfo ??= null;
  },
});
