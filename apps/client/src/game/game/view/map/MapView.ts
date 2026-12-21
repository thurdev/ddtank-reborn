// Gerado de `game/view/map/MapView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre, int } from "@ddt/flash/as3";
import { Map } from "../../../phy/maps/Map";
import { AnimationSet } from "../../animations/AnimationSet";
import { SmallMapView } from "../smallMap/SmallMapView";
import { ActionManager } from "../../actions/ActionManager";
import { GameLiving } from "../../objects/GameLiving";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { GamePlayer } from "../../objects/GamePlayer";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { Point } from "@ddt/flash/geom/Point";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { Timer } from "@ddt/flash/utils/Timer";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Ground } from "../../../phy/maps/Ground";
import { GameManager } from "../../GameManager";
import { PathInfo } from "../../../ddt/data/PathInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { ChatEvent } from "../../../ddt/view/chat/ChatEvent";
import { GameEvent } from "../../../ddt/events/GameEvent";
import { Event } from "@ddt/flash/events/Event";
import { NewHandGuideManager } from "../../../trainer/controller/NewHandGuideManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { SpellSkillAnimation } from "../../animations/SpellSkillAnimation";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { AnimationLevel } from "../../animations/AnimationLevel";
import { BaseSetCenterAnimation } from "../../animations/BaseSetCenterAnimation";
import { ShockingSetCenterAnimation } from "../../animations/ShockingSetCenterAnimation";
import { GameSimpleBoss } from "../../objects/GameSimpleBoss";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";
import { IMController } from "../../../im/IMController";
import { IME } from "@ddt/flash/system/IME";
import { IMEManager } from "../../../ddt/manager/IMEManager";
import { TextField } from "@ddt/flash/text/TextField";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Physics } from "../../../phy/object/Physics";
import { FaceContainer } from "../../../ddt/view/FaceContainer";
import { NewHandAnimation } from "../../animations/NewHandAnimation";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { TweenMax } from "../../../com/greensock/TweenMax";
import type { GameInfo } from "../../model/GameInfo";
import type { MapInfo } from "../../../ddt/data/map/MapInfo";
import type { GameViewBase } from "../GameViewBase";
import type { TurnedLiving } from "../../model/TurnedLiving";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { MapLoader } from "../../../ddt/loader/MapLoader";
import type { IAnimate } from "../../animations/IAnimate";
import type { Transform } from "@ddt/flash/geom/Transform";
import type { Living } from "../../model/Living";
import type { BaseAction } from "../../actions/BaseAction";

export class MapView extends Map {
  declare _game: GameInfo;
  declare _info: MapInfo;
  declare _animateSet: AnimationSet;
  declare _minX: number;
  declare _minY: number;
  declare _minScaleX: number;
  declare _minScaleY: number;
  declare _minSkyScaleX: number;
  declare _minScale: number;
  declare _smallMap: SmallMapView;
  declare _actionManager: ActionManager;
  declare gameView: GameViewBase;
  declare currentFocusedLiving: GameLiving;
  declare _currentTurn: number;
  declare _y: number;
  declare _x: number;
  declare _currentFocusedLiving: GameLiving;
  declare _currentFocusLevel: number;
  declare _currentPlayer: TurnedLiving;
  declare _smallObjs: any[];
  declare _scale: number;
  declare _frameRateCounter: number;
  declare _currentFrameRateOverCount: number;
  declare _frameRateAlert: BaseAlerFrame;
  declare _objects$MapView: Dictionary;
  declare _gamePlayerList: GamePlayer[];
  declare expName: string[];
  declare expDic: Dictionary;
  declare _currentTopLiving: GameLiving;
  declare _container: Sprite;
  declare _bigBox: MovieClipWrapper;
  declare _isPickBigBox: boolean;
  declare _picIdList: any[];
  declare _picMoveDelay: number;
  declare _picList: any[];
  declare _picStartPoint: Point;
  declare _lastPic: BaseCell;
  declare _boxTimer: Timer;

  static readonly ADD_BOX: string = "addBox";
  static readonly FRAMERATE_OVER_COUNT: number = 25;
  static readonly OVER_FRAME_GAPE: number = 46;

