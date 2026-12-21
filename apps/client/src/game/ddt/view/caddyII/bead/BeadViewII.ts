// Gerado de `ddt/view/caddyII/bead/BeadViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { RightView } from "../RightView";
import { SelectedButtonGroup } from "../../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { Shape } from "@ddt/flash/display/Shape";
import { BeadItem } from "./BeadItem";
import { BeadCell } from "./BeadCell";
import { EquipType } from "../../../data/EquipType";
import { ItemManager } from "../../../manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../manager/PlayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../../manager/SharedManager";
import { BagEvent } from "../../../events/BagEvent";
import { CaddyModel } from "../CaddyModel";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { CaddyBagView } from "../CaddyBagView";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { SocketManager } from "../../../manager/SocketManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { EffectManager } from "../../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../../com/pickgliss/effect/EffectTypes";
import { EffectColorType } from "../../../../com/pickgliss/effect/EffectColorType";
import { TweenMax } from "../../../../com/greensock/TweenMax";
import { Elastic } from "../../../../com/greensock/easing/Elastic";
import { setTimeout } from "@ddt/flash/utils/functions";
import { CaddyEvent } from "../CaddyEvent";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { HBox } from "../../../../com/pickgliss/ui/controls/container/HBox";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { MovieImage } from "../../../../com/pickgliss/ui/image/MovieImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { LookTrophy } from "../LookTrophy";
import type { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";
import type { IEffect } from "../../../../com/pickgliss/effect/IEffect";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Image } from "../../../../com/pickgliss/ui/image/Image";
import type { QuickBuyBead } from "./QuickBuyBead";
import type { CardBoxQuickBuy } from "./CardBoxQuickBuy";
import type { Point } from "@ddt/flash/geom/Point";

export class BeadViewII extends RightView {
  declare _bg: Scale9CornerImage;
  declare _gridBGI: ScaleBitmapImage;
  declare _gridBGII: ScaleBitmapImage;
  declare _openBtn: BaseButton;
  declare _itemContainer: HBox;
  declare _itemGroup: SelectedButtonGroup;
  declare _turnBG: ScaleFrameImage;
  declare _movie: MovieImage;
  declare _goodsNameTxt: FilterFrameText;
  declare _selectCell: BaseCell;
  declare _selectSprite: Sprite;
  declare _lookTrophy: LookTrophy;
  declare _selectGoodsInfo: InventoryItemInfo;
  declare _selectItem: number;
  declare _turnSprite: Sprite;
  declare _effect: IEffect;
  declare _startY: number;
  declare _endFrame: number;
  declare _clickNumber: number;
  declare _nodeImage: Bitmap;
  declare _turnItemShape: Shape;
  declare _cellId: any[];
  declare _smeltBeadCell: BeadItem;
  declare _beadQuickBuyBtn: BaseButton;
  declare _turnCell: BeadCell;
  declare _hasCell: boolean;
  declare _localAutoOpen: boolean;

  static readonly BeadFromSmelt: number = -1;
  static readonly Bead: number = 1;
  static readonly OFFER_TURNSPRITE: number = 5;
  static readonly SCALE_NUMBER: number = 0;
  static readonly SELECT_SCALE_NUMBER: number = 0;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  setType(param1: number): void {
    param1 |= 0;
    this._type = param1;
    if (EquipType.isBeadFromSmeltByID(this._type) || this._type == EquipType.MYSTICAL_CARDBOX) {
      this.clearCell();
      this.createBead();
      this.updateBead();
      this._nodeImage.visible = false;
      this._beadQuickBuyBtn.visible = true;
    }
    else if (this._type == EquipType.MY_CARDBOX) {
      this.clearCell();
      this.createBead();
      this.updateBead();
      this._nodeImage.visible = false;
      this._beadQuickBuyBtn.visible = false;
    }
    else if (this._type == EquipType.CARD_CARTON) {
      this.clearCell();
      this.createBead();
      this.updateBead();
      this._nodeImage.visible = false;
      this._beadQuickBuyBtn.visible = true;
    }
    else {
      this.clearBead();
      this.createCell();
      this._nodeImage.visible = true;
      this._beadQuickBuyBtn.visible = false;
    }
  }

