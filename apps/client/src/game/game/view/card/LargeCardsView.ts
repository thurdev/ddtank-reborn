// Gerado de `game/view/card/LargeCardsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int, uint } from "@ddt/flash/as3";
import { SmallCardsView } from "./SmallCardsView";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { RoomManager } from "../../../room/RoomManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Point } from "@ddt/flash/geom/Point";
import { LuckyCard } from "./LuckyCard";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Quint } from "../../../com/greensock/easing/Quint";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Player } from "../../model/Player";

export class LargeCardsView extends SmallCardsView {
  declare _systemToken: boolean;
  declare _showCardInfos: any[];
  declare _instructionTxt: Bitmap;
  declare _cardGetNote: DisplayObject;

  static readonly LARGE_CARD_TIME: number = 15;
  static readonly LARGE_CARD_CNT: number = 21;
  static readonly LARGE_CARD_COLUMNS: number = 7;
  static readonly LARGE_CARD_VIEW_TIME: number = 1;

  constructor() {
    super();
  }

  init(): void {
    this._countDownTime = LargeCardsView.LARGE_CARD_TIME;
    this._cardCnt = LargeCardsView.LARGE_CARD_CNT;
    this._cardColumns = LargeCardsView.LARGE_CARD_COLUMNS;
    this._viewTime = LargeCardsView.LARGE_CARD_VIEW_TIME;
    super.init();
    PositionUtils.setPos(this._title, "takeoutCard.LargeCardViewTitlePos");
    PositionUtils.setPos(this._countDownView, "takeoutCard.LargeCardViewCountDownPos");
    this._instructionTxt = ComponentFactory.Instance.creatBitmap("asset.takeoutCard.InstructionBitmap");
    this.addChild(this._instructionTxt);
    if (this._gameInfo.selfGamePlayer.hasGardGet) {
      this.drawCardGetNote();
    }
  }

  drawCardGetNote(): void {
    this._cardGetNote = this.addChild(ComponentFactory.Instance.creat("asset.core.payBuffAsset73.note"));
    PositionUtils.setPos(this._cardGetNote, "takeoutCard.LargeCardView.CardGetNotePos");
  }