  constructor(param1: GameInfo, param2: MapLoader) {
    var $pre__game: GameInfo = null;
    $pre__game = param1;
    var _loc3_: Bitmap = new Bitmap(param2.backBmp.bitmapData);
    var _loc4_: Ground = !!Boolean(param2.foreBmp) ? new Ground(param2.foreBmp.bitmapData.clone(), true) : null;
    var _loc5_: Ground = !!Boolean(param2.deadBmp) ? new Ground(param2.deadBmp.bitmapData.clone(), false) : null;
    var _loc6_: MapInfo = param2.info;
    super(...$pre(new.target, { "_game": $pre__game }, [_loc3_, _loc4_, _loc5_, param2.middle]) as [any, any, any, any]);
    GameManager.Instance.Current.selfGamePlayer.currentMap = this;
    this.airResistance = _loc6_.DragIndex;
    this.gravity = _loc6_.Weight;
    this._info = _loc6_;
    this._animateSet = new AnimationSet(this, PathInfo.GAME_WIDTH, PathInfo.GAME_HEIGHT);
    this._smallMap = new SmallMapView(this, GameManager.Instance.Current.missionInfo);
    this._smallMap.update();
    this._smallObjs = new Array();
    this._minX = -this.bound.width + PathInfo.GAME_WIDTH;
    this._minY = -this.bound.height + PathInfo.GAME_HEIGHT;
    this._minScaleX = PathInfo.GAME_WIDTH / this.bound.width;
    this._minScaleY = PathInfo.GAME_HEIGHT / this.bound.height;
    this._minSkyScaleX = PathInfo.GAME_WIDTH / this._sky.width;
    if (this._minScaleX < this._minScaleY) {
      this._minScale = this._minScaleY;
    }
    else {
      this._minScale = this._minScaleX;
    }
    if (this._minScaleX < this._minSkyScaleX) {
      this._minScale = this._minSkyScaleX;
    }
    else {
      this._minScale = this._minScaleX;
    }
    this._actionManager = new ActionManager();
    this.setCenter(this._info.ForegroundWidth / 2, this._info.ForegroundHeight / 2, false);
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    ChatManager.Instance.addEventListener(ChatEvent.SET_FACECONTIANER_LOCTION, $m(this, "__setFacecontainLoctionAction"));
  }

  set currentTurn(param1: number) {
    param1 |= 0;
    this._currentTurn = param1;
    this.dispatchEvent(new GameEvent(GameEvent.TURN_CHANGED, this._currentTurn));
  }

  get currentTurn(): number {
    return this._currentTurn;
  }

  requestForFocus(param1: GameLiving, param2: number = 0): void {
    param2 |= 0;
    if (GameManager.Instance.Current == null) {
      return;
    }
    var _loc3_: number = int(GameManager.Instance.Current.selfGamePlayer.pos.x);
    if (this._currentFocusedLiving) {
      if (Math.abs(param1.pos.x - _loc3_) > Math.abs(this._currentFocusedLiving.x - _loc3_)) {
        return;
      }
    }
    if (param2 < this._currentFocusLevel) {
      return;
    }
    this._currentFocusedLiving = param1;
    this._currentFocusLevel = param2;
    this._currentFocusedLiving.needFocus(0, 0, { "strategy": "directly", "priority": param2 });
  }

  cancelFocus(param1: GameLiving = null): void {
    if (param1 == null) {
      this._currentFocusedLiving = null;
      this._currentFocusLevel = 0;
    }
    if (param1 == this._currentFocusedLiving) {
      this._currentFocusedLiving = null;
      this._currentFocusLevel = 0;
    }
  }

  get currentPlayer(): TurnedLiving {
    return this._currentPlayer;
  }

  set currentPlayer(param1: TurnedLiving) {
    this._currentPlayer = param1;
  }

  get game(): GameInfo {
    return this._game;
  }

  get info(): MapInfo {
    return this._info;
  }

  get smallMap(): SmallMapView {
    return this._smallMap;
  }

  get animateSet(): AnimationSet {
    return this._animateSet;
  }

  __setFacecontainLoctionAction(param1: Event): void {
    this.setExpressionLoction();
  }

  get minX(): number {
    return -this.bound.width * this.scale + PathInfo.GAME_WIDTH;
  }

  get minY(): number {
    return -this.bound.height * this.scale + PathInfo.GAME_HEIGHT;
  }

  __mouseClick(param1: MouseEvent): void {
    this.stage.focus = this;
    if (ChatManager.Instance.input.parent && !NewHandGuideManager.Instance.isNewHandFB()) {
      SoundManager.instance.play("008");
      ChatManager.Instance.switchVisible();
    }
  }

  spellKill(param1: GamePlayer): IAnimate {
    var _loc2_: SpellSkillAnimation = null;
    if (RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) {
      _loc2_ = new SpellSkillAnimation(param1.x, param1.y, PathInfo.GAME_WIDTH, PathInfo.GAME_HEIGHT, this._info.ForegroundWidth - 100, this._info.ForegroundHeight + 600, param1, this.gameView);
    }
    else {
      _loc2_ = new SpellSkillAnimation(param1.x, param1.y, PathInfo.GAME_WIDTH, PathInfo.GAME_HEIGHT, this._info.ForegroundWidth, this._info.ForegroundHeight, param1, this.gameView);
    }
    this.animateSet.addAnimation(_loc2_);
    SoundManager.instance.play("097");
    return _loc2_;
  }

