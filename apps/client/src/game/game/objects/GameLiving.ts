// Gerado de `game/objects/GameLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $is, $keys, $m, $pre, Class, int } from "@ddt/flash/as3";
import { PhysicalObj } from "../../phy/object/PhysicalObj";
import { SmallLiving } from "../view/smallMap/SmallLiving";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { FightBuffBar } from "../view/buff/FightBuffBar";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PhysicsLayer } from "../../phy/object/PhysicsLayer";
import { MapView } from "../view/map/MapView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SmallPlayer } from "../view/smallMap/SmallPlayer";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { LivingCommandEvent } from "../../ddt/events/LivingCommandEvent";
import { Event } from "@ddt/flash/events/Event";
import { BuffType } from "../../ddt/data/BuffType";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { ShowEffect } from "../view/effects/ShowEffect";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { BaseMirariEffectIcon } from "../view/effects/BaseMirariEffectIcon";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { LivingTurnAction } from "../actions/LivingTurnAction";
import { ShootPercentView } from "../view/effects/ShootPercentView";
import { GameManager } from "../GameManager";
import { MirariEffectIconManager } from "../view/effects/MirariEffectIconManager";
import { MirariType } from "./MirariType";
import { Player } from "../model/Player";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { LeftPlayerCartoonView } from "../view/LeftPlayerCartoonView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AutoDisappear } from "../../road7th/utils/AutoDisappear";
import { AutoPropEffect } from "../view/AutoPropEffect";
import { PropItemView } from "../../ddt/view/PropItemView";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StringObject } from "../../road7th/data/StringObject";
import type { Living } from "../model/Living";
import type { ActionMovie } from "../../road/game/resource/ActionMovie";
import type { ChatBallBase } from "../../ddt/view/chat/chatBall/ChatBallBase";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { EffectIconContainer } from "../view/EffectIconContainer";
import type { IDisplayPack } from "../view/IDisplayPack";
import type { ActionMovieEvent } from "../../road/game/resource/ActionMovieEvent";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { ActionEvent } from "../../tank/events/ActionEvent";
import type { BaseAction } from "../actions/BaseAction";
import type { SmallObject } from "../../phy/object/SmallObject";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_ShockMapAnimation from "../animations/ShockMapAnimation";
let ShockMapAnimation!: typeof $lazy_ShockMapAnimation.ShockMapAnimation; type ShockMapAnimation = $lazy_ShockMapAnimation.ShockMapAnimation;
$late(() => { ShockMapAnimation = $cls("game.animations.ShockMapAnimation"); });
import type * as $lazy_LivingJumpAction from "../actions/LivingJumpAction";
let LivingJumpAction!: typeof $lazy_LivingJumpAction.LivingJumpAction; type LivingJumpAction = $lazy_LivingJumpAction.LivingJumpAction;
$late(() => { LivingJumpAction = $cls("game.actions.LivingJumpAction"); });
import type * as $lazy_LivingMoveAction from "../actions/LivingMoveAction";
let LivingMoveAction!: typeof $lazy_LivingMoveAction.LivingMoveAction; type LivingMoveAction = $lazy_LivingMoveAction.LivingMoveAction;
$late(() => { LivingMoveAction = $cls("game.actions.LivingMoveAction"); });
import type * as $lazy_LivingFallingAction from "../actions/LivingFallingAction";
let LivingFallingAction!: typeof $lazy_LivingFallingAction.LivingFallingAction; type LivingFallingAction = $lazy_LivingFallingAction.LivingFallingAction;
$late(() => { LivingFallingAction = $cls("game.actions.LivingFallingAction"); });

export class GameLiving extends PhysicalObj {
  declare _info: Living;
  declare _actionMovie: ActionMovie;
  declare _chatballview: ChatBallBase;
  declare _smallView: SmallLiving;
  declare speedMult: number;
  declare _nickName: FilterFrameText;
  declare _targetBlood: number;
  declare targetAttackEffect: number;
  declare _originalHeight: number;
  declare _originalWidth: number;
  declare bodyWidth: number;
  declare bodyHeight: number;
  declare isExist: boolean;
  declare _turns: number;
  declare _offsetX: number;
  declare _offsetY: number;
  declare _speedX: number;
  declare _speedY: number;
  declare _bloodStripBg: Bitmap;
  declare _HPStrip: ScaleFrameImage;
  declare _bloodWidth: number;
  declare _buffBar: FightBuffBar;
  declare _effectIconContainer: EffectIconContainer;
  declare _buffEffect: DictionaryData;
  declare counter: number;
  declare ap: number;
  declare effectForzen: Sprite;
  declare lock: MovieClip;
  declare _isDie: boolean;
  declare _effRect: Rectangle;
  declare _attackEffectPlayer: PhysicalObj;
  declare _attackEffectPlaying: boolean;
  declare _attackEffectPos: Point;
  declare _moviePool: any;
  declare _hiddenByServer: boolean;
  declare _propArray: any[];
  declare _onSmallMap: boolean;
  declare danhhieu: Sprite;

  static SHOCK_EVENT: string = "shockEvent";
  static SHOCK_EVENT2: string = "shockEvent2";
  static SHIELD: string = "shield";
  static BOMB_EVENT: string = "bombEvent";
  static SHOOT_PREPARED: string = "shootPrepared";
  static RENEW: string = "renew";
  static NEED_FOCUS: string = "focus";
  static ATTACK_COMPLETE_FOCUS: string = "attackCompleteFocus";
  static readonly stepY: number = 7;
  static readonly npcStepX: number = 1;
  static readonly npcStepY: number = 3;
  static PLAY_EFFECT: string = "playeffect";
  static PLAYER_EFFECT: string = "effect";

