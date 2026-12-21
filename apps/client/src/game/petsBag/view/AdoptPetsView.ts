// Gerado de `petsBag/view/AdoptPetsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { AdoptItem } from "./item/AdoptItem";
import { Timer } from "@ddt/flash/utils/Timer";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { FarmComposeHouseController } from "../../farm/control/FarmComposeHouseController";
import { PetBagController } from "../controller/PetBagController";
import { PetFarmGuildeTaskType } from "../data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PetItemEvent } from "../event/PetItemEvent";
import { PetInfo } from "../../pet/date/PetInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { BagInfo } from "../../ddt/data/BagInfo";
import { BagEvent } from "../../ddt/events/BagEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PetSkill } from "../../pet/date/PetSkill";
import { AdoptItemInfo } from "../data/AdoptItemInfo";
import { PetInfoManager } from "../../ddt/manager/PetInfoManager";
import { TweenMax } from "../../com/greensock/TweenMax";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { StripTip } from "../../ddt/command/StripTip";
import type { NewPetViewFrame } from "../../farm/viewx/newPet/NewPetViewFrame";
import type { RefreshPetAlertFrame } from "./RefreshPetAlertFrame";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class AdoptPetsView extends Frame {
  declare _adoptBtn: SimpleBitmapButton;
  declare _adoptItemBtn: SimpleBitmapButton;
  declare _refreshBtn: TextButton;
  declare _listView: SimpleTileList;
  declare _petsImgVec: AdoptItem[];
  declare currentPet: AdoptItem;
  declare _refreshTimerTxt: FilterFrameText;
  declare _titleBg: DisplayObject;
  declare _bg2: DisplayObject;
  declare _refreshTimer: Timer;
  declare _refreshVolumeImg: Bitmap;
  declare _refreshVolumeTxt: FilterFrameText;
  declare _refreshVolumeTxtBG: ScaleBitmapImage;
  declare _refreshVolumeTip: StripTip;
  declare _newPetView: NewPetViewFrame;
  declare _petCreditTxt: Bitmap;
  declare _petCreditNum: FilterFrameText;
  declare _refreshPetPnl: RefreshPetAlertFrame;
  declare _isband: boolean;
  declare _money: number;
  declare _outFun: Function;

  constructor() {
    super();
    this._petsImgVec = [];
    this.initView();
    this.initEvent();
    this.escEnable = true;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    SocketManager.Instance.out.sendRefreshPet();
    this.updateTimer(FarmComposeHouseController.instance().getNextUpdatePetTimes());
    this.updateRefreshVolume();
    this.__updatePetScore();
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_ADOPT_PET);
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.SELECT_PET, -150, "farmTrainer.selectPetArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.selectPetTipPos", this);
    }
  }

  initView(): void {
    this._bg2 = ComponentFactory.Instance.creat("farm.adoptPetsView.bg2");
    this.addToContent(this._bg2);
    this._titleBg = ComponentFactory.Instance.creat("assets.farm.adoptPets");
    this.addChild(this._titleBg);
    this._adoptBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.adopt");
    this.addToContent(this._adoptBtn);
    this._adoptItemBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.adoptItem");
    this._adoptItemBtn.visible = false;
    this.addToContent(this._adoptItemBtn);
    this._refreshBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.button.refresh");
    this.addToContent(this._refreshBtn);
    this._refreshTimerTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.adoptRefreshTimer");
    this.addToContent(this._refreshTimerTxt);
    this._refreshVolumeTxtBG = ComponentFactory.Instance.creatComponentByStylename("farmHouse.adoptRefreshVolumeTxtBG");
    this.addToContent(this._refreshVolumeTxtBG);
    this._listView = ComponentFactory.Instance.creatCustomObject("farm.simpleTileList.petAdop", [4]);
    this.addToContent(this._listView);
    this._refreshVolumeImg = ComponentFactory.Instance.creatBitmap("assets.farm.petRefreshVolumeImg");
    this.addToContent(this._refreshVolumeImg);
    this._refreshVolumeTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.adoptRefreshVolumeTxt");
    this.addToContent(this._refreshVolumeTxt);
    if (ServerConfigManager.instance.petScoreEnable) {
      this._petCreditTxt = ComponentFactory.Instance.creat("assets.farmShop.petCreditTxt");
      this._petCreditNum = ComponentFactory.Instance.creatComponentByStylename("farm.text.petCreditNum");
      this.addToContent(this._petCreditTxt);
      this.addToContent(this._petCreditNum);
    }
    this._refreshVolumeTip = ComponentFactory.Instance.creat("farm.refreshVolumeStripTip");
    this.addToContent(this._refreshVolumeTip);
    this._refreshVolumeTip.setView(this._refreshVolumeImg);
    this._refreshVolumeTip.tipData = LanguageMgr.GetTranslation("ddt.farms.petRefreshVolume");
    this._refreshVolumeTip.width = this._refreshVolumeImg.width;
    this._refreshVolumeTip.height = this._refreshVolumeImg.height;
    this._refreshTimer = new Timer(60 * 1000);
    this._refreshTimer.start();
    this.updateAdoptBtnStatus();
    this.refreshPetBtn(null);
  }

  update(param1: any[], param2: any[]): void {
    var _loc3_: AdoptItem = null;
    var _loc4_: PetTemplateInfo = null;
    if (param1 && param1.length >= 1) {
      this.removeItem();
      for (_loc4_ of $each(param1)) {
        _loc3_ = ComponentFactory.Instance.creat("farm.petAdoptItem", [_loc4_]);
        this._petsImgVec.push(_loc3_);
      }
    }
    this.updateItems(param2);
    this.currentPet = null;
    this.addItem();
    this.updateAdoptBtnStatus();
  }

  updateRefreshVolume(): void {
    this._refreshVolumeTxt.text = FarmComposeHouseController.instance().refreshVolume();
  }

  __updatePetScore(param1: CrazyTankSocketEvent = null): void {
    if (this._petCreditNum) {
      this._petCreditNum.text = PlayerManager.Instance.Self.petScore.toString();
    }
  }

  updateTimer(param1: string): void {
    this._refreshTimerTxt.text = param1;
  }

  addItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._petsImgVec.length) {
      this._petsImgVec[_loc1_].addEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__petItemClick"));
      this._listView.addChild(this._petsImgVec[_loc1_]);
      _loc1_++;
    }
  }

  updateAdoptBtnStatus(): void {
    this._adoptItemBtn.enable = this._adoptBtn.enable = this._petsImgVec.length > 0 && this.currentPet ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    if (this.currentPet) {
      this._adoptItemBtn.visible = this.currentPet.isGoodItem;
      this._adoptBtn.visible = !this.currentPet.isGoodItem;
    }
    this._refreshBtn.enable = true;
  }

  removeItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._petsImgVec.length) {
      this._petsImgVec[_loc1_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__petItemClick"));
      this._petsImgVec[_loc1_].dispose();
      this._petsImgVec[_loc1_] = null;
      _loc1_++;
    }
    this._petsImgVec.splice(0, this._petsImgVec.length);
  }

  removeItemByPetInfo(param1: PetInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._petsImgVec.length) {
      if (this._petsImgVec[_loc2_].info) {
        if (this._petsImgVec[_loc2_].info.TemplateID == param1.TemplateID && this._petsImgVec[_loc2_].info.Place == param1.Place) {
          this._petsImgVec[_loc2_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__petItemClick"));
          this._petsImgVec[_loc2_].dispose();
          this._petsImgVec[_loc2_] = null;
          this._petsImgVec.splice(_loc2_, 1);
          PetBagController.instance().petModel.adoptPets.remove(param1.Place);
          break;
        }
      }
      _loc2_++;
    }
  }

  removeItemByPlace(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._petsImgVec.length) {
      if (this._petsImgVec[_loc2_].itemInfo && param1 == this._petsImgVec[_loc2_].place) {
        this._petsImgVec[_loc2_].removeEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__petItemClick"));
        this._petsImgVec[_loc2_].dispose();
        this._petsImgVec[_loc2_] = null;
        this._petsImgVec.splice(_loc2_, 1);
        PetBagController.instance().petModel.adoptItems.remove(param1);
        break;
      }
      _loc2_++;
    }
  }

  __petItemClick(param1: PetItemEvent): void {
    SoundManager.instance.play("008");
    this.currentPet = $as(param1.data, AdoptItem);
    if (this.currentPet) {
      this.setSelectUnSelect(this.currentPet);
    }
    this.updateAdoptBtnStatus();
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.SELECT_PET);
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.ADOPT_PET, -150, "farmTrainer.adoptPetArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.adoptPetTipPos", this);
    }
  }

  setSelectUnSelect(param1: AdoptItem, param2: boolean = false): void {
    var _loc3_: number = 0;
    while (_loc3_ < this._petsImgVec.length) {
      if (this._petsImgVec[_loc3_] && this._petsImgVec[_loc3_] != param1) {
        this._petsImgVec[_loc3_].isSelect = param2;
      }
      _loc3_++;
    }
  }

  initEvent(): void {
    this._adoptBtn.addEventListener(MouseEvent.CLICK, $m(this, "__adoptPet"));
    this._adoptItemBtn.addEventListener(MouseEvent.CLICK, $m(this, "__adoptPet"));
    this._refreshBtn.addEventListener(MouseEvent.CLICK, $m(this, "__refreshPet"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.REFRESH_PET, $m(this, "__updateRefreshPet"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._refreshTimer.addEventListener(TimerEvent.TIMER, $m(this, "__refreshUpdatePet"));
    PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).addEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.UPDATE_PRIVATE_INFO, $m(this, "__updatePetScore"));
  }

  refreshPetBtn(param1: Event): void {
    PositionUtils.setPos(this._adoptBtn, "assets.farm.adoptBtnPos2");
    this._refreshBtn.text = LanguageMgr.GetTranslation("ddt.farms.refresh");
    PositionUtils.setPos(this._refreshBtn, "assets.farm.petRefreshPos");
  }

  __bagUpdate(param1: Event): void {
    this.updateRefreshVolume();
  }

  __refreshUpdatePet(param1: TimerEvent): void {
    this.updateTimer(FarmComposeHouseController.instance().getNextUpdatePetTimes());
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  __updateRefreshPet(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: PetInfo = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: PetSkill = null;
    var _loc11_: number = 0;
    var _loc14_: AdoptItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    PetBagController.instance().petModel.adoptPets.clear();
    var _loc12_: number = 0;
    while (_loc12_ < _loc4_) {
      if (_loc3_) {
        _loc5_ = _loc2_.readInt();
        _loc6_ = _loc2_.readInt();
        _loc7_ = new PetInfo();
        _loc7_.TemplateID = _loc6_;
        PetInfoManager.fillPetInfo(_loc7_);
        _loc7_.Name = _loc2_.readUTF();
        _loc7_.Attack = _loc2_.readInt();
        _loc7_.Defence = _loc2_.readInt();
        _loc7_.Luck = _loc2_.readInt();
        _loc7_.Agility = _loc2_.readInt();
        _loc7_.Blood = _loc2_.readInt();
        _loc7_.Damage = _loc2_.readInt();
        _loc7_.Guard = _loc2_.readInt();
        _loc7_.AttackGrow = _loc2_.readInt();
        _loc7_.DefenceGrow = _loc2_.readInt();
        _loc7_.LuckGrow = _loc2_.readInt();
        _loc7_.AgilityGrow = _loc2_.readInt();
        _loc7_.BloodGrow = _loc2_.readInt();
        _loc7_.DamageGrow = _loc2_.readInt();
        _loc7_.GuardGrow = _loc2_.readInt();
        _loc7_.Level = _loc2_.readInt();
        _loc7_.GP = _loc2_.readInt();
        _loc7_.MaxGP = _loc2_.readInt();
        _loc7_.Hunger = _loc2_.readInt();
        _loc7_.MP = _loc2_.readInt();
        _loc8_ = _loc2_.readInt();
        _loc9_ = 0;
        while (_loc9_ < _loc8_) {
          _loc11_ = _loc2_.readInt();
          _loc10_ = new PetSkill(_loc11_);
          _loc7_.addSkill(_loc10_);
          _loc2_.readInt();
          _loc9_++;
        }
        _loc7_.MaxActiveSkillCount = _loc2_.readInt();
        _loc7_.MaxStaticSkillCount = _loc2_.readInt();
        _loc7_.MaxSkillCount = _loc2_.readInt();
        _loc7_.Place = _loc5_;
        if (_loc7_.Place != -1) {
          PetBagController.instance().petModel.adoptPets.add(_loc7_.Place, _loc7_);
        }
        else {
          PetBagController.instance().newPetInfo = _loc7_;
        }
      }
      else {
        _loc5_ = _loc2_.readInt();
        _loc6_ = _loc2_.readInt();
        _loc7_ = new PetInfo();
        _loc7_.TemplateID = _loc6_;
        PetInfoManager.fillPetInfo(_loc7_);
        _loc7_.Name = _loc2_.readUTF();
        _loc7_.Attack = _loc2_.readInt();
        _loc7_.Defence = _loc2_.readInt();
        _loc7_.Luck = _loc2_.readInt();
        _loc7_.Agility = _loc2_.readInt();
        _loc7_.Blood = _loc2_.readInt();
        _loc7_.Damage = _loc2_.readInt();
        _loc7_.Guard = _loc2_.readInt();
        _loc7_.AttackGrow = _loc2_.readInt();
        _loc7_.DefenceGrow = _loc2_.readInt();
        _loc7_.LuckGrow = _loc2_.readInt();
        _loc7_.AgilityGrow = _loc2_.readInt();
        _loc7_.BloodGrow = _loc2_.readInt();
        _loc7_.DamageGrow = _loc2_.readInt();
        _loc7_.GuardGrow = _loc2_.readInt();
        _loc7_.Level = _loc2_.readInt();
        _loc7_.GP = _loc2_.readInt();
        _loc7_.MaxGP = _loc2_.readInt();
        _loc7_.Hunger = _loc2_.readInt();
        _loc7_.MP = _loc2_.readInt();
        _loc8_ = _loc2_.readInt();
        _loc9_ = 0;
        while (_loc9_ < _loc8_) {
          _loc11_ = _loc2_.readInt();
          _loc10_ = new PetSkill(_loc11_);
          _loc7_.addSkill(_loc10_);
          _loc2_.readInt();
          _loc9_++;
        }
        _loc7_.MaxActiveSkillCount = _loc2_.readInt();
        _loc7_.MaxStaticSkillCount = _loc2_.readInt();
        _loc7_.MaxSkillCount = _loc2_.readInt();
        _loc7_.Place = _loc5_;
        if (_loc7_.Place != -1) {
          PetBagController.instance().petModel.adoptPets.add(_loc7_.Place, _loc7_);
        }
        else {
          PetBagController.instance().newPetInfo = _loc7_;
        }
      }
      _loc12_++;
    }
    PetBagController.instance().petModel.adoptItems.clear();
    _loc4_ = _loc2_.readInt();
    var _loc13_: number = 0;
    while (_loc13_ < _loc4_) {
      _loc14_ = new AdoptItemInfo();
      _loc14_.place = _loc2_.readInt();
      _loc14_.itemTemplateId = _loc2_.readInt();
      _loc14_.itemAmount = _loc2_.readInt();
      PetBagController.instance().petModel.adoptItems.add(_loc14_.place, _loc14_);
      _loc13_++;
    }
    this.update(PetBagController.instance().petModel.adoptPets.list, PetBagController.instance().petModel.adoptItems.list);
    if (!this._newPetView) {
      this._newPetView = ComponentFactory.Instance.creatComponentByStylename("farm.newPetViewFrame");
      this._newPetView.petInfo = PetBagController.instance().newPetInfo;
      this._newPetView.addEventListener("newPetFrameClose", $m(this, "__onNewPetFrameClose"));
      this.addChild(this._newPetView);
      this.setChildIndex(this._newPetView, 0);
    }
  }

  __onNewPetFrameClose(param1: Event): void {
    this._newPetView.removeEventListener("newPetFrameClose", $m(this, "__onNewPetFrameClose"));
    TweenMax.to(this, 0.2, { "x": 255 });
  }

  updateItems(param1: any[]): void {
    var _loc2_: AdoptItem = null;
    var _loc3_: AdoptItemInfo = null;
    if (!param1 || param1.length < 1) {
      return;
    }
    for (_loc3_ of $each(param1)) {
      _loc2_ = ComponentFactory.Instance.creat("farm.petAdoptItem", [null]);
      _loc2_.itemAmount = _loc3_.itemAmount;
      _loc2_.place = _loc3_.place;
      _loc2_.itemTemplateId = _loc3_.itemTemplateId;
      this._petsImgVec.push(_loc2_);
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._adoptBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__adoptPet"));
    this._adoptItemBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__adoptPet"));
    this._refreshBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__refreshPet"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.REFRESH_PET, $m(this, "__updateRefreshPet"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.UPDATE_PRIVATE_INFO, $m(this, "__updatePetScore"));
    if (this._refreshTimer) {
      this._refreshTimer.stop();
      this._refreshTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__refreshUpdatePet"));
      this._refreshTimer = null;
    }
    PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).removeEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  __adoptPet(param1: MouseEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.currentPet.isGoodItem) {
      _loc2_ = LanguageMgr.GetTranslation("ddt.farms.adoptItemAlertTitle");
    }
    else {
      _loc2_ = LanguageMgr.GetTranslation("ddt.farms.adoptPetsAlertTitle");
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(_loc2_, " ", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "farmSimpleAlertTwo", 60, false);
    _loc3_.titleOuterRectPosString = "107,12,5";
    _loc3_.info.customPos = PositionUtils.creatPoint("farmSimpleAlertButtonPos");
    _loc3_.info.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
    var _loc4_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("farmSimpleAlert.textStyle");
    if (this.currentPet.isGoodItem) {
      _loc4_.text = LanguageMgr.GetTranslation("ddt.farms.adoptItemsAlertContonet");
    }
    else {
      _loc4_.text = LanguageMgr.GetTranslation("ddt.farms.adoptPetsAlertContonet");
    }
    _loc3_.addToContent(_loc4_);
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAdoptResponse"));
  }

  __refreshPet(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = int(LanguageMgr.GetTranslation("ddt.pet.refreshNeed"));
    var _loc3_: number = PlayerManager.Instance.Self.Money;
    this.refeshPet();
  }

  __poorManResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  refeshPet(): void {
    var _loc1_: BaseAlerFrame = null;
    if (FarmComposeHouseController.instance().isFourStarPet(PetBagController.instance().petModel.adoptPets.list)) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("ddt.farms.refreshPetsAlertTitle"), LanguageMgr.GetTranslation("ddt.farms.refreshPetsAlertContonetI"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "farmSimpleAlert", 60, false);
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__RefreshResponseI"));
      _loc1_.titleOuterRectPosString = "206,10,5";
      return;
    }
    this.refreshPetAlert();
  }

  refreshPetAlert(): void {
    if (int(FarmComposeHouseController.instance().refreshVolume()) > 0) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      this._refreshBtn.enable = false;
      SocketManager.Instance.out.sendRefreshPet(true);
      return;
    }
    if (SharedManager.Instance.isRefreshPet) {
      if (this.checkMoney(SharedManager.Instance.isRefreshBand, PetconfigAnalyzer.PetCofnig.AdoptRefereshCost)) {
        SharedManager.Instance.isRefreshPet = false;
        this._refreshPetPnl = ComponentFactory.Instance.creatComponentByStylename("farm.refreshPetAlertFrame.confirmRefresh");
        LayerManager.Instance.addToLayer(this._refreshPetPnl, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        this._refreshPetPnl.addEventListener(FrameEvent.RESPONSE, $m(this, "__onRefreshResponse"));
        return;
      }
      SocketManager.Instance.out.sendRefreshPet(true, SharedManager.Instance.isRefreshBand);
      return;
    }
    this._refreshPetPnl = ComponentFactory.Instance.creatComponentByStylename("farm.refreshPetAlertFrame.confirmRefresh");
    LayerManager.Instance.addToLayer(this._refreshPetPnl, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._refreshPetPnl.addEventListener(FrameEvent.RESPONSE, $m(this, "__onRefreshResponse"));
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    this._outFun = param3;
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __RefreshResponseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__RefreshResponseI"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.refreshPetAlert();
    }
  }

  __onAdoptResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAdoptResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (this.currentPet && $as(this.currentPet.info, PetInfo)) {
        SocketManager.Instance.out.sendAdoptPet(($as(this.currentPet.info, PetInfo)).Place);
        this.removeItemByPetInfo(this.currentPet.info);
        this.currentPet = null;
        if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK1)) {
          PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.ADOPT_PET);
        }
      }
      else if (this.currentPet && this.currentPet.itemInfo) {
        SocketManager.Instance.out.sendAdoptPet(this.currentPet.place);
        this.removeItemByPlace(this.currentPet.place);
        this.currentPet = null;
      }
    }
    this.updateAdoptBtnStatus();
  }

  __onRefreshResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      if (this.checkMoney(false, PetconfigAnalyzer.PetCofnig.AdoptRefereshCost)) {
        return;
      }
      SocketManager.Instance.out.sendRefreshPet(true, false);
    }
    this._refreshPetPnl.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onRefreshResponse"));
    this._refreshPetPnl.dispose();
  }

  dispose(): void {
    this.removeEvent();
    this.removeItem();
    if (this._titleBg) {
      ObjectUtils.disposeObject(this._titleBg);
      this._titleBg = null;
    }
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
      this._bg2 = null;
    }
    if (this._refreshTimerTxt) {
      ObjectUtils.disposeObject(this._refreshTimerTxt);
      this._refreshTimerTxt = null;
    }
    if (this.currentPet) {
      ObjectUtils.disposeObject(this.currentPet);
      this.currentPet = null;
    }
    if (this._listView) {
      ObjectUtils.disposeObject(this._listView);
      this._listView = null;
    }
    if (this._refreshBtn) {
      ObjectUtils.disposeObject(this._refreshBtn);
      this._refreshBtn = null;
    }
    if (this._adoptBtn) {
      ObjectUtils.disposeObject(this._adoptBtn);
      this._adoptBtn = null;
    }
    if (this._adoptItemBtn) {
      ObjectUtils.disposeObject(this._adoptItemBtn);
      this._adoptItemBtn = null;
    }
    if (this._refreshVolumeImg) {
      ObjectUtils.disposeObject(this._refreshVolumeImg);
      this._refreshVolumeImg = null;
    }
    if (this._refreshVolumeTxt) {
      ObjectUtils.disposeObject(this._refreshVolumeTxt);
      this._refreshVolumeTxt = null;
    }
    if (this._petCreditTxt) {
      ObjectUtils.disposeObject(this._petCreditTxt);
      this._petCreditTxt = null;
    }
    if (this._petCreditNum) {
      ObjectUtils.disposeObject(this._petCreditNum);
      this._petCreditNum = null;
    }
    if (this._refreshVolumeTxtBG) {
      ObjectUtils.disposeObject(this._refreshVolumeTxtBG);
      this._refreshVolumeTxtBG = null;
    }
    if (this._refreshVolumeTip) {
      ObjectUtils.disposeObject(this._refreshVolumeTip);
      this._refreshVolumeTip = null;
    }
    if (this._newPetView) {
      ObjectUtils.disposeObject(this._newPetView);
    }
    this._newPetView = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AdoptPetsView, "petsBag.view.AdoptPetsView", {
  fields(this: AdoptPetsView) {
    this._adoptBtn ??= null;
    this._adoptItemBtn ??= null;
    this._refreshBtn ??= null;
    this._listView ??= null;
    this._petsImgVec ??= null;
    this.currentPet ??= null;
    this._refreshTimerTxt ??= null;
    this._titleBg ??= null;
    this._bg2 ??= null;
    this._refreshTimer ??= null;
    this._refreshVolumeImg ??= null;
    this._refreshVolumeTxt ??= null;
    this._refreshVolumeTxtBG ??= null;
    this._refreshVolumeTip ??= null;
    this._newPetView ??= null;
    this._petCreditTxt ??= null;
    this._petCreditNum ??= null;
    this._refreshPetPnl ??= null;
    this._isband ??= false;
    this._money ??= 0;
    this._outFun ??= null;
  },
  describe: "v:currentPet:petsBag.view.item::AdoptItem",
});