  get isPlayingMovie(): boolean {
    return $is(this._animateSet.current, SpellSkillAnimation);
  }

  set x(param1: number) {
    param1 = +param1;
    param1 = param1 < this.minX ? Number(Number(this.minX)) : (param1 > 0 ? Number(Number(0)) : Number(Number(param1)));
    this._x = param1;
    super.x = this._x;
  }

  set y(param1: number) {
    param1 = +param1;
    param1 = param1 < this.minY ? Number(Number(this.minY)) : (param1 > 0 ? Number(Number(0)) : Number(Number(param1)));
    this._y = param1;
    super.y = this._y;
  }

  get x(): number {
    return this._x;
  }

  get y(): number {
    return this._y;
  }

  set transform(param1: Transform) {
    super.transform = param1;
  }

  set scale(param1: number) {
    param1 = +param1;
    if (param1 > 1) {
      param1 = 1;
    }
    if (param1 < this._minScale) {
      param1 = this._minScale;
    }
    this._scale = param1;
    var _loc2_: Matrix = new Matrix();
    _loc2_.scale(this._scale, this._scale);
    this.transform.matrix = _loc2_;
    this._sky.scaleX = this._sky.scaleY = Math.pow(this._scale, -1 / 2);
    this.updateSky();
  }

  get minScale(): number {
    return this._minScale;
  }

  get scale(): number {
    return this._scale;
  }

  setCenter(param1: number, param2: number, param3: boolean): void {
    param1 = +param1; param2 = +param2;
    this._animateSet.addAnimation(new BaseSetCenterAnimation(param1, param2, 50, !param3, AnimationLevel.MIDDLE));
  }

  scenarioSetCenter(param1: number, param2: number, param3: number): void {
    param1 = +param1; param2 = +param2; param3 |= 0;
    switch (param3) {
      case 3:
        this._animateSet.addAnimation(new ShockingSetCenterAnimation(param1, param2, 50, false, AnimationLevel.HIGHT, 9));
        break;
      case 2:
        this._animateSet.addAnimation(new ShockingSetCenterAnimation(param1, param2, 165, false, AnimationLevel.HIGHT, 9));
        break;
      default:
        this._animateSet.addAnimation(new BaseSetCenterAnimation(param1, param2, 100, false, AnimationLevel.HIGHT, 4));
    }
  }

  livingSetCenter(param1: number, param2: number, param3: boolean, param4: number = 2, param5: any = null): void {
    param1 = +param1; param2 = +param2; param4 |= 0;
    if (this._animateSet) {
      this._animateSet.addAnimation(new BaseSetCenterAnimation(param1, param2, 25, !param3, param4, 0, param5));
    }
  }

  setSelfCenter(param1: boolean, param2: number = 2, param3: any = null): void {
    param2 |= 0;
    var _loc4_: Living = this._game.livings.get(this._game.selfGamePlayer.LivingID);
    if (_loc4_ == null) {
      return;
    }
    this._animateSet.addAnimation(new BaseSetCenterAnimation(_loc4_.pos.x - 50, _loc4_.pos.y - 150, 25, !param1, param2, 0, param3));
  }

  act(param1: BaseAction): void {
    this._actionManager.act(param1);
  }

  get getOneSimpleBoss(): GameSimpleBoss {
    var _loc1_: PhysicalObj = null;
    for (_loc1_ of $each(this._objects$MapView)) {
      if ($is(_loc1_, GameSimpleBoss)) {
        return $as(_loc1_, GameSimpleBoss);
      }
    }
    return null;
  }

  update(): void {
    super.update();
    if (!IMController.Instance.privateChatFocus) {
      if (ChatManager.Instance.input.parent == null) {
        if (IME.enabled) {
          IMEManager.disable();
        }
        if (this.stage && this.stage.focus == null) {
          this.stage.focus = this;
        }
      }
      if ($is(StageReferance.stage.focus, TextField) && (StageReferance.stage.focus as TextField).type == TextFieldType.INPUT) {
        if (!IME.enabled) {
          IMEManager.enable();
        }
      }
      else if (IME.enabled) {
        IMEManager.disable();
      }
    }
    else if (!IME.enabled) {
      IMEManager.enable();
    }
    if (this._animateSet.update()) {
      this.updateSky();
    }
    this._actionManager.execute();
    this.checkOverFrameRate$MapView();
  }

