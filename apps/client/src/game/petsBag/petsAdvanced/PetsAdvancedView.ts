// Gerado de `petsBag/petsAdvanced/PetsAdvancedView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PetsBasicInfoView } from "./PetsBasicInfoView";
import { PetsPropItem } from "./PetsPropItem";
import { PetsAdvancedCell } from "./PetsAdvancedCell";
import { PetsAdvancedProgressBar } from "./PetsAdvancedProgressBar";
import { OneLineTip } from "../../ddt/view/tips/OneLineTip";
import { PetBagController } from "../controller/PetBagController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Event } from "@ddt/flash/events/Event";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";

export class PetsAdvancedView extends Sprite {
  declare _bg: Bitmap;
  declare _petInfo: PetInfo;
  declare _petsBasicInfoView: PetsBasicInfoView;
  declare _viewType: number;
  declare _vBox: VBox;
  declare _itemVector: PetsPropItem[];
  declare _btn: SimpleBitmapButton;
  declare _freeBtn: SimpleBitmapButton;
  declare _freeTxt: FilterFrameText;
  declare _allBtn: SelectedCheckButton;
  declare _bagCell: PetsAdvancedCell;
  declare _progress: PetsAdvancedProgressBar;
  declare _starMc: MovieClip;
  declare _gradeMc: MovieClip;
  declare _currentEvolutionExp: number;
  declare _currentPropArr: any[];
  declare _currentGrowArr: any[];
  declare _toLinkTxt: FilterFrameText;
  declare _tip: OneLineTip;
  declare _self: SelfInfo;
  declare _clickDate: number;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._viewType = param1;
    this._petInfo = PetBagController.instance().petModel.currentPetInfo;
    this._itemVector = [];
    this._self = PlayerManager.Instance.Self;
    this.initView();
    this.initData();
    this.addEvent();
  }

  initView(): void {
    var _loc2_: PetsPropItem = null;
    if (this._viewType == 1) {
      this._bg = ComponentFactory.Instance.creat("petsBag.risingStar.petsBag.bg");
    }
    else {
      this._bg = ComponentFactory.Instance.creat("petsBag.evolution.bg");
    }
    this.addChild(this._bg);
    this._petsBasicInfoView = new PetsBasicInfoView();
    this.addChild(this._petsBasicInfoView);
    this._vBox = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.vBox");
    this.addChild(this._vBox);
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      _loc2_ = new PetsPropItem(this._viewType);
      this._itemVector.push(_loc2_);
      this._vBox.addChild(_loc2_);
      _loc1_++;
    }
    this._allBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.allRisingStarBtn");
    this.addChild(this._allBtn);
    this._allBtn.text = LanguageMgr.GetTranslation("ddt.pets.risingStar.tisingStarTxt");
    this._progress = new PetsAdvancedProgressBar();
    this.addChild(this._progress);
    this._tip = new OneLineTip();
    this._tip.visible = false;
    this.addChild(this._tip);
    if (this._viewType == 1) {
      this._btn = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.risingStarbtn");
      this.addChild(this._btn);
      this._freeBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.risingStarbtn2");
      this.addChild(this._freeBtn);
      this._freeTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStar.risingStarbtn2txt");
      this.addChild(this._freeTxt);
      PositionUtils.setPos(this._progress, "petsBag.risingStar.progressPos");
      PositionUtils.setPos(this._tip, "petsBag.risingStar.tipPos");
    }
    else {
      this._btn = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.evolutionBtn");
      this.addChild(this._btn);
      this._freeBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.evolutionBtn2");
      this.addChild(this._freeBtn);
      this._freeTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.evolutionBtn2txt");
      this.addChild(this._freeTxt);
      PositionUtils.setPos(this._allBtn, "petsBag.evolution.allEvolutionBtnPos");
      PositionUtils.setPos(this._progress, "petsBag.evolution.progressPos");
      PositionUtils.setPos(this._tip, "petsBag.evolution.tipPos");
    }
    this._bagCell = new PetsAdvancedCell();
    PositionUtils.setPos(this._bagCell, "petsBag.advaced.petAdvancedCellPos" + this._viewType);
    this.addChild(this._bagCell);
    this._toLinkTxt = ComponentFactory.Instance.creat("petAndHorse.risingStar.toLinkTxt");
    this._toLinkTxt.mouseEnabled = true;
    this._toLinkTxt.htmlText = LanguageMgr.GetTranslation("petAndHorse.risingStar.toLinkTxtValue");
    PositionUtils.setPos(this._toLinkTxt, "petAndHorse.risingStar.toLinkTxtPos" + this._viewType);
    this.addChild(this._toLinkTxt);
  }

  addEvent(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._freeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._progress.addEventListener(PetsAdvancedEvent.PROGRESS_MOVIE_COMPLETE, $m(this, "__progressMovieHandler"));
    this._petsBasicInfoView.addEventListener(PetsAdvancedEvent.ALL_MOVIE_COMPLETE, $m(this, "__allComplete"));
    this._progress.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__showTip"));
    this._progress.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideTip"));
    this._toLinkTxt.addEventListener(TextEvent.LINK, $m(this, "__toLinkTxtHandler"));
  }

  __hideTip(param1: MouseEvent): void {
    this._tip.visible = false;
  }

  __showTip(param1: MouseEvent): void {
    this._tip.tipData = this._progress.currentExp + "/" + this._progress.max;
    this._tip.visible = true;
  }

  playNumMovie(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemVector.length) {
      this._itemVector[_loc1_].playNumMc();
      _loc1_++;
    }
  }

  __allComplete(param1: Event): void {
    if (this._viewType == 1) {
      if (this._petInfo.StarLevel < 5) {
        this._btn.enable = true;
      }
      else {
        this._btn.enable = false;
      }
    }
    else if (this._self.evolutionGrade < PetsAdvancedManager.Instance.evolutionDataList.length) {
      this._btn.enable = true;
    }
    else {
      this._btn.enable = false;
    }
    PetsAdvancedManager.Instance.isAllMovieComplete = true;
    PetsAdvancedManager.Instance.frame.enableBtn = true;
  }

  __progressMovieHandler(param1: PetsAdvancedEvent): void {
    if (this._viewType == 1) {
      this._starMc = ComponentFactory.Instance.creat("petsBag.risingStar.starMc");
      this.addChild(this._starMc);
      PositionUtils.setPos(this._starMc, "petsBag.risingStar.starMcPos" + this._petInfo.StarLevel);
    }
    else {
      this._gradeMc = ComponentFactory.Instance.creat("petsBag.evolution.gradeMc");
      this._gradeMc.rotation = 44;
      this.addChild(this._gradeMc);
      PositionUtils.setPos(this._gradeMc, "petsBag.evolution.gradeMcPos");
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc4_: number = 0;
    var _loc6_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (new Date().time - this._clickDate <= 1000) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.storeIIStrength.startStrengthClickTimerMsg"));
      return;
    }
    this._clickDate = new Date().time;
    SoundManager.instance.playButtonSound();
    if (this._viewType == 2 && !this._petInfo.IsEquip) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.evolution.cannotEvolutionTxt"));
      return;
    }
    if (this._bagCell.getCount() == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.advanced.noPropTxt", this._bagCell.getPropName()));
      return;
    }
    var _loc2_: number = this._bagCell.getExpOfBagcell();
    var _loc3_: number = this._bagCell.getTempleteId();
    if (this._allBtn.selected) {
      _loc6_ = int(Math.ceil((this._progress.max - this._progress.currentExp) / _loc2_));
      _loc4_ = _loc6_ < this._bagCell.getCount() ? int(int(_loc6_)) : int(int(this._bagCell.getCount()));
    }
    else {
      _loc4_ = 1;
    }
    var _loc5_: number = this._petInfo.Place;
    if (this._viewType == 1) {
      SocketManager.Instance.out.sendPetRisingStar(_loc3_, _loc4_, _loc5_);
    }
    else {
      SocketManager.Instance.out.sendPetEvolution(_loc3_, _loc4_);
    }
  }

  initData(): void {
    this.updatePetData();
  }

  updatePetData(): void {
    this._currentPropArr = [this._petInfo.Blood * 100, this._petInfo.Attack * 100, this._petInfo.Defence * 100, this._petInfo.Agility * 100, this._petInfo.Luck * 100];
    this._currentGrowArr = [this._petInfo.BloodGrow, this._petInfo.AttackGrow, this._petInfo.DefenceGrow, this._petInfo.AgilityGrow, this._petInfo.LuckGrow];
    this._petsBasicInfoView.setInfo(this._petInfo);
  }

  __toLinkTxtHandler(param1: TextEvent): void {
    SoundManager.instance.playButtonSound();
    StateManager.setState(StateType.DUNGEON_LIST);
  }

  removeEvent(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    this._btn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._freeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._progress.removeEventListener(PetsAdvancedEvent.PROGRESS_MOVIE_COMPLETE, $m(this, "__progressMovieHandler"));
    this._petsBasicInfoView.removeEventListener(PetsAdvancedEvent.ALL_MOVIE_COMPLETE, $m(this, "__allComplete"));
    this._progress.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__showTip"));
    this._progress.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideTip"));
    this._toLinkTxt.removeEventListener(TextEvent.LINK, $m(this, "__toLinkTxtHandler"));
  }

  dispose(): void {
    var _loc1_: PetsPropItem = null;
    for (_loc1_ of $each(this._itemVector)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    this._itemVector = null;
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._petsBasicInfoView);
    this._petsBasicInfoView = null;
    ObjectUtils.disposeObject(this._vBox);
    this._vBox = null;
    ObjectUtils.disposeObject(this._btn);
    this._btn = null;
    ObjectUtils.disposeObject(this._freeBtn);
    this._freeBtn = null;
    ObjectUtils.disposeObject(this._freeTxt);
    this._freeTxt = null;
    ObjectUtils.disposeObject(this._allBtn);
    this._allBtn = null;
    ObjectUtils.disposeObject(this._tip);
    this._tip = null;
    ObjectUtils.disposeObject(this._bagCell);
    this._bagCell = null;
    ObjectUtils.disposeObject(this._progress);
    this._progress = null;
    ObjectUtils.disposeObject(this._starMc);
    this._starMc = null;
    ObjectUtils.disposeObject(this._gradeMc);
    this._gradeMc = null;
    ObjectUtils.disposeObject(this._toLinkTxt);
    this._toLinkTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsAdvancedView, "petsBag.petsAdvanced.PetsAdvancedView", {
  implements: [Disposeable],
  fields(this: PetsAdvancedView) {
    this._bg ??= null;
    this._petInfo ??= null;
    this._petsBasicInfoView ??= null;
    this._viewType ??= 0;
    this._vBox ??= null;
    this._itemVector ??= null;
    this._btn ??= null;
    this._freeBtn ??= null;
    this._freeTxt ??= null;
    this._allBtn ??= null;
    this._bagCell ??= null;
    this._progress ??= null;
    this._starMc ??= null;
    this._gradeMc ??= null;
    this._currentEvolutionExp ??= 0;
    this._currentPropArr ??= null;
    this._currentGrowArr ??= null;
    this._toLinkTxt ??= null;
    this._tip ??= null;
    this._self ??= null;
    this._clickDate = 0;
  },
});
