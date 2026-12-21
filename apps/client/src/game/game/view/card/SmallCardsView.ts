// Gerado de `game/view/card/SmallCardsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LuckyCard } from "./LuckyCard";
import { Point } from "@ddt/flash/geom/Point";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { CardCountDown } from "./CardCountDown";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { GameManager } from "../../GameManager";
import { RoomManager } from "../../../room/RoomManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { Event } from "@ddt/flash/events/Event";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Quint } from "../../../com/greensock/easing/Quint";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { GameInfo } from "../../model/GameInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Player } from "../../model/Player";

export class SmallCardsView extends Sprite {
  declare _cards: LuckyCard[];
  declare _posArr: Point[];
  declare _gameInfo: GameInfo;
  declare _roomInfo: RoomInfo;
  declare _resultCards: any[];
  declare _selectedCnt: number;
  declare _selectCompleted: boolean;
  declare _countDownView: CardCountDown;
  declare _countDownTime: number;
  declare _cardCnt: number;
  declare _cardColumns: number;
  declare _viewTime: number;
  declare _timerForView: Timer;
  declare _title: Bitmap;
  declare _onAllComplete: number;
  declare _canTakeOut: boolean;

  static readonly SMALL_CARD_TIME: number = 5;
  static readonly SMALL_CARD_CNT: number = 9;
  static readonly SMALL_CARD_COLUMNS: number = 3;
  static readonly SMALL_CARD_MAX_SELECTED_CNT: number = 1;
  static readonly SMALL_CARD_REQUEST_CARD: number = 100;
  static readonly SMALL_CARD_VIEW_TIME: number = 1;
  static readonly ON_ALL_COMPLETE_CNT: number = 2;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._selectedCnt = 0;
    this._selectCompleted = false;
    this._timerForView = new Timer(1000, this._viewTime);
    this._timerForView.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerForViewComplete"));
    this._cards = [];
    this._posArr = [];
    this._gameInfo = GameManager.Instance.Current;
    this._roomInfo = RoomManager.Instance.current;
    this._resultCards = this._gameInfo.resultCard.concat();
    this._title = ComponentFactory.Instance.creatBitmap("asset.takeoutCard.TitleBitmap");
    this._countDownView = new CardCountDown();
    PositionUtils.setPos(this._countDownView, "takeoutCard.SmallCardViewCountDownPos");
    this.addChild(this._countDownView);
    this._countDownView.tick(this._countDownTime);
    this.addChild(this._title);
    this.createCards();
    var _loc1_: number = 0;
    while (_loc1_ < this._resultCards.length) {
      this.__takeOut(this._resultCards[_loc1_]);
      _loc1_++;
    }
    this.initEvent();
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GET_CARD_GUILD)) {
      SocketManager.Instance.out.syncWeakStep(Step.GET_CARD_GUILD);
      NewHandContainer.Instance.showArrow(ArrowType.GET_CARD, -45, "trainer.getCardArrowPos", "asset.trainer.getCardTipAsset", "trainer.getCardTipPos");
    }
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "startTween"));
    if (this._countDownView) {
      this._countDownView.addEventListener(Event.COMPLETE, $m(this, "__countDownComplete"));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_TAKE_OUT, $m(this, "__takeOut"));
  }

  removeEvents(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "startTween"));
    if (this._countDownView) {
      this._countDownView.removeEventListener(Event.COMPLETE, $m(this, "__countDownComplete"));
    }
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_TAKE_OUT, $m(this, "__takeOut"));
    this._timerForView.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerForViewComplete"));
  }

  __countDownComplete(param1: Event): void {
    ++this._onAllComplete;
    if (this._countDownView) {
      this._countDownView.removeEventListener(Event.COMPLETE, $m(this, "__countDownComplete"));
    }
    if (!this._canTakeOut) {
      this._timerForView.start();
      return;
    }
    if (!this._selectCompleted && this._canTakeOut) {
      GameInSocketOut.sendBossTakeOut(SmallCardsView.SMALL_CARD_REQUEST_CARD);
      return;
    }
    if (this._onAllComplete == SmallCardsView.ON_ALL_COMPLETE_CNT) {
      this._timerForView.start();
    }
  }

  __timerForViewComplete(param1: any = null): void {
    if (this._gameInfo) {
      this._gameInfo.resetResultCard();
    }
    this._resultCards = null;
    this._timerForView.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerForViewComplete"));
    if (!this._canTakeOut) {
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
    if (this._onAllComplete == SmallCardsView.ON_ALL_COMPLETE_CNT) {
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

  createCards(): void {
    var _loc3_: Point = null;
    var _loc1_: Point = null;
    _loc3_ = null;
    var _loc4_: LuckyCard = null;
    _loc1_ = new Point(26, 25);
    var _loc2_: number = 0;
    while (_loc2_ < this._cardCnt) {
      _loc3_ = new Point();
      if (this._roomInfo.type == RoomInfo.DUNGEON_ROOM || this._roomInfo.type == RoomInfo.FRESHMAN_ROOM || this._roomInfo.type == RoomInfo.ACADEMY_DUNGEON_ROOM) {
        _loc4_ = new LuckyCard(_loc2_, LuckyCard.WITHIN_GAME_CARD);
        _loc4_.allowClick = this._canTakeOut = this._gameInfo.selfGamePlayer.BossCardCount > 0;
      }
      else if (this._roomInfo.type == RoomInfo.FIGHT_LIB_ROOM) {
        _loc4_ = new LuckyCard(_loc2_, LuckyCard.AFTER_GAME_CARD);
        _loc4_.allowClick = this._canTakeOut = true;
      }
      else {
        _loc4_ = new LuckyCard(_loc2_, LuckyCard.AFTER_GAME_CARD);
        _loc4_.allowClick = this._canTakeOut = this._gameInfo.selfGamePlayer.GetCardCount > 0;
      }
      _loc3_.x = _loc2_ % this._cardColumns * (_loc1_.x + _loc4_.width) + 87;
      _loc3_.y = int(_loc2_ / this._cardColumns) * (_loc1_.y + _loc4_.height) + 32;
      _loc4_.x = _loc1_.x + _loc4_.width + 87;
      _loc4_.y = _loc1_.y + _loc4_.height + 32;
      _loc4_.msg = LanguageMgr.GetTranslation("tank.gameover.DisableGetCard");
      this.addChild(_loc4_);
      this._posArr.push(_loc3_);
      this._cards.push(_loc4_);
      _loc2_++;
    }
  }

  __takeOut(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: boolean = false;
    var _loc4_: number = NaN;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: Player = null;
    if (this._cards.length > 0) {
      _loc2_ = param1.pkg;
      _loc3_ = _loc2_.readBoolean();
      _loc4_ = _loc2_.readByte();
      if (_loc4_ == 50) {
        return;
      }
      _loc5_ = _loc2_.readInt();
      _loc6_ = _loc2_.readInt();
      _loc7_ = this._gameInfo.findPlayer(_loc2_.extend1);
      if (_loc7_) {
        this._cards[_loc4_].play(_loc7_, _loc5_, _loc6_, false);
        if (_loc7_.isSelf) {
          ++this._onAllComplete;
          ++this._selectedCnt;
          this._selectCompleted = this._selectedCnt >= SmallCardsView.SMALL_CARD_MAX_SELECTED_CNT;
          if (this._selectCompleted) {
            this.__disabledAllCards();
          }
          if (this._onAllComplete == SmallCardsView.ON_ALL_COMPLETE_CNT) {
            this._timerForView.start();
          }
        }
      }
    }
    else {
      this._resultCards.push(param1);
    }
  }

  __disabledAllCards(param1: Event = null): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._cards.length) {
      this._cards[_loc2_].enabled = false;
      _loc2_++;
    }
  }

  startTween(param1: Event = null): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "startTween"));
    var _loc2_: number = 0;
    while (_loc2_ < SmallCardsView.SMALL_CARD_CNT) {
      TweenLite.to(this._cards[_loc2_], 0.8, { "startAt": { "x": this._posArr[4].x, "y": this._posArr[4].y }, "x": this._posArr[_loc2_].x, "y": this._posArr[_loc2_].y, "ease": $m(Quint, "easeOut"), "onComplete": $m(this, "cardTweenComplete"), "onCompleteParams": [this._cards[_loc2_]] });
      _loc2_++;
    }
  }

  cardTweenComplete(param1: LuckyCard): void {
    TweenLite.killTweensOf(param1);
    param1.enabled = true;
  }

  dispose(): void {
    var _loc1_: LuckyCard = null;
    this.removeEvents();
    for (_loc1_ of $each(this._cards)) {
      _loc1_.dispose();
    }
    ObjectUtils.disposeObject(this._countDownView);
    ObjectUtils.disposeObject(this._title);
    if (this._timerForView) {
      this._timerForView.stop();
      this._timerForView = null;
    }
    this._title = null;
    this._cards = null;
    this._posArr = null;
    this._gameInfo = null;
    this._roomInfo = null;
    this._resultCards = null;
    this._countDownView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SmallCardsView, "game.view.card.SmallCardsView", {
  implements: [Disposeable],
  fields(this: SmallCardsView) {
    this._cards ??= null;
    this._posArr ??= null;
    this._gameInfo ??= null;
    this._roomInfo ??= null;
    this._resultCards ??= null;
    this._selectedCnt ??= 0;
    this._selectCompleted ??= false;
    this._countDownView ??= null;
    this._countDownTime = 5;
    this._cardCnt = 9;
    this._cardColumns = 3;
    this._viewTime = 1;
    this._timerForView ??= null;
    this._title ??= null;
    this._onAllComplete ??= 0;
    this._canTakeOut ??= false;
  },
});
