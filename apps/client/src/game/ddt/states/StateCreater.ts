// Gerado de `ddt/states/StateCreater.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { IStateCreator } from "./IStateCreator";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { StateType } from "./StateType";
import { LoginStateView } from "../../login/LoginStateView";
import { HallStateView } from "../../hall/HallStateView";
import { RoomLoadingState } from "../../roomLoading/RoomLoadingState";
import { RoomListController } from "../../roomList/pvpRoomList/RoomListController";
import { TofflistController } from "../../tofflist/TofflistController";
import { DungeonListController } from "../../roomList/pveRoomList/DungeonListController";
import { ConsortionControl } from "../../consortion/ConsortionControl";
import { FarmSwitchView } from "../../farm/viewx/FarmSwitchView";
import { ChurchRoomListController } from "../../church/controller/ChurchRoomListController";
import { ChurchRoomController } from "../../church/controller/ChurchRoomController";
import { ShopController } from "../../shop/ShopController";
import { MatchRoomState } from "../../room/view/states/MatchRoomState";
import { DungeonRoomState } from "../../room/view/states/DungeonRoomState";
import { ChallengeRoomState } from "../../room/view/states/ChallengeRoomState";
import { TrainerGameView } from "../../trainer/view/TrainerGameView";
import { MissionRoomState } from "../../room/view/states/MissionRoomState";
import { GameView } from "../../game/view/GameView";
import { CivilController } from "../../civil/CivilController";
import { HotSpringRoomListController } from "../../hotSpring/controller/HotSpringRoomListController";
import { HotSpringRoomController } from "../../hotSpring/controller/HotSpringRoomController";
import { FreshmanRoomState } from "../../room/view/states/FreshmanRoomState";
import { AcademyController } from "../../academy/AcademyController";
import { FightLibState } from "../../fightLib/FightLibState";
import { FightLibGameView } from "../../fightLib/view/FightLibGameView";
import { LittleHall } from "../../littleGame/LittleHall";
import { LittleGame } from "../../littleGame/LittleGame";
import { AuctionHouseController } from "../../auctionHouse/controller/AuctionHouseController";
import { LotteryContorller } from "../../lottery/LotteryContorller";
import { CardLotteryContorller } from "../../lottery/contorller/CardLotteryContorller";
import { WorldBossRoomController } from "../../worldboss/WorldBossRoomController";
import { WorldBossAwardController } from "../../worldboss/WorldBossAwardController";
import { WorldBossFightRoomState } from "../../worldboss/view/WorldBossFightRoomState";
import { LightRoadController } from "../../lightRoad/Controller/LightRoadController";
import { StateLoadingInfo } from "./StateLoadingInfo";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { PlayerManager } from "../manager/PlayerManager";
import { WorldBossManager } from "../../worldboss/WorldBossManager";
import { WorldBossRoomEvent } from "../../worldboss/event/WorldBossRoomEvent";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { UIModuleTypes } from "../data/UIModuleTypes";
import type { BaseStateView } from "./BaseStateView";

export class StateCreater {
  declare _state: Dictionary;
  declare _currentStateType: string;

  constructor() {
    $init(this);
  }

  create(param1: string): BaseStateView {
    switch (param1) {
      case StateType.LOGIN:
        return new LoginStateView();
      case StateType.MAIN:
        return new HallStateView();
      case StateType.ROOM_LOADING:
        return new RoomLoadingState();
      case StateType.ROOM_LIST:
        return new RoomListController();
      case StateType.TOFFLIST:
        return new TofflistController();
      case StateType.DUNGEON_LIST:
        return new DungeonListController();
      case StateType.CONSORTIA:
        return new ConsortionControl();
      case StateType.FARM:
        return new FarmSwitchView();
      case StateType.CHURCH_ROOM_LIST:
        return new ChurchRoomListController();
      case StateType.CHURCH_ROOM:
        return new ChurchRoomController();
      case StateType.SHOP:
        return new ShopController();
      case StateType.MATCH_ROOM:
        return new MatchRoomState();
      case StateType.DUNGEON_ROOM:
        return new DungeonRoomState();
      case StateType.CHALLENGE_ROOM:
        return new ChallengeRoomState();
      case StateType.TRAINER:
        return new TrainerGameView();
      case StateType.MISSION_ROOM:
        return new MissionRoomState();
      case StateType.FIGHTING:
        return new GameView();
      case StateType.CIVIL:
        return new CivilController();
      case StateType.HOT_SPRING_ROOM_LIST:
        return new HotSpringRoomListController();
      case StateType.HOT_SPRING_ROOM:
        return new HotSpringRoomController();
      case StateType.FRESHMAN_ROOM:
        return new FreshmanRoomState();
      case StateType.ACADEMY_REGISTRATION:
        return new AcademyController();
      case StateType.FIGHT_LIB:
        return new FightLibState();
      case StateType.FIGHT_LIB_GAMEVIEW:
        return new FightLibGameView();
      case StateType.LITTLEHALL:
        return new LittleHall();
      case StateType.LITTLEGAME:
        return new LittleGame();
      case StateType.AUCTION:
        return new AuctionHouseController();
      case StateType.LOTTERY_HALL:
        return new LotteryContorller();
      case StateType.LOTTERY_CARD:
        return new CardLotteryContorller();
      case StateType.WORLDBOSS_ROOM:
        return WorldBossRoomController.Instance;
      case StateType.WORLDBOSS_AWARD:
        return new WorldBossAwardController();
      case StateType.WORLDBOSS_FIGHT_ROOM:
        return new WorldBossFightRoomState();
      case StateType.LIGHTROAD_WINDOW:
        return LightRoadController.Instance;
      default:
        return null;
    }
  }

