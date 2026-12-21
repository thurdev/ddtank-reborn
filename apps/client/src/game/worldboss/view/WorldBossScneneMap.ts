// Gerado de `worldboss/view/WorldBossScneneMap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { WorldRoomPlayer } from "../player/WorldRoomPlayer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { WorldBossManager } from "../WorldBossManager";
import { getTimer, setTimeout } from "@ddt/flash/utils/functions";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SceneCharacterEvent } from "../../ddt/events/SceneCharacterEvent";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { WorldBossRoomEvent } from "../event/WorldBossRoomEvent";
import { Event } from "@ddt/flash/events/Event";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { MoonSceneMap } from "../../church/view/churchScene/MoonSceneMap";
import { PlayerVO } from "../player/PlayerVO";
import type { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";
import type { SceneMapVO } from "../../church/vo/SceneMapVO";
import type { WorldBossRoomModel } from "../model/WorldBossRoomModel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WorldBossScneneMap extends Sprite {
  declare CLICK_INTERVAL: number;
  declare articleLayer: Sprite;
  declare meshLayer: Sprite;
  declare bgLayer: Sprite;
  declare skyLayer: Sprite;
  declare sceneScene: SceneScene;
  declare _data: DictionaryData;
  declare _characters: DictionaryData;
  declare selfPlayer: WorldRoomPlayer;
  declare last_click: number;
  declare current_display_fire: number;
  declare _mouseMovie: MovieClip;
  declare _currentLoadingPlayer: WorldRoomPlayer;
  declare _isShowName: boolean;
  declare _isChatBall: boolean;
  declare _clickInterval: number;
  declare _lastClick: number;
  declare _sceneMapVO: SceneMapVO;
  declare _model: WorldBossRoomModel;
  declare _worldboss: MovieClip;
  declare _worldboss_mc: MovieClip;
  declare _worldboss_sky: MovieClip;
  declare armyPos: Point;
  declare decorationLayer: Sprite;
  declare r: number;
  declare auto: Point;
  declare autoMove: boolean;
  declare clickAgain: boolean;
  declare _entering: boolean;
  declare _frame_name: string;
  declare reference: WorldRoomPlayer;

  static readonly SCENE_ALLOW_FIRES: number = 6;

  constructor(param1: WorldBossRoomModel, param2: SceneScene, param3: DictionaryData, param4: Sprite, param5: Sprite, param6: Sprite = null, param7: Sprite = null, param8: Sprite = null) {
    super();
    $init(this);
    this._model = param1;
    this.sceneScene = param2;
    this._data = param3;
    if (param4 == null) {
      this.bgLayer = new Sprite();
    }
    else {
      this.bgLayer = param4;
    }
    this.meshLayer = param5 == null ? new Sprite() : param5;
    this.meshLayer.alpha = 0;
    this.articleLayer = param6 == null ? new Sprite() : param6;
    this.decorationLayer = param8 == null ? new Sprite() : param8;
    this.skyLayer = param7 == null ? new Sprite() : param7;
    this.decorationLayer.mouseEnabled = false;
    this.decorationLayer.mouseChildren = false;
    this.addChild(this.bgLayer);
    this.addChild(this.articleLayer);
    this.addChild(this.decorationLayer);
    this.addChild(this.meshLayer);
    this.addChild(this.skyLayer);
    this.init();
    this.addEvent();
    this.initBoss();
  }

  initBoss(): void {
    if (this.bgLayer != null && this.articleLayer != null) {
      this._worldboss = $as(this.skyLayer.getChildByName("worldboss_mc"), MovieClip);
      this._worldboss.addEventListener(MouseEvent.CLICK, $m(this, "_enterWorldBossGame"));
      this._worldboss.buttonMode = true;
      this._worldboss_mc = $as(this.bgLayer.getChildByName("worldboss"), MovieClip);
      this._worldboss_sky = $as(this.bgLayer.getChildByName("worldboss_sky"), MovieClip);
      this.armyPos = new Point(this.bgLayer.getChildByName("armyPos").x, this.bgLayer.getChildByName("armyPos").y);
    }
    if (WorldBossManager.Instance.bossInfo.fightOver) {
      this._worldboss.parent.removeChild(this._worldboss);
      this._worldboss_mc.parent.removeChild(this._worldboss_mc);
      this._worldboss_sky.visible = false;
      this.removePrompt();
    }
  }

  _enterWorldBossGame(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    if (this.autoMove || this.selfPlayer.playerVO.playerStauts != 1 || !this.selfPlayer.getCanAction()) {
      return;
    }
    if (this.checkCanStartGame() && getTimer() - this._lastClick > this._clickInterval) {
      SoundManager.instance.play("008");
      this._mouseMovie.gotoAndStop(1);
      this._lastClick = getTimer();
      if (this.checkDistance()) {
        WorldBossManager.Instance.buyBuff();
        this.CreateStartGame();
      }
      else if (this.auto && !this.sceneScene.hit(this.auto)) {
        this.autoMove = true;
        this.selfPlayer.addEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
        this.selfPlayer.playerVO.walkPath = this.sceneScene.searchPath(this.selfPlayer.playerPoint, this.auto);
        this.selfPlayer.playerVO.walkPath.shift();
        this.selfPlayer.playerVO.scenePlayerDirection = SceneCharacterDirection.getDirection(this.selfPlayer.playerPoint, this.selfPlayer.playerVO.walkPath[0]);
        this.selfPlayer.playerVO.currentWalkStartPoint = this.selfPlayer.currentWalkStartPoint;
        this.sendMyPosition(this.selfPlayer.playerVO.walkPath.concat());
      }
    }
  }

  checkDistance(): boolean {
    var _loc3_: number = NaN;
    var _loc1_: number = this.selfPlayer.x - this.armyPos.x;
    var _loc2_: number = this.selfPlayer.y - this.armyPos.y;
    if (Math.pow(_loc1_, 2) + Math.pow(_loc2_, 2) > Math.pow(this.r, 2)) {
      _loc3_ = Math.atan2(_loc2_, _loc1_);
      this.auto = new Point(this.armyPos.x, this.armyPos.y);
      this.auto.x += (_loc1_ > 0 ? 1 : -1) * Math.abs(Math.cos(_loc3_) * this.r);
      this.auto.y += (_loc2_ > 0 ? 1 : -1) * Math.abs(Math.sin(_loc3_) * this.r);
      return false;
    }
    return true;
  }

  checkCanStartGame(): boolean {
    var _loc1_: boolean = true;
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      _loc1_ = false;
    }
    return _loc1_;
  }

  set enterIng(param1: boolean) {
    this._entering = param1;
  }

  removePrompt(): void {
    if (this.bgLayer.getChildByName("prompt")) {
      this.bgLayer.removeChild(this.bgLayer.getChildByName("prompt"));
    }
  }

  CreateStartGame(): void {
    if (this._entering) {
      return;
    }
    if (WorldBossManager.Instance.bossInfo.need_ticket_count == 0) {
      this._entering = true;
      this.startGame();
      return;
    }
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("worldboss.tickets.propInfo", WorldBossManager.Instance.bossInfo.need_ticket_count), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        if (PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(WorldBossManager.Instance.bossInfo.ticketID) > 0) {
          this.startGame();
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("worldboss.tickets.none"), 0, true);
          this.autoMove = false;
        }
        _loc2_.dispose();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        _loc2_.dispose();
        this.autoMove = false;
    }
  }

  startGame(): void {
    SocketManager.Instance.out.createUserGuide(14);
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.STOPFIGHT, $m(this, "__stopFight"));
  }

  __stopFight(param1: Event): void {
    this.enterIng = false;
  }

  __arrive(param1: SceneCharacterEvent): void {
    if (this.autoMove) {
      WorldBossManager.Instance.buyBuff();
      this.CreateStartGame();
    }
  }

  gameOver(): void {
    this._worldboss.mouseEnabled = false;
    this._worldboss.removeEventListener(MouseEvent.CLICK, $m(this, "_enterWorldBossGame"));
    if (!WorldBossManager.Instance.bossInfo.isLiving) {
      this._worldboss_mc.gotoAndPlay("out");
    }
    else {
      this._worldboss_mc.gotoAndPlay("outB");
    }
    this._worldboss_sky.visible = false;
    this.removePrompt();
  }

  get sceneMapVO(): SceneMapVO {
    return this._sceneMapVO;
  }

  set sceneMapVO(param1: SceneMapVO) {
    this._sceneMapVO = param1;
  }

  init(): void {
    this._characters = new DictionaryData(true);
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("asset.worldboss.room.MouseClickMovie"), "Class");
    this._mouseMovie = $as(new _loc1_(), MovieClip);
    this._mouseMovie.mouseChildren = false;
    this._mouseMovie.mouseEnabled = false;
    this._mouseMovie.stop();
    this.bgLayer.addChild(this._mouseMovie);
    this.last_click = 0;
  }

  addEvent(): void {
    this._model.addEventListener(WorldBossRoomEvent.PLAYER_NAME_VISIBLE, $m(this, "menuChange"));
    this._model.addEventListener(WorldBossRoomEvent.PLAYER_CHATBALL_VISIBLE, $m(this, "menuChange"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "updateMap"));
    this._data.addEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.WORLDBOSS_ROOM_FULL, $m(this, "__onRoomFull"));
  }

  __onRoomFull(param1: WorldBossRoomEvent): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("worldboss.room.roomFull"), 0, true);
    this._entering = false;
  }

  menuChange(param1: WorldBossRoomEvent): void {
    switch (param1.type) {
      case WorldBossRoomEvent.PLAYER_NAME_VISIBLE:
        this.nameVisible();
    }
  }

  nameVisible(): void {
    var _loc1_: WorldRoomPlayer = null;
    for (_loc1_ of $each(this._characters)) {
      _loc1_.isShowName = this._model.playerNameVisible;
    }
  }

  updateMap(param1: Event): void {
    var _loc2_: WorldRoomPlayer = null;
    if (!this._characters || this._characters.length <= 0) {
      return;
    }
    for (_loc2_ of $each(this._characters)) {
      _loc2_.updatePlayer();
      _loc2_.isShowName = this._model.playerNameVisible;
    }
    this.BuildEntityDepth();
  }

  __click(param1: MouseEvent): void {
    var _loc2_: Point = null;
    if (!this.selfPlayer || this.selfPlayer.playerVO.playerStauts != 1 || !this.selfPlayer.getCanAction()) {
      return;
    }
    _loc2_ = this.globalToLocal(new Point(param1.stageX, param1.stageY));
    this.autoMove = false;
    if (getTimer() - this._lastClick > this._clickInterval) {
      this._lastClick = getTimer();
      if (!this.sceneScene.hit(_loc2_)) {
        this.selfPlayer.playerVO.walkPath = this.sceneScene.searchPath(this.selfPlayer.playerPoint, _loc2_);
        this.selfPlayer.playerVO.walkPath.shift();
        this.selfPlayer.playerVO.scenePlayerDirection = SceneCharacterDirection.getDirection(this.selfPlayer.playerPoint, this.selfPlayer.playerVO.walkPath[0]);
        this.selfPlayer.playerVO.currentWalkStartPoint = this.selfPlayer.currentWalkStartPoint;
        this.sendMyPosition(this.selfPlayer.playerVO.walkPath.concat());
        this._mouseMovie.x = _loc2_.x;
        this._mouseMovie.y = _loc2_.y;
        this._mouseMovie.play();
      }
    }
  }

  sendMyPosition(param1: any[]): void {
    var _loc3_: number = 0;
    var _loc2_: any[] = [];
    while (_loc3_ < param1.length) {
      _loc2_.push(int(param1[_loc3_].x), int(param1[_loc3_].y));
      _loc3_++;
    }
    var _loc4_: string = _loc2_.toString();
    SocketManager.Instance.out.sendWorldBossRoomMove(param1[param1.length - 1].x, param1[param1.length - 1].y, _loc4_);
  }

  movePlayer(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc3_: WorldRoomPlayer = null;
    if (this._characters.get(param1)) {
      _loc3_ = $as(this._characters.get(param1), WorldRoomPlayer);
      if (!_loc3_.getCanAction()) {
        _loc3_.playerVO.playerStauts = 1;
        _loc3_.setStatus();
      }
      _loc3_.playerVO.walkPath = param2;
      _loc3_.playerWalk(param2);
    }
  }

  updatePlayersStauts(param1: number, param2: number, param3: Point): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: WorldRoomPlayer = null;
    if (this._characters.get(param1)) {
      _loc4_ = $as(this._characters.get(param1), WorldRoomPlayer);
      if (param2 == 1 && _loc4_.playerVO.playerStauts == 3) {
        _loc4_.playerVO.playerStauts = param2;
        _loc4_.playerVO.playerPos = WorldBossManager.Instance.bossInfo.playerDefaultPos;
        _loc4_.setStatus();
      }
      else if (param2 == 2) {
        if (!_loc4_.getCanAction()) {
          _loc4_.playerVO.playerStauts = 1;
          _loc4_.setStatus();
        }
        _loc4_.playerVO.playerStauts = param2;
        _loc4_.isReadyFight = true;
        _loc4_.addEventListener(WorldBossRoomEvent.READYFIGHT, $m(this, "__otherPlayrStartFight"));
        _loc4_.playerVO.walkPath = [param3];
        _loc4_.playerWalk([param3]);
      }
      else {
        _loc4_.playerVO.playerStauts = param2;
        _loc4_.setStatus();
      }
    }
  }

  __otherPlayrStartFight(param1: WorldBossRoomEvent): void {
    var _loc2_: WorldRoomPlayer = $as(param1.currentTarget, WorldRoomPlayer);
    _loc2_.removeEventListener(WorldBossRoomEvent.READYFIGHT, $m(this, "__otherPlayrStartFight"));
    _loc2_.sceneCharacterDirection = SceneCharacterDirection.getDirection(_loc2_.playerPoint, this.armyPos);
    _loc2_.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, false));
    _loc2_.isReadyFight = false;
    _loc2_.setStatus();
  }

  updateSelfStatus(param1: number): void {
    param1 |= 0;
    if (this.selfPlayer.playerVO.playerStauts == 3) {
      this.selfPlayer.playerVO.playerPos = WorldBossManager.Instance.bossInfo.playerDefaultPos;
      this.ajustScreen(this.selfPlayer);
      this.setCenter();
      this._entering = false;
    }
    this.selfPlayer.playerVO.playerStauts = param1;
    this.selfPlayer.setStatus();
    SocketManager.Instance.out.sendWorldBossRoomStauts(param1);
    this.checkGameOver();
  }

  checkSelfStatus(): number {
    return this.selfPlayer.playerVO.playerStauts;
  }

  playerRevive(param1: number): void {
    param1 |= 0;
    var _loc2_: WorldRoomPlayer = null;
    if (this._characters.get(param1)) {
      _loc2_ = $as(this._characters.get(param1), WorldRoomPlayer);
      _loc2_.revive();
      this.selfPlayer.playerVO.playerStauts = 1;
      this._entering = false;
    }
  }

  worldBoss_mc_gotoAndplay(): void {
    this._worldboss_mc.gotoAndPlay(this._frame_name);
  }

  checkGameOver(): boolean {
    if (WorldBossManager.Instance.bossInfo.fightOver && this._worldboss) {
      this._worldboss.mouseEnabled = false;
      this._worldboss.removeEventListener(MouseEvent.CLICK, $m(this, "_enterWorldBossGame"));
      if (!WorldBossManager.Instance.bossInfo.isLiving) {
        this._frame_name = "out";
      }
      else if (WorldBossManager.Instance.bossInfo.getLeftTime() == 0) {
        this._frame_name = "outB";
      }
      setTimeout($m(this, "worldBoss_mc_gotoAndplay"), 1500);
      this._worldboss_sky.visible = false;
    }
    return WorldBossManager.Instance.bossInfo.fightOver;
  }

  setCenter(param1: SceneCharacterEvent = null): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (this.reference) {
      _loc2_ = -(this.reference.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(this.reference.y - MoonSceneMap.GAME_HEIGHT / 2) + 50;
    }
    else {
      _loc2_ = -(WorldBossManager.Instance.bossInfo.playerDefaultPos.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(WorldBossManager.Instance.bossInfo.playerDefaultPos.y - MoonSceneMap.GAME_HEIGHT / 2) + 50;
    }
    if (_loc2_ > 0) {
      _loc2_ = 0;
    }
    if (_loc2_ < MoonSceneMap.GAME_WIDTH - this._sceneMapVO.mapW) {
      _loc2_ = MoonSceneMap.GAME_WIDTH - this._sceneMapVO.mapW;
    }
    if (_loc3_ > 0) {
      _loc3_ = 0;
    }
    if (_loc3_ < MoonSceneMap.GAME_HEIGHT - this._sceneMapVO.mapH) {
      _loc3_ = MoonSceneMap.GAME_HEIGHT - this._sceneMapVO.mapH;
    }
    this.x = _loc2_;
    this.y = _loc3_;
    var _loc4_: Point = this.globalToLocal(new Point(700, 300));
    this._worldboss_sky.x = _loc4_.x;
    this._worldboss_sky.y = _loc4_.y;
  }

  addSelfPlayer(): void {
    var _loc1_: PlayerVO = null;
    if (!this.selfPlayer) {
      _loc1_ = WorldBossManager.Instance.bossInfo.myPlayerVO;
      _loc1_.playerInfo = PlayerManager.Instance.Self;
      this._currentLoadingPlayer = new WorldRoomPlayer(_loc1_, $m(this, "addPlayerCallBack"));
    }
  }

  ajustScreen(param1: WorldRoomPlayer): void {
    if (param1 == null) {
      if (this.reference) {
        this.reference.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
        this.reference = null;
      }
      return;
    }
    if (this.reference) {
      this.reference.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
    }
    this.reference = param1;
    this.reference.addEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
  }

  __addPlayer(param1: DictionaryEvent): void {
    var _loc2_: PlayerVO = $as(param1.data, PlayerVO);
    this._currentLoadingPlayer = new WorldRoomPlayer(_loc2_, $m(this, "addPlayerCallBack"));
  }

  addPlayerCallBack(param1: WorldRoomPlayer, param2: boolean): void {
    if (!this.articleLayer || !param1) {
      return;
    }
    this._currentLoadingPlayer = null;
    param1.sceneScene = this.sceneScene;
    param1.setSceneCharacterDirectionDefault = param1.sceneCharacterDirection = param1.playerVO.scenePlayerDirection;
    if (!this.selfPlayer && param1.playerVO.playerInfo.ID == PlayerManager.Instance.Self.ID) {
      param1.playerVO.playerPos = param1.playerVO.playerPos;
      this.selfPlayer = param1;
      this.articleLayer.addChild(this.selfPlayer);
      this.ajustScreen(this.selfPlayer);
      this.setCenter();
      this.selfPlayer.setStatus();
      this.selfPlayer.addEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
    }
    else {
      this.articleLayer.addChild(param1);
    }
    param1.playerPoint = param1.playerVO.playerPos;
    param1.sceneCharacterStateType = "natural";
    this._characters.add(param1.playerVO.playerInfo.ID, param1);
    param1.isShowName = this._model.playerNameVisible;
  }

  playerActionChange(param1: SceneCharacterEvent): void {
    var _loc2_: string = param1.data.toString();
    if (_loc2_ == "naturalStandFront" || _loc2_ == "naturalStandBack") {
      this._mouseMovie.gotoAndStop(1);
    }
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: number = int(($as(param1.data, PlayerVO)).playerInfo.ID);
    var _loc3_: WorldRoomPlayer = $as(this._characters.get(_loc2_), WorldRoomPlayer);
    this._characters.remove(_loc2_);
    if (_loc3_) {
      if (_loc3_.parent) {
        _loc3_.parent.removeChild(_loc3_);
      }
      _loc3_.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
      _loc3_.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
      _loc3_.dispose();
    }
    _loc3_ = null;
  }

  BuildEntityDepth(): void {
    var _loc3_: DisplayObject = null;
    var _loc4_: number = NaN;
    var _loc5_: number = 0;
    var _loc6_: number = NaN;
    var _loc7_: number = 0;
    var _loc8_: DisplayObject = null;
    var _loc9_: number = NaN;
    var _loc1_: number = this.articleLayer.numChildren;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_ - 1) {
      _loc3_ = this.articleLayer.getChildAt(_loc2_);
      _loc4_ = this.getPointDepth(_loc3_.x, _loc3_.y);
      _loc6_ = Number.MAX_VALUE;
      _loc7_ = _loc2_ + 1;
      while (_loc7_ < _loc1_) {
        _loc8_ = this.articleLayer.getChildAt(_loc7_);
        _loc9_ = this.getPointDepth(_loc8_.x, _loc8_.y);
        if (_loc9_ < _loc6_) {
          _loc5_ = _loc7_;
          _loc6_ = _loc9_;
        }
        _loc7_++;
      }
      if (_loc4_ > _loc6_) {
        this.articleLayer.swapChildrenAt(_loc2_, _loc5_);
      }
      _loc2_++;
    }
  }

  getPointDepth(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return this.sceneMapVO.mapW * param2 + param1;
  }

  removeEvent(): void {
    this._model.removeEventListener(WorldBossRoomEvent.PLAYER_NAME_VISIBLE, $m(this, "menuChange"));
    this._model.removeEventListener(WorldBossRoomEvent.PLAYER_CHATBALL_VISIBLE, $m(this, "menuChange"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "updateMap"));
    this._data.removeEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    if (this.reference) {
      this.reference.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
    }
    if (this.selfPlayer) {
      this.selfPlayer.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
    }
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.WORLDBOSS_ROOM_FULL, $m(this, "__onRoomFull"));
  }

  dispose(): void {
    var p: WorldRoomPlayer = null;
    var i: number = 0;
    var player: WorldRoomPlayer = null;
    this.removeEvent();
    this._data.clear();
    this._data = null;
    this._sceneMapVO = null;
    for (p of $each(this._characters)) {
      if (p.parent) {
        p.parent.removeChild(p);
      }
      p.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
      p.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
      p.dispose();
      p = null;
    }
    this._characters.clear();
    this._characters = null;
    if (this.articleLayer) {
      i = this.articleLayer.numChildren;
      while (i > 0) {
        player = $as(this.articleLayer.getChildAt(i - 1), WorldRoomPlayer);
        if (player) {
          player.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
          player.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
          if (player.parent) {
            player.parent.removeChild(player);
          }
          player.dispose();
        }
        player = null;
        try {
          this.articleLayer.removeChildAt(i - 1);
        } catch ($err: any) {
          if ($is($err, RangeError)) {
            const e = $err;
          }
          else throw $err;
        }
        i--;
      }
      if (this.articleLayer && this.articleLayer.parent) {
        this.articleLayer.parent.removeChild(this.articleLayer);
      }
    }
    this.articleLayer = null;
    if (this.selfPlayer) {
      if (this.selfPlayer.parent) {
        this.selfPlayer.parent.removeChild(this.selfPlayer);
      }
      this.selfPlayer.dispose();
    }
    this.selfPlayer = null;
    if (this._currentLoadingPlayer) {
      if (this._currentLoadingPlayer.parent) {
        this._currentLoadingPlayer.parent.removeChild(this._currentLoadingPlayer);
      }
      this._currentLoadingPlayer.dispose();
    }
    this._currentLoadingPlayer = null;
    if (this._mouseMovie && this._mouseMovie.parent) {
      this._mouseMovie.parent.removeChild(this._mouseMovie);
    }
    this._mouseMovie = null;
    if (this.meshLayer && this.meshLayer.parent) {
      this.meshLayer.parent.removeChild(this.meshLayer);
    }
    this.meshLayer = null;
    if (this.bgLayer && this.bgLayer.parent) {
      this.bgLayer.parent.removeChild(this.bgLayer);
    }
    this.bgLayer = null;
    if (this.skyLayer && this.skyLayer.parent) {
      this.skyLayer.parent.removeChild(this.skyLayer);
    }
    this.skyLayer = null;
    this.sceneScene = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossScneneMap, "worldboss.view.WorldBossScneneMap", {
  implements: [Disposeable],
  fields(this: WorldBossScneneMap) {
    this.CLICK_INTERVAL = 200;
    this.articleLayer ??= null;
    this.meshLayer ??= null;
    this.bgLayer ??= null;
    this.skyLayer ??= null;
    this.sceneScene ??= null;
    this._data ??= null;
    this._characters ??= null;
    this.selfPlayer ??= null;
    this.last_click ??= NaN;
    this.current_display_fire = 0;
    this._mouseMovie ??= null;
    this._currentLoadingPlayer ??= null;
    this._isShowName = true;
    this._isChatBall = true;
    this._clickInterval = 200;
    this._lastClick = 0;
    this._sceneMapVO ??= null;
    this._model ??= null;
    this._worldboss ??= null;
    this._worldboss_mc ??= null;
    this._worldboss_sky ??= null;
    this.armyPos ??= null;
    this.decorationLayer ??= null;
    this.r = 250;
    this.auto ??= null;
    this.autoMove = false;
    this.clickAgain = false;
    this._entering = false;
    this._frame_name = "stand";
    this.reference ??= null;
  },
  describe: "v:sceneScene:ddt.view.scenePathSearcher::SceneScene;v:selfPlayer:worldboss.player::WorldRoomPlayer;a:enterIng:Boolean:writeonly;a:sceneMapVO:church.vo::SceneMapVO:readwrite",
});
