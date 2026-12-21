// Gerado de `worldboss/view/WorldBossRoomView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";
import { WorldBossScneneMap } from "./WorldBossScneneMap";
import { WorldBossResurrectView } from "./WorldBossResurrectView";
import { Timer } from "@ddt/flash/utils/Timer";
import { PathManager } from "../../ddt/manager/PathManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { WorldBossManager } from "../WorldBossManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PathMapHitTester } from "../../ddt/view/scenePathSearcher/PathMapHitTester";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { SceneMapVO } from "../../church/vo/SceneMapVO";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BuffItem } from "./BuffItem";
import { WorldBossBuyBuffFrame } from "./WorldBossBuyBuffFrame";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { WorldBossRoomController } from "../WorldBossRoomController";
import type { WorldBossRoomModel } from "../model/WorldBossRoomModel";
import type { ChatView } from "../../ddt/view/chat/ChatView";
import type { RoomMenuView } from "./RoomMenuView";
import type { WorldBossHPScript } from "./WorldBossHPScript";
import type { WorldBossRoomTotalInfoView } from "./WorldBossRoomTotalInfoView";
import type { WorldBossBuffIcon } from "./WorldBossBuffIcon";
import type { Point } from "@ddt/flash/geom/Point";

export class WorldBossRoomView extends Sprite {
  declare _contoller: WorldBossRoomController;
  declare _model: WorldBossRoomModel;
  declare _sceneScene: SceneScene;
  declare _sceneMap: WorldBossScneneMap;
  declare _chatFrame: ChatView;
  declare _roomMenuView: RoomMenuView;
  declare _bossHP: WorldBossHPScript;
  declare _totalContainer: WorldBossRoomTotalInfoView;
  declare _resurrectFrame: WorldBossResurrectView;
  declare _buffIcon: WorldBossBuffIcon;
  declare _buffIconArr: any[];
  declare _timer: Timer;
  declare _diff: number;

  static readonly MAP_SIZEII: any[] = [1738, 1300];

  constructor(param1: WorldBossRoomController, param2: WorldBossRoomModel) {
    super();
    $init(this);
    this._contoller = param1;
    this._model = param2;
    this.initialize();
  }

  static getImagePath(param1: number): string {
    param1 |= 0;
    return PathManager.solveWorldbossBuffPath() + param1 + ".png";
  }

  show(): void {
    this._contoller.addChild(this);
  }

  initialize(): void {
    SoundManager.instance.playMusic("worldbossroom-" + WorldBossManager.Instance.BossResourceId);
    this._sceneScene = new SceneScene();
    this._roomMenuView = ComponentFactory.Instance.creat("worldboss.room.menuView");
    this.addChild(this._roomMenuView);
    this._roomMenuView.addEventListener(Event.CLOSE, $m(this, "_leaveRoom"));
    this._bossHP = ComponentFactory.Instance.creat("worldboss.room.bossHP");
    this._bossHP.visible = true;
    this.addChild(this._bossHP);
    this.refreshHpScript();
    this._diff = !!WorldBossManager.Instance.bossInfo.fightOver ? int(0) : int(WorldBossManager.Instance.bossInfo.getLeftTime());
    this._totalContainer = ComponentFactory.Instance.creat("worldboss.room.infoView");
    this.addChildAt(this._totalContainer, 0);
    this._totalContainer.updata_yourSelf_damage();
    this._totalContainer.setTimeCount(this._diff);
    this._buffIcon = ComponentFactory.Instance.creat("worldboss.room.buffIcon");
    this.addChild(this._buffIcon);
    this._buffIcon.visible = !WorldBossManager.Instance.bossInfo.fightOver;
    this._buffIcon.addEventListener(Event.CHANGE, $m(this, "showBuff"));
    this.setMap();
    ChatManager.Instance.state = ChatManager.CHAT_WORLDBOS_ROOM;
    this._chatFrame = ChatManager.Instance.view;
    //this._chatFrame.moreButtonState = false;
    this.addChild(this._chatFrame);
    ChatManager.Instance.setFocus();
    ChatManager.Instance.lock = true;
    this._timer = new Timer(1000, this._diff);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timeOne"));
    this._timer.start();
  }

  refreshHpScript(): void {
    if (!this._bossHP) {
      return;
    }
    if (WorldBossManager.Instance.isShowBlood && !WorldBossManager.Instance.bossInfo.fightOver) {
      this._bossHP.visible = true;
      this._bossHP.refreshBossName();
      this._bossHP.refreshBlood();
    }
    else {
      this._bossHP.visible = true;
    }
  }

