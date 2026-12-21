// Gerado de `church/view/churchScene/WeddingSceneMap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, Class, int, uint } from "@ddt/flash/as3";
import { SceneMap } from "./SceneMap";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ChurchPlayer } from "../../player/ChurchPlayer";
import { Timer } from "@ddt/flash/utils/Timer";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Point } from "@ddt/flash/geom/Point";
import { ChurchFireEffectPlayer } from "../churchFire/ChurchFireEffectPlayer";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SceneCharacterEvent } from "../../../ddt/events/SceneCharacterEvent";
import { SceneCharacterDirection } from "../../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { FatherBallConfigVO } from "../../vo/FatherBallConfigVO";
import { Shape } from "@ddt/flash/display/Shape";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { BitmapUtils } from "../../../ddt/utils/BitmapUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SceneScene } from "../../../ddt/view/scenePathSearcher/SceneScene";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class WeddingSceneMap extends SceneMap {
  declare _model$WeddingSceneMap: ChurchRoomModel;
  declare father_read: MovieClip;
  declare father_com: MovieClip;
  declare bride: ChurchPlayer;
  declare groom: ChurchPlayer;
  declare guestPos: any[];
  declare _fatherPaopaoBg: ScaleFrameImage;
  declare _fatherPaopao: ScaleFrameImage;
  declare _fatherPaopaoConfig: any[];
  declare frame: number;
  declare _brideName: FilterFrameText;
  declare _groomName: FilterFrameText;
  declare kissMovie: MovieClip;
  declare fireTimer: Timer;

  static readonly MOVE_SPEED: number = 0.055;
  static readonly MOVE_SPEEDII: number = 0.15;

  constructor(param1: ChurchRoomModel, param2: SceneScene, param3: DictionaryData, param4: Sprite, param5: Sprite, param6: Sprite = null, param7: Sprite = null) {
    var $pre__model: ChurchRoomModel = null;
    $pre__model = param1;
    super(...$pre(new.target, { "_model$WeddingSceneMap": $pre__model }, [$pre__model, param2, param3, param4, param5, param6, param7]) as [any, any, any, any, any, any, any]);
    SoundManager.instance.playMusic("3002");
    this.initFather();
  }

  initFather(): void {
    if (this.bgLayer != null) {
      this.father_read = $as(this.bgLayer.getChildByName("father_read"), MovieClip);
      this.father_com = $as(this.bgLayer.getChildByName("father_com"), MovieClip);
      if (this.father_read) {
        this.father_read.visible = false;
      }
    }
  }

  fireImdily(param1: Point, param2: number, param3: boolean = false): void {
    param2 >>>= 0;
    var _loc5_: ChurchFireEffectPlayer = null;
    _loc5_ = null;
    if (param2 > 1) {
      return;
    }
    var _loc4_: number = int(this._model$WeddingSceneMap.fireTemplateIDList[param2]);
    _loc5_ = new ChurchFireEffectPlayer(_loc4_);
    _loc5_.x = param1.x;
    _loc5_.y = param1.y;
    this.addChild(_loc5_);
    _loc5_.firePlayer(param3);
  }

  playWeddingMovie(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this.bride = $as(this._characters.get(ChurchManager.instance.currentRoom.brideID), ChurchPlayer);
    this.groom = $as(this._characters.get(ChurchManager.instance.currentRoom.groomID), ChurchPlayer);
    this.bride.moveSpeed = WeddingSceneMap.MOVE_SPEED;
    this.groom.moveSpeed = WeddingSceneMap.MOVE_SPEED;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("church.WeddingSceneMap.bridePos");
    this.bride.x = _loc1_.x;
    this.bride.y = _loc1_.y;
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("church.WeddingSceneMap.groomPos");
    this.groom.x = _loc2_.x;
    this.groom.y = _loc2_.y;
    this.rangeGuest();
    this.ajustScreen(this.bride);
    this.bride.addEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    this.groom.addEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    this.bride.sceneCharacterActionType = "naturalWalkBack";
    this.bride.playerVO.walkPath = [new Point(1104, 660)];
    this.bride.playerWalk(this.bride.playerVO.walkPath);
    this.groom.sceneCharacterActionType = "naturalWalkBack";
    this.groom.playerVO.walkPath = [new Point(1003, 651)];
    this.groom.playerWalk(this.groom.playerVO.walkPath);
  }

  stopWeddingMovie(): void {
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("church.WeddingSceneMap.bridePosII");
    this.bride.x = _loc1_.x;
    this.bride.y = _loc1_.y;
    this.bride.sceneCharacterDirection = SceneCharacterDirection.LB;
    this.groom.moveSpeed = WeddingSceneMap.MOVE_SPEEDII;
    this.groom.moveSpeed = WeddingSceneMap.MOVE_SPEEDII;
    this.ajustScreen(this._selfPlayer);
    this.setCenter(null);
    if (this.father_read) {
      this.father_read.visible = false;
    }
    if (this.father_com) {
      this.father_com.visible = true;
    }
    this.hideDialogue();
    this.stopKissMovie();
    this.stopFireMovie();
    this.bride.removeEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
  }

  __arrive(param1: SceneCharacterEvent): void {
    this.bride.removeEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    this.groom.removeEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    this.ajustScreen(null);
    this.bride.sceneCharacterActionType = "naturalStandFront";
    this.groom.sceneCharacterActionType = "naturalStandFront";
    this.bride.sceneCharacterDirection = SceneCharacterDirection.LB;
    this.groom.sceneCharacterDirection = SceneCharacterDirection.LB;
    this.playDialogue();
  }

  rangeGuest(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: ChurchPlayer = null;
    this.getGuestPos();
    var _loc1_: any[] = this._characters.list;
    _loc1_.sortOn("ID", Array.NUMERIC);
    while (_loc3_ < this._characters.length) {
      _loc4_ = $as(_loc1_[_loc3_], ChurchPlayer);
      if (!ChurchManager.instance.isAdmin(_loc4_.playerVO.playerInfo)) {
        if (_loc2_ % 2) {
          _loc4_.x = ($as(this.guestPos[0][0], Point)).x;
          _loc4_.y = ($as(this.guestPos[0][0], Point)).y;
          ($as(this.guestPos[0], "Array")).shift();
          _loc4_.sceneCharacterActionType = "naturalStandBack";
          _loc4_.sceneCharacterDirection = SceneCharacterDirection.RT;
        }
        else {
          _loc4_.x = ($as(this.guestPos[1][0], Point)).x;
          _loc4_.y = ($as(this.guestPos[1][0], Point)).y;
          ($as(this.guestPos[1], "Array")).shift();
          _loc4_.sceneCharacterActionType = "naturalStandBack";
          _loc4_.sceneCharacterDirection = SceneCharacterDirection.LT;
          if (($as(this.guestPos[1], "Array")).length == 0) {
            this.guestPos.shift();
            this.guestPos.shift();
          }
        }
        _loc2_++;
      }
      _loc3_++;
    }
  }

  getGuestPos(): void {
    var _loc3_: number = 0;
    this.guestPos = [];
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("asset.church.room.GuestLineAsset"), "Class");
    var _loc2_: MovieClip = $as(new _loc1_(), MovieClip);
    this.addChild(_loc2_);
    var _loc4_: number = 1;
    while (_loc4_ <= 8) {
      if (_loc4_ == 1 || _loc4_ == 2) {
        _loc3_ = 19;
        this.guestPos.push(this.spliceLine(_loc2_["line" + _loc4_], _loc3_, false, false));
      }
      else if (_loc4_ == 3 || _loc4_ == 5 || _loc4_ == 7) {
        _loc3_ = 9;
        this.guestPos.push(this.spliceLine(_loc2_["line" + _loc4_], _loc3_, false, true));
      }
      else {
        _loc3_ = 9;
        this.guestPos.push(this.spliceLine(_loc2_["line" + _loc4_], _loc3_, true, false));
      }
      _loc4_++;
    }
    this.removeChild(_loc2_);
  }

  spliceLine(param1: DisplayObject, param2: number, param3: boolean, param4: boolean): any[] {
    param2 >>>= 0;
    var _loc10_: number = 0;
    var _loc11_: Point = null;
    var _loc5_: number = param1.width / param2;
    var _loc6_: number = param1.height / param2;
    var _loc7_: number = !!param3 ? int(int(1)) : int(int(-1));
    var _loc8_: number = !!param4 ? int(int(-1)) : int(int(1));
    var _loc9_: any[] = [];
    while (_loc10_ <= param2) {
      _loc11_ = new Point();
      _loc11_.x = param1.x + _loc5_ * _loc10_ * _loc7_;
      _loc11_.y = param1.y + _loc6_ * _loc10_ * _loc8_;
      _loc9_.push(_loc11_);
      _loc10_++;
    }
    return _loc9_;
  }

  playDialogue(): void {
    var _loc2_: FatherBallConfigVO = null;
    this.frame = 1;
    if (this.father_read) {
      this.father_read.visible = true;
    }
    if (this.father_com) {
      this.father_com.visible = false;
    }
    var _loc1_: number = 0;
    while (_loc1_ < 23) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("church.room.FatherBallConfigVO" + (_loc1_ + 1));
      this._fatherPaopaoConfig.push(_loc2_);
      _loc1_++;
    }
    this._fatherPaopaoBg = ComponentFactory.Instance.creatComponentByStylename("church.room.FatherPaopaoBg");
    this._fatherPaopaoBg.setFrame(this.frame);
    this.addChild(this._fatherPaopaoBg);
    this._fatherPaopao = ComponentFactory.Instance.creatComponentByStylename("church.room.FatherPaopao");
    this._fatherPaopao.setFrame(this.frame);
    this.addChild(this._fatherPaopao);
    this.playerFatherPaopaoFrame();
  }

  playerFatherPaopaoFrame(): void {
    var _loc2_: Shape = null;
    ObjectUtils.disposeObject(this._brideName);
    this._brideName = null;
    ObjectUtils.disposeObject(this._groomName);
    this._groomName = null;
    if (!this._fatherPaopaoBg || !this._fatherPaopao) {
      return;
    }
    if (this._fatherPaopao.getFrame >= this._fatherPaopao.totalFrames) {
      this.hideDialogue();
      this.readyForKiss();
      return;
    }
    this._fatherPaopaoBg.setFrame(this.frame);
    this._fatherPaopao.setFrame(this.frame);
    switch (this.frame) {
      case 3:
        this._brideName = ComponentFactory.Instance.creat("church.room.FatherPaopaoBrideName");
        this._brideName.text = ChurchManager.instance.currentRoom.brideName;
        this.addChild(this._brideName);
        break;
      case 7:
        this._groomName = ComponentFactory.Instance.creat("church.room.FatherPaopaoGroomName");
        this._groomName.text = ChurchManager.instance.currentRoom.groomName;
        this.addChild(this._groomName);
        break;
      case 22:
        this._groomName = ComponentFactory.Instance.creat("church.room.FatherPaopaoGroomName2");
        this._groomName.text = ChurchManager.instance.currentRoom.groomName;
        this.addChild(this._groomName);
        this._brideName = ComponentFactory.Instance.creat("church.room.FatherPaopaoBrideName2");
        this._brideName.text = ChurchManager.instance.currentRoom.brideName;
        this.addChild(this._brideName);
    }
    var _loc1_: FatherBallConfigVO = $as(this._fatherPaopaoConfig[this.frame - 1], FatherBallConfigVO);
    if (_loc1_.isMask == "true") {
      _loc2_ = new Shape();
      _loc2_.x = this._fatherPaopao.x + this._fatherPaopao.getFrameImage(this.frame - 1).x;
      _loc2_.y = this._fatherPaopao.y + this._fatherPaopao.getFrameImage(this.frame - 1).y;
    }
    ++this.frame;
    BitmapUtils.maskMovie(this._fatherPaopao, _loc2_, _loc1_.isMask, _loc1_.rowNumber, _loc1_.rowWitdh, _loc1_.rowHeight, _loc1_.frameStep, _loc1_.sleepSecond, $m(this, "playerFatherPaopaoFrame"));
  }

  readyForKiss(): void {
    this.bride.moveSpeed = 0.025;
    this.groom.moveSpeed = 0.025;
    this.groom.sceneCharacterActionType = "naturalWalkFront";
    this.groom.playerVO.walkPath = [new Point(1026, 666)];
    this.groom.playerWalk(this.groom.playerVO.walkPath);
    this.bride.sceneCharacterActionType = "naturalWalkBack";
    this.bride.playerVO.walkPath = [new Point(1060, 707), new Point(1044, 694)];
    this.bride.playerWalk(this.bride.playerVO.walkPath);
    this.playKissMovie();
    this.playFireMovie();
    this.ajustPosition();
  }

  ajustPosition(): void {
    SocketManager.Instance.out.sendPosition(this._selfPlayer.x, this._selfPlayer.y);
  }

  hideDialogue(): void {
    ObjectUtils.disposeObject(this._fatherPaopaoBg);
    this._fatherPaopaoBg = null;
    ObjectUtils.disposeObject(this._fatherPaopao);
    this._fatherPaopao = null;
    if (this.father_read) {
      this.father_read.visible = false;
    }
    if (this.father_com) {
      this.father_com.visible = true;
    }
  }

  playKissMovie(): void {
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("tank.church.KissMovie"), "Class");
    this.kissMovie = $as(new _loc1_(), MovieClip);
    this.kissMovie.x = 1040;
    this.kissMovie.y = 610;
    this.addChild(this.kissMovie);
  }

  stopKissMovie(): void {
    if (this.kissMovie) {
      this.removeChild(this.kissMovie);
    }
    this.kissMovie = null;
  }

  playFireMovie(): void {
    this.fireTimer = new Timer(100);
    this.fireTimer.addEventListener(TimerEvent.TIMER, $m(this, "__fireTimer"));
    this.fireTimer.start();
  }

  __fireTimer(param1: TimerEvent): void {
    var _loc2_: Point = null;
    var _loc3_: number = 0;
    var _loc4_: boolean = false;
    _loc2_ = this.getFirePosition();
    _loc3_ = uint(Math.round(Math.random() * 3));
    _loc4_ = !(Math.round(Math.random() * 9) % 3) ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this.fireImdily(_loc2_, _loc3_, _loc4_);
  }

  getFirePosition(): Point {
    var _loc3_: Point = null;
    var _loc1_: number = Math.round(Math.random() * (1000 - 100)) + 50;
    var _loc2_: number = Math.round(Math.random() * (600 - 100)) + 50;
    return this.globalToLocal(new Point(_loc1_, _loc2_));
  }

  __fireTimerComplete(param1: TimerEvent): void {
    if (!this.fireTimer) {
      return;
    }
    this.fireTimer.stop();
    this.fireTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__fireTimer"));
    this.fireTimer = null;
  }

  stopFireMovie(): void {
    this.__fireTimerComplete(null);
  }

  __click(param1: MouseEvent): void {
    if (ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_ING) {
      return;
    }
    super.__click(param1);
  }

  dispose(): void {
    super.dispose();
    if (this.bride) {
      this.bride.removeEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    }
    if (this.groom) {
      this.groom.removeEventListener(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP, $m(this, "__arrive"));
    }
    if (this.fireTimer) {
      this.fireTimer.stop();
      this.fireTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__fireTimer"));
    }
    this.fireTimer = null;
    this.stopKissMovie();
    this.stopFireMovie();
    ObjectUtils.disposeObject(this._fatherPaopaoBg);
    this._fatherPaopaoBg = null;
    ObjectUtils.disposeObject(this._fatherPaopao);
    this._fatherPaopao = null;
    if (this.father_read && this.father_read.parent) {
      this.father_read.parent.removeChild(this.father_read);
    }
    this.father_read = null;
    if (this.father_com && this.father_com.parent) {
      this.father_com.parent.removeChild(this.father_com);
    }
    this.father_com = null;
    this.bride = null;
    this.groom = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeddingSceneMap, "church.view.churchScene.WeddingSceneMap", {
  fields(this: WeddingSceneMap) {
    this._model$WeddingSceneMap ??= null;
    this.father_read ??= null;
    this.father_com ??= null;
    this.bride ??= null;
    this.groom ??= null;
    this.guestPos ??= null;
    this._fatherPaopaoBg ??= null;
    this._fatherPaopao ??= null;
    this._fatherPaopaoConfig ??= null;
    this.frame = 1;
    this._brideName ??= null;
    this._groomName ??= null;
    this.kissMovie ??= null;
    this.fireTimer ??= null;
    this._fatherPaopaoConfig = [];
  },
});
