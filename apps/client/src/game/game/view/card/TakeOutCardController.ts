// Gerado de `game/view/card/TakeOutCardController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { GameInfo } from "../../model/GameInfo";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { SmallCardsView } from "./SmallCardsView";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { Player } from "../../model/Player";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { RoomPlayer } from "../../../room/model/RoomPlayer";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MissionInfo } from "../../../ddt/data/map/MissionInfo";
import { LargeCardsView } from "./LargeCardsView";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ExpTweenManager } from "../experience/ExpTweenManager";
import { LabyrinthManager } from "../../../labyrinth/LabyrinthManager";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";

export class TakeOutCardController extends EventDispatcher {
  declare _gameInfo: GameInfo;
  declare _roomInfo: RoomInfo;
  declare _cardView: SmallCardsView;
  declare _showSmallCardView: Function;
  declare _showLargeCardView: Function;
  declare _isKicked: boolean;
  declare _disposeFunc: Function;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  setup(param1: GameInfo, param2: RoomInfo): void {
    this._gameInfo = param1;
    this._roomInfo = param2;
    this.initEvent();
    if (this._gameInfo.selfGamePlayer.hasGardGet) {
      this.drawCardGetBuff();
    }
  }

  drawCardGetBuff(): void {
  }

  set disposeFunc(param1: Function) {
    this._disposeFunc = param1;
  }

  set showSmallCardView(param1: Function) {
    this._showSmallCardView = param1;
  }

  set showLargeCardView(param1: Function) {
    this._showLargeCardView = param1;
  }

  initEvent(): void {
    this._gameInfo.addEventListener(GameInfo.REMOVE_ROOM_PLAYER, $m(this, "__removePlayer"));
    this._roomInfo.addEventListener(RoomEvent.REMOVE_PLAYER, $m(this, "__removeRoomPlayer"));
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: Player = $as(param1.data, Player);
    if (_loc2_ && _loc2_.isSelf) {
      if (this._roomInfo.type == RoomInfo.MATCH_ROOM || this._roomInfo.type == RoomInfo.CHALLENGE_ROOM) {
        StateManager.setState(StateType.ROOM_LIST);
      }
      else {
        StateManager.setState(StateType.DUNGEON_LIST);
      }
    }
  }

  __removeRoomPlayer(param1: RoomEvent): void {
    var _loc2_: RoomPlayer = $as(param1.params[0], RoomPlayer);
    if (_loc2_ && _loc2_.isSelf) {
      this._isKicked = true;
    }
  }

  tryShowCard(): void {
    if (this._gameInfo.roomType == RoomInfo.MATCH_ROOM || this._gameInfo.roomType == RoomInfo.CHALLENGE_ROOM) {
      this._cardView = new SmallCardsView();
      PositionUtils.setPos(this._cardView, "takeoutCard.SmallCardViewPos");
      this._cardView.addEventListener(Event.COMPLETE, $m(this, "__onCardViewComplete"));
      this._showSmallCardView(this._cardView);
      return;
    }
    if (this._gameInfo.selfGamePlayer.isWin) {
      if (PlayerManager.Instance.Self.Grade < 2) {
        this._gameInfo.missionInfo.tackCardType = MissionInfo.HAVE_NO_CARD;
      }
      if (this._gameInfo.missionInfo.tackCardType == MissionInfo.SMALL_TAKE_CARD) {
        this._cardView = new SmallCardsView();
        PositionUtils.setPos(this._cardView, "takeoutCard.SmallCardViewPos");
        this._cardView.addEventListener(Event.COMPLETE, $m(this, "__onCardViewComplete"));
        this._showSmallCardView(this._cardView);
      }
      else if (this._gameInfo.missionInfo.tackCardType == MissionInfo.BIG_TACK_CARD) {
        this._cardView = new LargeCardsView();
        this._cardView.addEventListener(Event.COMPLETE, $m(this, "__onCardViewComplete"));
        PositionUtils.setPos(this._cardView, "takeoutCard.LargeCardViewPos");
        this._showLargeCardView(this._cardView);
      }
      else {
        this.__onCardViewComplete();
      }
    }
    else {
      this.setState();
    }
  }

