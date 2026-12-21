// Gerado de `ddt/view/caddyII/card/CardViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { RightView } from "../RightView";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../../manager/SharedManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { DictionaryEvent } from "../../../../road7th/data/DictionaryEvent";
import { BagEvent } from "../../../events/BagEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { ItemManager } from "../../../manager/ItemManager";
import { Shape } from "@ddt/flash/display/Shape";
import { EffectManager } from "../../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../../com/pickgliss/effect/EffectTypes";
import { EffectColorType } from "../../../../com/pickgliss/effect/EffectColorType";
import { TweenLite } from "../../../../com/greensock/TweenLite";
import { Elastic } from "../../../../com/greensock/easing/Elastic";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { SocketManager } from "../../../manager/SocketManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MovieImage } from "../../../../com/pickgliss/ui/image/MovieImage";
import type { IEffect } from "../../../../com/pickgliss/effect/IEffect";
import type { BeadItem } from "../bead/BeadItem";
import type { ItemTemplateInfo } from "../../../data/goods/ItemTemplateInfo";
import type { Image } from "../../../../com/pickgliss/ui/image/Image";
import type { CardInfo } from "../../../../cardSystem/data/CardInfo";
import type { DictionaryData } from "../../../../road7th/data/DictionaryData";
import type { Point } from "@ddt/flash/geom/Point";
import type { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";

export class CardViewII extends RightView {
  declare _bg: Scale9CornerImage;
  declare _bg1: Scale9CornerImage;
  declare _gridBGI: ScaleBitmapImage;
  declare _gridBGII: ScaleBitmapImage;
  declare _openBtn: BaseButton;
  declare _turnBG: Bitmap;
  declare _goodsNameTxt: FilterFrameText;
  declare _turnSprite: Sprite;
  declare _movie: MovieImage;
  declare _effect: IEffect;
  declare _selectCell: BaseCell;
  declare _selectSprite: Sprite;
  declare _cardItem: BeadItem;
  declare _cardNumberTxt: FilterFrameText;
  declare _endFrame: number;
  declare _startY: number;
  declare _cardID: number;
  declare _cardPlace: number;
  declare _haveCardNumber: number;
  declare _cardInfo: ItemTemplateInfo;
  declare _selectGoodsInfo: ItemTemplateInfo;
  declare _localAutoOpen: boolean;
  declare winTime: number;

  static _instance: CardViewII = null;
  static readonly CARD_TURNSPRITE: number = 5;
  static readonly SCALE_NUMBER: number = 0.1;
  static readonly SELECT_SCALE_NUMBER: number = 0.05;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  static get instance(): CardViewII {
    if (CardViewII._instance == null) {
      CardViewII._instance = new CardViewII();
    }
    return CardViewII._instance;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.rightBG");
    this._gridBGI = ComponentFactory.Instance.creatComponentByStylename("bead.rightGridBGI");
    this._gridBGII = ComponentFactory.Instance.creatComponentByStylename("caddy.rightGridBGII");
    this._openBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.OpenBtn");
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.openBG");
    var _loc2_: Image = ComponentFactory.Instance.creatComponentByStylename("bead.fontII");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.card.getFontBG");
    var _loc4_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.card.getFont");
    var _loc5_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.bead.goodsNameBG");
    this._cardItem = ComponentFactory.Instance.creatCustomObject("card.cardCell");
    this._cardNumberTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.card.cardNumber");
    this._goodsNameTxt = ComponentFactory.Instance.creatComponentByStylename("bead.goodsNameTxt");
    this._turnSprite = ComponentFactory.Instance.creatCustomObject("bead.turnSprite");
    this._turnBG = ComponentFactory.Instance.creatBitmap("asset.card.turnBG");
    this._movie = ComponentFactory.Instance.creatComponentByStylename("bead.movieAsset");
    var _loc6_: number = 0;
    while (_loc6_ < this._movie.movie.currentLabels.length) {
      if (this._movie.movie.currentLabels[_loc6_].name == "endFrame") {
        this._endFrame = int(this._movie.movie.currentLabels[_loc6_].frame);
      }
      _loc6_++;
    }
    this.addChild(this._bg);
    this.addChild(this._gridBGI);
    this.addChild(this._gridBGII);
    this.addChild(this._openBtn);
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this.addChild(_loc3_);
    this.addChild(_loc4_);
    this.addChild(this._cardNumberTxt);
    this._cardNumberTxt.text = "0";
    this.addChild(_loc5_);
    this.addChild(this._goodsNameTxt);
    this.addChild(this._cardItem);
    this.addChild(this._turnSprite);
    this._turnBG.x = this._turnBG.width / -2;
    this._turnBG.y = this._turnBG.height * -1 + CardViewII.CARD_TURNSPRITE;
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
  }

  initEvents(): void {
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.ADD, $m(this, "_updateCaddyBag"));
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "_updateCaddyBag"));
    PlayerManager.Instance.Self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "_update"));
    this._movie.movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._openBtn.addEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.ADD, $m(this, "_updateCaddyBag"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "_updateCaddyBag"));
    PlayerManager.Instance.Self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "_update"));
    this._movie.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._openBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_openClick"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
  }

  _update(param1: BagEvent): void {
    this._cardItem.count = PlayerManager.Instance.Self.Bag.getItemCountByTemplateId(this._cardID);
  }

  _updateCaddyBag(param1: DictionaryEvent): void {
    var _loc2_: number = this.haveCardNumber(int(this._cardInfo.Property5));
    if (_loc2_ > this._haveCardNumber) {
      this._cardNumberTxt.text = (int(this._cardNumberTxt.text) + _loc2_ - this._haveCardNumber).toString();
      this._haveCardNumber = _loc2_;
      this.moviePlay();
    }
  }

  _openClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.openImp();
  }

  __selectedChanged(param1: Event): void {
    SharedManager.Instance.autoOfferPack = this._localAutoOpen = this._autoCheck.selected;
  }

  setCard(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._cardID = param1;
    this._cardPlace = param2;
    this._cardInfo = ItemManager.Instance.getTemplateById(this._cardID);
    this._cardItem.info = this._cardInfo;
    this._cardItem.count = PlayerManager.Instance.Self.Bag.getItemCountByTemplateId(this._cardID);
    this._selectGoodsInfo = ItemManager.Instance.getTemplateById(int(this._cardInfo.Property5));
    this._haveCardNumber = this.haveCardNumber(int(this._cardInfo.Property5));
    this.creatTweenMagnify();
  }

  setCardBox(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._cardID = param1;
    this._cardPlace = param2;
    this._cardInfo = ItemManager.Instance.getTemplateById(this._cardID);
    this._cardItem.info = this._cardInfo;
    this._update(null);
    this._selectGoodsInfo = ItemManager.Instance.getTemplateById(int(this._cardInfo.Property5));
    this._haveCardNumber = this.haveCardNumber(int(this._cardInfo.Property5));
    this.creatTweenMagnify();
  }

  haveCardNumber(param1: number): number {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: CardInfo = null;
    var _loc2_: DictionaryData = PlayerManager.Instance.Self.cardBagDic;
    for (_loc4_ of $each(_loc2_)) {
      if (_loc4_.TemplateID == param1) {
        _loc3_ += _loc4_.Count;
      }
    }
    return _loc3_;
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

  creatEffect(): void {
    this._effect = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._turnBG, { "color": EffectColorType.GOLD, "speed": 0.4, "blurWidth": 10, "intensity": 40, "strength": 0.6 });
    this._effect.play();
  }

  creatTweenMagnify(): void {
    TweenLite.killTweensOf(this._turnSprite);
    this._turnSprite.scaleY = 1;
    this._turnSprite.scaleX = 1;
    this._turnSprite.y = this._startY;
    TweenLite.from(this._turnSprite, 0.5, { "scaleX": CardViewII.SCALE_NUMBER, "scaleY": CardViewII.SCALE_NUMBER });
    TweenLite.to(this._turnSprite, 0.4, { "delay": 0.5, "y": this._startY + 4, "repeat": -1, "yoyo": true });
  }

  creatTweenSelectMagnify(): void {
    this._selectSprite.x = 164;
    this._selectSprite.y = 125;
    this._selectSprite.scaleY = 1;
    this._selectSprite.scaleX = 1;
    TweenLite.from(this._selectSprite, 0.7, { "scaleX": CardViewII.SELECT_SCALE_NUMBER, "scaleY": CardViewII.SELECT_SCALE_NUMBER, "y": 320, "alpha": 20, "onComplete": $m(this, "_moveOk"), "ease": $m(Elastic, "easeOut") });
  }

  _moveOk(): void {
    TweenLite.to(this._selectSprite, 0.3, { "scaleX": 1.5, "scaleY": 1.5, "repeat": 1, "yoyo": true });
    TweenLite.to(this._selectSprite, 0.3, { "delay": 0.3, "scaleX": CardViewII.SCALE_NUMBER, "scaleY": CardViewII.SCALE_NUMBER, "x": 550, "y": 360 });
    this.winTime = setTimeout($m(this, "_toMove"), 800);
  }

  _toMove(): void {
    TweenLite.killTweensOf(this._selectSprite);
    if (this._selectCell) {
      this._selectCell.info = null;
    }
    if (this._selectSprite) {
      this._selectSprite.visible = false;
      this._selectSprite.x = 164;
      this._selectSprite.y = 125;
      this._selectSprite.scaleY = 1;
      this._selectSprite.scaleX = 1;
    }
    if (this._goodsNameTxt) {
      this._goodsNameTxt.text = "";
    }
    this.again();
  }

  openImp(): void {
    if (this._cardItem) {
      if (this.haveCardNumber(int(this._cardInfo.Property5)) >= 997) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.moreCard"));
        this._openBtn.enable = true;
        return;
      }
      if (this._cardItem.count > 0) {
        this._openBtn.enable = false;
        this._localAutoOpen = SharedManager.Instance.autoOfferPack;
        SocketManager.Instance.out.sendOpenCardBox(this.getCardPlace(this._cardPlace), 1);
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.noCard"));
      }
    }
  }

  getCardPlace(param1: number): number {
    param1 |= 0;
    var _loc3_: InventoryItemInfo = null;
    var _loc2_: any[] = PlayerManager.Instance.Self.Bag.findCellsByTempleteID(this._cardID);
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.Place == param1) {
        return param1;
      }
    }
    return int(_loc2_[0].Place);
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

  moviePlay(): void {
    SoundManager.instance.play("139");
    this._openBtn.enable = false;
    this._turnSprite.visible = false;
    this._movie.visible = true;
    this._movie.movie.play();
  }

  __frameHandler(param1: Event): void {
    if (this._movie.movie.currentFrame == this._endFrame) {
      this._selectSprite.visible = true;
      this._goodsNameTxt.text = this._selectGoodsInfo.Name;
      if (this._selectCell) {
        this._selectCell.info = this._selectGoodsInfo;
      }
      this.creatTweenSelectMagnify();
    }
  }

  get closeEnble(): boolean {
    return this._openBtn.enable;
  }

  dispose(): void {
    this.removeEvents();
    clearTimeout(this.winTime);
    TweenLite.killTweensOf(this._turnSprite);
    TweenLite.killTweensOf(this._selectSprite);
    this._cardInfo = null;
    this._selectGoodsInfo = null;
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
    if (this._turnBG) {
      ObjectUtils.disposeObject(this._turnBG);
    }
    this._turnBG = null;
    if (this._goodsNameTxt) {
      ObjectUtils.disposeObject(this._goodsNameTxt);
    }
    this._goodsNameTxt = null;
    if (this._turnSprite) {
      ObjectUtils.disposeObject(this._turnSprite);
    }
    this._turnSprite = null;
    if (this._movie) {
      this._movie.movie.stop();
      ObjectUtils.disposeObject(this._movie);
      this._movie = null;
    }
    if (this._effect) {
      ObjectUtils.disposeObject(this._effect);
    }
    this._effect = null;
    if (this._selectCell) {
      ObjectUtils.disposeObject(this._selectCell);
    }
    this._selectCell = null;
    if (this._selectSprite) {
      ObjectUtils.disposeObject(this._selectSprite);
    }
    this._selectSprite = null;
    if (this._cardItem) {
      ObjectUtils.disposeObject(this._cardItem);
    }
    this._cardItem = null;
    if (this._cardNumberTxt) {
      ObjectUtils.disposeObject(this._cardNumberTxt);
    }
    this._cardNumberTxt = null;
    if (this._autoCheck) {
      ObjectUtils.disposeObject(this._autoCheck);
    }
    this._autoCheck = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardViewII, "ddt.view.caddyII.card.CardViewII", {
  fields(this: CardViewII) {
    this._bg ??= null;
    this._bg1 ??= null;
    this._gridBGI ??= null;
    this._gridBGII ??= null;
    this._openBtn ??= null;
    this._turnBG ??= null;
    this._goodsNameTxt ??= null;
    this._turnSprite ??= null;
    this._movie ??= null;
    this._effect ??= null;
    this._selectCell ??= null;
    this._selectSprite ??= null;
    this._cardItem ??= null;
    this._cardNumberTxt ??= null;
    this._endFrame ??= 0;
    this._startY ??= 0;
    this._cardID ??= 0;
    this._cardPlace ??= 0;
    this._haveCardNumber ??= 0;
    this._cardInfo ??= null;
    this._selectGoodsInfo ??= null;
    this._localAutoOpen ??= false;
    this.winTime ??= 0;
  },
  describe: "a:closeEnble:Boolean:readonly",
});
