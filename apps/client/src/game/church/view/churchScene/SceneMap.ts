// Gerado de `church/view/churchScene/SceneMap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { ChurchPlayer } from "../../player/ChurchPlayer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { WeddingRoomEvent } from "../../events/WeddingRoomEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { Point } from "@ddt/flash/geom/Point";
import { getTimer } from "@ddt/flash/utils/functions";
import { SceneCharacterDirection } from "../../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ChurchFireEffectPlayer } from "../churchFire/ChurchFireEffectPlayer";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SceneCharacterEvent } from "../../../ddt/events/SceneCharacterEvent";
import { MoonSceneMap } from "./MoonSceneMap";
import { PlayerVO } from "../../vo/PlayerVO";
import type { SceneScene } from "../../../ddt/view/scenePathSearcher/SceneScene";
import type { SceneMapVO } from "../../vo/SceneMapVO";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SceneMap extends Sprite {
  declare CLICK_INTERVAL: number;
  declare articleLayer: Sprite;
  declare meshLayer: Sprite;
  declare bgLayer: Sprite;
  declare skyLayer: Sprite;
  declare sceneScene: SceneScene;
  declare _data: DictionaryData;
  declare _characters: DictionaryData;
  declare _selfPlayer: ChurchPlayer;
  declare last_click: number;
  declare current_display_fire: number;
  declare _mouseMovie: MovieClip;
  declare _currentLoadingPlayer: ChurchPlayer;
  declare _isShowName: boolean;
  declare _isChatBall: boolean;
  declare _clickInterval: number;
  declare _lastClick: number;
  declare _sceneMapVO: SceneMapVO;
  declare _model$SceneMap: ChurchRoomModel;
  declare reference: ChurchPlayer;

  static readonly SCENE_ALLOW_FIRES: number = 6;

  constructor(param1: ChurchRoomModel, param2: SceneScene, param3: DictionaryData, param4: Sprite, param5: Sprite, param6: Sprite = null, param7: Sprite = null) {
    super();
    $init(this);
    this._model$SceneMap = param1;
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
    this.skyLayer = param7 == null ? new Sprite() : param7;
    this.addChild(this.meshLayer);
    this.addChild(this.bgLayer);
    this.addChild(this.articleLayer);
    this.addChild(this.skyLayer);
    this.init();
    this.addEvent();
  }

  get sceneMapVO(): SceneMapVO {
    return this._sceneMapVO;
  }

  set sceneMapVO(param1: SceneMapVO) {
    this._sceneMapVO = param1;
  }

  init(): void {
    this._characters = new DictionaryData(true);
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("asset.church.room.MouseClickMovie"), "Class");
    this._mouseMovie = $as(new _loc1_(), MovieClip);
    this._mouseMovie.mouseChildren = false;
    this._mouseMovie.mouseEnabled = false;
    this._mouseMovie.stop();
    this.bgLayer.addChild(this._mouseMovie);
    this.last_click = 0;
  }

  addEvent(): void {
    this._model$SceneMap.addEventListener(WeddingRoomEvent.PLAYER_NAME_VISIBLE, $m(this, "menuChange"));
    this._model$SceneMap.addEventListener(WeddingRoomEvent.PLAYER_CHATBALL_VISIBLE, $m(this, "menuChange"));
    this._model$SceneMap.addEventListener(WeddingRoomEvent.PLAYER_FIRE_VISIBLE, $m(this, "menuChange"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "updateMap"));
    this._data.addEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
  }

  menuChange(param1: WeddingRoomEvent): void {
    switch (param1.type) {
      case WeddingRoomEvent.PLAYER_NAME_VISIBLE:
        this.nameVisible();
        break;
      case WeddingRoomEvent.PLAYER_CHATBALL_VISIBLE:
        this.chatBallVisible();
        break;
      case WeddingRoomEvent.PLAYER_FIRE_VISIBLE:
        this.fireVisible();
    }
  }

  nameVisible(): void {
    var _loc1_: ChurchPlayer = null;
    for (_loc1_ of $each(this._characters)) {
      _loc1_.isShowName = this._model$SceneMap.playerNameVisible;
    }
  }

  chatBallVisible(): void {
    var _loc1_: ChurchPlayer = null;
    for (_loc1_ of $each(this._characters)) {
      _loc1_.isChatBall = this._model$SceneMap.playerChatBallVisible;
    }
  }

  fireVisible(): void {
  }

  updateMap(param1: Event): void {
    var _loc2_: ChurchPlayer = null;
    if (!this._characters || this._characters.length <= 0) {
      return;
    }
    for (_loc2_ of $each(this._characters)) {
      _loc2_.updatePlayer();
      _loc2_.isChatBall = this._model$SceneMap.playerChatBallVisible;
      _loc2_.isShowName = this._model$SceneMap.playerNameVisible;
    }
    this.BuildEntityDepth();
  }

  __click(param1: MouseEvent): void {
    if (!this._selfPlayer) {
      return;
    }
    var _loc2_: Point = this.globalToLocal(new Point(param1.stageX, param1.stageY));
    if (getTimer() - this._lastClick > this._clickInterval) {
      this._lastClick = getTimer();
      if (!this.sceneScene.hit(_loc2_)) {
        this._selfPlayer.playerVO.walkPath = this.sceneScene.searchPath(this._selfPlayer.playerPoint, _loc2_);
        this._selfPlayer.playerVO.walkPath.shift();
        this._selfPlayer.playerVO.scenePlayerDirection = SceneCharacterDirection.getDirection(this._selfPlayer.playerPoint, this._selfPlayer.playerVO.walkPath[0]);
        this._selfPlayer.playerVO.currentWalkStartPoint = this._selfPlayer.currentWalkStartPoint;
        this.sendMyPosition(this._selfPlayer.playerVO.walkPath.concat());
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
    SocketManager.Instance.out.sendChurchMove(param1[param1.length - 1].x, param1[param1.length - 1].y, _loc4_);
  }

  useFire(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: ChurchFireEffectPlayer = null;
    _loc3_ = null;
    if (this._characters.get(param1) == null) {
      return;
    }
    if (this._characters.get(param1)) {
      if (param1 == PlayerManager.Instance.Self.ID) {
        this._model$SceneMap.fireEnable = false;
        if (!this._model$SceneMap.playerFireVisible) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.scene.SceneMap.lihua"));
        }
      }
      _loc3_ = new ChurchFireEffectPlayer(param2);
      _loc3_.addEventListener(Event.COMPLETE, $m(this, "fireCompleteHandler"));
      _loc3_.owerID = param1;
      if (this._model$SceneMap.playerFireVisible) {
        _loc3_.x = ($as(this._characters.get(param1), ChurchPlayer)).x;
        _loc3_.y = ($as(this._characters.get(param1), ChurchPlayer)).y - 190;
        this.addChild(_loc3_);
      }
      _loc3_.firePlayer();
    }
  }

  fireCompleteHandler(param1: Event): void {
    var _loc2_: ChurchFireEffectPlayer = $as(param1.currentTarget, ChurchFireEffectPlayer);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "fireCompleteHandler"));
    if (_loc2_.owerID == PlayerManager.Instance.Self.ID) {
      this._model$SceneMap.fireEnable = true;
    }
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_.dispose();
    _loc2_ = null;
  }

  movePlayer(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc3_: ChurchPlayer = null;
    if (this._characters.get(param1)) {
      _loc3_ = $as(this._characters.get(param1), ChurchPlayer);
      _loc3_.playerVO.walkPath = param2;
      _loc3_.playerWalk(param2);
    }
  }

  setCenter(param1: SceneCharacterEvent = null): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (this.reference) {
      _loc2_ = -(this.reference.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(this.reference.y - MoonSceneMap.GAME_HEIGHT / 2) + 50;
    }
    else {
      _loc2_ = -(this._sceneMapVO.defaultPos.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(this._sceneMapVO.defaultPos.y - MoonSceneMap.GAME_HEIGHT / 2) + 50;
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
  }

  addSelfPlayer(): void {
    var _loc1_: PlayerVO = null;
    if (!this._selfPlayer) {
      _loc1_ = new PlayerVO();
      _loc1_.playerInfo = PlayerManager.Instance.Self;
      this._currentLoadingPlayer = new ChurchPlayer(_loc1_, $m(this, "addPlayerCallBack"));
    }
  }

  ajustScreen(param1: ChurchPlayer): void {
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
    this._currentLoadingPlayer = new ChurchPlayer(_loc2_, $m(this, "addPlayerCallBack"));
  }

  addPlayerCallBack(param1: ChurchPlayer, param2: boolean): void {
    if (!this.articleLayer || !param1) {
      return;
    }
    this._currentLoadingPlayer = null;
    param1.sceneScene = this.sceneScene;
    param1.setSceneCharacterDirectionDefault = param1.sceneCharacterDirection = param1.playerVO.scenePlayerDirection;
    if (!this._selfPlayer && param1.playerVO.playerInfo.ID == PlayerManager.Instance.Self.ID) {
      param1.playerVO.playerPos = this._sceneMapVO.defaultPos;
      this._selfPlayer = param1;
      this.articleLayer.addChild(this._selfPlayer);
      this.ajustScreen(this._selfPlayer);
      this.setCenter();
      this._selfPlayer.addEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
    }
    else {
      this.articleLayer.addChild(param1);
    }
    param1.playerPoint = param1.playerVO.playerPos;
    param1.sceneCharacterStateType = "natural";
    this._characters.add(param1.playerVO.playerInfo.ID, param1);
    param1.isShowName = this._model$SceneMap.playerNameVisible;
    param1.isChatBall = this._model$SceneMap.playerChatBallVisible;
  }

  playerActionChange(param1: SceneCharacterEvent): void {
    var _loc2_: string = param1.data.toString();
    if (_loc2_ == "naturalStandFront" || _loc2_ == "naturalStandBack") {
      this._mouseMovie.gotoAndStop(1);
    }
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: number = int(($as(param1.data, PlayerVO)).playerInfo.ID);
    var _loc3_: ChurchPlayer = $as(this._characters.get(_loc2_), ChurchPlayer);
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

  setSalute(param1: number): void {
    param1 |= 0;
  }

  removeEvent(): void {
    this._model$SceneMap.removeEventListener(WeddingRoomEvent.PLAYER_NAME_VISIBLE, $m(this, "menuChange"));
    this._model$SceneMap.removeEventListener(WeddingRoomEvent.PLAYER_CHATBALL_VISIBLE, $m(this, "menuChange"));
    this._model$SceneMap.removeEventListener(WeddingRoomEvent.PLAYER_FIRE_VISIBLE, $m(this, "menuChange"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "updateMap"));
    this._data.removeEventListener(DictionaryEvent.ADD, $m(this, "__addPlayer"));
    this._data.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    if (this.reference) {
      this.reference.removeEventListener(SceneCharacterEvent.CHARACTER_MOVEMENT, $m(this, "setCenter"));
    }
    if (this._selfPlayer) {
      this._selfPlayer.removeEventListener(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, $m(this, "playerActionChange"));
    }
  }

  dispose(): void {
    var p: ChurchPlayer = null;
    var i: number = 0;
    var player: ChurchPlayer = null;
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
        player = $as(this.articleLayer.getChildAt(i - 1), ChurchPlayer);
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
    if (this._selfPlayer) {
      if (this._selfPlayer.parent) {
        this._selfPlayer.parent.removeChild(this._selfPlayer);
      }
      this._selfPlayer.dispose();
    }
    this._selfPlayer = null;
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
$class(SceneMap, "church.view.churchScene.SceneMap", {
  fields(this: SceneMap) {
    this.CLICK_INTERVAL = 200;
    this.articleLayer ??= null;
    this.meshLayer ??= null;
    this.bgLayer ??= null;
    this.skyLayer ??= null;
    this.sceneScene ??= null;
    this._data ??= null;
    this._characters ??= null;
    this._selfPlayer ??= null;
    this.last_click ??= NaN;
    this.current_display_fire = 0;
    this._mouseMovie ??= null;
    this._currentLoadingPlayer ??= null;
    this._isShowName = true;
    this._isChatBall = true;
    this._clickInterval = 200;
    this._lastClick = 0;
    this._sceneMapVO ??= null;
    this._model$SceneMap ??= null;
    this.reference ??= null;
  },
  describe: "v:sceneScene:ddt.view.scenePathSearcher::SceneScene;a:sceneMapVO:church.vo::SceneMapVO:readwrite",
});
