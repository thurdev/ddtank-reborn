// Gerado de `petsBag/petsAdvanced/PetsRisingStarView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { PetsAdvancedView } from "./PetsAdvancedView";
import { StarBar } from "../view/item/StarBar";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { PetInfoManager } from "../../ddt/manager/PetInfoManager";
import { Event } from "@ddt/flash/events/Event";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PetBagController } from "../controller/PetBagController";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { PetStarExpData } from "../data/PetStarExpData";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class PetsRisingStarView extends PetsAdvancedView {
  declare _starBar: StarBar;
  declare _maxStarTxt: FilterFrameText;
  declare _helpTxt1: FilterFrameText;
  declare _helpTxt2: FilterFrameText;
  declare _helpTxt3: FilterFrameText;
  declare _petStarInfo: PetStarExpData;
  declare _oldPropArr: any[];
  declare _oldGrowArr: any[];
  declare _propLevelArr_one: any[];
  declare _propLevelArr_two: any[];
  declare _propLevelArr_three: any[];
  declare _growLevelArr_one: any[];
  declare _growLevelArr_two: any[];
  declare _growLevelArr_three: any[];
  declare _maxStarLevel: number;

  constructor() {
    super(1);
  }

  initView(): void {
    super.initView();
    this._maxStarTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.helpTxt");
    this._maxStarTxt.text = LanguageMgr.GetTranslation("ddt.pets.risingStar.maxStarTxt");
    PositionUtils.setPos(this._maxStarTxt, "petsBag.risingStar.maxStarPos");
    this.addChild(this._maxStarTxt);
    if (this._petInfo.StarLevel == this._maxStarLevel) {
      this._maxStarTxt.visible = true;
    }
    else {
      this._maxStarTxt.visible = false;
      this._starBar = new StarBar();
      this._starBar.starNum(this._petInfo.StarLevel + 1);
      PositionUtils.setPos(this._starBar, "petsBag.risingStar.nextStarPos");
      this.addChild(this._starBar);
    }
    this._helpTxt1 = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.helpTxt");
    this.addChild(this._helpTxt1);
    this._helpTxt1.text = LanguageMgr.GetTranslation("ddt.pets.risingStar.helpTxt1");
    this._helpTxt2 = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.helpTxt");
    this.addChild(this._helpTxt2);
    this._helpTxt2.y = this._helpTxt1.y + 16;
    this._helpTxt2.text = LanguageMgr.GetTranslation("ddt.pets.risingStar.helpTxt2");
    this._helpTxt3 = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.helpTxt");
    this.addChild(this._helpTxt3);
    this._helpTxt3.y = this._helpTxt2.y + 29;
    this._helpTxt3.text = LanguageMgr.GetTranslation("ddt.pets.risingStar.helpTxt3");
    if (this._petInfo.StarLevel >= this._maxStarLevel) {
      this._btn.enable = false;
    }
  }

  initData(): void {
    super.initData();
    this.updateData();
  }

  updateData(): void {
    var _loc1_: PetStarExpData = null;
    var _loc2_: number = 0;
    var _loc3_: PetTemplateInfo = null;
    var _loc4_: any[] = null;
    var _loc5_: any[] = null;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    for (_loc1_ of $each(PetsAdvancedManager.Instance.risingStarDataList)) {
      if (_loc1_.OldID == this._petInfo.TemplateID) {
        this._petStarInfo = _loc1_;
        this._progress.max = this._petStarInfo.Exp;
        this._progress.setProgress(this._petInfo.currentStarExp);
        break;
      }
    }
    if (this._petInfo.StarLevel >= this._maxStarLevel) {
      this._tip.tipData = "0/0";
      _loc2_ = 0;
      while (_loc2_ < 5) {
        this._itemVector[_loc2_].setData(_loc2_, 0, 0);
        _loc2_++;
      }
      this._progress.maxAdvancedGrade();
    }
    else if (this._petStarInfo) {
      _loc3_ = PetInfoManager.getPetByTemplateID(this._petStarInfo.NewID);
      if (!_loc3_) {
        return;
      }
      this._oldPropArr = [_loc3_.HighBlood, _loc3_.HighAttack, _loc3_.HighDefence, _loc3_.HighAgility, _loc3_.HighLuck];
      this._oldGrowArr = [_loc3_.HighBloodGrow, _loc3_.HighAttackGrow, _loc3_.HighDefenceGrow, _loc3_.HighAgilityGrow, _loc3_.HighLuckGrow];
      this._propLevelArr_one = this._oldPropArr;
      this._growLevelArr_one = this.getAddedPropArr(1, this._oldGrowArr);
      this._propLevelArr_two = this._oldPropArr;
      this._growLevelArr_two = this.getAddedPropArr(2, this._oldGrowArr);
      this._propLevelArr_three = this._oldPropArr;
      this._growLevelArr_three = this.getAddedPropArr(3, this._oldGrowArr);
      if (this._petInfo.Level < 30) {
        _loc7_ = 0;
        while (_loc7_ < this._propLevelArr_one.length) {
          this._propLevelArr_one[_loc7_] += (this._petInfo.Level - 1) * this._growLevelArr_one[_loc7_] - this._currentPropArr[_loc7_];
          this._growLevelArr_one[_loc7_] -= this._currentGrowArr[_loc7_];
          this._propLevelArr_one[_loc7_] = Math.ceil(this._propLevelArr_one[_loc7_] / 10) / 10;
          this._growLevelArr_one[_loc7_] = Math.ceil(this._growLevelArr_one[_loc7_] / 10) / 10;
          _loc7_++;
        }
        _loc4_ = this._propLevelArr_one;
        _loc5_ = this._growLevelArr_one;
      }
      else if (this._petInfo.Level < 50) {
        _loc8_ = 0;
        while (_loc8_ < this._propLevelArr_two.length) {
          this._propLevelArr_two[_loc8_] += (this._petInfo.Level - 30) * this._growLevelArr_two[_loc8_] + 29 * this._growLevelArr_one[_loc8_] - this._currentPropArr[_loc8_];
          this._growLevelArr_two[_loc8_] -= this._currentGrowArr[_loc8_];
          this._propLevelArr_two[_loc8_] = Math.ceil(this._propLevelArr_two[_loc8_] / 10) / 10;
          this._growLevelArr_two[_loc8_] = Math.ceil(this._growLevelArr_two[_loc8_] / 10) / 10;
          _loc8_++;
        }
        _loc4_ = this._propLevelArr_two;
        _loc5_ = this._growLevelArr_two;
      }
      else {
        _loc9_ = 0;
        while (_loc9_ < this._propLevelArr_three.length) {
          this._propLevelArr_three[_loc9_] += (this._petInfo.Level - 50) * this._growLevelArr_three[_loc9_] + 20 * this._growLevelArr_two[_loc9_] + 29 * this._growLevelArr_one[_loc9_] - this._currentPropArr[_loc9_];
          this._growLevelArr_three[_loc9_] -= this._currentGrowArr[_loc9_];
          this._propLevelArr_three[_loc9_] = Math.ceil(this._propLevelArr_three[_loc9_] / 10) / 10;
          this._growLevelArr_three[_loc9_] = Math.ceil(this._growLevelArr_three[_loc9_] / 10) / 10;
          _loc9_++;
        }
        _loc4_ = this._propLevelArr_three;
        _loc5_ = this._growLevelArr_three;
      }
      _loc6_ = 0;
      while (_loc6_ < 5) {
        this._itemVector[_loc6_].setData(_loc6_, _loc4_[_loc6_], _loc5_[_loc6_]);
        _loc6_++;
      }
    }
  }

  getAddedPropArr(param1: number, param2: any[]): any[] {
    param1 |= 0;
    var _loc3_: any[] = new Array();
    _loc3_.push(param2[0] * Math.pow(2, param1 - 1));
    var _loc4_: number = 1;
    while (_loc4_ < 5) {
      _loc3_.push(param2[_loc4_] * Math.pow(1.5, param1 - 1));
      _loc4_++;
    }
    return _loc3_;
  }

  __enterFrame(param1: Event): void {
    if (!this._starMc) {
      return;
    }
    if (this._starMc.currentFrame == 100) {
      this._petsBasicInfoView.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.STARORGRADE_MOVIE_COMPLETE));
      this.playNumMovie();
      this.updatePetData();
      this.updateData();
    }
    else if (this._starMc.currentFrame >= 110) {
      this._starMc.stop();
      this.removeChild(this._starMc);
      this.updateView();
      this._starMc = null;
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    }
  }

  updateView(): void {
    this._petsBasicInfoView.updateStar(this._petInfo.StarLevel);
    if (this._petInfo.StarLevel < 5) {
      this._starBar.starNum(this._petInfo.StarLevel + 1);
    }
    else {
      ObjectUtils.disposeObject(this._starBar);
      this._starBar = null;
      this._maxStarTxt.visible = true;
    }
  }

  addEvent(): void {
    super.addEvent();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_RISINGSTAR, $m(this, "__risingStarHandler"));
  }

  __risingStarHandler(param1: CrazyTankSocketEvent): void {
    this._petInfo = PetBagController.instance().petModel.currentPetInfo;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      this._btn.enable = false;
    }
    this._bagCell.updateCount();
    this._progress.setProgress(this._petInfo.currentStarExp, _loc3_);
  }

  removeEvent(): void {
    super.removeEvent();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_RISINGSTAR, $m(this, "__risingStarHandler"));
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._starBar);
    this._starBar = null;
    ObjectUtils.disposeObject(this._maxStarTxt);
    this._maxStarTxt = null;
    ObjectUtils.disposeObject(this._helpTxt1);
    this._helpTxt1 = null;
    ObjectUtils.disposeObject(this._helpTxt2);
    this._helpTxt2 = null;
    ObjectUtils.disposeObject(this._helpTxt3);
    this._helpTxt3 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(PetsRisingStarView, "petsBag.petsAdvanced.PetsRisingStarView", {
  fields(this: PetsRisingStarView) {
    this._starBar ??= null;
    this._maxStarTxt ??= null;
    this._helpTxt1 ??= null;
    this._helpTxt2 ??= null;
    this._helpTxt3 ??= null;
    this._petStarInfo ??= null;
    this._oldPropArr ??= null;
    this._oldGrowArr ??= null;
    this._propLevelArr_one ??= null;
    this._propLevelArr_two ??= null;
    this._propLevelArr_three ??= null;
    this._growLevelArr_one ??= null;
    this._growLevelArr_two ??= null;
    this._growLevelArr_three ??= null;
    this._maxStarLevel = 4;
  },
});