  initEvent(): void {
    super.initEvent();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SHOW_CARDS, $m(this, "__showAllCard"));
    RoomManager.Instance.addEventListener(RoomManager.PAYMENT_TAKE_CARD, $m(this, "__disabledAllCards"));
  }

  __takeOut(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: boolean = false;
    var _loc4_: number = NaN;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: boolean = false;
    var _loc8_: Player = null;
    if (this._cards.length > 0) {
      _loc2_ = param1.pkg;
      _loc3_ = _loc2_.readBoolean();
      if (!this._systemToken && _loc3_) {
        this._systemToken = true;
        this.__disabledAllCards();
      }
      _loc4_ = _loc2_.readByte();
      if (_loc4_ == 50) {
        return;
      }
      _loc5_ = _loc2_.readInt();
      _loc6_ = _loc2_.readInt();
      _loc7_ = _loc2_.readBoolean();
      _loc8_ = this._gameInfo.findPlayer(_loc2_.extend1);
      if (_loc2_.clientId == this._gameInfo.selfGamePlayer.playerInfo.ID) {
        _loc8_ = this._gameInfo.selfGamePlayer;
      }
      if (_loc8_) {
        this._cards[_loc4_].play(_loc8_, _loc5_, _loc6_, _loc7_);
        if (_loc8_.isSelf) {
          ++this._selectedCnt;
          this._selectCompleted = this._selectedCnt >= _loc8_.GetCardCount;
          if (this._selectedCnt == 2) {
            this.changeCardsToPayType();
          }
          if (this._selectedCnt >= 3) {
            this.__disabledAllCards();
            return;
          }
        }
      }
      if (_loc3_) {
        this.showAllCard();
      }
    }
    else {
      this._resultCards.push(param1);
    }
  }

  changeCardsToPayType(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._cards.length) {
      this._cards[_loc1_].isPayed = true;
      _loc1_++;
    }
  }

  __showAllCard(param1: CrazyTankSocketEvent): void {
    var _loc5_: any = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    this._showCardInfos = [];
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new Object();
      _loc5_.index = _loc2_.readByte();
      _loc5_.templateID = _loc2_.readInt();
      _loc5_.count = _loc2_.readInt();
      this._showCardInfos.push(_loc5_);
      _loc4_++;
    }
    this.showAllCard();
  }

  __timerForViewComplete(param1: any = null): void {
    this._timerForView.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerForViewComplete"));
    if (this._gameInfo) {
      this._gameInfo.resetResultCard();
    }
    this._resultCards = null;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  showAllCard(): void {
    var _loc1_: number = 0;
    LayerManager.Instance.clearnGameDynamic();
    if (this._showCardInfos && this._showCardInfos.length > 0) {
      _loc1_ = 0;
      while (_loc1_ < this._showCardInfos.length) {
        this._cards[uint(this._showCardInfos[_loc1_].index)].play(null, int(this._showCardInfos[_loc1_].templateID), this._showCardInfos[_loc1_].count, false);
        _loc1_++;
      }
    }
    this._timerForView.reset();
    this._timerForView.start();
  }

  createCards(): void {
    var _loc3_: Point = null;
    var _loc4_: LuckyCard = null;
    var _loc1_: Point = null;
    _loc3_ = null;
    _loc4_ = null;
    _loc1_ = new Point(26, 25);
    var _loc2_: number = 0;
    while (_loc2_ < this._cardCnt) {
      _loc3_ = new Point();
      _loc4_ = new LuckyCard(_loc2_, LuckyCard.AFTER_GAME_CARD);
      _loc3_.x = _loc2_ % this._cardColumns * (_loc1_.x + _loc4_.width);
      _loc3_.y = int(_loc2_ / this._cardColumns) * (_loc1_.y + _loc4_.height);
      _loc4_.x = (_loc1_.x + _loc4_.width) * 3;
      _loc4_.y = _loc1_.y + _loc4_.height;
      _loc4_.allowClick = this._gameInfo.selfGamePlayer.GetCardCount > 0;
      _loc4_.msg = LanguageMgr.GetTranslation("tank.gameover.DisableGetCard");
      this.addChild(_loc4_);
      this._posArr.push(_loc3_);
      this._cards.push(_loc4_);
      _loc2_++;
    }
  }

  startTween(param1: Event = null): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "startTween"));
    var _loc2_: number = 0;
    while (_loc2_ < LargeCardsView.LARGE_CARD_CNT) {
      TweenLite.to(this._cards[_loc2_], 0.8, { "startAt": { "x": this._posArr[10].x, "y": this._posArr[10].y }, "x": this._posArr[_loc2_].x, "y": this._posArr[_loc2_].y, "ease": $m(Quint, "easeOut"), "onComplete": $m(this, "cardTweenComplete"), "onCompleteParams": [this._cards[_loc2_]] });
      _loc2_++;
    }
  }

  __countDownComplete(param1: Event): void {
    this._countDownView.removeEventListener(Event.COMPLETE, $m(this, "__countDownComplete"));
    GameInSocketOut.sendGameTakeOut(100);
    this.__disabledAllCards();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._cardGetNote);
    this._cardGetNote = null;
    this._showCardInfos = null;
    ObjectUtils.disposeObject(this._instructionTxt);
    this._instructionTxt = null;
    super.dispose();
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SHOW_CARDS, $m(this, "__showAllCard"));
    RoomManager.Instance.removeEventListener(RoomManager.PAYMENT_TAKE_CARD, $m(this, "__disabledAllCards"));
  }

}
$class(LargeCardsView, "game.view.card.LargeCardsView", {
  fields(this: LargeCardsView) {
    this._systemToken ??= false;
    this._showCardInfos ??= null;
    this._instructionTxt ??= null;
    this._cardGetNote ??= null;
  },
});
