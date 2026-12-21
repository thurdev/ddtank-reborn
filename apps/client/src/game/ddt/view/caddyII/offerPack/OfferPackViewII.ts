// Gerado de `ddt/view/caddyII/offerPack/OfferPackViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { RightView } from "../RightView";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { OfferPackItem } from "./OfferPackItem";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { SharedManager } from "../../../manager/SharedManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { ItemManager } from "../../../manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CaddyModel } from "../CaddyModel";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerPropertyEvent } from "../../../events/PlayerPropertyEvent";
import { BagEvent } from "../../../events/BagEvent";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "../../../manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../events/CrazyTankSocketEvent";
import { ConsortiaRateManager } from "../../../../store/view/ConsortiaRateManager";
import { ConsortionModelControl } from "../../../../consortion/ConsortionModelControl";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { CaddyBagView } from "../CaddyBagView";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { TweenMax } from "../../../../com/greensock/TweenMax";
import { Elastic } from "../../../../com/greensock/easing/Elastic";
import { EffectManager } from "../../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../../com/pickgliss/effect/EffectTypes";
import { EffectColorType } from "../../../../com/pickgliss/effect/EffectColorType";
import { setTimeout } from "@ddt/flash/utils/functions";
import { CaddyEvent } from "../CaddyEvent";
import { EquipType } from "../../../data/EquipType";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { LookTrophy } from "../LookTrophy";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";
import type { IEffect } from "../../../../com/pickgliss/effect/IEffect";
import type { MovieImage } from "../../../../com/pickgliss/ui/image/MovieImage";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { OfferQuickBuyFrame } from "./OfferQuickBuyFrame";
import type { ListItemEvent } from "../../../../com/pickgliss/events/ListItemEvent";

export class OfferPackViewII extends RightView {
  declare _bg: Scale9CornerImage;
  declare _gridBGI: ScaleBitmapImage;
  declare _gridBGII: ScaleBitmapImage;
  declare _openBtn: BaseButton;
  declare _lookTrophy: LookTrophy;
  declare _goodsNameTxt: FilterFrameText;
  declare _selectGoodsInfo: InventoryItemInfo;
  declare _effect: IEffect;
  declare _movie: MovieImage;
  declare _turnSprite: Sprite;
  declare _turnBG: ScaleFrameImage;
  declare _selectSprite: Sprite;
  declare _selectCell: BaseCell;
  declare _offerNumber: number;
  declare _packNumber: number;
  declare _selectNumber: number;
  declare _endFrame: number;
  declare _startY: number;
  declare _consortiaManagerBtn: BaseButton;
  declare _itemTempLateID: any[];
  declare _offerBack: Bitmap;
  declare _offerField: FilterFrameText;
  declare _isItem: boolean;
  declare _packItems: any[];
  declare _selectedPackItem: OfferPackItem;
  declare _localAutoOpen: boolean;