  checkOverFrameRate$MapView(): void {
    if (SharedManager.Instance.hasCheckedOverFrameRate) {
      return;
    }
    if (this._game == null) {
      return;
    }
    if (this._game.PlayerCount <= 4) {
      return;
    }
    if (this._currentPlayer && this._currentPlayer.LivingID == this._game.selfGamePlayer.LivingID) {
      return;
    }
    var _loc1_: number = getTimer();
    if (_loc1_ - this._frameRateCounter > MapView.OVER_FRAME_GAPE && this._frameRateCounter != 0) {
      ++this._currentFrameRateOverCount;
      if (this._currentFrameRateOverCount > MapView.FRAMERATE_OVER_COUNT) {
        if (this._frameRateAlert == null && SharedManager.Instance.showParticle) {
          this._frameRateAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.game.map.smallMapView.slow"), "", LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
          this._frameRateAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
          SharedManager.Instance.hasCheckedOverFrameRate = true;
          SharedManager.Instance.save();
        }
      }
    }
    else {
      this._currentFrameRateOverCount = 0;
    }
    this._frameRateCounter = _loc1_;
  }

  __onRespose(param1: FrameEvent): void {
    this._frameRateAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
    this._frameRateAlert.dispose();
    SharedManager.Instance.showParticle = false;
  }

  overFrameOk(): void {
    SharedManager.Instance.showParticle = false;
  }

  get mapBitmap(): Bitmap {
    var _loc1_: BitmapData = new BitmapData(StageReferance.stageWidth, StageReferance.stageHeight);
    var _loc2_: Point = this.globalToLocal(new Point(0, 0));
    _loc1_.draw(this, new Matrix(1, 0, 0, 1, -_loc2_.x, -_loc2_.y), null, null);
    return new Bitmap(_loc1_, "auto", true);
  }

  updateSky(): void {
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    if (this._scale < 1) {}
    var _loc1_: number = (this.sky.height * this._scale - PathInfo.GAME_HEIGHT) / (this.bound.height * this._scale - PathInfo.GAME_HEIGHT);
    var _loc2_: number = (this.sky.width * this._scale - PathInfo.GAME_WIDTH) / (this.bound.width * this._scale - PathInfo.GAME_WIDTH);
    _loc1_ = isNaN(_loc1_) || _loc1_ == Number.NEGATIVE_INFINITY || _loc1_ == Number.POSITIVE_INFINITY ? Number(Number(1)) : Number(Number(_loc1_));
    _loc2_ = isNaN(_loc2_) || _loc2_ == Number.NEGATIVE_INFINITY || _loc2_ == Number.POSITIVE_INFINITY ? Number(Number(1)) : Number(Number(_loc2_));
    this._sky.y = this.y * (_loc1_ - 1) / this._scale;
    this._sky.x = this.x * (_loc2_ - 1) / this._scale;
    if (this._middle) {
      _loc3_ = (this._middle.height * this._scale - PathInfo.GAME_HEIGHT) / (this.bound.height * this._scale - PathInfo.GAME_HEIGHT);
      _loc4_ = (this._middle.width * this._scale - PathInfo.GAME_WIDTH) / (this.bound.width * this._scale - PathInfo.GAME_WIDTH);
      _loc3_ = isNaN(_loc3_) || _loc3_ == Number.NEGATIVE_INFINITY || _loc3_ == Number.POSITIVE_INFINITY ? Number(Number(1)) : Number(Number(_loc3_));
      _loc4_ = isNaN(_loc4_) || _loc4_ == Number.NEGATIVE_INFINITY || _loc4_ == Number.POSITIVE_INFINITY ? Number(Number(1)) : Number(Number(_loc4_));
      this._middle.y = this.y * (_loc3_ - 1) / this._scale;
      this._middle.x = this.x * (_loc4_ - 1) / this._scale;
    }
    this._smallMap.setScreenPos(this.x, this.y);
  }

  getPhysical(param1: number): PhysicalObj {
    param1 |= 0;
    return this._objects$MapView.get(param1);
  }

  addPhysical(param1: Physics): void {
    var _loc2_: PhysicalObj = null;
    super.addPhysical(param1);
    if ($is(param1, PhysicalObj)) {
      _loc2_ = $as(param1, PhysicalObj);
      this._objects$MapView.set(_loc2_.Id, _loc2_);
      if (_loc2_.smallView) {
        this._smallMap.addObj(_loc2_.smallView);
        this._smallMap.updatePos(_loc2_.smallView, _loc2_.pos);
      }
    }
    if ($is(param1, GamePlayer)) {
      this._gamePlayerList.push(param1 as GamePlayer);
    }
  }