  setViewAgain(): void {
    SoundManager.instance.playMusic("worldbossroom-" + WorldBossManager.Instance.BossResourceId);
    ChatManager.Instance.state = ChatManager.CHAT_WORLDBOS_ROOM;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
    ChatManager.Instance.setFocus();
    ChatManager.Instance.lock = true;
    this._totalContainer.updata_yourSelf_damage();
    this._sceneMap.enterIng = false;
    this._sceneMap.removePrompt();
    this._buffIcon.visible = !WorldBossManager.Instance.bossInfo.fightOver;
    this.refreshHpScript();
  }

  __timeOne(param1: TimerEvent): void {
    --this._diff;
    if (this._diff < 0) {
      this.timeComplete();
    }
    else {
      this._totalContainer.setTimeCount(this._diff);
    }
  }

  timeComplete(): void {
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timeOne"));
    if (this._timer.running) {
      this._timer.reset();
    }
    if (WorldBossManager.Instance.bossInfo.isLiving && this._bossHP) {
      this.removeChild(this._bossHP);
      this._bossHP.dispose();
      this._bossHP = null;
    }
  }

  setMap(param1: Point = null): void {
    this.clearMap();
    var _loc2_: MovieClip = $as(new (($as(ClassUtils.uiSourceDomain.getDefinition(this.getMapRes()), "Class")))(), MovieClip);
    var _loc3_: Sprite = $as(_loc2_.getChildByName("articleLayer"), Sprite);
    var _loc4_: Sprite = $as(_loc2_.getChildByName("worldbossMouse"), Sprite);
    var _loc5_: Sprite = $as(_loc2_.getChildByName("mesh"), Sprite);
    var _loc6_: Sprite = $as(_loc2_.getChildByName("bg"), Sprite);
    var _loc7_: Sprite = $as(_loc2_.getChildByName("bgSize"), Sprite);
    var _loc8_: Sprite = $as(_loc2_.getChildByName("decoration"), Sprite);
    if (_loc7_) {
      WorldBossRoomView.MAP_SIZEII[0] = _loc7_.width;
      WorldBossRoomView.MAP_SIZEII[1] = _loc7_.height;
    }
    else {
      WorldBossRoomView.MAP_SIZEII[0] = _loc6_.width;
      WorldBossRoomView.MAP_SIZEII[1] = _loc6_.height;
    }
    this._sceneScene.setHitTester(new PathMapHitTester(_loc5_));
    if (!this._sceneMap) {
      this._sceneMap = new WorldBossScneneMap(this._model, this._sceneScene, this._model.getPlayers(), _loc6_, _loc5_, _loc3_, _loc4_, _loc8_);
      this.addChildAt(this._sceneMap, 0);
    }
    this._sceneMap.sceneMapVO = this.getSceneMapVO();
    if (param1) {
      this._sceneMap.sceneMapVO.defaultPos = param1;
    }
    this._sceneMap.addSelfPlayer();
    this._sceneMap.setCenter();
    SocketManager.Instance.out.sendAddPlayer(WorldBossManager.Instance.bossInfo.myPlayerVO.playerPos);
    if (WorldBossManager.Instance.bossInfo.myPlayerVO.reviveCD > 0) {
      this.showResurrectFrame(WorldBossManager.Instance.bossInfo.myPlayerVO.reviveCD);
    }
  }

  getSceneMapVO(): SceneMapVO {
    var _loc1_: SceneMapVO = new SceneMapVO();
    _loc1_.mapName = LanguageMgr.GetTranslation("church.churchScene.WeddingMainScene");
    _loc1_.mapW = Number(WorldBossRoomView.MAP_SIZEII[0]);
    _loc1_.mapH = Number(WorldBossRoomView.MAP_SIZEII[1]);
    _loc1_.defaultPos = ComponentFactory.Instance.creatCustomObject("worldboss.RoomView.sceneMapVOPosII");
    return _loc1_;
  }

  clearBuff(): void {
    var _loc1_: BuffItem = null;
    while (this._buffIconArr.length > 0) {
      _loc1_ = $as(this._buffIconArr[0], BuffItem);
      this._buffIconArr.shift();
      this.removeChild(_loc1_);
      _loc1_.dispose();
    }
  }

  showBuff(param1: Event = null): void {
    var _loc3_: BuffItem = null;
    this.clearBuff();
    var _loc2_: number = 0;
    while (_loc2_ < WorldBossManager.Instance.bossInfo.myPlayerVO.buffs.length) {
      _loc3_ = new BuffItem(WorldBossManager.Instance.bossInfo.myPlayerVO.buffs[_loc2_]);
      this._buffIconArr.push(_loc3_);
      this.addChild(_loc3_);
      _loc3_.y = 540;
      _loc3_.x = 440 + this._buffIconArr.length * 60;
      _loc2_++;
    }
  }

