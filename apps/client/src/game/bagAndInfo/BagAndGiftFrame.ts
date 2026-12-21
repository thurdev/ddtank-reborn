// Gerado de `bagAndInfo/BagAndGiftFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../com/pickgliss/ui/controls/SelectedButtonGroup";
import { SelectedButton } from "../com/pickgliss/ui/controls/SelectedButton";
import { OneLineTip } from "../ddt/view/tips/OneLineTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AvatarCollectionMainView } from "../AvatarCollection/view/AvatarCollectionMainView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PetBagController } from "../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../trainer/data/ArrowType";
import { PathManager } from "../ddt/manager/PathManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { GiftController } from "../giftSystem/GiftController";
import { AlphaShinerAnimation } from "../com/pickgliss/effect/AlphaShinerAnimation";
import { EffectColorType } from "../com/pickgliss/effect/EffectColorType";
import { EffectManager } from "../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../com/pickgliss/effect/EffectTypes";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { SharedManager } from "../ddt/manager/SharedManager";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { PetInfo } from "../pet/date/PetInfo";
import { PetInfoManager } from "../ddt/manager/PetInfoManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { PlayerInfoViewControl } from "./info/PlayerInfoViewControl";
import { Point } from "@ddt/flash/geom/Point";
import { TotemManager } from "../totem/TotemManager";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { setTimeout } from "@ddt/flash/utils/functions";
import { Step } from "../trainer/data/Step";
import { AvatarCollectionManager } from "../AvatarCollection/AvatarCollectionManager";
import { BagAndInfoManager } from "./BagAndInfoManager";
import type { BagAndInfoFrame } from "./BagAndInfoFrame";
import type { GiftView } from "../giftSystem/view/GiftView";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { IEffect } from "../com/pickgliss/effect/IEffect";
import type { TotemMainView } from "../totem/view/TotemMainView";
import type { AddPetItem } from "../petsBag/view/item/AddPetItem";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class BagAndGiftFrame extends Frame {
  declare _infoFrame: BagAndInfoFrame;
  declare _giftView: GiftView;
  declare _BG: Scale9CornerImage;
  declare _btnGroup: SelectedButtonGroup;
  declare _infoBtn: SelectedButton;
  declare _texpBtn: SelectedButton;
  declare _texpBtnTip: OneLineTip;
  declare _texpBtnSprite: Sprite;
  declare _texpBtnShine: IEffect;
  declare _giftBtn: SelectedButton;
  declare _giftBtnShine: IEffect;
  declare _giftBtnTip: OneLineTip;
  declare _giftBtnSprite: Sprite;
  declare _petBtn: SelectedButton;
  declare _petBtnSprite: Sprite;
  declare _petBtnShine: IEffect;
  declare _petBtnTip: OneLineTip;
  declare _bagType: number;
  declare _frame: BaseAlerFrame;
  declare _avatarCollView: AvatarCollectionMainView;
  declare _avatarCollBtnShine: IEffect;
  //private var _avatarCollBtn:SelectedButton;
  declare _avatarCollBtnSprite: Sprite;
  declare _avatarCollBtnTip: OneLineTip;
  declare _totemView: TotemMainView;
  declare _totemBtn: SelectedButton;
  declare _totemBtnSprite: Sprite;
  declare _totemBtnShine: IEffect;
  declare _totemBtnTip: OneLineTip;

  static readonly BAGANDINFO: number = 0;
  static readonly GIFTVIEW: number = 1;
  static readonly CARDVIEW: number = 2;
  static readonly TEXPVIEW: number = 3;
  static readonly PETVIEW: number = 5;
  static readonly AVATARCOLLECTIONVIEW: number = 6;
  static readonly TOTEMVIEW: number = 8;
  static readonly PET_OPEN_LEVEL: number = 25;
  static readonly AVATAR_COLLECTION_OPEN_LEVEL: number = 10;
  static _firstOpenCard: boolean = true;
  static readonly TOTEM_OPEN_LEVEL: number = 20;

  constructor() {
    super();
    this.escEnable = true;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._infoBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.infoBtn");
    this._texpBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.texpBtn");
    this._giftBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.giftBtn");
    this._petBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.petBtn");
    this._BG = ComponentFactory.Instance.creatComponentByStylename("bagAndInfoFrame.bg");
    //this._avatarCollBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.avatarCollBtn1");
    this._totemBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.totemBtn1");
    this.addToContent(this._BG);
    this.addToContent(this._infoBtn);
    this.addToContent(this._giftBtn);
    this.addToContent(this._texpBtn);
    this.addToContent(this._petBtn);
    //addToContent(this._avatarCollBtn);
    this.addToContent(this._totemBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._infoBtn);
    this._btnGroup.addSelectItem(this._giftBtn);
    this._btnGroup.addSelectItem(this._texpBtn);
    this._btnGroup.addSelectItem(this._petBtn);
    //this._btnGroup.addSelectItem(this._avatarCollBtn);
    this._btnGroup.addSelectItem(this._totemBtn);
    this._btnGroup.selectIndex = 0;
    this.GiftbtnEnable();
    this.texpBtnEnable();
    this.petBtnEnable();
    this.totemBtnEnable();
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK2)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_PET_BAG);
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.OPEN_PET_LABEL, -150, "farmTrainer.openPetLabelArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.openPetLabelTipPos");
    }
    if (!PathManager.ToTemEnable) {
      this._totemBtn.visible = false;
    }
  }

  totemBtnEnable(): void {
    var _loc1_: any = null;
    if (PlayerManager.Instance.Self.Grade >= BagAndGiftFrame.TOTEM_OPEN_LEVEL) {
      this._totemBtn.enable = true;
      if (this._totemBtnSprite) {
        ObjectUtils.disposeObject(this._totemBtnSprite);
        this._totemBtnSprite = null;
      }
      if (!GiftController.Instance.inChurch) {
        _loc1_ = new Object();
        $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
        this._totemBtnShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._totemBtn, _loc1_);
        this._totemBtnShine.play();
      }
    }
    else {
      this._totemBtn.enable = false;
      if (!this._totemBtnSprite) {
        this._totemBtnSprite = new Sprite();
        this._totemBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__totemBtnOverHandler"));
        this._totemBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__totemBtnOutHandler"));
        this._totemBtnSprite.graphics.beginFill(0, 0);
        this._totemBtnSprite.graphics.drawRect(0, 0, this._totemBtn.displayWidth, this._totemBtn.displayHeight);
        this._totemBtnSprite.graphics.endFill();
        this._totemBtnSprite.x = this._totemBtn.x - 1;
        this._totemBtnSprite.y = this._totemBtn.y + 3;
        this.addToContent(this._totemBtnSprite);
        this._totemBtnTip = new OneLineTip();
        this._totemBtnTip.tipData = LanguageMgr.GetTranslation("ddt.totemSystem.openTotemBtn.text", BagAndGiftFrame.TOTEM_OPEN_LEVEL);
        this._totemBtnTip.visible = false;
      }
    }
  }

  get btnGroup(): SelectedButtonGroup {
    return this._btnGroup;
  }

  GiftbtnEnable(): void {
    var _loc1_: any = null;
    if (PlayerManager.Instance.Self.Grade >= 16 || GiftController.Instance.inChurch == true) {
      this._giftBtn.enable = true;
      if (this._giftBtnSprite) {
        ObjectUtils.disposeObject(this._giftBtnSprite);
      }
      this._giftBtnSprite = null;
      if (SharedManager.Instance.giftFirstShow) {
        _loc1_ = new Object();
        $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
        this._giftBtnShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._giftBtn, _loc1_);
        this._giftBtnShine.play();
      }
    }
    else {
      this._giftBtn.enable = false;
      if (this._giftBtnSprite == null) {
        this._giftBtnSprite = new Sprite();
        this._giftBtnSprite.graphics.beginFill(0, 0);
        this._giftBtnSprite.graphics.drawRect(0, 0, this._giftBtn.width, this._giftBtn.height);
        this._giftBtnSprite.graphics.endFill();
        this._giftBtnSprite.x = this._giftBtn.x;
        this._giftBtnSprite.y = this._giftBtn.y;
        this.addToContent(this._giftBtnSprite);
        this._giftBtnTip = new OneLineTip();
        this._giftBtnTip.tipData = LanguageMgr.GetTranslation("ddt.giftSystem.openGiftBtn.text");
        this._giftBtnTip.visible = false;
        this._giftBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
        this._giftBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
      }
    }
  }

  texpBtnEnable(): void {
    var _loc1_: any = null;
    if (PlayerManager.Instance.Self.Grade >= 10) {
      this._texpBtn.enable = true;
      if (this._texpBtnSprite) {
        ObjectUtils.disposeObject(this._texpBtnSprite);
        this._texpBtnSprite = null;
      }
      if (SharedManager.Instance.texpSystemShow && !GiftController.Instance.inChurch) {
        _loc1_ = new Object();
        $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
        this._texpBtnShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._texpBtn, _loc1_);
        this._texpBtnShine.play();
      }
    }
    else {
      this._texpBtn.enable = false;
      if (!this._texpBtnSprite) {
        this._texpBtnSprite = new Sprite();
        this._texpBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__texpBtnOverHandler"));
        this._texpBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__texpBtnOutHandler"));
        this._texpBtnSprite.graphics.beginFill(0, 0);
        this._texpBtnSprite.graphics.drawRect(0, 0, this._texpBtn.width, this._texpBtn.height);
        this._texpBtnSprite.graphics.endFill();
        this._texpBtnSprite.x = this._texpBtn.x;
        this._texpBtnSprite.y = this._texpBtn.y;
        this.addToContent(this._texpBtnSprite);
        this._texpBtnTip = new OneLineTip();
        this._texpBtnTip.tipData = LanguageMgr.GetTranslation("ddt.texpSystem.openTexpBtn.text");
        this._texpBtnTip.visible = false;
      }
    }
  }

  petBtnEnable(): void {
    if (PlayerManager.Instance.Self.Grade >= BagAndGiftFrame.PET_OPEN_LEVEL) {
      this._petBtn.enable = true;
      if (this._petBtnSprite) {
        ObjectUtils.disposeObject(this._petBtnSprite);
        this._petBtnSprite = null;
      }
    }
    else {
      this._petBtn.enable = false;
      if (!this._petBtnSprite) {
        this._petBtnSprite = new Sprite();
        this._petBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__petBtnOverHandler"));
        this._petBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__petBtnOutHandler"));
        this._petBtnSprite.graphics.beginFill(0, 0);
        this._petBtnSprite.graphics.drawRect(0, 0, this._petBtn.displayWidth, this._petBtn.displayHeight);
        this._petBtnSprite.graphics.endFill();
        this._petBtnSprite.x = this._petBtn.x + 38;
        this._petBtnSprite.y = this._petBtn.y + 8;
        this.addToContent(this._petBtnSprite);
        this._petBtnTip = new OneLineTip();
        this._petBtnTip.tipData = LanguageMgr.GetTranslation("ddt.petSystem.openPetBtn.text");
        this._petBtnTip.visible = false;
      }
    }
  }

  initEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._infoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._texpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._giftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._petBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    //this._avatarCollBtn.addEventListener(MouseEvent.CLICK,this.__soundPlay);
    this._totemBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ADD_PET, $m(this, "__addPet"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  __frameClose(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
        SoundManager.instance.play("008");
        ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
        ($as(param1.currentTarget, BaseAlerFrame)).dispose();
        SocketManager.Instance.out.sendClearStoreBag();
    }
  }

  __addPet(param1: CrazyTankSocketEvent): void {
    var _loc6_: AddPetItem = null;
    var _loc7_: FilterFrameText = null;
    var _loc8_: AlertInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: boolean = _loc2_.readBoolean();
    var _loc5_: PetInfo = new PetInfo();
    _loc5_.TemplateID = _loc3_;
    PetInfoManager.fillPetInfo(_loc5_);
    if (_loc5_) {
      _loc7_ = ComponentFactory.Instance.creatComponentByStylename("bagandinfo.bagAndInfo.itemOpenUpTxt");
      _loc7_.text = LanguageMgr.GetTranslation("ddt.bagandinfo.bagAndInfo.itemOpenUpTxt");
      this._frame = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.ItemPreviewListFrame2");
      _loc6_ = ComponentFactory.Instance.creat("bagAndInfo.petAddItem", [_loc5_]);
      _loc8_ = new AlertInfo(_loc5_.Name);
      _loc8_.showCancel = false;
      _loc8_.moveEnable = false;
      this._frame.info = _loc8_;
      this._frame.addToContent(_loc7_);
      this._frame.addToContent(_loc6_);
      this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
      LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    this._infoFrame.clearTexpInfo();
  }

  removeEvent(): void {
    if (this._giftBtnSprite) {
      this._giftBtnSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      this._giftBtnSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    }
    if (this._texpBtnSprite) {
      this._texpBtnSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__texpBtnOverHandler"));
      this._texpBtnSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__texpBtnOutHandler"));
    }
    if (this._petBtnSprite) {
      this._petBtnSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__petBtnOverHandler"));
      this._petBtnSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__petBtnOutHandler"));
    }
    if (this._totemBtnSprite) {
      this._totemBtnSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__totemBtnOverHandler"));
      this._totemBtnSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__totemBtnOutHandler"));
    }
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._infoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._texpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._giftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._petBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    //this._avatarCollBtn.removeEventListener(MouseEvent.CLICK,this.__soundPlay);
    this._totemBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ADD_PET, $m(this, "__addPet"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade")) {
      if (PlayerManager.Instance.Self.Grade == 10) {
        this.texpBtnEnable();
      }
      if (PlayerManager.Instance.Self.Grade == 16) {
        this.GiftbtnEnable();
      }
      if (PlayerManager.Instance.Self.Grade == BagAndGiftFrame.PET_OPEN_LEVEL) {
        this.petBtnEnable();
      }
      if (PlayerManager.Instance.Self.Grade == BagAndGiftFrame.TOTEM_OPEN_LEVEL) {
        this.totemBtnEnable();
      }
    }
  }

  __soundPlay(param1: MouseEvent): void {
    PlayerInfoViewControl.isOpenFromBag = true;
    SoundManager.instance.play("008");
    if (($as(param1.target, SelectedButton)).selectedStyle == "asset.infoBtn2") {
      this.showInfoFrame(BagAndGiftFrame.BAGANDINFO);
    }
  }

  __overHandler(param1: MouseEvent): void {
    var _loc2_: Point = null;
    this._giftBtnTip.visible = true;
    LayerManager.Instance.addToLayer(this._giftBtnTip, LayerManager.GAME_TOP_LAYER);
    _loc2_ = this._giftBtn.localToGlobal(new Point(0, 0));
    this._giftBtnTip.x = _loc2_.x;
    this._giftBtnTip.y = _loc2_.y + this._giftBtn.height;
  }

  __outHandler(param1: MouseEvent): void {
    this._giftBtnTip.visible = false;
  }

  __texpBtnOverHandler(param1: MouseEvent): void {
    this._texpBtnTip.visible = true;
    LayerManager.Instance.addToLayer(this._texpBtnTip, LayerManager.GAME_TOP_LAYER);
    var _loc2_: Point = this._texpBtn.localToGlobal(new Point(0, 0));
    this._texpBtnTip.x = _loc2_.x;
    this._texpBtnTip.y = _loc2_.y + this._texpBtn.height;
  }

  __texpBtnOutHandler(param1: MouseEvent): void {
    this._texpBtnTip.visible = false;
  }

  __petBtnOverHandler(param1: MouseEvent): void {
    this._petBtnTip.visible = true;
    LayerManager.Instance.addToLayer(this._petBtnTip, LayerManager.GAME_TOP_LAYER);
    var _loc2_: Point = this._petBtn.localToGlobal(new Point(0, 0));
    this._petBtnTip.x = _loc2_.x;
    this._petBtnTip.y = _loc2_.y + this._petBtn.height + 5;
  }

  __petBtnOutHandler(param1: MouseEvent): void {
    this._petBtnTip.visible = false;
  }

  __changeHandler(param1: Event): void {
    if (this._infoFrame) {
      this._infoFrame.clearTexpInfo();
    }
    switch (this._btnGroup.selectIndex) {
      case BagAndGiftFrame.BAGANDINFO:
        this.showInfoFrame(BagAndGiftFrame.BAGANDINFO);
        break;
      case BagAndGiftFrame.GIFTVIEW:
        this.showGiftFrame();
        break;
      case 2:
        this.showInfoFrame(BagAndGiftFrame.TEXPVIEW);
        break;
      case 3:
        this.showInfoFrame(BagAndGiftFrame.PETVIEW);
        break;
      case 5:
        this.showAvatarCollection();
        break;
      case 4:
        this.showTotem();
        break;
    }
  }

  setVisible(param1: number): void {
    param1 |= 0;
    if (this._infoFrame) {
      this._infoFrame.visible = param1 == BagAndGiftFrame.BAGANDINFO ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
    if (this._giftView) {
      this._giftView.visible = param1 == BagAndGiftFrame.GIFTVIEW ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
    if (this._avatarCollView) {
      this._avatarCollView.visible = param1 == BagAndGiftFrame.AVATARCOLLECTIONVIEW ? Boolean(true) : Boolean(false);
    }
    if (this._totemView) {
      this._totemView.visible = param1 == BagAndGiftFrame.TOTEMVIEW ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
  }

  showTotem(): void {
    if (this._totemBtnShine) {
      this._totemBtnShine.stop();
      SocketManager.Instance.out.syncWeakStep(102);
    }
    if (!this._totemView) {
      TotemManager.instance.loadTotemModule($m(this, "doShowTotem"));
    }
    else {
      this.setVisible(BagAndGiftFrame.TOTEMVIEW);
    }
  }

  doShowTotem(): void {
    this._totemView = ComponentFactory.Instance.creatCustomObject("totemView");
    this.addToContent(this._totemView);
    this.setVisible(BagAndGiftFrame.TOTEMVIEW);
  }

  showGiftFrame(): void {
    if (this._giftBtnShine) {
      this._giftBtnShine.stop();
      SharedManager.Instance.giftFirstShow = false;
      SharedManager.Instance.save();
    }
    if (this._giftView == null) {
      try {
        this._giftView = ComponentFactory.Instance.creatCustomObject("giftView");
        this.addToContent(this._giftView);
      } catch (e: any) {
        UIModuleLoader.Instance.addUIModlue(UIModuleTypes.GIFT_SYSTEM);
        UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createGift"));
        return;
      }
    }
    GiftController.Instance.canActive = true;
    SocketManager.Instance.out.sendUpdateGoodsCount();
    this._giftView.info = PlayerManager.Instance.Self;
    this.setVisible(BagAndGiftFrame.GIFTVIEW);
  }

  __createGift(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.GIFT_SYSTEM) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createGift"));
      this.showGiftFrame();
    }
  }

  showInfoFrame(param1: number): void {
    param1 |= 0;
    if (param1 == BagAndGiftFrame.TEXPVIEW && this._texpBtnShine) {
      this._texpBtnShine.stop();
      SharedManager.Instance.texpSystemShow = false;
      SharedManager.Instance.save();
    }
    if (this._infoFrame == null) {
      this._infoFrame = ComponentFactory.Instance.creatCustomObject("bagAndInfoFrame");
      this.addToContent(this._infoFrame);
    }
    if (param1 == BagAndGiftFrame.PETVIEW) {
      this._infoFrame.isScreenFood = true;
    }
    else {
      this._infoFrame.isScreenFood = false;
    }
    this._infoFrame.switchShow(param1);
    this.setVisible(BagAndGiftFrame.BAGANDINFO);
  }

  __getFocus(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__getFocus"));
    StageReferance.stage.focus = this;
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
      if (PlayerManager.Instance.Self.Grade == 3) {
        MainToolBar.Instance.tipTask();
      }
    }
  }

  show(param1: number, param2: string = ""): void {
    param1 |= 0;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._btnGroup.selectIndex = param1;
    if (GiftController.Instance.inChurch == true) {
      this._infoBtn.enable = false;
      this._texpBtn.enable = false;
      this._petBtn.enable = false;
      //this._avatarCollBtn.enable = false;
      this._totemBtn.enable = false;
    }
    if (param1 == BagAndGiftFrame.GIFTVIEW && param2 != "") {
      setTimeout($m(GiftController.Instance, "RebackClick"), 300, param2);
    }
    this.__changeHandler(null);
  }

  doShowAvatarCollection(): void {
    this._avatarCollView = new AvatarCollectionMainView();
    this.addToContent(this._avatarCollView);
    this.setVisible(BagAndGiftFrame.AVATARCOLLECTIONVIEW);
  }

  showAvatarCollection(): void {
    if (this._avatarCollBtnShine) {
      this._avatarCollBtnShine.stop();
      SocketManager.Instance.out.syncWeakStep(Step.AVATAR_COLLECTION_OPEN_SHINE);
    }
    if (!this._avatarCollView) {
      AvatarCollectionManager.instance.loadResModule($m(this, "doShowAvatarCollection"));
    }
    else {
      this.setVisible(BagAndGiftFrame.AVATARCOLLECTIONVIEW);
    }
  }

  avatarCollBtnEnable(): void {
    var _loc1_: any = null;
    if (PlayerManager.Instance.Self.Grade >= BagAndGiftFrame.AVATAR_COLLECTION_OPEN_LEVEL) {
      //this._avatarCollBtn.enable = true;
      if (this._avatarCollBtnSprite) {
        ObjectUtils.disposeObject(this._avatarCollBtnSprite);
        this._avatarCollBtnSprite = null;
      }
      if (!PlayerManager.Instance.Self.isNewOnceFinish(Step.AVATAR_COLLECTION_OPEN_SHINE) && !GiftController.Instance.inChurch) {
        _loc1_ = new Object();
        $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
        //this._avatarCollBtnShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION,this._avatarCollBtn,_loc1_);
        this._avatarCollBtnShine.play();
      }
    }
    else {
      //this._avatarCollBtn.enable = false;
      if (!this._avatarCollBtnSprite) {
        this._avatarCollBtnSprite = new Sprite();
        this._avatarCollBtnSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__avatarCollBtnOverHandler"));
        this._avatarCollBtnSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__avatarCollBtnOutHandler"));
        this._avatarCollBtnSprite.graphics.beginFill(0, 0);
        //this._avatarCollBtnSprite.graphics.drawRect(0,0,this._avatarCollBtn.displayWidth,this._avatarCollBtn.displayHeight);
        this._avatarCollBtnSprite.graphics.endFill();
        //this._avatarCollBtnSprite.x = this._avatarCollBtn.x - 1;
        //this._avatarCollBtnSprite.y = this._avatarCollBtn.y + 3;
        this.addToContent(this._avatarCollBtnSprite);
        this._avatarCollBtnTip = new OneLineTip();
        this._avatarCollBtnTip.tipData = LanguageMgr.GetTranslation("ddt.avatarCollSystem.openAvatarCollBtn.text", BagAndGiftFrame.AVATAR_COLLECTION_OPEN_LEVEL);
        this._avatarCollBtnTip.visible = false;
      }
    }
  }

  __avatarCollBtnOverHandler(param1: MouseEvent): void {
    var loc2: Point = null;
    this._avatarCollBtnTip.visible = true;
    LayerManager.Instance.addToLayer(this._avatarCollBtnTip, LayerManager.GAME_TOP_LAYER);
    //loc2 = this._avatarCollBtn.localToGlobal(new Point(0,0));
    this._avatarCollBtnTip.x = loc2.x - 9;
    //this._avatarCollBtnTip.y = loc2.y + this._avatarCollBtn.height;
  }

  __avatarCollBtnOutHandler(param1: MouseEvent): void {
    this._avatarCollBtnTip.visible = false;
  }

  __totemBtnOverHandler(param1: MouseEvent): void {
    this._totemBtnTip.visible = true;
    LayerManager.Instance.addToLayer(this._totemBtnTip, LayerManager.GAME_TOP_LAYER);
    var _loc2_: Point = this._totemBtn.localToGlobal(new Point(0, 0));
    this._totemBtnTip.x = _loc2_.x - 9;
    this._totemBtnTip.y = _loc2_.y + this._totemBtn.height;
  }

  __totemBtnOutHandler(param1: MouseEvent): void {
    this._totemBtnTip.visible = false;
  }

  dispose(): void {
    if (this._giftBtnShine) {
      EffectManager.Instance.removeEffect(this._giftBtnShine);
    }
    this._giftBtnShine = null;
    if (this._texpBtnShine) {
      EffectManager.Instance.removeEffect(this._texpBtnShine);
    }
    this._texpBtnShine = null;
    BagAndInfoManager.Instance.clearReference();
    this.removeEvent();
    if (this._petBtn) {
      ObjectUtils.disposeObject(this._petBtn);
      this._petBtn = null;
    }
    if (this._frame) {
      this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameClose"));
      this._frame.dispose();
      this._frame = null;
    }
    if (this._infoBtn) {
      ObjectUtils.disposeObject(this._infoBtn);
    }
    this._infoBtn = null;
    if (this._texpBtn) {
      ObjectUtils.disposeObject(this._texpBtn);
    }
    this._texpBtn = null;
    if (this._texpBtnTip) {
      ObjectUtils.disposeObject(this._texpBtnTip);
    }
    this._texpBtnTip = null;
    if (this._texpBtnSprite) {
      ObjectUtils.disposeObject(this._texpBtnSprite);
    }
    this._texpBtnSprite = null;
    if (this._giftBtn) {
      ObjectUtils.disposeObject(this._giftBtn);
    }
    this._giftBtn = null;
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._giftBtnSprite) {
      ObjectUtils.disposeObject(this._giftBtnSprite);
    }
    this._giftBtnSprite = null;
    if (this._giftBtnTip) {
      ObjectUtils.disposeObject(this._giftBtnTip);
    }
    this._giftBtnTip = null;
    if (this._petBtnTip) {
      ObjectUtils.disposeObject(this._petBtnTip);
    }
    this._petBtnTip = null;
    if (this._infoFrame) {
      this._infoFrame.dispose();
    }
    this._infoFrame = null;
    if (this._giftView) {
      this._giftView.dispose();
    }
    this._giftView = null;
    PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_PET_LABEL);
    //if(this._avatarCollBtn)
    //{
    //	 ObjectUtils.disposeObject(this._avatarCollBtn);
    //}
    //this._avatarCollBtn = null;
    if (this._totemBtnShine) {
      EffectManager.Instance.removeEffect(this._totemBtnShine);
    }
    this._totemBtnShine = null;
    if (this._totemBtnSprite) {
      ObjectUtils.disposeObject(this._totemBtnSprite);
    }
    this._totemBtnSprite = null;
    if (this._totemBtnTip) {
      ObjectUtils.disposeObject(this._totemBtnTip);
    }
    this._totemBtnTip = null;
    if (this._totemBtn) {
      ObjectUtils.disposeObject(this._totemBtn);
    }
    this._totemBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(BagAndGiftFrame, "bagAndInfo.BagAndGiftFrame", {
  fields(this: BagAndGiftFrame) {
    this._infoFrame ??= null;
    this._giftView ??= null;
    this._BG ??= null;
    this._btnGroup ??= null;
    this._infoBtn ??= null;
    this._texpBtn ??= null;
    this._texpBtnTip ??= null;
    this._texpBtnSprite ??= null;
    this._texpBtnShine ??= null;
    this._giftBtn ??= null;
    this._giftBtnShine ??= null;
    this._giftBtnTip ??= null;
    this._giftBtnSprite ??= null;
    this._petBtn ??= null;
    this._petBtnSprite ??= null;
    this._petBtnShine ??= null;
    this._petBtnTip ??= null;
    this._bagType = 0;
    this._frame ??= null;
    this._avatarCollView ??= null;
    this._avatarCollBtnShine ??= null;
    this._avatarCollBtnSprite ??= null;
    this._avatarCollBtnTip ??= null;
    this._totemView ??= null;
    this._totemBtn ??= null;
    this._totemBtnSprite ??= null;
    this._totemBtnShine ??= null;
    this._totemBtnTip ??= null;
  },
  describe: "a:btnGroup:com.pickgliss.ui.controls::SelectedButtonGroup:readonly",
});