  controlExpNum(param1: GamePlayer): void {
    var _loc2_: number = 0;
    var _loc3_: string = null;
    var _loc4_: FaceContainer = null;
    if (this.expName.length < 2) {
      if (this.expName.indexOf(param1.facecontainer.nickName.text) < 0) {
        this.expName.push(param1.facecontainer.nickName.text);
        this.expDic.set(param1.facecontainer.nickName.text, param1.facecontainer);
      }
    }
    else if (this.expName.indexOf(param1.facecontainer.nickName.text) < 0) {
      _loc2_ = int(Math.random() * 2);
      _loc3_ = this.expName[_loc2_];
      _loc4_ = $as(this.expDic.get(_loc3_), FaceContainer);
      if (_loc4_.isActingExpression) {
        _loc4_.doClearFace();
      }
      this.expName[_loc2_] = param1.facecontainer.nickName.text;
      this.expDic.delete(_loc3_);
      this.expDic.set(param1.facecontainer.nickName.text, param1.facecontainer);
    }
  }

  resetDicAndVec(param1: GamePlayer): void {
    var _loc2_: number = this.expName.indexOf(param1.facecontainer.nickName.text);
    if (_loc2_ >= 0) {
      this.expDic.delete(this.expName[_loc2_]);
      this.expName.splice(_loc2_, 1);
    }
  }