  movePlayer(param1: number, param2: any[]): void {
    param1 |= 0;
    if (this._sceneMap) {
      this._sceneMap.movePlayer(param1, param2);
    }
  }

  updatePlayerStauts(param1: number, param2: number, param3: Point = null): void {
    param1 |= 0; param2 |= 0;
    if (this._sceneMap) {
      this._sceneMap.updatePlayersStauts(param1, param2, param3);
    }
  }

  updateSelfStatus(param1: number): void {
    param1 |= 0;
    this._sceneMap.updateSelfStatus(param1);
  }

  checkSelfStatus(): void {
    if (this._sceneMap.checkSelfStatus() == 3 || !WorldBossManager.Instance.bossInfo.fightOver && WorldBossManager.IsSuccessStartGame) {
      this.showResurrectFrame(WorldBossManager.Instance.bossInfo.timeCD);
      if (WorldBossBuyBuffFrame.IsAutoShow) {
        this._buffIcon.bugBuff();
      }
    }
    else {
      this._sceneMap.updateSelfStatus(1);
    }
  }

  showResurrectFrame(param1: number): void {
    param1 |= 0;
    this._resurrectFrame = new WorldBossResurrectView(param1);
    PositionUtils.setPos(this._resurrectFrame, "worldRoom.resurrectView.pos");
    this.addChild(this._resurrectFrame);
    this._resurrectFrame.addEventListener(Event.COMPLETE, $m(this, "__resurrectTimeOver"));
    this._roomMenuView.visible = false;
  }

  playerRevive(param1: number): void {
    param1 |= 0;
    if (this._sceneMap.selfPlayer && param1 == this._sceneMap.selfPlayer.ID) {
      if (this._resurrectFrame) {
        this.removeFrame();
      }
      if (this._roomMenuView) {
        this._roomMenuView.visible = true;
      }
    }
    this._sceneMap.playerRevive(param1);
  }

  __resurrectTimeOver(param1: Event = null): void {
    this.removeFrame();
    this._roomMenuView.visible = true;
    this._sceneMap.updateSelfStatus(1);
  }

  removeFrame(): void {
    if (this._resurrectFrame) {
      this._resurrectFrame.removeEventListener(Event.COMPLETE, $m(this, "__resurrectTimeOver"));
      if (this._resurrectFrame.parent) {
        this.removeChild(this._resurrectFrame);
      }
      this._resurrectFrame.dispose();
      this._resurrectFrame = null;
    }
  }

  _leaveRoom(param1: Event): void {
    StateManager.setState(StateType.WORLDBOSS_AWARD);
    this._contoller.dispose();
  }

  gameOver(): void {
    this._sceneMap.gameOver();
    this._buffIcon.visible = false;
    this._totalContainer.restTimeInfo();
  }

  updataRanking(param1: any[]): void {
    this._totalContainer.updataRanking(param1);
  }

  getMapRes(): string {
    return "tank.WorldBoss.Map-" + WorldBossManager.Instance.BossResourceId;
  }

  clearMap(): void {
    if (this._sceneMap) {
      if (this._sceneMap.parent) {
        this._sceneMap.parent.removeChild(this._sceneMap);
      }
      this._sceneMap.dispose();
    }
    this._sceneMap = null;
  }

  dispose(): void {
    WorldBossManager.Instance.bossInfo.myPlayerVO.buffs = new Array();
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timeOne"));
    }
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._buffIcon = null;
    this._roomMenuView = null;
    this._totalContainer = null;
    this._bossHP = null;
    this._resurrectFrame = null;
    this._sceneScene = null;
    this._sceneMap = null;
    this._chatFrame = null;
  }

}
$class(WorldBossRoomView, "worldboss.view.WorldBossRoomView", {
  implements: [Disposeable],
  fields(this: WorldBossRoomView) {
    this._contoller ??= null;
    this._model ??= null;
    this._sceneScene ??= null;
    this._sceneMap ??= null;
    this._chatFrame ??= null;
    this._roomMenuView ??= null;
    this._bossHP ??= null;
    this._totalContainer ??= null;
    this._resurrectFrame ??= null;
    this._buffIcon ??= null;
    this._buffIconArr ??= null;
    this._timer ??= null;
    this._diff ??= 0;
    this._buffIconArr = new Array();
  },
});
