// Gerado de `petsBag/view/PetsBagOutView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { PetsBagView } from "./PetsBagView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PetBagController } from "../controller/PetBagController";
import { PetFarmGuildeTaskType } from "../data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { PetHappyBar } from "./PetHappyBar";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PetSpriteController } from "../../pet/sprite/PetSpriteController";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { PetInfo } from "../../pet/date/PetInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { RePetNameFrame } from "./RePetNameFrame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { PetsAdvancedManager } from "../petsAdvanced/PetsAdvancedManager";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { FeedItem } from "./item/FeedItem";
import type { PetGameSkillPnl } from "./PetGameSkillPnl";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { HelpFrame } from "../../store/HelpFrame";

export class PetsBagOutView extends PetsBagView {
  declare _rePetNameBtn: TextButton;
  declare _revertPetBtn: TextButton;
  declare _feedItem: FeedItem;
  declare _releaseBtn: TextButton;
  declare _convertBtn: TextButton;
  declare _unFightBtn: TextButton;
  declare _petGameSkillPnl: PetGameSkillPnl;
  declare _bg2: Bitmap;
  declare _feedBtn: TextButton;
  declare _groomBtn: SimpleBitmapButton;

  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this._rePetNameBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.rePetName");
    this._rePetNameBtn.text = LanguageMgr.GetTranslation("ddt.pets.rePetName");
    this.addChild(this._rePetNameBtn);
    this._releaseBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.releaseName");
    this._releaseBtn.text = LanguageMgr.GetTranslation("ddt.pets.release");
    this.addChild(this._releaseBtn);
    this._convertBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.convert");
    this._convertBtn.text = LanguageMgr.GetTranslation("ddt.pets.convert");
    this._revertPetBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.revertPet");
    this._revertPetBtn.text = LanguageMgr.GetTranslation("ddt.pets.revert");
    this.addChild(this._revertPetBtn);
    this._feedItem = ComponentFactory.Instance.creat("petsBag.feedItem");
    this.addChild(this._feedItem);
    this._unFightBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.unFight");
    this.addChild(this._unFightBtn);
    this._unFightBtn.text = LanguageMgr.GetTranslation("ddt.pets.unfight");
    this._petGameSkillPnl = ComponentFactory.Instance.creat("petsBag.petGameSkillPnl");
    this.addChild(this._petGameSkillPnl);
    this._petSkillPnl = ComponentFactory.Instance.creat("petsBag.petSkillPnl", [false]);
    this.addChild(this._petSkillPnl);
    this._fightBtn.filters = null;
    this._fightBtn.mouseChildren = true;
    this._fightBtn.mouseEnabled = true;
    this._fightBtn.visible = false;
    this._unFightBtn.visible = false;
    this._feedBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.feed");
    this.addChild(this._feedBtn);
    this._feedBtn.text = LanguageMgr.GetTranslation("ddt.pets.feed");
    this._groomBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.groom");
    this.addChild(this._groomBtn);
    this.petFarmGuilde();
  }

  petFarmGuilde(): void {
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK2)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_PET_LABEL);
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.FEED_PET, 50, "farmTrainer.feedPetArrowPos", "asset.farmTrainer.feedPet", "farmTrainer.feedPetTipPos", this);
    }
    if (PetBagController.instance().petModel.petGuildeOptionOnOff.get(ArrowType.CHOOSE_PET_SKILL) > 0) {
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.CHOOSE_PET_SKILL, 30, "farmTrainer.petSkillConfigArrowPos", "asset.farmTrainer.petSkillConfig", "farmTrainer.petSkillConfigTipPos", this);
    }
  }

  initEvent(): void {
    super.initEvent();
    this._rePetNameBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rePetName"));
    this._releaseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__releasePet"));
    this._convertBtn.addEventListener(MouseEvent.CLICK, $m(this, "__convertPet"));
    this._revertPetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__revertPet"));
    this._unFightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__unFight"));
    this._fightBtn.addEventListener(MouseEvent.CLICK, $m(this, "__fight"));
    this._feedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__feedPet"));
    this._groomBtn.addEventListener(MouseEvent.CLICK, $m(this, "__groomPet"));
  }

  __onChange(param1: Event): void {
    super.__onChange(param1);
    this.switchFightUnFight(this._currentPet && !this._currentPet.IsEquip);
  }

  set infoPlayer(param1: PlayerInfo) {
    super.infoPlayer = param1;
    this.addInfoChangeEvent();
    if (PetBagController.instance().petModel.currentPetInfo && PetBagController.instance().petModel.currentPetInfo.IsEquip) {
      if (PetBagController.instance().petModel.currentPetInfo.Hunger / PetHappyBar.fullHappyValue < 0.5) {
        SocketManager.Instance.out.sendPetFightUnFight(PetBagController.instance().petModel.currentPetInfo.Place, false);
        PetSpriteController.Instance.dispatchEvent(new Event(Event.CLOSE));
      }
    }
  }

  updatePetBagView(): void {
    super.updatePetBagView();
    if (!this.hasPet) {
      this.mouseChildren = true;
      this.clearInfo();
      this._petGameSkillPnl.mouseChildren = false;
      this._fightBtn.visible = this.hasPet;
      this._unFightBtn.visible = this.hasPet;
    }
    else {
      this.switchFightUnFight(this._currentPet && !this._currentPet.IsEquip);
    }
    this.updateGameSkill();
    if (this._currentPet && this._currentPet.GP > 0 && !this._currentPet.IsEquip) {
      this._revertPetBtn.enable = true;
    }
    else {
      this._revertPetBtn.enable = false;
    }
  }

  updateGameSkill(): void {
    this._petGameSkillPnl.pet = PetBagController.instance().petModel.currentPetInfo;
  }

  addInfoChangeEvent(): void {
    this._infoPlayer.pets.addEventListener(DictionaryEvent.UPDATE, $m(this, "__updateInfoChange"));
    this._infoPlayer.pets.addEventListener(DictionaryEvent.ADD, $m(this, "__updateInfoChange"));
    this._infoPlayer.pets.addEventListener(DictionaryEvent.REMOVE, $m(this, "__updateInfoChange"));
  }

  removeInfoChangeEvent(): void {
    this._infoPlayer.pets.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__updateInfoChange"));
    this._infoPlayer.pets.removeEventListener(DictionaryEvent.ADD, $m(this, "__updateInfoChange"));
    this._infoPlayer.pets.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__updateInfoChange"));
  }

  __updateInfoChange(param1: DictionaryEvent): void {
    var _loc3_: PetInfo = null;
    var _loc2_: PetInfo = $as(param1.data, PetInfo);
    if (_loc2_) {
      switch (param1.type) {
        case DictionaryEvent.ADD:
          this._petMoveScroll.refreshPetInfo(_loc2_, 1);
          break;
        case DictionaryEvent.UPDATE:
          this._petMoveScroll.refreshPetInfo(_loc2_);
          _loc3_ = PetBagController.instance().petModel.currentPetInfo;
          if (_loc3_ && _loc3_.Place == _loc2_.Place) {
            PetBagController.instance().petModel.currentPetInfo = _loc2_;
          }
          break;
        case DictionaryEvent.REMOVE:
          this._petMoveScroll.refreshPetInfo(_loc2_, 2);
          if (this._infoPlayer.pets.length > 0) {
            PetBagController.instance().petModel.currentPetInfo = this.getFirstPet(this._infoPlayer);
          }
          else {
            PetBagController.instance().petModel.currentPetInfo = null;
          }
      }
    }
    this.updatePetBagView();
  }

  __rePetName(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: RePetNameFrame = ComponentFactory.Instance.creat("petsBag.rePetNameFrame");
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__AlertRePetNameResponse"));
    _loc2_.show();
  }

  __AlertRePetNameResponse(param1: FrameEvent): void {
    var _loc2_: RePetNameFrame = $as(param1.currentTarget, RePetNameFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__AlertRePetNameResponse"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this.checkMoney(false, RePetNameFrame.RENAME_NEED_MONEY)) {
          _loc2_.dispose();
          return;
        }
        if (PetBagController.instance().petModel.currentPetInfo && _loc2_.petName.length > 0) {
          SocketManager.Instance.out.sendPetRename(PetBagController.instance().petModel.currentPetInfo.Place, _loc2_.petName, false);
        }
        _loc2_.dispose();
        break;
    }
  }

  checkMoney(param1: boolean, param2: number): boolean {
    param2 |= 0;
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __revertPet(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PetBagController.instance().petModel.currentPetInfo) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("ddt.pets.revertPetAlertMsg", StringHelper.trim(PetBagController.instance().petModel.currentPetInfo.Name)), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertRevertPet"));
    }
  }

  __alertRevertPet(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("ddt.pets.revertPetCostMsg", PetconfigAnalyzer.PetCofnig.RecycleCost), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__revertPetCostConfirm"));
    }
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertRevertPet"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __revertPetCostConfirm(param1: FrameEvent): void {
    var _loc2_: number = 0;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (this.checkMoney(false, PetconfigAnalyzer.PetCofnig.RecycleCost)) {
          return;
        }
        _loc2_ = this._petMoveScroll.currentPage * 5 + this._petMoveScroll.selectedIndex;
        SocketManager.Instance.out.sendRevertPet(_loc2_, false);
        break;
    }
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__revertPetCostConfirm"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __convertPet(param1: MouseEvent): void {
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: PetInfo = PetBagController.instance().petModel.currentPetInfo;
    if (_loc2_) {
      if (_loc2_.StarLevel >= PetconfigAnalyzer.PetCofnig.NotRemoveStar) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.convertCannotTxt"));
      }
      else if (_loc2_.StarLevel >= PetconfigAnalyzer.PetCofnig.HighRemoveStar) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("ddt.farms.convertPet", _loc2_.StarLevel), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.enterEnable = false;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertReleasePet2"));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.convertCannotTxt2"));
      }
    }
  }

  __releasePet(param1: MouseEvent): void {
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: PetInfo = PetBagController.instance().petModel.currentPetInfo;
    if (_loc2_) {
      if (_loc2_.StarLevel >= PetconfigAnalyzer.PetCofnig.NotRemoveStar) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.releaseCannotTxt"));
      }
      else {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("ddt.farms.releasePet", StringHelper.trim(PetBagController.instance().petModel.currentPetInfo.Name)), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertReleasePet"));
      }
    }
  }

  __alertReleasePet(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.pets.length == 1 || PlayerManager.Instance.Self.currentPet == PetBagController.instance().petModel.currentPetInfo) {
          PetSpriteController.Instance.dispatchEvent(new Event(Event.CLOSE));
        }
        SocketManager.Instance.out.sendReleasePet(PetBagController.instance().petModel.currentPetInfo.Place);
    }
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertReleasePet"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __alertReleasePet2(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
    }
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertReleasePet2"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __alertReleasePet3(param1: FrameEvent): void {
    var _loc2_: boolean = false;
    var _loc3_: number = 0;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        _loc2_ = false;
        _loc3_ = PetconfigAnalyzer.PetCofnig.HighRemoveStarCost;
        if (PlayerManager.Instance.Self.Money >= _loc3_) {
          if (PlayerManager.Instance.Self.pets.length == 1 || PlayerManager.Instance.Self.currentPet == PetBagController.instance().petModel.currentPetInfo) {
            PetSpriteController.Instance.dispatchEvent(new Event(Event.CLOSE));
          }
          SocketManager.Instance.out.sendReleasePet(PetBagController.instance().petModel.currentPetInfo.Place, true, _loc2_);
          break;
        }
        LeavePageManager.showFillFrame();
        break;
    }
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertReleasePet3"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __unFight(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PetBagController.instance().petModel.currentPetInfo) {
      SocketManager.Instance.out.sendPetFightUnFight(PetBagController.instance().petModel.currentPetInfo.Place, false);
    }
    PetSpriteController.Instance.dispatchEvent(new Event(Event.CLOSE));
  }

  __fight(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PetBagController.instance().petModel.currentPetInfo) {
      SocketManager.Instance.out.sendPetFightUnFight(PetBagController.instance().petModel.currentPetInfo.Place);
      if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK2)) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.FIGHT_PET);
        PetBagController.instance().showPetFarmGuildArrow(ArrowType.FEED_PET, 50, "farmTrainer.feedPetArrowPos", "asset.farmTrainer.feedPet", "farmTrainer.feedPetTipPos", this);
      }
    }
    PetSpriteController.Instance.dispatchEvent(new Event(Event.OPEN));
  }

  switchFightUnFight(param1: boolean = true): void {
    this._fightBtn.visible = param1;
    this._unFightBtn.visible = !param1;
  }

  __feedPet(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PetBagController.instance().petModel.currentPetInfo) {
      if (!this._feedItem.itemInfo) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.feedNoFood"));
        return;
      }
      if (PetBagController.instance().petModel.currentPetInfo.Level == 60 || PetBagController.instance().petModel.currentPetInfo.Level == PlayerManager.Instance.Self.Grade) {
        if (PetBagController.instance().petModel.currentPetInfo.Hunger == PetconfigAnalyzer.PetCofnig.MaxHunger) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.pets.hungerFull"));
          return;
        }
      }
      SocketManager.Instance.out.sendPetFeed(this._feedItem.itemInfo.Place, this._feedItem.itemInfo.BagType, PetBagController.instance().petModel.currentPetInfo.Place);
      if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK2)) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.FEED_PET);
      }
    }
  }

  startShine(): void {
    if (!this.hasPet) {
      return;
    }
    this._feedItem.startShine();
  }

  stopShine(): void {
    this._feedItem.stopShine();
  }

  clearInfo(): void {
    SocketManager.Instance.out.sendClearStoreBag();
    this._feedItem.info = null;
  }

  __help(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("petsBag.HelpPrompt");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("petsBag.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("ddt.petsBag.readme");
    _loc3_.setButtonPos(158, 445);
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __groomPet(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PetsAdvancedManager.Instance.showPetsAdvancedFrame();
  }

  removeEvent(): void {
    super.removeEvent();
    this._rePetNameBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rePetName"));
    this._revertPetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__revertPet"));
    this._releaseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__releasePet"));
    this._convertBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__convertPet"));
    this._unFightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__unFight"));
    this._fightBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__fight"));
    this.removeInfoChangeEvent();
    if (this._feedBtn) {
      this._feedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__feedPet"));
    }
    this._groomBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__groomPet"));
  }

  getUnLockItemIndex(): number {
    if (this._petGameSkillPnl) {
      return this._petGameSkillPnl.UnLockItemIndex;
    }
    return -1;
  }

  dispose(): void {
    this.clearInfo();
    this.removeEvent();
    this.removeInfoChangeEvent();
    PetBagController.instance().petModel.currentPetInfo = null;
    super.dispose();
    if (this._petGameSkillPnl) {
      ObjectUtils.disposeObject(this._petGameSkillPnl);
      this._petGameSkillPnl = null;
    }
    if (this._unFightBtn) {
      ObjectUtils.disposeObject(this._unFightBtn);
      this._unFightBtn = null;
    }
    if (this._releaseBtn) {
      ObjectUtils.disposeObject(this._releaseBtn);
      this._releaseBtn = null;
    }
    if (this._feedItem) {
      ObjectUtils.disposeObject(this._feedItem);
      this._feedItem = null;
    }
    if (this._rePetNameBtn) {
      ObjectUtils.disposeObject(this._rePetNameBtn);
      this._rePetNameBtn = null;
    }
    if (this._revertPetBtn) {
      ObjectUtils.disposeObject(this._revertPetBtn);
      this._revertPetBtn = null;
    }
    if (this._feedBtn) {
      ObjectUtils.disposeObject(this._feedBtn);
      this._feedBtn = null;
    }
    if (this._convertBtn) {
      ObjectUtils.disposeObject(this._convertBtn);
      this._convertBtn = null;
    }
    ObjectUtils.disposeObject(this._groomBtn);
    this._groomBtn = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(PetsBagOutView, "petsBag.view.PetsBagOutView", {
  fields(this: PetsBagOutView) {
    this._rePetNameBtn ??= null;
    this._revertPetBtn ??= null;
    this._feedItem ??= null;
    this._releaseBtn ??= null;
    this._convertBtn ??= null;
    this._unFightBtn ??= null;
    this._petGameSkillPnl ??= null;
    this._bg2 ??= null;
    this._feedBtn ??= null;
    this._groomBtn ??= null;
  },
  describe: "a:infoPlayer:ddt.data.player::PlayerInfo:writeonly",
});