  setExpressionLoction(): void {
    var _loc2_: GamePlayer = null;
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    if (this._gamePlayerList.length == 0) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._gamePlayerList.length) {
      _loc2_ = this._gamePlayerList[_loc1_];
      if (_loc2_ == null || !_loc2_.isLiving || _loc2_.facecontainer == null) {
        this._gamePlayerList.splice(_loc1_, 1);
      }
      else if (_loc2_.facecontainer.isActingExpression) {
        if (!(_loc2_.facecontainer.expressionID >= 49 || _loc2_.facecontainer.expressionID <= 0)) {
          _loc3_ = this.localToGlobal(new Point(_loc2_.x, _loc2_.y));
          _loc4_ = this.onStageFlg(_loc3_);
          if (_loc4_ == 0) {
            _loc2_.facecontainer.x = 0;
            _loc2_.facecontainer.y = -100;
            this.resetDicAndVec(_loc2_);
            _loc2_.facecontainer.isShowNickName = false;
          }
          else if (_loc4_ == 1) {
            _loc2_.facecontainer.x = _loc2_.facecontainer.width / 2 + 30 - _loc3_.x;
            _loc2_.facecontainer.y = 270 + _loc2_.facecontainer.height / 2 - _loc3_.y;
            this.controlExpNum(_loc2_);
            _loc2_.facecontainer.isShowNickName = true;
          }
          if (this.expName.length == 2) {
            ($as(this.expDic.get(this.expName[1]), FaceContainer)).x += 80;
          }
        }
      }
      else {
        _loc2_.facecontainer.x = 0;
        _loc2_.facecontainer.y = -100;
        _loc2_.facecontainer.isShowNickName = false;
        this.resetDicAndVec(_loc2_);
      }
      _loc1_++;
    }
  }

  onStageFlg(param1: Point): number {
    if (param1 == null) {
      return 100;
    }
    if (param1.x >= 0 && param1.x <= 1000 && param1.y >= 0 && param1.y <= 600) {
      return 0;
    }
    return 1;
  }

  addObject(param1: Physics): void {
    var _loc2_: PhysicalObj = null;
    if ($is(param1, PhysicalObj)) {
      _loc2_ = $as(param1, PhysicalObj);
      this._objects$MapView.set(_loc2_.Id, _loc2_);
    }
  }

  bringToFront(param1: Living): void {
    if (!param1) {
      return;
    }
    var _loc2_: Physics = $as(this._objects$MapView.get(param1.LivingID), Physics);
    if (_loc2_) {
      super.addPhysical(_loc2_);
    }
  }

  phyBringToFront(param1: PhysicalObj): void {
    if (param1) {
      super.addChild(param1);
    }
  }

  removePhysical(param1: Physics): void {
    var _loc2_: PhysicalObj = null;
    super.removePhysical(param1);
    if ($is(param1, PhysicalObj)) {
      _loc2_ = $as(param1, PhysicalObj);
      if (this._objects$MapView && this._objects$MapView.get(_loc2_.Id)) {
        this._objects$MapView.delete(_loc2_.Id);
      }
      if (this._smallMap && _loc2_.smallView) {
        this._smallMap.removeObj(_loc2_.smallView);
      }
    }
  }

  addMapThing(param1: Physics): void {
    var _loc2_: PhysicalObj = null;
    super.addMapThing(param1);
    if ($is(param1, PhysicalObj)) {
      _loc2_ = $as(param1, PhysicalObj);
      this._objects$MapView.set(_loc2_.Id, _loc2_);
      if (_loc2_.smallView) {
        this._smallMap.addObj(_loc2_.smallView);
        this._smallMap.updatePos(_loc2_.smallView, _loc2_.pos);
      }
    }
  }

  removeMapThing(param1: Physics): void {
    var _loc2_: PhysicalObj = null;
    super.removeMapThing(param1);
    if ($is(param1, PhysicalObj)) {
      _loc2_ = $as(param1, PhysicalObj);
      if (this._objects$MapView.get(_loc2_.Id)) {
        this._objects$MapView.delete(_loc2_.Id);
      }
      if (_loc2_.smallView) {
        this._smallMap.removeObj(_loc2_.smallView);
      }
    }
  }

  get actionCount(): number {
    return this._actionManager.actionCount;
  }

  lockFocusAt(param1: Point): void {
    this.animateSet.addAnimation(new NewHandAnimation(param1.x, param1.y - 150, int.MAX_VALUE, false, AnimationLevel.HIGHEST));
  }

  releaseFocus(): void {
    this.animateSet.clear();
  }

  executeAtOnce(): void {
    this._actionManager.executeAtOnce();
    this._animateSet.clear();
  }

  bringToStageTop(param1: PhysicalObj): void {
    if (this._currentTopLiving) {
      this.addPhysical(this._currentTopLiving);
    }
    if (this._container && this._container.parent) {
      this._container.parent.removeChild(this._container);
    }
    this._currentTopLiving = $as(this._objects$MapView.get(param1.Id), GameLiving);
    if (this._container == null) {
      this._container = new Sprite();
      this._container.x = this.x;
      this._container.y = this.y;
    }
    if (this._currentTopLiving) {
      this._container.addChild(this._currentTopLiving);
    }
    LayerManager.Instance.addToLayer(this._container, LayerManager.GAME_BASE_LAYER, false, 0, false);
  }

  restoreStageTopLiving(): void {
    if (this._currentTopLiving && this._currentTopLiving.isExist) {
      this.addPhysical(this._currentTopLiving);
    }
    if (this._container && this._container.parent) {
      this._container.parent.removeChild(this._container);
    }
    this._currentTopLiving = null;
  }

  setMatrx(param1: Matrix): void {
    this.transform.matrix = param1;
    if (this._container) {
      this._container.transform.matrix = param1;
    }
  }

  dropOutBox(param1: any[]): void {
    this._picIdList = param1;
    this.setSelfCenter(false);
    this._isPickBigBox = false;
    this._bigBox = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.dropOut.bigBox.red"), true);
    this._livingLayer.addChild(this._bigBox.movie);
    var _loc2_: Point = this.getTwoHundredDisPoint(this._game.selfGamePlayer.pos.x, this._game.selfGamePlayer.pos.y, this._bigBox.movie.width / 2, this._bigBox.movie.height / 2, this._game.selfGamePlayer.direction);
    this._bigBox.movie.x = _loc2_.x;
    this._bigBox.movie.y = _loc2_.y;
    this._bigBox.endFrame = 29;
    this._bigBox.addEventListener(Event.COMPLETE, $m(this, "dropEndHandler"), false, 0, true);
    this._bigBox.movie.addEventListener(MouseEvent.CLICK, $m(this, "__onBigBoxClick"));
    this._bigBox.movie.buttonMode = true;
    this._bigBox.gotoAndPlay(1);
    this._bigBox.movie.addEventListener(Event.ENTER_FRAME, $m(this, "playSoundEffect"));
    this._boxTimer = new Timer(1000, 9);
    this._boxTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__openBox"));
    this._boxTimer.start();
  }

  __openBox(param1: TimerEvent): void {
    if (this._boxTimer) {
      this._boxTimer.stop();
      this._boxTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__openBox"));
      this._boxTimer = null;
    }
    this.pickBigBoxSuccessHandler();
  }

  __onBigBoxClick(param1: MouseEvent): void {
    if (this._boxTimer) {
      this._boxTimer.stop();
      this._boxTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__openBox"));
      this._boxTimer = null;
    }
    this._bigBox.movie.buttonMode = false;
    this._bigBox.movie.removeEventListener(MouseEvent.CLICK, $m(this, "__onBigBoxClick"));
    this.pickBigBoxSuccessHandler();
  }

  pickBigBoxSuccessHandler(): void {
    this._bigBox.gotoAndPlay("open");
    this._picStartPoint = new Point(this._bigBox.movie.x - 22.5, this._bigBox.movie.y - 120 - 22.5);
    this._picMoveDelay = 4;
    this._bigBox.movie.addEventListener(Event.ENTER_FRAME, $m(this, "playPickBoxAwardMove"), false, 0, true);
    GameInSocketOut.sendGameSkipNext(0);
  }

  playPickBoxAwardMove(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: Bitmap = null;
    var _loc6_: BaseCell = null;
    var _loc7_: number = NaN;
    if (this._bigBox.movie.currentFrame == 37) {
      this._picList = [];
      _loc2_ = this._picIdList.length;
      _loc3_ = -1;
      _loc4_ = 0;
      while (_loc4_ < _loc2_) {
        _loc5_ = new Bitmap(new BitmapData(45, 45, true, 0));
        _loc6_ = new BaseCell(_loc5_, ItemManager.Instance.getTemplateById(this._picIdList[_loc4_]));
        _loc6_.x = this._picStartPoint.x;
        _loc6_.y = this._picStartPoint.y;
        this._picList.push(_loc6_);
        this.addChild(_loc6_);
        if (_loc2_ % 2 == 0) {
          _loc7_ = int(_loc4_ / 2) * _loc3_ * 50 + 25 * _loc3_ + _loc6_.x;
        }
        else {
          _loc7_ = int((_loc4_ + 1) / 2) * _loc3_ * 50 + _loc6_.x;
        }
        TweenLite.to(_loc6_, 0.2, { "x": _loc7_ });
        _loc3_ *= -1;
        _loc4_++;
      }
    }
    else if (this._bigBox.movie.currentFrame == 50) {
      this._picList.sortOn("x", Array.NUMERIC);
      this._lastPic = this._picList[this._picList.length - 1];
      this.addEventListener(Event.ENTER_FRAME, $m(this, "playPickBoxAwardMove2"));
    }
    else if (this._bigBox.movie.currentFrame == 84) {
      this._bigBox.gotoAndStop(84);
      this._bigBox.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "playPickBoxAwardMove"));
    }
  }

  playPickBoxAwardMove2(param1: Event): void {
    ++this._picMoveDelay;
    if (this._picMoveDelay < 5) {
      return;
    }
    this._picMoveDelay = 0;
    this.pickBigBoxSuccessHandler2(this._picList.shift());
    if (this._picList.length == 0) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "playPickBoxAwardMove2"));
    }
  }

  pickBigBoxSuccessHandler2(param1: BaseCell): void {
    TweenLite.to(param1, 0.5, { "y": param1.y - 60, "alpha": 1, "scaleX": 1, "scaleY": 1, "onComplete": $m(this, "upMoveEndHandler"), "onCompleteParams": [param1] });
  }

  upMoveEndHandler(param1: BaseCell): void {
    this.lightCartoonPlayEndHandler(param1);
  }

  lightCartoonPlayEndHandler(param1: BaseCell): void {
    if (!this._game || !this._game.selfGamePlayer || !this._game.selfGamePlayer.pos) {
      return;
    }
    var _loc2_: Point = new Point(this._game.selfGamePlayer.pos.x, this._game.selfGamePlayer.pos.y);
    var _loc3_: number = (param1.x + _loc2_.x) / 2;
    var _loc4_: number = Math.min(param1.y, _loc2_.y) - 200;
    TweenMax.to(param1, 1, { "scaleX": 0.1, "scaleY": 0.1, "bezier": [{ "x": _loc3_, "y": _loc4_ }, { "x": _loc2_.x, "y": _loc2_.y }], "onComplete": $m(this, "pickBigBoxEndHandler"), "onCompleteParams": [param1] });
  }

  pickBigBoxEndHandler(param1: BaseCell): void {
    if (!param1) {
      return;
    }
    param1.dispose();
    param1 = null;
  }

  playSoundEffect(param1: Event): void {
    if (this._bigBox.movie.currentFrame == 13) {
      SoundManager.instance.play("164");
      this._bigBox.movie.removeEventListener(Event.ENTER_FRAME, $m(this, "playSoundEffect"));
      this._bigBox.movie.buttonMode = true;
      this._bigBox.movie.mouseChildren = false;
      this._bigBox.movie.addEventListener(MouseEvent.CLICK, $m(this, "openBigBox"), false, 0, true);
    }
  }

  openBigBox(param1: MouseEvent): void {
    this._bigBox.movie.buttonMode = false;
    this._bigBox.movie.removeEventListener(MouseEvent.CLICK, $m(this, "openBigBox"));
    this._isPickBigBox = true;
  }

  dropEndHandler(param1: Event): void {
    this._bigBox.removeEventListener(Event.COMPLETE, $m(this, "dropEndHandler"));
    this._bigBox.gotoAndStop("stop");
  }

  getTwoHundredDisPoint(param1: number, param2: number, param3: number, param4: number, param5: number): Point {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 |= 0;
    var _loc8_: Point = null;
    param2 = 150;
    var _loc6_: number = param1 + 200 * param5 + param3 * param5;
    if (!this.IsOutMap(_loc6_, param2) && this.IsEmpty(_loc6_, param2)) {
      return this.findYLineNotEmptyPointDown(param1 + 200 * param5, param2, this.bound.height);
    }
    param5 *= -1;
    _loc6_ = param1 + 200 * param5 + param3 * param5;
    return this.findYLineNotEmptyPointDown(param1 + 200 * param5, param2, this.bound.height);
  }

  dispose(): void {
    var _loc1_: PhysicalObj = null;
    super.dispose();
    this._currentTopLiving = null;
    ChatManager.Instance.removeEventListener(ChatEvent.SET_FACECONTIANER_LOCTION, $m(this, "__setFacecontainLoctionAction"));
    if (this._container && this._container.parent) {
      this._container.parent.removeChild(this._container);
    }
    this._container = null;
    if (this._frameRateAlert != null) {
      this._frameRateAlert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
      this._frameRateAlert.dispose();
      this._frameRateAlert = null;
    }
    for (_loc1_ of $each(this._objects$MapView)) {
      _loc1_.dispose();
      this._objects$MapView = null;
    }
    this._game = null;
    this._info = null;
    this._currentFocusedLiving = null;
    this.currentFocusedLiving = null;
    this._currentPlayer = null;
    this._smallMap.dispose();
    this._smallMap = null;
    this._animateSet.dispose();
    this._animateSet = null;
    this._actionManager.clear();
    this._actionManager = null;
    this.gameView = null;
  }

  get transform(): any { return super.transform; }
}
$class(MapView, "game.view.map.MapView", {
  fields(this: MapView) {
    this._game ??= null;
    this._info ??= null;
    this._animateSet ??= null;
    this._minX ??= NaN;
    this._minY ??= NaN;
    this._minScaleX ??= NaN;
    this._minScaleY ??= NaN;
    this._minSkyScaleX ??= NaN;
    this._minScale ??= NaN;
    this._smallMap ??= null;
    this._actionManager ??= null;
    this.gameView ??= null;
    this.currentFocusedLiving ??= null;
    this._currentTurn ??= 0;
    this._y ??= NaN;
    this._x ??= NaN;
    this._currentFocusedLiving ??= null;
    this._currentFocusLevel ??= 0;
    this._currentPlayer ??= null;
    this._smallObjs ??= null;
    this._scale = 1;
    this._frameRateCounter ??= 0;
    this._currentFrameRateOverCount = 0;
    this._frameRateAlert ??= null;
    this._objects$MapView ??= null;
    this._gamePlayerList ??= null;
    this.expName ??= null;
    this.expDic ??= null;
    this._currentTopLiving ??= null;
    this._container ??= null;
    this._bigBox ??= null;
    this._isPickBigBox ??= false;
    this._picIdList ??= null;
    this._picMoveDelay ??= 0;
    this._picList ??= null;
    this._picStartPoint ??= null;
    this._lastPic ??= null;
    this._boxTimer ??= null;
    this._objects$MapView = new Dictionary();
    this._gamePlayerList = [];
    this.expName = [];
    this.expDic = new Dictionary();
  },
  describe: "v:gameView:game.view::GameViewBase;v:currentFocusedLiving:game.objects::GameLiving;v:_gamePlayerList:__AS3__.vec::Vector.<game.objects::GamePlayer>;a:currentTurn:int:readwrite;a:currentPlayer:game.model::TurnedLiving:readwrite;a:game:game.model::GameInfo:readonly;a:info:ddt.data.map::MapInfo:readonly;a:smallMap:game.view.smallMap::SmallMapView:readonly;a:animateSet:game.animations::AnimationSet:readonly;a:isPlayingMovie:Boolean:readonly;a:x:Number:readwrite;a:y:Number:readwrite;a:transform:flash.geom::Transform:writeonly;a:scale:Number:readwrite;a:minScale:Number:readonly;a:getOneSimpleBoss:game.objects::GameSimpleBoss:readonly;a:mapBitmap:flash.display::Bitmap:readonly;a:actionCount:int:readonly",
});