  constructor(param1: Living) {
    var $pre__info: Living = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, [param1.LivingID]) as [any]);
    this.initView();
    this.initListener();
  }

  static getAttackEffectAssetByID(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance("asset.game.AttackEffect" + param1.toString()), MovieClip);
  }

  get stepX(): number {
    return int(this._speedX * this.speedMult);
  }

  get stepY(): number {
    return int(this._speedY * this.speedMult);
  }

  get x(): number {
    return super.x + this._offsetX;
  }

  get y(): number {
    return super.y + this._offsetY;
  }

  get EffectIcon(): EffectIconContainer {
    if (this._effectIconContainer == null) {}
    return this._effectIconContainer;
  }

  get layer(): number {
    if (this.info.isBottom) {
      return PhysicsLayer.AppointBottom;
    }
    return PhysicsLayer.GameLiving;
  }

  get info(): Living {
    return this._info;
  }

  get map(): MapView {
    return $as(this._map, MapView);
  }

  initView(): void {
    this._bloodStripBg = ComponentFactory.Instance.creatBitmap("asset.game.smallHPStripBgAsset");
    this._HPStrip = ComponentFactory.Instance.creatComponentByStylename("asset.game.HPStrip");
    this._HPStrip.x += this._bloodStripBg.x = -this._bloodStripBg.width / 2 + 2;
    this._HPStrip.y += this._bloodStripBg.y = 20;
    this._bloodWidth = int(this._HPStrip.width);
    this.addChild(this._bloodStripBg);
    this.addChild(this._HPStrip);
    this._HPStrip.setFrame(this.info.team);
    this._nickName = ComponentFactory.Instance.creatComponentByStylename("GameLiving.nickName");
    if (this.info.playerInfo != null) {
      this._nickName.text = this.info.playerInfo.NickName;
    }
    else {
      this._nickName.text = this.info.name;
    }
    this._nickName.setFrame(this.info.team);
    this._nickName.x = -this._nickName.width / 2 + 2;
    this._nickName.y = this._bloodStripBg.y + this._bloodStripBg.height / 2 + 4;
    this._buffBar = new FightBuffBar();
    this._buffBar.y = -98;
    this.addChild(this._buffBar);
    this._buffBar.update(this._info.turnBuffs);
    this._buffBar.x = -(this._buffBar.width / 2);
    this.addChild(this._nickName);
    this.initSmallMapObject();
    this.mouseChildren = this.mouseEnabled = false;
    if (this.info.playerInfo != null && this.info.playerInfo.honor != "") {
      if (this.info.playerInfo.honor == "Invencível") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Natal de Neve Branca") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu1"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Pequeno Diabrete") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu2"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Flor Doce") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu3"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Sem Igual") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu4"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Flor Solitária") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu5"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Príncipe Encantado") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu6"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Confuso") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu8"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Soberano") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu9"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Rainha do Reino") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu10"), MovieClip);
      }
      else if (this.info.playerInfo.honor == "Tudo em Dia") {
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu7"), MovieClip);
      }
      else {
        if (this.info.playerInfo.honor != "Vozer") {
          return;
        }
        this.danhhieu = $as(ClassUtils.CreatInstance("asset.danhhieu11"), MovieClip);
      }
      this.danhhieu.y = -20;
      this.danhhieu.x = -5;
      this.addChild(this.danhhieu);
    }
  }

  initSmallMapObject(): void {
    var _loc1_: SmallPlayer = null;
    if (this._info.isPlayer()) {
      _loc1_ = new SmallPlayer();
      this._smallView = _loc1_;
    }
    else {
      this._smallView = new SmallLiving();
    }
    this._smallView.info = this._info;
  }

  initEffectIcon(): void {
  }

  initFreezonRect(): void {
    this._effRect = new Rectangle(0, 24, 200, 200);
  }

  addChildrenByPack(param1: IDisplayPack): void {
    var _loc2_: DisplayObject = null;
    for (_loc2_ of $each(param1.content)) {
      this.addChild(_loc2_);
    }
  }

  initListener(): void {
    this._info.addEventListener(LivingEvent.BEAT, $m(this, "__beat"));
    this._info.addEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__beginNewTurn"));
    this._info.addEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__bloodChanged"));
    this._info.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info.addEventListener(LivingEvent.DIR_CHANGED, $m(this, "__dirChanged"));
    this._info.addEventListener(LivingEvent.FALL, $m(this, "__fall"));
    this._info.addEventListener(LivingEvent.FORZEN_CHANGED, $m(this, "__forzenChanged"));
    this._info.addEventListener(LivingEvent.HIDDEN_CHANGED, $m(this, "__hiddenChanged"));
    this._info.addEventListener(LivingEvent.PLAY_MOVIE, $m(this, "__playMovie"));
    this._info.addEventListener(LivingEvent.TURN_ROTATION, $m(this, "__turnRotation"));
    this._info.addEventListener(LivingEvent.JUMP, $m(this, "__jump"));
    this._info.addEventListener(LivingEvent.MOVE_TO, $m(this, "__moveTo"));
    this._info.addEventListener(LivingEvent.MAX_HP_CHANGED, $m(this, "__maxHpChanged"));
    this._info.addEventListener(LivingEvent.LOCK_STATE, $m(this, "__lockStateChanged"));
    this._info.addEventListener(LivingEvent.POS_CHANGED, $m(this, "__posChanged"));
    this._info.addEventListener(LivingEvent.SHOOT, $m(this, "__shoot"));
    this._info.addEventListener(LivingEvent.TRANSMIT, $m(this, "__transmit"));
    this._info.addEventListener(LivingEvent.SAY, $m(this, "__say"));
    this._info.addEventListener(LivingEvent.START_MOVING, $m(this, "__startMoving"));
    this._info.addEventListener(LivingEvent.CHANGE_STATE, $m(this, "__changeState"));
    this._info.addEventListener(LivingEvent.SHOW_ATTACK_EFFECT, $m(this, "__showAttackEffect"));
    this._info.addEventListener(LivingEvent.BOMBED, $m(this, "__bombed"));
    this._info.addEventListener(LivingEvent.PLAYSKILLMOVIE, $m(this, "__playSkillMovie"));
    this._info.addEventListener(LivingEvent.BUFF_CHANGED, $m(this, "__buffChanged"));
    this._info.addEventListener(LivingEvent.PLAY_CONTINUOUS_EFFECT, $m(this, "__playContinuousEffect"));
    this._info.addEventListener(LivingEvent.REMOVE_CONTINUOUS_EFFECT, $m(this, "__removeContinuousEffect"));
    this._info.addEventListener(LivingEvent.GEM_DEFENSE_CHANGED, $m(this, "__gemDefenseChanged"));
    this._info.addEventListener(LivingCommandEvent.COMMAND, $m(this, "__onLivingCommand"));
    this._chatballview.addEventListener(Event.COMPLETE, $m(this, "onChatBallComplete"));
    if (this._actionMovie) {
      this._actionMovie.addEventListener("renew", $m(this, "__renew"));
      this._actionMovie.addEventListener(GameLiving.SHOCK_EVENT2, $m(this, "__shockMap2"));
      this._actionMovie.addEventListener(GameLiving.SHOCK_EVENT, $m(this, "__shockMap"));
      this._actionMovie.addEventListener(GameLiving.NEED_FOCUS, $m(this, "__needFocus"));
      this._actionMovie.addEventListener(GameLiving.SHIELD, $m(this, "__showDefence"));
      this._actionMovie.addEventListener(GameLiving.ATTACK_COMPLETE_FOCUS, $m(this, "__attackCompleteFocus"));
      this._actionMovie.addEventListener(GameLiving.BOMB_EVENT, $m(this, "__startBlank"));
      this._actionMovie.addEventListener(GameLiving.PLAY_EFFECT, $m(this, "__playEffect"));
      this._actionMovie.addEventListener(GameLiving.PLAYER_EFFECT, $m(this, "__playerEffect"));
    }
  }

  __maxHpChanged(param1: LivingEvent): void {
    this.updateBloodStrip();
  }

  __playContinuousEffect(param1: LivingEvent): void {
    this.showBuffEffect(param1.paras[0], int(param1.paras[1]));
  }

  __removeContinuousEffect(param1: LivingEvent): void {
    this.removeBuffEffect(int(param1.paras[0]));
  }

  __playEffect(param1: ActionMovieEvent): void {
  }

  __playerEffect(param1: ActionMovieEvent): void {
  }

  __buffChanged(param1: LivingEvent): void {
    if (param1.paras[0] == BuffType.Turn && this._info) {
      this._buffBar.update(this._info.turnBuffs);
      if (this._info.turnBuffs.length > 0) {
        this._buffBar.x = 5 - this._buffBar.width / 2;
        this._buffBar.y = this.bodyHeight * -1 - 23;
        this.addChild(this._buffBar);
      }
      else if (this._buffBar.parent) {
        this._buffBar.parent.removeChild(this._buffBar);
      }
    }
  }

  __removeSkillMovie(param1: LivingEvent): void {
  }

  __applySkill(param1: LivingEvent): void {
  }

  __playSkillMovie(param1: LivingEvent): void {
    var _loc3_: MovieClipWrapper = null;
    var _loc4_: DisplayObjectContainer = null;
    var _loc5_: Point = null;
    var _loc2_: MovieClip = ClassUtils.CreatInstance("asset.game.propanimation." + param1.paras[0]);
    if (_loc2_) {
      _loc3_ = new MovieClipWrapper(_loc2_, true, true);
      _loc3_.addEventListener(Event.COMPLETE, $m(this, "__skillMovieComplete"));
      if (param1.paras[0] == "guild") {
        _loc4_ = this._map;
        _loc5_ = this.parent.localToGlobal(this._info.pos);
        _loc5_ = _loc4_.globalToLocal(_loc5_);
        _loc3_.movie.x = _loc5_.x;
        _loc3_.movie.y = _loc5_.y;
        _loc4_.addChild(_loc3_.movie);
      }
      else {
        this.addChild(_loc3_.movie);
      }
    }
  }

  __skillMovieComplete(param1: Event): void {
    var _loc2_: MovieClipWrapper = $as(param1.currentTarget, MovieClipWrapper);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "__skillMovieComplete"));
  }

  __bombed(param1: LivingEvent): void {
  }

  removeListener(): void {
    this._info.removeEventListener(LivingEvent.BEAT, $m(this, "__beat"));
    this._info.removeEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__beginNewTurn"));
    this._info.removeEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__bloodChanged"));
    this._info.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info.removeEventListener(LivingEvent.DIR_CHANGED, $m(this, "__dirChanged"));
    this._info.removeEventListener(LivingEvent.FALL, $m(this, "__fall"));
    this._info.removeEventListener(LivingEvent.FORZEN_CHANGED, $m(this, "__forzenChanged"));
    this._info.removeEventListener(LivingEvent.HIDDEN_CHANGED, $m(this, "__hiddenChanged"));
    this._info.removeEventListener(LivingEvent.PLAY_MOVIE, $m(this, "__playMovie"));
    this._info.removeEventListener(LivingEvent.TURN_ROTATION, $m(this, "__turnRotation"));
    this._info.removeEventListener(LivingEvent.PLAYSKILLMOVIE, $m(this, "__playSkillMovie"));
    this._info.removeEventListener(LivingEvent.REMOVESKILLMOVIE, $m(this, "__removeSkillMovie"));
    this._info.removeEventListener(LivingEvent.JUMP, $m(this, "__jump"));
    this._info.removeEventListener(LivingEvent.MOVE_TO, $m(this, "__moveTo"));
    this._info.removeEventListener(LivingEvent.MAX_HP_CHANGED, $m(this, "__maxHpChanged"));
    this._info.removeEventListener(LivingEvent.LOCK_STATE, $m(this, "__lockStateChanged"));
    this._info.removeEventListener(LivingEvent.POS_CHANGED, $m(this, "__posChanged"));
    this._info.removeEventListener(LivingEvent.SHOOT, $m(this, "__shoot"));
    this._info.removeEventListener(LivingEvent.TRANSMIT, $m(this, "__transmit"));
    this._info.removeEventListener(LivingEvent.SAY, $m(this, "__say"));
    this._info.removeEventListener(LivingEvent.START_MOVING, $m(this, "__startMoving"));
    this._info.removeEventListener(LivingEvent.CHANGE_STATE, $m(this, "__changeState"));
    this._info.removeEventListener(LivingEvent.SHOW_ATTACK_EFFECT, $m(this, "__showAttackEffect"));
    this._info.removeEventListener(LivingEvent.BOMBED, $m(this, "__bombed"));
    this._info.removeEventListener(LivingEvent.APPLY_SKILL, $m(this, "__applySkill"));
    this._info.removeEventListener(LivingEvent.BUFF_CHANGED, $m(this, "__buffChanged"));
    this._info.removeEventListener(LivingEvent.GEM_DEFENSE_CHANGED, $m(this, "__gemDefenseChanged"));
    this._chatballview.removeEventListener(Event.COMPLETE, $m(this, "onChatBallComplete"));
    if (this._actionMovie) {
      this._actionMovie.removeEventListener("renew", $m(this, "__renew"));
      this._actionMovie.removeEventListener(GameLiving.SHOCK_EVENT2, $m(this, "__shockMap2"));
      this._actionMovie.removeEventListener(GameLiving.SHOCK_EVENT, $m(this, "__shockMap"));
      this._actionMovie.removeEventListener(GameLiving.NEED_FOCUS, $m(this, "__needFocus"));
      this._actionMovie.removeEventListener(GameLiving.SHIELD, $m(this, "__showDefence"));
      this._actionMovie.removeEventListener(GameLiving.BOMB_EVENT, $m(this, "__startBlank"));
      this._actionMovie.removeEventListener(GameLiving.PLAY_EFFECT, $m(this, "__playEffect"));
      this._actionMovie.removeEventListener(GameLiving.PLAYER_EFFECT, $m(this, "__playerEffect"));
    }
  }

  __shockMap(param1: ActionEvent): void {
    if (this.map) {
      this.map.animateSet.addAnimation(new ShockMapAnimation(this, $as(param1.param, "int"), 20));
    }
  }

  __shockMap2(param1: Event): void {
    if (this.map) {
      this.map.animateSet.addAnimation(new ShockMapAnimation(this, 30, 20));
    }
  }

  __renew(param1: Event): void {
    this._info.showAttackEffect(2);
  }

  __startBlank(param1: Event): void {
    this.addEventListener(Event.ENTER_FRAME, $m(this, "drawBlank"));
  }

  drawBlank(param1: Event): void {
    if (this.counter <= 15) {
      this.graphics.clear();
      this.ap = 1 / 225 * (this.counter * this.counter);
      this.graphics.beginFill(16777215, this.ap);
      this.graphics.drawRect(-3000, -1800, 7000, 4200);
    }
    else if (this.counter <= 23) {
      this.graphics.clear();
      this.ap = 1;
      this.graphics.beginFill(16777215, this.ap);
      this.graphics.drawRect(-3000, -1800, 7000, 4200);
    }
    else if (this.counter <= 75) {
      this.graphics.clear();
      this.ap -= 0.02;
      this.graphics.beginFill(16777215, this.ap);
      this.graphics.drawRect(-3000, -1800, 7000, 4200);
    }
    else {
      this.graphics.clear();
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "drawBlank"));
    }
    ++this.counter;
  }

  __showDefence(param1: Event): void {
    var _loc2_: ShowEffect = null;
    _loc2_ = null;
    _loc2_ = new ShowEffect(ShowEffect.GUARD);
    _loc2_.x = this.x + this.offset();
    _loc2_.y = this.y - 50 + this.offset(25);
    this._map.addChild(_loc2_);
  }

  __addEffectHandler(param1: DictionaryEvent): void {
    var _loc2_: BaseMirariEffectIcon = $as(param1.data, BaseMirariEffectIcon);
    this.EffectIcon.handleEffect(_loc2_.mirariType, _loc2_.getEffectIcon());
  }

  __removeEffectHandler(param1: DictionaryEvent): void {
    var _loc2_: BaseMirariEffectIcon = $as(param1.data, BaseMirariEffectIcon);
    this.EffectIcon.removeEffect(_loc2_.mirariType);
  }

  __clearEffectHandler(param1: DictionaryEvent): void {
    this.EffectIcon.clearEffectIcon();
  }

  __sizeChangeHandler(param1: Event): void {
    this.EffectIcon.x = 5 - this.EffectIcon.width / 2;
    this.EffectIcon.y = this.bodyHeight * -1 - this.EffectIcon.height;
  }

  __changeState(param1: LivingEvent): void {
  }

  initMovie(): void {
    var _loc1_: any = null;
    if (ModuleLoader.hasDefinition(this.info.actionMovieName)) {
      _loc1_ = $as(ModuleLoader.getDefinition(this.info.actionMovieName), "Class");
      this._actionMovie = new _loc1_();
      this._info.actionMovieBitmap = new Bitmap(this.getBodyBitmapData("show2"));
      this._info.thumbnail = this.getBodyBitmapData("show");
      this._actionMovie.mouseEnabled = false;
      this._actionMovie.mouseChildren = false;
      this._actionMovie.scrollRect = null;
      this.addChild(this._actionMovie);
      this._actionMovie.gotoAndStop(1);
      this._actionMovie.scaleX = -this._info.direction;
      this.initChatball();
      return;
    }
    throw new Error("找不到 info.actionMovieName : " + this.info.actionMovieName);
  }

  initChatball(): void {
    this._chatballview = new ChatBallPlayer();
    this._originalHeight = this._actionMovie.height;
    this._originalWidth = this._actionMovie.width;
    this.addChild(this._chatballview);
  }

  __startMoving(param1: LivingEvent): void {
    var _loc2_: Point = this._map.findYLineNotEmptyPointDown(this.x, this.y, this._map.height);
    if (_loc2_ == null) {
      _loc2_ = new Point(this.x, this._map.height + 1);
    }
    this._info.fallTo(_loc2_, 20);
  }

  __say(param1: LivingEvent): void {
    if (this._info.isHidden) {
      return;
    }
    this._chatballview.x = 0;
    this._chatballview.y = 0;
    this.addChild(this._chatballview);
    var _loc2_: string = $as(param1.paras[0], "String");
    var _loc3_: number = 0;
    if (param1.paras[1]) {
      _loc3_ = int(param1.paras[1]);
    }
    this._chatballview.setText(_loc2_, _loc3_);
    this.fitChatBallPos();
  }

  fitChatBallPos(): void {
    this._chatballview.x = this.popPos.x;
    this._chatballview.y = this.popPos.y;
    this._chatballview.directionX = this.movie.scaleX;
    if (this.popDir) {
      this._chatballview.directionY = this.popDir.y - this._chatballview.y;
    }
  }

  get popPos(): Point {
    if (this.movie["popupPos"]) {
      return new Point(this.movie["popupPos"].x, this.movie["popupPos"].y);
    }
    return new Point(-(this._originalWidth * 0.4) * this.movie.scaleX, -(this._originalHeight * 0.8) * this.movie.scaleY);
  }

  get popDir(): Point {
    if (this.movie["popupDir"]) {
      return new Point(this.movie["popupDir"].x, this.movie["popupDir"].y);
    }
    return this.popPos;
  }

  collidedByObject(param1: PhysicalObj): void {
  }

  __beat(param1: LivingEvent): void {
    if (this._isLiving) {
      this.targetAttackEffect = int(param1.paras[0][0].attackEffect);
      this._actionMovie.doAction(param1.paras[0][0].action, $m(this, "updateTargetsBlood"), param1.paras);
    }
  }

  updateTargetsBlood(param1: any[]): void {
    var _loc4_: Living = null;
    if (param1 == null) {
      return;
    }
    var _loc2_: boolean = false;
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (param1[_loc3_] && param1[_loc3_].target && param1[_loc3_].target.isLiving) {
        _loc4_ = param1[_loc3_].target;
        _loc4_.isHidden = false;
        _loc4_.showAttackEffect(param1[_loc3_].attackEffect);
        _loc4_.updateBlood(param1[_loc3_].targetBlood, 3, param1[_loc3_].damage);
        if (!_loc2_) {
          this.map.setCenter(_loc4_.pos.x, _loc4_.pos.y - 150, true);
        }
        if (_loc4_.isSelf) {
          _loc2_ = true;
        }
      }
      _loc3_++;
    }
  }

  __beginNewTurn(param1: LivingEvent): void {
  }

  __playMovie(param1: LivingEvent): void {
    this._actionMovie.doAction(param1.paras[0]);
  }

  __turnRotation(param1: LivingEvent): void {
    this.act(new LivingTurnAction(this, param1.paras[0], param1.paras[1], param1.paras[2]));
  }

  __bloodChanged(param1: LivingEvent): void {
    var _loc3_: ShootPercentView = null;
    var _loc5_: number = 0;
    if (!this.isExist || !this._map) {
      return;
    }
    var _loc2_: number = param1.value - param1.old;
    var _loc6_: number = int(param1.paras[0]);
    switch (_loc6_) {
      case 0:
        _loc2_ = Number(param1.paras[1]);
        if (_loc2_ != 0 && this._info.blood != 0) {
          _loc3_ = new ShootPercentView(Math.abs(_loc2_), 1, true);
          _loc3_.x = this.x + this.offset();
          _loc3_.y = this.y - 50 + this.offset(25);
          _loc3_.scaleX = _loc3_.scaleY = 0.8 + Math.random() * 0.4;
          this._map.addToPhyLayer(_loc3_);
          if (this._info.isHidden) {
            if (this._info.team == GameManager.Instance.Current.selfGamePlayer.team) {
              _loc3_.alpha == 0.5;
            }
            else {
              this.visible = false;
              _loc3_.alpha = 0;
            }
          }
        }
        break;
      case 90:
        _loc3_ = new ShootPercentView(0, 2);
        _loc3_.x = this.x + this.offset();
        _loc3_.y = this.y - 50 + this.offset(25);
        _loc3_.scaleX = _loc3_.scaleY = 0.8 + Math.random() * 0.4;
        this._map.addToPhyLayer(_loc3_);
        break;
      case 5:
        break;
      case 3:
        _loc5_ = int(param1.paras[1]);
        _loc2_ = _loc5_;
        if (_loc2_ != 0) {
          _loc3_ = new ShootPercentView(Math.abs(_loc2_), 1, false);
          _loc3_.x = this.x + this.offset();
          _loc3_.y = this.y - 50 + this.offset(25);
          _loc3_.scaleX = _loc3_.scaleY = 0.8 + Math.random() * 0.4;
          this._map.addToPhyLayer(_loc3_);
        }
        break;
      case 11:
        _loc5_ = int(param1.paras[1]);
        if (_loc5_ < 0) {
          _loc2_ = _loc5_;
        }
        if (_loc2_ != 0) {
          _loc3_ = new ShootPercentView(Math.abs(_loc2_), param1.paras[0], false);
          _loc3_.x = this.x - 70;
          _loc3_.y = this.y - 80;
          _loc3_.scaleX = _loc3_.scaleY = 0.8 + Math.random() * 0.4;
          this._map.addToPhyLayer(_loc3_);
        }
        break;
      default:
        _loc5_ = int(param1.paras[1]);
        if (_loc5_ < 0) {
          _loc2_ = _loc5_;
        }
        if (_loc2_ != 0) {
          _loc3_ = new ShootPercentView(Math.abs(_loc2_), param1.paras[0], false);
          _loc3_.x = this.x + this.offset();
          _loc3_.y = this.y - 50 + this.offset(25);
          _loc3_.scaleX = _loc3_.scaleY = 0.8 + Math.random() * 0.4;
          this._map.addToPhyLayer(_loc3_);
        }
    }
    this.updateBloodStrip();
  }

  updateBloodStrip(): void {
    if (this.info.blood < 0) {
      this._HPStrip.width = 0;
    }
    else {
      this._HPStrip.width = Math.floor(this._bloodWidth / this.info.maxBlood * this.info.blood);
    }
  }

  offset(param1: number = 30): number {
    param1 |= 0;
    var _loc2_: number = int(Math.random() * 10);
    if (_loc2_ % 2 == 0) {
      return -int(Math.random() * param1);
    }
    return int(Math.random() * param1);
  }

  __die(param1: LivingEvent): void {
    if (this._isLiving) {
      this._info.MirariEffects.removeEventListener(DictionaryEvent.ADD, $m(this, "__addEffectHandler"));
      this._info.MirariEffects.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removeEffectHandler"));
      this._info.MirariEffects.removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearEffectHandler"));
      this._isLiving = false;
      this.die();
    }
  }

  die(): void {
    this.info.isFrozen = false;
    this.info.isNoNole = false;
    this.info.isHidden = false;
    if (this._bloodStripBg && this._bloodStripBg.parent) {
      this._bloodStripBg.parent.removeChild(this._bloodStripBg);
    }
    if (this._HPStrip && this._HPStrip.parent) {
      this._HPStrip.parent.removeChild(this._HPStrip);
    }
    this.removeAllPetBuffEffects();
  }

  __dirChanged(param1: LivingEvent): void {
    if (this._info.direction > 0) {
      this.movie.scaleX = -1;
    }
    else {
      this.movie.scaleX = 1;
    }
  }

  __forzenChanged(param1: LivingEvent): void {
    if (this._info.isFrozen) {
      this.effectForzen = $as(ClassUtils.CreatInstance("asset.gameFrostEffectAsset"), MovieClip);
      this.effectForzen.y = 24;
      this.addChild(this.effectForzen);
    }
    else if (this.effectForzen) {
      this.removeChild(this.effectForzen);
      this.effectForzen = null;
    }
  }

  __gemDefenseChanged(param1: LivingEvent): void {
  }

  __noholeChanged(param1: LivingEvent): void {
    var _loc2_: BaseMirariEffectIcon = MirariEffectIconManager.getInstance().createEffectIcon(MirariType.NoHole);
    if (this._info.isNoNole) {
      this._info.handleMirariEffect(_loc2_);
    }
    else {
      this._info.removeMirariEffect(_loc2_);
    }
  }

  __lockStateChanged(param1: LivingEvent): void {
    if (this._info.LockState) {
      this.lock = $as(ClassUtils.CreatInstance("asset.gameII.LockAsset"), MovieClip);
      this.lock.x = 10;
      this.lock.y = 5;
      this.addChild(this.lock);
      if (param1.paras[0] == 2) {
        this.lock.y += 50;
        this.lock.scaleY = 0.8;
        this.lock.scaleX = 0.8;
        this.lock.stop();
        this.lock.alpha = 0.7;
      }
    }
    else if (this.lock) {
      this.removeChild(this.lock);
      this.lock = null;
    }
  }

  __hiddenChanged(param1: LivingEvent): void {
    if (this._info.isHidden) {
      if (this._info.team != GameManager.Instance.Current.selfGamePlayer.team) {
        this.visible = false;
        if (this._smallView) {
          this._smallView.visible = false;
          this._smallView.alpha = 0;
        }
        this.alpha = 0;
      }
      else {
        this.alpha = 0.5;
        if (this._smallView) {
          this._smallView.alpha = 0.5;
        }
      }
    }
    else {
      this.alpha = 1;
      this.visible = true;
      if (this._smallView) {
        this._smallView.visible = true;
        this._smallView.alpha = 1;
      }
      this.parent.addChild(this);
    }
  }

  __posChanged(param1: LivingEvent): void {
    var _loc2_: number = NaN;
    this.pos = this._info.pos;
    if (this._isLiving) {
      _loc2_ = this.calcObjectAngle(16);
      this._info.playerAngle = _loc2_;
    }
    if (this.map) {
      this.map.smallMap.updatePos(this._smallView, this.pos);
    }
  }

  __jump(param1: LivingEvent): void {
    this.doAction(param1.paras[2]);
    this.act(new LivingJumpAction(this, param1.paras[0], param1.paras[1], param1.paras[3]));
  }

  __moveTo(param1: LivingEvent): void {
    var _loc13_: Point = null;
    var _loc2_: string = param1.paras[4];
    this.doAction(_loc2_);
    var _loc3_: number = int(param1.paras[5]);
    if (_loc3_ == 0) {
      _loc3_ = 7;
    }
    var _loc4_: Point = $as(param1.paras[1], Point);
    var _loc5_: number = int(param1.paras[2]);
    var _loc6_: string = param1.paras[6];
    if (this.x == _loc4_.x && this.y == _loc4_.y) {
      return;
    }
    var _loc7_: any[] = [];
    var _loc8_: number = int(this.x);
    var _loc9_: number = int(this.y);
    var _loc10_: Point = new Point(this.x, this.y);
    var _loc11_: number = _loc4_.x > _loc8_ ? int(int(1)) : int(int(-1));
    var _loc12_: Point = new Point(this.x, this.y);
    if (_loc2_.substr(0, 3) == "fly") {
      _loc13_ = new Point(_loc4_.x - _loc12_.x, _loc4_.y - _loc12_.y);
      while (_loc13_.length > _loc3_) {
        _loc13_.normalize(_loc3_);
        _loc12_ = new Point(_loc12_.x + _loc13_.x, _loc12_.y + _loc13_.y);
        _loc13_ = new Point(_loc4_.x - _loc12_.x, _loc4_.y - _loc12_.y);
        if (!_loc12_) {
          _loc7_.push(_loc4_);
        }
        _loc7_.push(_loc12_);
      }
    }
    else {
      while ((_loc4_.x - _loc8_) * _loc11_ > 0) {
        _loc12_ = this._map.findNextWalkPoint(_loc8_, _loc9_, _loc11_, _loc3_ * GameLiving.npcStepX, _loc3_ * GameLiving.npcStepY);
        if (!_loc12_) {
          break;
        }
        _loc7_.push(_loc12_);
        _loc8_ = int(_loc12_.x);
        _loc9_ = int(_loc12_.y);
      }
    }
    if (_loc7_.length > 0) {
      this._info.act(new LivingMoveAction(this, _loc7_, _loc5_, _loc6_));
    }
    else if (_loc6_ != "") {
      this.doAction(_loc6_);
    }
    else {
      this._info.doDefaultAction();
    }
  }

  canMoveDirection(param1: number): boolean {
    param1 = +param1;
    return !this.map.IsOutMap(this.x + (15 + Player.MOVE_SPEED) * param1, this.y);
  }

  canStand(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return !this.map.IsEmpty(param1 - 1, param2) || !this.map.IsEmpty(param1 + 1, param2);
  }

  getNextWalkPoint(param1: number): Point {
    param1 |= 0;
    if (this.canMoveDirection(param1)) {
      return this._map.findNextWalkPoint(this.x, this.y, param1, this.stepX, this.stepY);
    }
    return null;
  }

  __needFocus(param1: ActionMovieEvent): void {
    if (param1.data) {
      this.needFocus(param1.data.x, param1.data.y, param1.data);
    }
  }

  needFocus(param1: number = 0, param2: number = 0, param3: any = null): void {
    param1 |= 0; param2 |= 0;
    this.map.livingSetCenter(this.x + param1, this.y + param2 - 150, true, 2, param3);
  }

  __attackCompleteFocus(param1: ActionMovieEvent): void {
    this.map.setSelfCenter(true, 2, param1.data);
  }

  __shoot(param1: LivingEvent): void {
  }

  __transmit(param1: LivingEvent): void {
    this.info.pos = param1.paras[0];
  }

  __fall(param1: LivingEvent): void {
    this._info.act(new LivingFallingAction(this, param1.paras[0], param1.paras[1], param1.paras[3]));
  }

  get actionMovie(): ActionMovie {
    return this._actionMovie;
  }

  get movie(): Sprite {
    return this._actionMovie;
  }

  doAction(param1: any): void {
    if (this._actionMovie != null) {
      this._actionMovie.doAction(param1);
    }
  }

  act(param1: BaseAction): void {
    this._info.act(param1);
  }

  traceCurrentAction(): void {
    this._info.traceCurrentAction();
  }

  update(param1: number): void {
    param1 = +param1;
    if (this._isDie) {
      return;
    }
    super.update(param1);
    this._info.update();
  }

  getBodyBitmapData(param1: string = ""): BitmapData {
    var _loc2_: number = this._actionMovie.width;
    var _loc3_: Sprite = new Sprite();
    this.bodyWidth = this._actionMovie.width;
    this.bodyHeight = this._actionMovie.height;
    this._actionMovie.gotoAndStop(param1);
    var _loc4_: boolean = false;
    if (LeftPlayerCartoonView.SHOW_BITMAP_WIDTH < this._actionMovie.width) {
      this._actionMovie.width = LeftPlayerCartoonView.SHOW_BITMAP_WIDTH;
      this._actionMovie.scaleY = this._actionMovie.scaleX;
      _loc4_ = true;
    }
    _loc3_.addChild(this._actionMovie);
    var _loc5_: Rectangle = this._actionMovie.getBounds(this._actionMovie);
    this._actionMovie.x = -_loc5_.x * this._actionMovie.scaleX;
    this._actionMovie.y = -_loc5_.y * this._actionMovie.scaleX;
    var _loc6_: BitmapData = new BitmapData(_loc3_.width, _loc3_.height, true, 0);
    _loc6_.draw(_loc3_);
    if (_loc4_) {
      this._actionMovie.width = _loc2_;
      this._actionMovie.scaleY = this._actionMovie.scaleX = 1;
    }
    this._actionMovie.doAction("stand");
    this._actionMovie.x = this._actionMovie.y = 0;
    _loc3_.removeChild(this._actionMovie);
    return _loc6_;
  }

  deleteSmallView(): void {
    if (this._bloodStripBg) {
      if (this._bloodStripBg.parent) {
        this._bloodStripBg.parent.removeChild(this._bloodStripBg);
      }
      this._bloodStripBg.bitmapData.dispose();
      this._bloodStripBg = null;
    }
    if (this._HPStrip) {
      if (this._HPStrip.parent) {
        this._HPStrip.parent.removeChild(this._HPStrip);
      }
      this._HPStrip.dispose();
      this._HPStrip = null;
    }
    if (this._nickName) {
      if (this._nickName.parent) {
        this._nickName.parent.removeChild(this._nickName);
      }
    }
    if (this._smallView) {
      this._smallView.dispose();
      this._smallView.visible = false;
    }
    this._smallView = null;
  }

  dispose(): void {
    super.dispose();
    this.removeListener();
    this._info = null;
    this.deleteSmallView();
    this.removeAllPetBuffEffects();
    if (this._buffBar) {
      ObjectUtils.disposeObject(this._buffBar);
      this._buffBar = null;
    }
    if (this._nickName) {
      this._nickName.dispose();
    }
    this._nickName = null;
    if (this._chatballview) {
      this._chatballview.dispose();
      if (this._chatballview.parent) {
        this._chatballview.parent.removeChild(this._chatballview);
      }
    }
    if (this._actionMovie) {
      this._actionMovie.dispose();
      this._actionMovie = null;
    }
    if (this._map) {
      this._map.removePhysical(this);
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.cleanMovies();
    this.isExist = false;
  }

  get EffectRect(): Rectangle {
    return this._effRect;
  }

  get smallView(): SmallObject {
    return this._smallView;
  }

  __showAttackEffect(param1: LivingEvent): void {
    if (this._attackEffectPlaying) {
      return;
    }
    if (this._info == null) {
      return;
    }
    this._attackEffectPlaying = true;
    var _loc2_: number = int(param1.paras[0]);
    var _loc3_: MovieClip = this.creatAttackEffectAssetByID(_loc2_);
    _loc3_.scaleX = -1 * this._info.direction;
    var _loc4_: MovieClipWrapper = new MovieClipWrapper(_loc3_, true, true);
    _loc4_.addEventListener(Event.COMPLETE, $m(this, "__playComplete"));
    _loc4_.gotoAndPlay(1);
    this._attackEffectPlayer = new PhysicalObj(-1);
    this._attackEffectPlayer.addChild(_loc4_.movie);
    var _loc5_: Point = this._map.globalToLocal(this.movie.localToGlobal(this._attackEffectPos));
    this._attackEffectPlayer.x = _loc5_.x;
    this._attackEffectPlayer.y = _loc5_.y;
    this._map.addPhysical(this._attackEffectPlayer);
  }

  __playComplete(param1: Event): void {
    if (param1.currentTarget) {
      param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "__playComplete"));
    }
    if (this._map) {
      this._map.removePhysical(this._attackEffectPlayer);
    }
    if (this._attackEffectPlayer && this._attackEffectPlayer.parent) {
      this._attackEffectPlayer.parent.removeChild(this._attackEffectPlayer);
    }
    this._attackEffectPlaying = false;
    this._attackEffectPlayer = null;
  }

  showEffect(param1: string): void {
    var _loc2_: AutoDisappear = null;
    if (param1 && ModuleLoader.hasDefinition(param1)) {
      _loc2_ = new AutoDisappear(ClassUtils.CreatInstance(param1));
      this.addChild(_loc2_);
    }
  }

  removeAllPetBuffEffects(): void {
    var _loc1_: DisplayObject = null;
    if (this._buffEffect) {
      for (_loc1_ of $each(this._buffEffect.list)) {
        ObjectUtils.disposeObject(_loc1_);
      }
      this._buffEffect = null;
    }
  }

  showBuffEffect(param1: string, param2: number): void {
    param2 |= 0;
    var _loc3_: DisplayObject = null;
    if (param1 && ModuleLoader.hasDefinition(param1)) {
      if (!this._buffEffect) {
        return;
      }
      if (this._buffEffect && this._buffEffect.hasKey(param2)) {
        this.removeBuffEffect(param2);
      }
      _loc3_ = $as(ClassUtils.CreatInstance(param1), DisplayObject);
      this.addChild(_loc3_);
      this._buffEffect.add(param2, _loc3_);
    }
  }

  removeBuffEffect(param1: number): void {
    param1 |= 0;
    var _loc2_: DisplayObject = null;
    if (this._buffEffect && this._buffEffect.hasKey(param1)) {
      _loc2_ = $as(this._buffEffect.get(param1), DisplayObject);
      if (_loc2_ && _loc2_.parent) {
        this.removeChild(_loc2_);
      }
      this._buffEffect.remove(param1);
    }
  }

  hasMovie(param1: string): boolean {
    return this._moviePool.hasOwnProperty(param1);
  }

  creatAttackEffectAssetByID(param1: number): MovieClip {
    param1 |= 0;
    var _loc3_: MovieClip = null;
    var _loc2_: string = "asset.game.AttackEffect" + param1;
    if (this.hasMovie(_loc2_)) {
      return $as(this._moviePool[_loc2_], MovieClip);
    }
    _loc3_ = $as(ClassUtils.CreatInstance("asset.game.AttackEffect" + param1.toString()), MovieClip);
    $dset(this._moviePool, _loc2_, _loc3_);
    return _loc3_;
  }

  cleanMovies(): void {
    var _loc1_: any = null;
    var _loc2_: MovieClip = null;
    for (_loc1_ of $keys(this._moviePool)) {
      _loc2_ = this._moviePool[_loc1_];
      _loc2_.stop();
      ObjectUtils.disposeObject(_loc2_);
      delete this._moviePool[_loc1_];
    }
  }

  showBlood(param1: boolean): void {
    this._bloodStripBg.visible = this._HPStrip.visible = param1;
    this._nickName.visible = param1;
  }

  setActionMapping(param1: string, param2: string): void {
    this._actionMovie.setActionMapping(param1, param2);
  }

  set visible(param1: boolean) {
    if (this.hiddenByServer) {
      return;
    }
    super.visible = param1;
    if (this._onSmallMap == false) {
      return;
    }
    if (this._smallView) {
      this._smallView.visible = param1;
    }
  }

  get hiddenByServer(): boolean {
    return this._hiddenByServer;
  }

  set hiddenByServer(param1: boolean) {
    if (param1) {
      super.visible = false;
    }
    else {
      super.visible = true;
    }
    this._hiddenByServer = param1;
  }

  __onLivingCommand(param1: LivingCommandEvent): void {
    switch (param1.commandType) {
      case "focusSelf":
        this.map.setCenter(GameManager.Instance.Current.selfGamePlayer.pos.x, GameManager.Instance.Current.selfGamePlayer.pos.x, false);
        break;
      case "focus":
        this.needFocus(param1.object.x, param1.object.y);
        return;
    }
  }

  onChatBallComplete(param1: Event): void {
    if (this._chatballview && this._chatballview.parent) {
      this._chatballview.parent.removeChild(this._chatballview);
    }
  }

  startMoving(): void {
    super.startMoving();
    if (this._info) {
      this._info.isMoving = true;
    }
  }

  stopMoving(): void {
    super.stopMoving();
    if (this._info) {
      this._info.isMoving = false;
    }
  }

  headPropEffect(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: AutoPropEffect = null;
    var _loc3_: string = null;
    if (this._propArray && this._propArray.length > 0) {
      if ($is(this._propArray[0], "String")) {
        _loc3_ = this._propArray.shift();
        if (_loc3_ == "-1") {
          _loc1_ = ComponentFactory.Instance.creatBitmap("game.crazyTank.view.specialKillAsset");
        }
        else {
          _loc1_ = PropItemView.createView(_loc3_, 60, 60);
        }
        _loc2_ = new AutoPropEffect(_loc1_);
        _loc2_.x = -5;
        _loc2_.y = -140;
      }
      else {
        _loc1_ = $as(this._propArray.shift(), DisplayObject);
        _loc2_ = new AutoPropEffect(_loc1_);
        _loc2_.x = 5;
        _loc2_.y = -140;
      }
      this.addChild(_loc2_);
    }
  }

  doUseItemAnimation(param1: boolean = false): void {
    var _loc2_: MovieClipWrapper = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset") as MovieClip), true, true);
    _loc2_.addFrameScriptAt(12, $m(this, "headPropEffect"));
    SoundManager.instance.play("039");
    _loc2_.movie.x = 0;
    _loc2_.movie.y = -10;
    if (!param1) {
      this.addChild(_loc2_.movie);
    }
  }

  setProperty(param1: string, param2: string): void {
    var _loc3_: StringObject = new StringObject(param2);
    switch (param1) {
      case "visible":
        this.hiddenByServer = !_loc3_.getBoolean();
        return;
      case "offsetX":
        this._offsetX = _loc3_.getInt();
        this.map.smallMap.updatePos(this._smallView, new Point(this.x, this.y));
        return;
      case "offsetY":
        this._offsetY = _loc3_.getInt();
        this.map.smallMap.updatePos(this._smallView, new Point(this.x, this.y));
        return;
      case "speedX":
        this.speedMult = int(_loc3_.getInt() / this._speedX);
        break;
      case "speedY":
        this.speedMult = int(_loc3_.getInt() / this._speedY);
        break;
      case "onSmallMap":
        this.smallView.visible = _loc3_.getBoolean();
        this._onSmallMap = _loc3_.getBoolean();
        if (this._onSmallMap) {
          this._smallView.info = this._info;
        }
        break;
      default:
        this.info.setProperty(param1, param2);
    }
  }

  set x(value: any) { super.x = value; }
  set y(value: any) { super.y = value; }
  get visible(): any { return super.visible; }
}
$class(GameLiving, "game.objects.GameLiving", {
  fields(this: GameLiving) {
    this._info ??= null;
    this._actionMovie ??= null;
    this._chatballview ??= null;
    this._smallView ??= null;
    this.speedMult = 1;
    this._nickName ??= null;
    this._targetBlood ??= 0;
    this.targetAttackEffect ??= 0;
    this._originalHeight ??= NaN;
    this._originalWidth ??= NaN;
    this.bodyWidth ??= NaN;
    this.bodyHeight ??= NaN;
    this.isExist = true;
    this._turns ??= 0;
    this._offsetX = 0;
    this._offsetY = 0;
    this._speedX = 3;
    this._speedY = 7;
    this._bloodStripBg ??= null;
    this._HPStrip ??= null;
    this._bloodWidth ??= 0;
    this._buffBar ??= null;
    this._effectIconContainer ??= null;
    this._buffEffect ??= null;
    this.counter = 1;
    this.ap = 0;
    this.effectForzen ??= null;
    this.lock ??= null;
    this._isDie = false;
    this._effRect ??= null;
    this._attackEffectPlayer ??= null;
    this._attackEffectPlaying = false;
    this._attackEffectPos ??= null;
    this._moviePool ??= null;
    this._hiddenByServer ??= false;
    this._propArray ??= null;
    this._onSmallMap = true;
    this.danhhieu ??= null;
    this._buffEffect = new DictionaryData();
    this._attackEffectPos = new Point(0, 5);
    this._moviePool = new Object();
  },
  describe: "v:bodyWidth:Number;v:bodyHeight:Number;v:isExist:Boolean;a:stepX:int:readonly;a:stepY:int:readonly;a:x:Number:readonly;a:y:Number:readonly;a:EffectIcon:game.view::EffectIconContainer:readonly;a:layer:int:readonly;a:info:game.model::Living:readonly;a:map:game.view.map::MapView:readonly;a:actionMovie:road.game.resource::ActionMovie:readonly;a:movie:flash.display::Sprite:readonly;a:EffectRect:flash.geom::Rectangle:readonly;a:smallView:phy.object::SmallObject:readonly;a:visible:Boolean:writeonly",
});
