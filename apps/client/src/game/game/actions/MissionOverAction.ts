// Gerado de `game/actions/MissionOverAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int, uint } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { MissionOverInfoPanel } from "../view/MissionOverInfoPanel";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { BaseSettleInfo } from "../model/BaseSettleInfo";
import { GameManager } from "../GameManager";
import { ExpView } from "../view/experience/ExpView";
import { RoomManager } from "../../room/RoomManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { WorldBossRoomController } from "../../worldboss/WorldBossRoomController";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { NewHandQueue } from "../../trainer/controller/NewHandQueue";
import { Step } from "../../trainer/data/Step";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BaseExplainFrame } from "../../trainer/view/BaseExplainFrame";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { MapView } from "../view/map/MapView";
import type { ExplainOne } from "../../trainer/view/ExplainOne";
import type { ExplainTen } from "../../trainer/view/ExplainTen";
import type { ExplainPowerThree } from "../../trainer/view/ExplainPowerThree";
import type { ExplainPlane } from "../../trainer/view/ExplainPlane";
import type { ExplainTwoTwenty } from "../../trainer/view/ExplainTwoTwenty";
import type { ExplainThreeFourFive } from "../../trainer/view/ExplainThreeFourFive";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Player } from "../model/Player";
import type { GameInfo } from "../model/GameInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { MissionInfo } from "../../ddt/data/map/MissionInfo";

export class MissionOverAction extends BaseAction {
  declare _event: CrazyTankSocketEvent;
  declare _executed: boolean;
  declare _count: number;
  declare _map: MapView;
  declare _func: Function;
  declare infoPane: MissionOverInfoPanel;
  declare _clicked: boolean;
  declare _c: number;
  declare _one: ExplainOne;
  declare _win: MovieClipWrapper;
  declare _ten: ExplainTen;
  declare _powerThree: ExplainPowerThree;
  declare _plane: ExplainPlane;
  declare _twoTwenty: ExplainTwoTwenty;
  declare _threeFourFive: ExplainThreeFourFive;
  declare _lost: MovieClipWrapper;

  constructor(param1: MapView, param2: CrazyTankSocketEvent, param3: Function, param4: number = 3000) {
    param4 = +param4;
    super();
    this._event = param2;
    this._map = param1;
    this._func = param3;
    this._count = int(param4 / 40);
    this.readInfo(this._event);
  }

  static getGradedStr(param1: number): string {
    param1 |= 0;
    if (param1 >= 3) {
      return "S";
    }
    if (param1 >= 2) {
      return "A";
    }
    if (param1 == 0) {
      return "C";
    }
    if (param1 < 2) {
      return "B";
    }
    return "C";
  }

  readInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc6_: any = null;
    var _loc7_: BaseSettleInfo = null;
    var _loc8_: Player = null;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    _loc2_ = param1.pkg;
    var _loc3_: GameInfo = GameManager.Instance.Current;
    _loc3_.missionInfo.missionOverPlayer = [];
    _loc3_.missionInfo.tackCardType = _loc2_.readInt();
    _loc3_.hasNextMission = _loc2_.readBoolean();
    if (_loc3_.hasNextMission) {
      _loc3_.missionInfo.pic = _loc2_.readUTF();
    }
    _loc3_.missionInfo.canEnterFinall = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new Object();
      _loc7_ = new BaseSettleInfo();
      _loc7_.playerid = _loc2_.readInt();
      _loc7_.level = _loc2_.readInt();
      _loc7_.treatment = uint(_loc2_.readInt());
      _loc8_ = _loc3_.findGamerbyPlayerId(_loc7_.playerid);
      _loc6_.gainGP = _loc2_.readInt();
      _loc8_.isWin = _loc2_.readBoolean();
      _loc9_ = _loc2_.readInt();
      _loc10_ = _loc2_.readInt();
      _loc8_.GetCardCount = _loc9_;
      _loc8_.BossCardCount = _loc9_;
      _loc8_.hasLevelAgain = _loc2_.readBoolean();
      _loc8_.hasGardGet = _loc2_.readBoolean();
      if (_loc8_.isWin) {
        if (_loc9_ == 0) {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_0;
        }
        else if (_loc9_ == 1 && !_loc3_.hasNextMission) {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_6;
        }
        else if (_loc9_ == 1 && _loc3_.hasNextMission) {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_2;
        }
        else if (_loc9_ == 2 && _loc3_.hasNextMission) {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_3;
        }
        else if (_loc9_ == 2 && !_loc3_.hasNextMission) {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_4;
        }
        else {
          _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_0;
        }
      }
      else {
        _loc6_.gameOverType = ExpView.GAME_OVER_TYPE_5;
        if (RoomManager.Instance.current.type == 14) {
          SocketManager.Instance.out.sendWorldBossRoomStauts(3);
          WorldBossRoomController.Instance.setSelfStatus(3);
        }
      }
      _loc8_.expObj = _loc6_;
      if (_loc8_.playerInfo.ID == _loc3_.selfGamePlayer.playerInfo.ID) {
        _loc3_.selfGamePlayer.BossCardCount = _loc8_.BossCardCount;
      }
      _loc3_.missionInfo.missionOverPlayer.push(_loc7_);
      _loc5_++;
    }
    if (_loc3_.selfGamePlayer.BossCardCount > 0) {
      _loc11_ = _loc2_.readInt();
      _loc3_.missionInfo.missionOverNPCMovies = [];
      _loc12_ = 0;
      while (_loc12_ < _loc11_) {
        _loc3_.missionInfo.missionOverNPCMovies.push(_loc2_.readUTF());
        _loc12_++;
      }
    }
    _loc3_.missionInfo.nextMissionIndex = _loc3_.missionInfo.missionIndex + 1;
  }

  cancel(): void {
    this._event.executed = true;
  }

  execute(): void {
    var _loc1_: MovieClipWrapper = null;
    _loc1_ = null;
    var _loc2_: MovieClip = null;
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this._executed = true;
    }
    if (WeakGuildManager.Instance.switchUserGuide) {
      if (GameManager.Instance.Current.selfGamePlayer.isWin) {
        if (NewHandGuideManager.Instance.mapID == 111) {
          NewHandQueue.Instance.push(new Step(Step.POP_EXPLAIN_ONE, $m(this, "exeExplainOne"), $m(this, "preExplainOne"), $m(this, "finExplainOne"), 0, true));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWin")));
          this._isFinished = true;
          return;
        }
        if (NewHandGuideManager.Instance.mapID == 112) {
          NewHandQueue.Instance.push(new Step(Step.POP_EXPLAIN_TEN, $m(this, "exeExplainTen"), $m(this, "preExplainTen"), $m(this, "finExplainTen")));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN_I, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWinI")));
          this._isFinished = true;
          return;
        }
        if (NewHandGuideManager.Instance.mapID == 113) {
          NewHandQueue.Instance.push(new Step(Step.POP_POWER_THREE, $m(this, "exePowerThree"), $m(this, "prePowerThree"), $m(this, "finPowerThree")));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN_II, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWinI")));
          this._isFinished = true;
          return;
        }
        if (NewHandGuideManager.Instance.mapID == 114) {
          NewHandQueue.Instance.push(new Step(Step.POP_PLANE, $m(this, "exePlane"), $m(this, "prePlane"), $m(this, "finPlane")));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN_III, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWinI")));
          this._isFinished = true;
          return;
        }
        if (NewHandGuideManager.Instance.mapID == 115) {
          NewHandQueue.Instance.push(new Step(Step.POP_TWO_TWENTY, $m(this, "exeTwoTwenty"), $m(this, "preTwoTwenty"), $m(this, "finTwoTwenty")));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN_IV, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWinI")));
          this._isFinished = true;
          return;
        }
        if (NewHandGuideManager.Instance.mapID == 116) {
          NewHandQueue.Instance.push(new Step(Step.POP_THREE_FOUR_FIVE, $m(this, "exeThreeFourFive"), $m(this, "preThreeFourFive"), $m(this, "finThreeFourFive")));
          NewHandQueue.Instance.push(new Step(Step.POP_WIN_V, $m(this, "exeWin"), $m(this, "preWin"), $m(this, "finWinI")));
          this._isFinished = true;
          return;
        }
      }
      else {
        switch (NewHandGuideManager.Instance.mapID) {
          case 111:
          case 112:
          case 113:
          case 114:
          case 115:
          case 116:
            NewHandQueue.Instance.push(new Step(Step.POP_LOST, $m(this, "exeLost"), $m(this, "preLost"), $m(this, "finLost")));
            this._isFinished = true;
            return;
        }
      }
    }
    if (!this._executed) {
      if (this._map.hasSomethingMoving() == false && (this._map.currentPlayer == null || this._map.currentPlayer.actionCount == 0)) {
        this._executed = true;
        this._event.executed = true;
        if (this._map.currentPlayer) {
          this._map.currentPlayer.beginNewTurn();
        }
        this.infoPane = new MissionOverInfoPanel();
        this.upContextView(this.infoPane);
        if (StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
          FightLibManager.Instance.lastWin = GameManager.Instance.Current.selfGamePlayer.isWin;
        }
        if (GameManager.Instance.Current.selfGamePlayer.isWin) {
          _loc2_ = ClassUtils.CreatInstance("asset.game.winAsset");
        }
        else {
          _loc2_ = ClassUtils.CreatInstance("asset.game.lostAsset");
        }
        this.infoPane.x = 77;
        _loc2_.addChild(this.infoPane);
        _loc1_ = new MovieClipWrapper(_loc2_, true, true);
        SoundManager.instance.play("040");
        _loc1_.movie.x = 500;
        _loc1_.movie.y = 360;
        _loc1_.addEventListener(Event.COMPLETE, $m(this, "__complete"));
        this._map.gameView.addChild(_loc1_.movie);
      }
    }
    else {
      --this._count;
      if (this._count <= 0) {
        this._func();
        this._isFinished = true;
      }
    }
  }

  __explainEnter(param1: Event): void {
    ($as(param1.currentTarget, EventDispatcher)).removeEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
    this._clicked = true;
  }

  preExplainOne(): void {
    NewHandContainer.Instance.showMovie("asset.trainer.pickOneMove");
  }

  exeExplainOne(): boolean {
    ++this._c;
    if (this._c == 51) {
      this._one = ComponentFactory.Instance.creatCustomObject("trainer.ExplainOne");
      this._one.addEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
      this._one.show();
    }
    else if (this._c == 55) {
      NewHandContainer.Instance.hideMovie("asset.trainer.pickOneMove");
    }
    return this._clicked;
  }

  finExplainOne(): void {
    this._one.dispose();
    this._one = null;
  }

  preWin(): void {
    SoundManager.instance.stopMusic();
    SoundManager.instance.setMusicVolumeByRatio(2);
    this._win = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.winAsset"), true, true);
    this._win.movie.x = 500;
    this._win.movie.y = 360;
    this._map.gameView.addChild(this._win.movie);
    SoundManager.instance.play("040");
  }

  exeWin(): boolean {
    return this._win.movie.currentFrame == this._win.movie.totalFrames;
  }

  finWin(): void {
    StateManager.setState(StateType.MAIN);
    this._win = null;
    NewHandQueue.Instance.dispose();
  }

  preExplainTen(): void {
    this._c = 0;
    this._clicked = false;
    NewHandContainer.Instance.showMovie("asset.trainer.pickTenMove");
  }

  /*private function exeExplainTen() : Boolean
  {
  ++this._c;
  if(this._c == 51)
  {
  this._ten = ComponentFactory.Instance.creatCustomObject("trainer.ExplainTen");
  this._ten.addEventListener(BaseExplainFrame.EXPLAIN_ENTER,this.__explainEnter);
  this._ten.show();
  getDefinitionByName("TrainerStep").instance.send(getDefinitionByName("TrainerStep").GET_ADD_HARM);
  }
  else if(this._c == 55)
  {
  NewHandContainer.Instance.hideMovie("asset.trainer.pickTenMove");
  }
  return this._clicked;
  }*/
  exeExplainTen(): boolean {
    this._c++;
    if (this._c == 51) {
      this._ten = ComponentFactory.Instance.creatCustomObject("trainer.ExplainTen");
      this._ten.addEventListener("explainEnter", $m(this, "__explainEnter"));
      this._ten.show();
    }
    else if (this._c == 55) {
      NewHandContainer.Instance.hideMovie("asset.trainer.pickTenMove");
    }
    return this._clicked;
  }

  finExplainTen(): void {
    this._ten.dispose();
    this._ten = null;
  }

  finWinI(): void {
    this._win = null;
    NewHandQueue.Instance.dispose();
    this._func();
  }

  prePowerThree(): void {
    this._c = 0;
    this._clicked = false;
    NewHandContainer.Instance.showMovie("asset.trainer.getPowerThreeMove");
  }

  exePowerThree(): boolean {
    ++this._c;
    if (this._c == 51) {
      this._powerThree = ComponentFactory.Instance.creatCustomObject("trainer.ExplainPowerThree");
      this._powerThree.addEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
      this._powerThree.show();
    }
    else if (this._c == 55) {
      NewHandContainer.Instance.hideMovie("asset.trainer.getPowerThreeMove");
    }
    return this._clicked;
  }

  finPowerThree(): void {
    this._powerThree.dispose();
    this._powerThree = null;
  }

  prePlane(): void {
    this._c = 0;
    this._clicked = false;
    NewHandContainer.Instance.showMovie("asset.trainer.pickPlaneMove");
  }

  exePlane(): boolean {
    ++this._c;
    if (this._c == 64) {
      NewHandContainer.Instance.hideMovie("asset.trainer.pickPlaneMove");
      this._plane = ComponentFactory.Instance.creatCustomObject("trainer.ExplainPlane");
      this._plane.addEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
      this._plane.show();
    }
    return this._clicked;
  }

  finPlane(): void {
    this._plane.dispose();
    this._plane = null;
  }

  preTwoTwenty(): void {
    this._c = 0;
    this._clicked = false;
    NewHandContainer.Instance.showMovie("asset.trainer.getTwoTwentyMove");
  }

  exeTwoTwenty(): boolean {
    ++this._c;
    if (this._c == 51) {
      this._twoTwenty = ComponentFactory.Instance.creatCustomObject("trainer.ExplainTwoTwenty");
      this._twoTwenty.addEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
      this._twoTwenty.show();
    }
    else if (this._c == 55) {
      NewHandContainer.Instance.hideMovie("asset.trainer.getTwoTwentyMove");
    }
    return this._clicked;
  }

  finTwoTwenty(): void {
    this._twoTwenty.dispose();
    this._twoTwenty = null;
  }

  preThreeFourFive(): void {
    this._c = 0;
    this._clicked = false;
    NewHandContainer.Instance.showMovie("asset.trainer.getThreeFourFiveMove");
  }

  exeThreeFourFive(): boolean {
    ++this._c;
    if (this._c == 51) {
      this._threeFourFive = ComponentFactory.Instance.creatCustomObject("trainer.ExplainThreeFourFive");
      this._threeFourFive.addEventListener(BaseExplainFrame.EXPLAIN_ENTER, $m(this, "__explainEnter"));
      this._threeFourFive.show();
    }
    else if (this._c == 55) {
      NewHandContainer.Instance.hideMovie("asset.trainer.getThreeFourFiveMove");
    }
    return this._clicked;
  }

  finThreeFourFive(): void {
    this._threeFourFive.dispose();
    this._threeFourFive = null;
  }

  preLost(): void {
    this._lost = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.lostAsset"), true, true);
    this._lost.movie.x = 500;
    this._lost.movie.y = 360;
    this._map.gameView.addChild(this._lost.movie);
    SoundManager.instance.play("040");
  }

  exeLost(): boolean {
    return this._lost.movie.currentFrame == this._lost.movie.totalFrames;
  }

  finLost(): void {
    this._lost = null;
    NewHandQueue.Instance.dispose();
    this._func();
  }

  __complete(param1: Event): void {
    (param1.target as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__complete"));
    this.infoPane.dispose();
    this.infoPane = null;
  }

  upContextView(param1: MissionOverInfoPanel): void {
    var _loc2_: MissionInfo = GameManager.Instance.Current.missionInfo;
    var _loc3_: BaseSettleInfo = GameManager.Instance.Current.missionInfo.findMissionOverInfo(PlayerManager.Instance.Self.ID);
    param1.titleTxt1.text = LanguageMgr.GetTranslation("tank.game.actions.kill");
    param1.valueTxt1.text = String(_loc2_.currentValue2);
    param1.titleTxt2.text = LanguageMgr.GetTranslation("tank.game.actions.turn");
    param1.valueTxt2.text = String(_loc2_.currentValue1);
    param1.titleTxt3.text = LanguageMgr.GetTranslation("tank.game.BloodStrip.HP");
    param1.valueTxt3.text = String(_loc3_.treatment);
  }

}
$class(MissionOverAction, "game.actions.MissionOverAction", {
  fields(this: MissionOverAction) {
    this._event ??= null;
    this._executed ??= false;
    this._count ??= 0;
    this._map ??= null;
    this._func ??= null;
    this.infoPane ??= null;
    this._clicked ??= false;
    this._c ??= 0;
    this._one ??= null;
    this._win ??= null;
    this._ten ??= null;
    this._powerThree ??= null;
    this._plane ??= null;
    this._twoTwenty ??= null;
    this._threeFourFive ??= null;
    this._lost ??= null;
  },
});
