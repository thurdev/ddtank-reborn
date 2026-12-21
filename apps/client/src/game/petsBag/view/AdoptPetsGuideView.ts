// Gerado de `petsBag/view/AdoptPetsGuideView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { AdoptItem } from "./item/AdoptItem";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PetItemEvent } from "../event/PetItemEvent";
import { PetInfo } from "../../pet/date/PetInfo";
import { PetBagController } from "../controller/PetBagController";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PetSkill } from "../../pet/date/PetSkill";
import { PetInfoManager } from "../../ddt/manager/PetInfoManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PetSpriteController } from "../../pet/sprite/PetSpriteController";
import { Event } from "@ddt/flash/events/Event";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { RefreshPetAlertFrame } from "./RefreshPetAlertFrame";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class AdoptPetsGuideView extends Frame {
  declare _adoptBtn: SimpleBitmapButton;
  declare _listView: SimpleTileList;
  declare _petsImgVec: AdoptItem[];
  declare currentPet: AdoptItem;
  declare _refreshTimerTxt: FilterFrameText;
  declare _titleBg: DisplayObject;
  declare _bg2: DisplayObject;
  declare _refreshVolumeImg: Bitmap;
  declare _refreshVolumeTxt: FilterFrameText;
  declare _desBg: ScaleBitmapImage;
  declare _descList: any[];
  declare _money: number;
  declare _outFun: Function;
  declare _refreshPetPnl: RefreshPetAlertFrame;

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
  }

  initView(): void {
    this._bg2 = ComponentFactory.Instance.creat("farm.adoptPetsView.bg2");
    this.addToContent(this._bg2);
    this._titleBg = ComponentFactory.Instance.creat("assets.farm.adoptPets");
    this.addChild(this._titleBg);
    this._desBg = ComponentFactory.Instance.creatComponentByStylename("farm.adoptPetsView.descBg2");
    this.addToContent(this._desBg);
    this._adoptBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.guide.button.adopt");
    this.addToContent(this._adoptBtn);
    this._refreshTimerTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.adoptdescTitle");
    this._refreshTimerTxt.text = LanguageMgr.GetTranslation("ddt.farms.desc");
    this.addToContent(this._refreshTimerTxt);
    this._listView = ComponentFactory.Instance.creatCustomObject("farm.simpleTileList.petAdop", [4]);
    this.addToContent(this._listView);
    this._refreshVolumeImg = ComponentFactory.Instance.creatBitmap("assets.farm.petRecommendImg");
    this.addToContent(this._refreshVolumeImg);
    this._refreshVolumeTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.adoptdesctxt");
    this.addToContent(this._refreshVolumeTxt);
    this.updateAdoptBtnStatus();
  }

  update(param1: any[]): void {
    var _loc2_: AdoptItem = null;
    var _loc3_: PetTemplateInfo = null;
    if (!param1 || param1.length < 1) {
      return;
    }
    this.removeItem();
    for (_loc3_ of $each(param1)) {
      _loc2_ = ComponentFactory.Instance.creat("farm.petAdoptItem", [_loc3_]);
      this._petsImgVec.push(_loc2_);
    }
    this.currentPet = null;
    this.addItem();
    this.updateAdoptBtnStatus();
  }

  updateTimer(param1: string): void {
  }

  addItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._petsImgVec.length) {
      if (_loc1_ > 3) {
        return;
      }
      this._petsImgVec[_loc1_].addEventListener(PetItemEvent.ITEM_CLICK, $m(this, "__petItemClick"));
      this._listView.addChild(this._petsImgVec[_loc1_]);
      _loc1_++;
    }
  }

  updateAdoptBtnStatus(): void {
    this._adoptBtn.enable = this._petsImgVec.length > 0 && this.currentPet ? Boolean(Boolean(true)) : Boolean(Boolean(false));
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

  __petItemClick(param1: PetItemEvent): void {
    var _loc2_: number = 0;
    SoundManager.instance.play("008");
    this.currentPet = $as(param1.data, AdoptItem);
    if (this.currentPet) {
      this.setSelectUnSelect(this.currentPet);
      _loc2_ = this._petsImgVec.indexOf(this.currentPet);
      if (_loc2_ > 0 && _loc2_ < 4) {
        this._refreshVolumeTxt.text = "   " + this._descList[_loc2_];
      }
      else {
        this._refreshVolumeTxt.text = this.currentPet.info.Description;
      }
    }
    this.updateAdoptBtnStatus();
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
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.REFRESH_PET, $m(this, "__updateRefreshPet"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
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
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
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
      }
      _loc12_++;
    }
    this.update(PetBagController.instance().petModel.adoptPets.list);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._adoptBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__adoptPet"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.REFRESH_PET, $m(this, "__updateRefreshPet"));
  }

  __adoptPet(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("ddt.farms.adoptPetsAlertTitle"), " ", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    _loc2_.info.customPos = PositionUtils.creatPoint("farmSimpleAlertButtonPos");
    _loc2_.titleOuterRectPosString = "126,13,5";
    _loc2_.info.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
    _loc2_.info.buttonGape = 90;
    var _loc3_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("farmSimpleAlert.textStyle");
    _loc3_.text = LanguageMgr.GetTranslation("ddt.farms.adoptPetsAlertContonet");
    _loc2_.addToContent(_loc3_);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAdoptResponse"));
  }

  __refreshPet(param1: MouseEvent): void {
    var _loc4_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: number = int(LanguageMgr.GetTranslation("ddt.pet.refreshNeed"));
    var _loc3_: number = PlayerManager.Instance.Self.Money;
    if (PlayerManager.Instance.Self.Money < _loc2_ && int(this._refreshVolumeTxt.text) <= 0) {
      _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc4_.moveEnable = false;
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
      return;
    }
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
    this.refreshPetAlert();
  }

  refreshPetAlert(): void {
    if (SharedManager.Instance.isRefreshPet) {
      SocketManager.Instance.out.sendRefreshPet(true, false);
      return;
    }
    this._refreshPetPnl = ComponentFactory.Instance.creatComponentByStylename("farm.refreshPetAlertFrame.confirmRefresh");
    LayerManager.Instance.addToLayer(this._refreshPetPnl, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._refreshPetPnl.addEventListener(FrameEvent.RESPONSE, $m(this, "__onRefreshResponse"));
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
        PetSpriteController.Instance.dispatchEvent(new Event(Event.OPEN));
      }
      this.dispose();
    }
    if (this._adoptBtn) {
      this.updateAdoptBtnStatus();
    }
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
    if (this._adoptBtn) {
      ObjectUtils.disposeObject(this._adoptBtn);
      this._adoptBtn = null;
    }
    if (this._refreshVolumeImg) {
      ObjectUtils.disposeObject(this._refreshVolumeImg);
      this._refreshVolumeImg = null;
    }
    if (this._refreshVolumeTxt) {
      ObjectUtils.disposeObject(this._refreshVolumeTxt);
      this._refreshVolumeTxt = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AdoptPetsGuideView, "petsBag.view.AdoptPetsGuideView", {
  fields(this: AdoptPetsGuideView) {
    this._adoptBtn ??= null;
    this._listView ??= null;
    this._petsImgVec ??= null;
    this.currentPet ??= null;
    this._refreshTimerTxt ??= null;
    this._titleBg ??= null;
    this._bg2 ??= null;
    this._refreshVolumeImg ??= null;
    this._refreshVolumeTxt ??= null;
    this._desBg ??= null;
    this._descList ??= null;
    this._money ??= 0;
    this._outFun ??= null;
    this._refreshPetPnl ??= null;
    this._descList = new Array(LanguageMgr.GetTranslation("ddt.farm.petguide1"), LanguageMgr.GetTranslation("ddt.farm.petguide2"), LanguageMgr.GetTranslation("ddt.farm.petguide3"), LanguageMgr.GetTranslation("ddt.farm.petguide4"));
  },
  describe: "v:currentPet:petsBag.view.item::AdoptItem",
});