  createCell(): void {
    var _loc1_: number = 0;
    var _loc2_: BeadItem = null;
    _loc1_ = 0;
    _loc2_ = null;
    if (this._hasCell) {
      return;
    }
    _loc1_ = 0;
    while (_loc1_ < this._cellId.length) {
      _loc2_ = new BeadItem();
      _loc2_.info = ItemManager.Instance.getTemplateById(this._cellId[_loc1_]);
      _loc2_.buttonMode = true;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "_itemClick"));
      this._itemContainer.addChild(_loc2_);
      this._itemGroup.addSelectItem(_loc2_);
      _loc2_.count = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._cellId[_loc1_]);
      _loc1_++;
    }
    this._hasCell = true;
  }

  updateCell(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemContainer.numChildren) {
      ($as(this._itemContainer.getChildAt(_loc1_), BeadItem)).count = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._cellId[_loc1_]);
      _loc1_++;
    }
  }

  clearCell(): void {
    var _loc1_: BeadItem = null;
    while (this._itemContainer.numChildren > 0) {
      _loc1_ = $as(this._itemContainer.getChildAt(0), BeadItem);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "_itemClick"));
      ObjectUtils.disposeObject(_loc1_);
      this._itemGroup.removeSelectItem(_loc1_);
      _loc1_ = null;
    }
    this._hasCell = false;
  }

  createBead(): void {
    this._smeltBeadCell = ComponentFactory.Instance.creatCustomObject("bead.SmeltBeadCell");
    this._smeltBeadCell.mouseEnabled = false;
    this._smeltBeadCell.info = ItemManager.Instance.getTemplateById(this._type);
    this.addChild(this._smeltBeadCell);
    if (this._type == EquipType.MY_CARDBOX) {
      this._smeltBeadCell.x = 124;
      this._smeltBeadCell.y = 264;
    }
    this._turnCell.info = ItemManager.Instance.getTemplateById(this._type);
    this.creatTweenMagnify();
  }

  updateBead(): void {
    this._smeltBeadCell.count = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._type);
  }

  clearBead(): void {
    if (this._smeltBeadCell) {
      ObjectUtils.disposeObject(this._smeltBeadCell);
      this._smeltBeadCell = null;
    }
  }

  updateItemShape(): void {
    this._turnCell.x = this._turnCell.width / -2;
    this._turnCell.y = this._turnCell.height * -1 + BeadViewII.OFFER_TURNSPRITE;
  }

  initView(): void {
    this._itemGroup = new SelectedButtonGroup();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.rightBG");
    this._gridBGI = ComponentFactory.Instance.creatComponentByStylename("bead.rightGridBGI");
    this._gridBGII = ComponentFactory.Instance.creatComponentByStylename("caddy.rightGridBGII");
    this._openBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.OpenBtn");
    this._itemContainer = ComponentFactory.Instance.creatComponentByStylename("bead.selectBox");
    this._lookTrophy = ComponentFactory.Instance.creatCustomObject("caddyII.LookTrophy");
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.openBG");
    var _loc2_: Image = ComponentFactory.Instance.creatComponentByStylename("bead.fontII");
    this._nodeImage = ComponentFactory.Instance.creatBitmap("asset.bead.selectNode");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.goodsNameBG");
    this._goodsNameTxt = ComponentFactory.Instance.creatComponentByStylename("bead.goodsNameTxt");
    this._turnSprite = ComponentFactory.Instance.creatCustomObject("bead.turnSprite");
    this._turnBG = ComponentFactory.Instance.creatComponentByStylename("bead.turnBG");
    this._turnCell = new BeadCell();
    this._movie = ComponentFactory.Instance.creatComponentByStylename("bead.movieAsset");
    var _loc4_: number = 0;
    while (_loc4_ < this._movie.movie.currentLabels.length) {
      if (this._movie.movie.currentLabels[_loc4_].name == "endFrame") {
        this._endFrame = int(this._movie.movie.currentLabels[_loc4_].frame);
      }
      _loc4_++;
    }
    this._beadQuickBuyBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.bead.QuickBuyButton");
    this.addChild(this._bg);
    this.addChild(this._gridBGI);
    this.addChild(this._gridBGII);
    this.addChild(this._openBtn);
    this.addChild(this._itemContainer);
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this.addChild(this._nodeImage);
    this.addChild(_loc3_);
    this.addChild(this._goodsNameTxt);
    this._turnSprite.addChild(this._turnCell);
    this.addChild(this._turnSprite);
    this.addChild(this._beadQuickBuyBtn);
    this._autoCheck = ComponentFactory.Instance.creatComponentByStylename("AutoOpenButton");
    this._localAutoOpen = this._autoCheck.selected = SharedManager.Instance.autoBead;
    this.addChild(this._autoCheck);
    this._turnBG.setFrame(1);
    this._startY = this._turnSprite.y;
    this.createSelectCell();
    this.addChild(this._movie);
    this._movie.movie.stop();
    this._movie.visible = false;
    this.updateItemShape();
    this.creatEffect();
    this.createCell();
  }

  initEvents(): void {
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "_update"));
    CaddyModel.instance.addEventListener(CaddyModel.BEADTYPE_CHANGE, $m(this, "_beadTypeChange"));
    this._openBtn.addEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._movie.movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._beadQuickBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__beadQuickBuy"));
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
  }

  __selectedChanged(param1: Event): void {
    SharedManager.Instance.autoBead = this._localAutoOpen = this._autoCheck.selected;
  }

  __beadQuickBuy(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.showQuickBuyBead();
  }

  showQuickBuyBead(): void {
    var _loc1_: QuickBuyBead = null;
    var _loc2_: CardBoxQuickBuy = null;
    if (this._type != EquipType.MYSTICAL_CARDBOX && this._type != EquipType.MY_CARDBOX && this._type != EquipType.CARD_CARTON) {
      _loc1_ = ComponentFactory.Instance.creatCustomObject("bead.QuickBuyBead");
      if (EquipType.isAttackBeadFromSmeltByID(this._type)) {
        _loc1_.show(0);
      }
      else if (EquipType.isDefenceBeadFromSmeltByID(this._type)) {
        _loc1_.show(1);
      }
      else if (EquipType.isAttributeBeadFromSmeltByID(this._type)) {
        _loc1_.show(2);
      }
      else {
        _loc1_.show(this._clickNumber);
      }
    }
    else {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("bead.CardBoxQuickBuy");
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __buyGoods(param1: Event): void {
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "_update"));
    CaddyModel.instance.removeEventListener(CaddyModel.BEADTYPE_CHANGE, $m(this, "_beadTypeChange"));
    this._openBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._movie.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._beadQuickBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__beadQuickBuy"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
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
    this.addChild(this._selectSprite);
    this._selectSprite.visible = false;
  }

  _update(param1: BagEvent): void {
    if (EquipType.isBeadFromSmeltByID(this._type) || this._type == EquipType.MYSTICAL_CARDBOX || this._type == EquipType.MY_CARDBOX || this._type == EquipType.CARD_CARTON) {
      this.updateBead();
    }
    else {
      this.updateCell();
    }
  }

  _beadTypeChange(param1: Event): void {
    if (!EquipType.isBeadFromSmeltByID(CaddyModel.instance.beadType) && CaddyModel.instance.beadType != EquipType.MYSTICAL_CARDBOX && CaddyModel.instance.beadType != EquipType.MY_CARDBOX && CaddyModel.instance.beadType != EquipType.CARD_CARTON) {
      this._itemGroup.selectIndex = this.selectItem = CaddyModel.instance.beadType;
      this._goodsNameTxt.text = ItemManager.Instance.getTemplateById(this._cellId[this.selectItem]).Name;
    }
    else {
      this._goodsNameTxt.text = ItemManager.Instance.getTemplateById(CaddyModel.instance.beadType).Name;
    }
  }

  openImp(): void {
    var _loc1_: BaseAlerFrame = null;
    if (EquipType.isBeadFromSmeltByID(this._type) || this._type == EquipType.MYSTICAL_CARDBOX || this._type == EquipType.MY_CARDBOX || this._type == EquipType.CARD_CARTON) {
      if (this._smeltBeadCell.count > 0) {
        if (CaddyModel.instance.bagInfo.itemNumber >= CaddyBagView.SUM_NUMBER) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.FullBag"));
        }
        else {
          this._openBtn.enable = false;
          this._localAutoOpen = SharedManager.Instance.autoBead;
          SocketManager.Instance.out.sendOpenDead(CaddyModel.instance.bagInfo.BagType, -2, this._type);
        }
      }
      else {
        if (this._type != EquipType.MYSTICAL_CARDBOX && this._type != EquipType.MY_CARDBOX && this._type != EquipType.CARD_CARTON) {
          _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bead.buyNode"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          _loc1_.moveEnable = false;
          _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
          return;
        }
        if (this._type == EquipType.MY_CARDBOX) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bead.buyNoCardBox1"));
        }
        else {
          if (this._type != EquipType.CARD_CARTON) {
            _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bead.buyNoCardBox"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
            _loc1_.moveEnable = false;
            _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
            return;
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bead.buyNoCardBox2"));
        }
      }
    }
    else {
      if (($as(this._itemContainer.getChildAt(this._selectItem), BeadItem)).count <= 0) {
        this._clickNumber = this._selectItem;
        _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bead.buyNode"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc1_.moveEnable = false;
        _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
        return;
      }
      if (CaddyModel.instance.bagInfo.itemNumber >= CaddyBagView.SUM_NUMBER) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.FullBag"));
      }
      else {
        this._openBtn.enable = false;
        this._localAutoOpen = SharedManager.Instance.autoBead;
        SocketManager.Instance.out.sendOpenDead(CaddyModel.instance.bagInfo.BagType, -2, this._cellId[this._selectItem]);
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

  __frameHandler(param1: Event): void {
    if (this._movie.movie.currentFrame == this._endFrame) {
      this._selectSprite.visible = true;
      this._goodsNameTxt.text = this._selectGoodsInfo.Name;
      this.creatTweenSelectMagnify();
    }
  }

  _itemClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    this._clickNumber = this._itemContainer.getChildIndex($as(param1.currentTarget, BeadItem));
    this._itemGroup.selectIndex = this.selectItem = this._clickNumber;
    if (($as(this._itemContainer.getChildAt(this._clickNumber), BeadItem)).count <= 0) {
      this._localAutoOpen = false;
      param1.stopImmediatePropagation();
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bead.buyNode"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      return;
    }
  }

  _response(param1: FrameEvent): void {
    ObjectUtils.disposeObject(param1.currentTarget);
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.showQuickBuyBead();
    }
  }

  _responseI(param1: FrameEvent): void {
    var _loc2_: QuickBuyBead = null;
    ObjectUtils.disposeObject(param1.currentTarget);
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("bead.QuickBuyBead");
      _loc2_.show(this._clickNumber);
    }
  }

  creatEffect(): void {
    this._effect = EffectManager.Instance.creatEffect(EffectTypes.Linear_SHINER_ANIMATION, this._turnCell, { "color": EffectColorType.GOLD, "speed": 0.4, "blurWidth": 10, "intensity": 40, "strength": 0.6 });
    this._effect.play();
  }

  creatTweenMagnify(): void {
    TweenMax.killTweensOf(this._turnSprite);
    this._turnSprite.scaleY = 1;
    this._turnSprite.scaleX = 1;
    this._turnSprite.y = this._startY;
    TweenMax.from(this._turnSprite, 0.5, { "scaleX": BeadViewII.SCALE_NUMBER, "scaleY": BeadViewII.SCALE_NUMBER });
    TweenMax.to(this._turnSprite, 0.4, { "delay": 0.5, "y": this._startY + 4, "repeat": -1, "yoyo": true });
  }

  creatTweenSelectMagnify(): void {
    TweenMax.from(this._selectSprite, 0.7, { "scaleX": BeadViewII.SELECT_SCALE_NUMBER, "scaleY": BeadViewII.SELECT_SCALE_NUMBER, "y": 320, "alpha": 20, "onComplete": $m(this, "_moveOk"), "ease": $m(Elastic, "easeOut") });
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
    if (EquipType.isBeadFromSmeltByID(this._type) || this._type == EquipType.MYSTICAL_CARDBOX || this._type == EquipType.MY_CARDBOX || this._type == EquipType.CARD_CARTON) {
      if (this._goodsNameTxt) {
        this._goodsNameTxt.text = ItemManager.Instance.getTemplateById(this._type).Name;
      }
    }
    else if (this._goodsNameTxt) {
      this._goodsNameTxt.text = ItemManager.Instance.getTemplateById(this._cellId[this.selectItem]).Name;
    }
  }

  set selectItem(param1: number) {
    param1 |= 0;
    if (this._selectItem == param1) {
      return;
    }
    this._selectItem = param1;
    this._turnCell.info = ItemManager.Instance.getTemplateById(this._cellId[this.selectItem]);
    EffectManager.Instance.removeEffect(this._effect);
    this.creatTweenMagnify();
    this.creatEffect();
    CaddyModel.instance.beadType = int(this._cellId[this._selectItem]);
  }

  get selectItem(): number {
    return this._selectItem;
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
  }

  setSelectGoodsInfo(param1: InventoryItemInfo): void {
    SoundManager.instance.play("139");
    this._selectGoodsInfo = param1;
    this._turnSprite.visible = false;
    this._movie.visible = true;
    this._movie.movie.play();
    this._selectCell.info = this._selectGoodsInfo;
    this._startTurn();
  }

  _startTurn(): void {
    var _loc1_: CaddyEvent = new CaddyEvent(RightView.START_TURN);
    _loc1_.info = this._selectGoodsInfo;
    this.dispatchEvent(_loc1_);
  }

  get openBtnEnable(): boolean {
    return this._openBtn.enable;
  }

  dispose(): void {
    var _loc1_: BeadItem = null;
    this.removeEvents();
    TweenMax.killTweensOf(this._turnSprite);
    TweenMax.killTweensOf(this._selectSprite);
    while (this._itemContainer.numChildren > 0) {
      _loc1_ = $as(this._itemContainer.getChildAt(0), BeadItem);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "_itemClick"));
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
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
    if (this._nodeImage) {
      ObjectUtils.disposeObject(this._nodeImage);
    }
    this._nodeImage = null;
    if (this._openBtn) {
      ObjectUtils.disposeObject(this._openBtn);
    }
    this._openBtn = null;
    if (this._itemContainer) {
      ObjectUtils.disposeObject(this._itemContainer);
    }
    this._itemContainer = null;
    if (this._turnBG) {
      ObjectUtils.disposeObject(this._turnBG);
    }
    this._turnBG = null;
    if (this._movie) {
      ObjectUtils.disposeObject(this._movie);
    }
    this._movie = null;
    if (this._goodsNameTxt) {
      ObjectUtils.disposeObject(this._goodsNameTxt);
    }
    this._goodsNameTxt = null;
    if (this._selectCell) {
      ObjectUtils.disposeObject(this._selectCell);
    }
    this._selectCell = null;
    if (this._selectSprite) {
      ObjectUtils.disposeObject(this._selectSprite);
    }
    this._selectSprite = null;
    if (this._lookTrophy) {
      ObjectUtils.disposeObject(this._lookTrophy);
    }
    this._lookTrophy = null;
    if (this._itemGroup) {
      ObjectUtils.disposeObject(this._itemGroup);
    }
    this._itemGroup = null;
    ObjectUtils.disposeObject(this._autoCheck);
    this._autoCheck = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BeadViewII, "ddt.view.caddyII.bead.BeadViewII", {
  fields(this: BeadViewII) {
    this._bg ??= null;
    this._gridBGI ??= null;
    this._gridBGII ??= null;
    this._openBtn ??= null;
    this._itemContainer ??= null;
    this._itemGroup ??= null;
    this._turnBG ??= null;
    this._movie ??= null;
    this._goodsNameTxt ??= null;
    this._selectCell ??= null;
    this._selectSprite ??= null;
    this._lookTrophy ??= null;
    this._selectGoodsInfo ??= null;
    this._selectItem = -1;
    this._turnSprite ??= null;
    this._effect ??= null;
    this._startY ??= NaN;
    this._endFrame ??= 0;
    this._clickNumber ??= 0;
    this._nodeImage ??= null;
    this._turnItemShape ??= null;
    this._cellId ??= null;
    this._smeltBeadCell ??= null;
    this._beadQuickBuyBtn ??= null;
    this._turnCell ??= null;
    this._hasCell = false;
    this._localAutoOpen ??= false;
    this._cellId = [EquipType.BEAD_ATTACK, EquipType.BEAD_DEFENSE, EquipType.BEAD_ATTRIBUTE];
  },
  describe: "a:selectItem:int:readwrite;a:openBtnEnable:Boolean:readonly",
});