  __onCardViewComplete(param1: Event = null): void {
    if (this._cardView) {
      this._cardView.removeEventListener(Event.COMPLETE, $m(this, "__onCardViewComplete"));
    }
    this.setState();
  }

  removeEvent(): void {
    if (this._cardView) {
      this._cardView.removeEventListener(Event.COMPLETE, $m(this, "__onCardViewComplete"));
      this._cardView.dispose();
    }
    this._gameInfo.removeEventListener(GameInfo.REMOVE_ROOM_PLAYER, $m(this, "__removePlayer"));
    this._roomInfo.removeEventListener(RoomEvent.REMOVE_PLAYER, $m(this, "__removeRoomPlayer"));
  }

  dispose(): void {
    this.removeEvent();
    KeyboardManager.getInstance().isStopDispatching = false;
    SocketManager.Instance.out.sendGetTropToBag(-1);
    PlayerManager.Instance.Self.TempBag.clearnAll();
    ExpTweenManager.Instance.isPlaying = false;
    this._cardView = null;
    this._gameInfo = null;
    this._roomInfo = null;
    this._disposeFunc = null;
    this._showSmallCardView = null;
    this._showLargeCardView = null;
  }

  setState(): void {
    this._disposeFunc();
    var _loc1_: string = "";
    var _loc2_: Function = null;
    if (this._isKicked) {
      if (this._roomInfo.type == RoomInfo.MATCH_ROOM || this._roomInfo.type == RoomInfo.CHALLENGE_ROOM) {
        _loc1_ = StateType.ROOM_LIST;
      }
      else {
        _loc1_ = StateType.DUNGEON_LIST;
      }
    }
    else if (this._roomInfo.type == RoomInfo.MATCH_ROOM || this._roomInfo.type == RoomInfo.SCORE_ROOM) {
      _loc1_ = StateType.MATCH_ROOM;
    }
    else if (this._roomInfo.type == RoomInfo.RANK_ROOM) {
      _loc1_ = StateType.ROOM_LIST;
    }
    else if (this._roomInfo.type == RoomInfo.CHALLENGE_ROOM) {
      _loc1_ = StateType.CHALLENGE_ROOM;
    }
    else if (this._roomInfo.type == RoomInfo.FRESHMAN_ROOM) {
      _loc1_ = StateType.MAIN;
    }
    else if ((this._roomInfo.type == RoomInfo.DUNGEON_ROOM || this._roomInfo.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON || this._roomInfo.type == RoomInfo.ACADEMY_DUNGEON_ROOM) && this._gameInfo.hasNextMission) {
      _loc1_ = StateType.MISSION_ROOM;
    }
    else if (this._roomInfo.type == RoomInfo.FIGHT_LIB_ROOM) {
      _loc1_ = StateType.FIGHT_LIB;
    }
    else if (this._roomInfo.type == RoomInfo.NULL_ROOM) {
      _loc1_ = StateType.DUNGEON_LIST;
    }
    else if (this._roomInfo.type == RoomInfo.DUNGEON_ROOM || this._roomInfo.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON) {
      _loc1_ = StateType.DUNGEON_ROOM;
    }
    else if (this._roomInfo.type == RoomInfo.LANBYRINTH_ROOM) {
      _loc2_ = $m(LabyrinthManager.Instance, "show");
      _loc1_ = StateType.MAIN;
    }
    else if (this._roomInfo.type == RoomInfo.WORLD_BOSS_FIGHT) {
      _loc1_ = StateType.WORLDBOSS_ROOM;
    }
    else {
      _loc1_ = StateType.DUNGEON_ROOM;
    }
    StateManager.setState(_loc1_, _loc2_);
    this.dispose();
  }

}
$class(TakeOutCardController, "game.view.card.TakeOutCardController", {
  implements: [Disposeable],
  fields(this: TakeOutCardController) {
    this._gameInfo ??= null;
    this._roomInfo ??= null;
    this._cardView ??= null;
    this._showSmallCardView ??= null;
    this._showLargeCardView ??= null;
    this._isKicked ??= false;
    this._disposeFunc ??= null;
  },
  describe: "a:disposeFunc:Function:writeonly;a:showSmallCardView:Function:writeonly;a:showLargeCardView:Function:writeonly",
});