  static readonly OFFER_TURNSPRITE: number = 5;
  static readonly SCALE_NUMBER: number = 0.1;
  static readonly SELECT_SCALE_NUMBER: number = 0.05;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc10_: OfferPackItem = null;
    var _loc6_: Point = null;
    var _loc9_: ItemTemplateInfo = null;
    _loc10_ = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.rightBG");
    this._gridBGI = ComponentFactory.Instance.creatComponentByStylename("offer.rightGridBGI");
    this._gridBGII = ComponentFactory.Instance.creatComponentByStylename("caddy.rightGridBGII");
    this._openBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.OpenBtn");
    this._lookTrophy = ComponentFactory.Instance.creatCustomObject("caddyII.LookTrophy");
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.openBG");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.goodsNameBG");
    this._goodsNameTxt = ComponentFactory.Instance.creatComponentByStylename("bead.goodsNameTxt");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("offer.turnCellSize");
    var _loc4_: Shape = new Shape();
    _loc4_.graphics.beginFill(16777215, 0);
    _loc4_.graphics.drawRect(0, 0, _loc3_.x, _loc3_.y);
    _loc4_.graphics.endFill();
    this._turnBG = ComponentFactory.Instance.creatComponentByStylename("offer.turnBG");
    this._turnSprite = ComponentFactory.Instance.creatCustomObject("bead.turnSprite");
    this._movie = ComponentFactory.Instance.creatComponentByStylename("bead.movieAsset");
    var _loc5_: number = 0;
    while (_loc5_ < this._movie.movie.currentLabels.length) {
      if (this._movie.movie.currentLabels[_loc5_].name == "endFrame") {
        this._endFrame = int(this._movie.movie.currentLabels[_loc5_].frame);
      }
      _loc5_++;
    }
    this.addChild(this._bg);
    this.addChild(this._gridBGI);
    this.addChild(this._gridBGII);
    this.addChild(this._openBtn);
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this.addChild(this._goodsNameTxt);
    this.addChild(this._turnSprite);
    this._turnBG.x = this._turnBG.width / -2;
    this._turnBG.y = this._turnBG.height * -1 + OfferPackViewII.OFFER_TURNSPRITE;
    this._turnSprite.addChild(this._turnBG);
    this._startY = int(this._turnSprite.y);
    this.addChild(this._movie);
    this._movie.movie.stop();
    this._movie.visible = false;
    this._autoCheck = ComponentFactory.Instance.creatComponentByStylename("AutoOpenButton");
    this._localAutoOpen = this._autoCheck.selected = SharedManager.Instance.autoOfferPack;
    this.addChild(this._autoCheck);
    this.creatEffect();
    this.createSelectCell();
    this.offerNumber = PlayerManager.Instance.Self.Offer;
    _loc6_ = ComponentFactory.Instance.creatCustomObject("offer.OfferPackViewII.PackBar.TopLeft");
    var _loc7_: number = this._itemTempLateID.length;
    var _loc8_: number = 0;
    while (_loc8_ < _loc7_) {
      _loc9_ = ItemManager.Instance.getTemplateById(this._itemTempLateID[_loc8_]);
      _loc10_ = ComponentFactory.Instance.creatCustomObject("ddt.view.caddyII.offerPack.OfferPackItem");
      _loc10_.x = _loc6_.x + (_loc10_.width + OfferPackItem.HSpace) * _loc8_;
      _loc10_.y = _loc6_.y;
      _loc10_.info = _loc9_;
      this.addChild(_loc10_);
      this._packItems.push(_loc10_);
      _loc10_.addEventListener(MouseEvent.CLICK, $m(this, "__packItemClick"));
      _loc8_++;
    }
    this.setupSelectedPack(CaddyModel.instance.offerType);
    this._offerBack = ComponentFactory.Instance.creatBitmap("ddt.view.caddy.OfferPack.OfferBack");
    this.addChild(this._offerBack);
    this._offerField = ComponentFactory.Instance.creatComponentByStylename("ddt.view.caddy.OfferPack.OfferField");
    this.addChild(this._offerField);
    this._offerField.text = String(PlayerManager.Instance.Self.Offer);
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      this._consortiaManagerBtn = ComponentFactory.Instance.creat("offerPack.consortiaManagerBtn");
      this.addChild(this._consortiaManagerBtn);
    }
  }

  setupSelectedPack(param1: number): void {
    param1 |= 0;
    var _loc2_: OfferPackItem = this._packItems[param1];
    this.selectedItem = _loc2_;
  }

  __packItemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: OfferPackItem = $as(param1.currentTarget, OfferPackItem);
    this.selectedItem = _loc2_;
    if (_loc2_ && _loc2_.count <= 0) {
      this._localAutoOpen = false;
      this._quickBuy(null);
    }
  }

  createSelectCell(): void {
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("bead.selectCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    _loc2_.graphics.endFill();
    this._selectCell = new BaseCell(_loc2_);
    this._selectSprite = ComponentFactory.Instance.creatCustomObject("bead.SelectSprite");
    this._selectCell.x = this._selectCell.width / -2;
    this._selectCell.y = this._selectCell.height / -2;
    this._selectSprite.addChild(this._selectCell);
    this.addChildAt(this._selectSprite, this.getChildIndex(this._movie));
    this._selectSprite.visible = false;
  }

  initEvents(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeProperty"));
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "_bagUpdate"));
    this._openBtn.addEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._movie.movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    if (this._consortiaManagerBtn != null) {
      this._consortiaManagerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__consortiaMgrClick"));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.OFFERPACK_COMPLETE, $m(this, "__packComplete"));
    ConsortiaRateManager.instance.addEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "__changeConsortia"));
  }

  __selectedChanged(param1: Event): void {
    SharedManager.Instance.autoOfferPack = this._localAutoOpen = this._autoCheck.selected;
  }

  __changeConsortia(param1: Event): void {
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      if (this._consortiaManagerBtn == null) {
        this._consortiaManagerBtn = ComponentFactory.Instance.creat("offerPack.consortiaManagerBtn");
        this.addChild(this._consortiaManagerBtn);
      }
      this._consortiaManagerBtn.visible = true;
    }
    else if (this._consortiaManagerBtn) {
      this._consortiaManagerBtn.visible = false;
    }
  }

  __consortiaMgrClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ConsortionModelControl.Instance.alertManagerFrame();
  }

  __packComplete(param1: CrazyTankSocketEvent): void {
    this.moviePlay();
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeProperty"));
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "_bagUpdate"));
    this._openBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._movie.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    if (this._consortiaManagerBtn != null) {
      this._consortiaManagerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__consortiaMgrClick"));
    }
    var _loc1_: OfferPackItem = this._packItems.shift();
    while (_loc1_) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__packItemClick"));
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._packItems.shift();
    }
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.OFFERPACK_COMPLETE, $m(this, "__packComplete"));
    ConsortiaRateManager.instance.removeEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "__changeConsortia"));
  }

  openImp(): void {
    if (this._selectedPackItem) {
      if (this._selectedPackItem.count > 0) {
        if (CaddyModel.instance.bagInfo.itemNumber >= CaddyBagView.SUM_NUMBER) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.FullBag"));
        }
        else {
          this._openBtn.enable = false;
          this._localAutoOpen = SharedManager.Instance.autoOfferPack;
          SocketManager.Instance.out.sendOpenDead(CaddyModel.instance.bagInfo.BagType, -3, this._selectedPackItem.info.TemplateID);
        }
      }
      else {
        this._quickBuy(null);
      }
    }
  }

  _openClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.openImp();
  }

  _lookClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  _quickBuy(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: OfferQuickBuyFrame = ComponentFactory.Instance.creatCustomObject("offer.OfferQuickBuyFrame");
    var _loc3_: number = this._packItems.indexOf(this._selectedPackItem);
    if (_loc3_ >= 0) {
      _loc2_.show(_loc3_);
    }
  }

  __changeProperty(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Offer")) {
      this.offerNumber = PlayerManager.Instance.Self.Offer;
    }
  }

  _bagUpdate(param1: BagEvent): void {
    var _loc2_: OfferPackItem = null;
    for (_loc2_ of $each(this._packItems)) {
      _loc2_.count = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(_loc2_.info.TemplateID);
    }
  }

  __frameHandler(param1: Event): void {
    if (this._isItem) {
      if (this._movie.movie.currentFrame == this._endFrame) {
        this._selectSprite.visible = true;
        this._goodsNameTxt.text = this._selectGoodsInfo.Name;
        this.creatTweenSelectMagnify();
      }
    }
    else if (this._movie.movie.currentFrame == this._movie.movie.totalFrames) {
      this.movieComplete();
    }
  }

  __buttonClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    this.selectNumber = param1.index;
  }

  creatTweenMagnify(): void {
    TweenMax.killTweensOf(this._turnSprite);
    this._turnSprite.scaleY = 1;
    this._turnSprite.scaleX = 1;
    this._turnSprite.y = this._startY;
    TweenMax.from(this._turnSprite, 0.5, { "scaleX": OfferPackViewII.SCALE_NUMBER, "scaleY": OfferPackViewII.SCALE_NUMBER });
    TweenMax.to(this._turnSprite, 0.4, { "delay": 0.5, "y": this._startY + 4, "repeat": -1, "yoyo": true });
  }

  creatTweenSelectMagnify(): void {
    TweenMax.from(this._selectSprite, 0.7, { "scaleX": OfferPackViewII.SELECT_SCALE_NUMBER, "scaleY": OfferPackViewII.SELECT_SCALE_NUMBER, "y": 320, "alpha": 20, "onComplete": $m(this, "_moveOk"), "ease": $m(Elastic, "easeOut") });
  }

  creatEffect(): void {
    this._effect = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._turnBG, { "color": EffectColorType.GOLD, "speed": 0.4, "blurWidth": 10, "intensity": 40, "strength": 0.6 });
    this._effect.play();
  }

  _moveOk(): void {
    setTimeout($m(this, "_toMove"), 400);
  }

  _toMove(): void {
    this.dispatchEvent(new Event(RightView.START_MOVE_AFTER_TURN));
    if (this._selectCell) {
      this._selectCell.info = null;
    }
    if (this._selectSprite) {
      this._selectSprite.visible = false;
    }
    if (this._goodsNameTxt) {
      this._goodsNameTxt.text = this._selectedPackItem.info.Name;
    }
  }

  set offerNumber(param1: number) {
    param1 |= 0;
    this._offerNumber = param1;
    if (this._offerField) {
      this._offerField.text = String(this._offerNumber);
    }
  }

  get offerNumber(): number {
    return this._offerNumber;
  }

  set packNumber(param1: number) {
    param1 |= 0;
    this._packNumber = param1;
  }

  get packNumber(): number {
    return this._packNumber;
  }

  set selectNumber(param1: number) {
    param1 |= 0;
    if (this._selectNumber == param1) {
      return;
    }
    this._selectNumber = param1;
    CaddyModel.instance.offerType = int(this._itemTempLateID[this._selectNumber]);
    this._bagUpdate(null);
    this._goodsNameTxt.text = this._selectedPackItem.info.Name;
    this._turnBG.setFrame(this.selectNumber + 1);
    EffectManager.Instance.removeEffect(this._effect);
    this.creatTweenMagnify();
    this.creatEffect();
  }

  get selectNumber(): number {
    return this._selectNumber;
  }

  again(): void {
    this._turnSprite.visible = true;
    this._movie.visible = false;
    this._movie.movie.gotoAndStop(1);
    this._selectSprite.visible = false;
    this._openBtn.enable = true;
    if (this._localAutoOpen) {
      this.openImp();
    }
    else {
      this._openBtn.enable = true;
    }
  }

  setSelectGoodsInfo(param1: InventoryItemInfo): void {
    this._selectGoodsInfo = param1;
    this._selectCell.info = this._selectGoodsInfo;
    this.moviePlay(true);
  }

  moviePlay(param1: boolean = false): void {
    this._isItem = param1;
    SoundManager.instance.play("139");
    this._openBtn.enable = false;
    this._turnSprite.visible = false;
    this._movie.visible = true;
    this._movie.movie.play();
    if (this._isItem) {
      this._startTurn();
    }
    else {
      setTimeout($m(this, "again"), 1000);
    }
  }

  movieComplete(): void {
    this._turnSprite.visible = true;
    this._movie.visible = false;
    this._movie.movie.gotoAndStop(1);
    this._selectSprite.visible = false;
    this._openBtn.enable = true;
  }

  _startTurn(): void {
    var _loc1_: CaddyEvent = new CaddyEvent(RightView.START_TURN);
    _loc1_.info = this._selectGoodsInfo;
    this.dispatchEvent(_loc1_);
  }

  get selectedItem(): OfferPackItem {
    return this._selectedPackItem;
  }

  set selectedItem(param1: OfferPackItem) {
    if (this._selectedPackItem == param1) {
      return;
    }
    var _loc2_: OfferPackItem = this._selectedPackItem;
    this._selectedPackItem = param1;
    if (this._selectedPackItem) {
      this._selectedPackItem.selected = true;
      CaddyModel.instance.offerType = this._selectedPackItem.info.TemplateID;
      this._bagUpdate(null);
      this._goodsNameTxt.text = this._selectedPackItem.info.Name;
      this._turnBG.setFrame(this._packItems.indexOf(this._selectedPackItem) + 1);
      EffectManager.Instance.removeEffect(this._effect);
      this.creatTweenMagnify();
      this.creatEffect();
    }
    if (_loc2_) {
      _loc2_.selected = false;
    }
  }

  get openBtnEnable(): boolean {
    return this._openBtn.enable;
  }

  dispose(): void {
    this.removeEvents();
    TweenMax.killTweensOf(this._turnSprite);
    TweenMax.killTweensOf(this._selectSprite);
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._gridBGI) {
      ObjectUtils.disposeObject(this._gridBGI);
    }
    this._gridBGI = null;
    if (this._gridBGII) {
      ObjectUtils.disposeObject(this._gridBGII);
    }
    this._gridBGII = null;
    if (this._openBtn) {
      ObjectUtils.disposeObject(this._openBtn);
    }
    this._openBtn = null;
    if (this._lookTrophy) {
      ObjectUtils.disposeObject(this._lookTrophy);
    }
    this._lookTrophy = null;
    if (this._goodsNameTxt) {
      ObjectUtils.disposeObject(this._goodsNameTxt);
    }
    this._goodsNameTxt = null;
    if (this._movie) {
      this._movie.movie.stop();
      ObjectUtils.disposeObject(this._movie);
      this._movie = null;
    }
    if (this._turnSprite) {
      ObjectUtils.disposeObject(this._turnSprite);
    }
    this._turnSprite = null;
    if (this._turnBG) {
      ObjectUtils.disposeObject(this._turnBG);
    }
    this._turnBG = null;
    if (this._selectSprite) {
      ObjectUtils.disposeObject(this._selectSprite);
    }
    this._selectSprite = null;
    if (this._selectCell) {
      ObjectUtils.disposeObject(this._selectCell);
    }
    this._selectCell = null;
    if (this._effect) {
      ObjectUtils.disposeObject(this._effect);
    }
    this._effect = null;
    ObjectUtils.disposeObject(this._autoCheck);
    this._autoCheck = null;
    if (this._offerBack) {
      ObjectUtils.disposeObject(this._offerBack);
    }
    this._offerBack = null;
    if (this._offerField) {
      ObjectUtils.disposeObject(this._offerField);
    }
    this._offerField = null;
    if (this._consortiaManagerBtn) {
      ObjectUtils.disposeObject(this._consortiaManagerBtn);
    }
    this._consortiaManagerBtn = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(OfferPackViewII, "ddt.view.caddyII.offerPack.OfferPackViewII", {
  fields(this: OfferPackViewII) {
    this._bg ??= null;
    this._gridBGI ??= null;
    this._gridBGII ??= null;
    this._openBtn ??= null;
    this._lookTrophy ??= null;
    this._goodsNameTxt ??= null;
    this._selectGoodsInfo ??= null;
    this._effect ??= null;
    this._movie ??= null;
    this._turnSprite ??= null;
    this._turnBG ??= null;
    this._selectSprite ??= null;
    this._selectCell ??= null;
    this._offerNumber ??= 0;
    this._packNumber ??= 0;
    this._selectNumber = -1;
    this._endFrame ??= 0;
    this._startY ??= 0;
    this._consortiaManagerBtn ??= null;
    this._itemTempLateID ??= null;
    this._offerBack ??= null;
    this._offerField ??= null;
    this._isItem = true;
    this._packItems ??= null;
    this._selectedPackItem ??= null;
    this._localAutoOpen ??= false;
    this._itemTempLateID = [EquipType.OFFER_PACK_I, EquipType.OFFER_PACK_II, EquipType.OFFER_PACK_III, EquipType.OFFER_PACK_IV, EquipType.OFFER_PACK_V];
    this._packItems = [];
  },
  describe: "a:offerNumber:int:readwrite;a:packNumber:int:readwrite;a:selectNumber:int:readwrite;a:selectedItem:ddt.view.caddyII.offerPack::OfferPackItem:readwrite;a:openBtnEnable:Boolean:readonly",
});