  createAsync(param1: string, param2: Function): void {
    var _loc4_: number = 0;
    var _loc3_: StateLoadingInfo = this.getStateLoadingInfo(param1, this.getNeededUIModuleByType(param1), param2);
    this._currentStateType = param1;
    if (_loc3_.isComplete) {
      param2(this.create(param1));
    }
    else {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onCloseLoading"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUimoduleLoadComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUimoduleLoadProgress"));
      _loc4_ = 0;
      while (_loc4_ < _loc3_.neededUIModule.length) {
        UIModuleLoader.Instance.addUIModuleImp(_loc3_.neededUIModule[_loc4_], param1);
        _loc4_++;
      }
    }
  }

  __onCloseLoading(param1: Event): void {
    if (PlayerManager.Instance.Self.Grade >= 2) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onCloseLoading"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUimoduleLoadComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUimoduleLoadProgress"));
      if (this._currentStateType == StateType.WORLDBOSS_FIGHT_ROOM) {
        WorldBossManager.Instance.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.STOPFIGHT));
      }
    }
  }

  getStateLoadingInfo(param1: string, param2: string = null, param3: Function = null): StateLoadingInfo {
    var _loc4_: StateLoadingInfo = null;
    var _loc5_: any[] = null;
    var _loc6_: number = 0;
    _loc4_ = this._state.get(param1);
    if (_loc4_ == null) {
      _loc4_ = new StateLoadingInfo();
      if (param2 != null && param2 != "") {
        _loc5_ = param2.split(",");
        _loc6_ = 0;
        while (_loc6_ < _loc5_.length) {
          _loc4_.neededUIModule.push(_loc5_[_loc6_]);
          _loc6_++;
        }
      }
      else {
        _loc4_.isComplete = true;
      }
      _loc4_.state = param1;
      _loc4_.callBack = param3;
      this._state.set(param1, _loc4_);
    }
    return _loc4_;
  }

  __onUimoduleLoadComplete(param1: UIModuleEvent): void {
    var _loc5_: BaseStateView = null;
    if (StringUtils.isEmpty(param1.state)) {
      return;
    }
    var _loc2_: StateLoadingInfo = this.getStateLoadingInfo(param1.state);
    if (_loc2_.completeedUIModule.indexOf(param1.module) == -1) {
      _loc2_.completeedUIModule.push(param1.module);
    }
    var _loc3_: boolean = true;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.neededUIModule.length) {
      if (_loc2_.completeedUIModule.indexOf(_loc2_.neededUIModule[_loc4_]) == -1) {
        _loc3_ = false;
      }
      _loc4_++;
    }
    _loc2_.isComplete = _loc3_;
    if (_loc2_.isComplete && this._currentStateType == _loc2_.state) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUimoduleLoadComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUimoduleLoadProgress"));
      UIModuleSmallLoading.Instance.hide();
      _loc5_ = this.create(param1.state);
      if (_loc2_.callBack != null) {
        _loc2_.callBack(_loc5_);
      }
    }
  }

  __onUimoduleLoadError(param1: UIModuleEvent): void {
  }

  __onUimoduleLoadProgress(param1: UIModuleEvent): void {
    var _loc2_: StateLoadingInfo = null;
    var _loc3_: StateLoadingInfo = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = NaN;
    for (_loc2_ of $each(this._state)) {
      if (_loc2_.neededUIModule.indexOf(param1.module) != -1) {
        _loc2_.progress.set(param1.module, param1.loader.progress);
      }
    }
    _loc3_ = this.getStateLoadingInfo(param1.state);
    _loc4_ = 0;
    _loc5_ = 0;
    while (_loc5_ < _loc3_.neededUIModule.length) {
      if (_loc3_.progress.get(_loc3_.neededUIModule[_loc5_]) != null) {
        _loc6_ = Number(_loc3_.progress.get(_loc3_.neededUIModule[_loc5_]));
        _loc4_ = int(_loc4_ + _loc6_ * 100 / _loc3_.neededUIModule.length);
      }
      _loc5_++;
    }
    if (this._currentStateType == _loc3_.state) {
      UIModuleSmallLoading.Instance.progress = _loc4_;
    }
  }

  getNeededUIModuleByType(param1: string): string {
    if (param1 == StateType.MAIN) {
      return UIModuleTypes.HALL;
    }
    if (param1 == StateType.TOFFLIST) {
      return UIModuleTypes.TOFFLIST;
    }
    if (param1 == StateType.CONSORTIA) {
      return UIModuleTypes.CONSORTIA + "," + UIModuleTypes.CONSORTIACLUB + "," + UIModuleTypes.CONSORTIAII + "," + UIModuleTypes.BANK;
    }
    if (param1 == StateType.SHOP) {
      return UIModuleTypes.SHOP;
    }
    if (param1 == StateType.ROOM_LIST || param1 == StateType.DUNGEON_LIST || param1 == StateType.DUNGEON_ROOM || param1 == StateType.MATCH_ROOM || param1 == StateType.FRESHMAN_ROOM || param1 == StateType.WORLDBOSS_FIGHT_ROOM) {
      return UIModuleTypes.ROOM_LIST + "," + UIModuleTypes.ROOM + "," + UIModuleTypes.GAME + "," + UIModuleTypes.GAMEII + "," + UIModuleTypes.GAMEOVER;
    }
    if (param1 == StateType.MATCH_ROOM || param1 == StateType.DUNGEON_ROOM) {
      return UIModuleTypes.ROOM + "," + UIModuleTypes.CHAT_BALL;
    }
    if (param1 == StateType.CHALLENGE_ROOM) {
      return UIModuleTypes.CHALLENGE_ROOM;
    }
    if (param1 == StateType.CHURCH_ROOM_LIST) {
      return UIModuleTypes.CHURCH_ROOM_LIST;
    }
    if (param1 == StateType.CHURCH_ROOM) {
      return UIModuleTypes.CHURCH_ROOM;
    }
    if (param1 == StateType.CIVIL) {
      return UIModuleTypes.CIVIL;
    }
    if (param1 == StateType.HOT_SPRING_ROOM_LIST) {
      return UIModuleTypes.HOT_SPRING_ROOM_LIST;
    }
    if (param1 == StateType.HOT_SPRING_ROOM) {
      return UIModuleTypes.HOT_SPRING_ROOM;
    }
    if (param1 == StateType.FIGHTING) {
      return UIModuleTypes.GAME + "," + UIModuleTypes.GAMEII + "," + UIModuleTypes.GAMEOVER + "," + UIModuleTypes.CHAT_BALL;
    }
    if (param1 == StateType.TRAINER) {
      return UIModuleTypes.GAME + "," + UIModuleTypes.GAMEII + "," + UIModuleTypes.GAMEOVER + "," + UIModuleTypes.ROOM + "," + UIModuleTypes.CHAT_BALL;
    }
    if (param1 == StateType.ACADEMY_REGISTRATION) {
      return UIModuleTypes.ACADEMY;
    }
    if (param1 == StateType.FIGHT_LIB) {
      return UIModuleTypes.FIGHT_LIB;
    }
    if (param1 == StateType.LITTLEHALL) {
      return UIModuleTypes.LITTLEGAME + "," + UIModuleTypes.SHOP;
    }
    if (param1 == StateType.AUCTION) {
      return UIModuleTypes.AUCTION;
    }
    if (param1 == StateType.FARM) {
      return UIModuleTypes.FARM + "," + UIModuleTypes.CHAT_BALL;
    }
    if (param1 == StateType.LOTTERY_CARD || param1 == StateType.LOTTERY_HALL) {
      return UIModuleTypes.LOTTERY;
    }
    if (param1 == StateType.WORLDBOSS_AWARD) {
      return UIModuleTypes.WORLDBOSS_MAP + "," + UIModuleTypes.SHOP + "," + UIModuleTypes.LITTLEGAME;
    }
    if (param1 == StateType.WORLDBOSS_ROOM) {
      return UIModuleTypes.WORLDBOSS_MAP + "," + UIModuleTypes.ROOM + "," + UIModuleTypes.ROOM_LIST + "," + UIModuleTypes.CHAT_BALL + "," + UIModuleTypes.GAME + "," + UIModuleTypes.GAMEII + "," + UIModuleTypes.GAMEOVER;
    }
    return "";
  }

}
$class(StateCreater, "ddt.states.StateCreater", {
  implements: [IStateCreator],
  fields(this: StateCreater) {
    this._state ??= null;
    this._currentStateType ??= null;
    this._state = new Dictionary();
  },
});
