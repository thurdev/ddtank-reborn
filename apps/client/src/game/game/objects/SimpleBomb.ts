// Gerado de `game/objects/SimpleBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre, int } from "@ddt/flash/as3";
import { BaseBomb } from "../../phy/bombs/BaseBomb";
import { Bomb } from "../view/Bomb";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { MapView } from "../view/map/MapView";
import { BallManager } from "../../ddt/manager/BallManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { Player } from "../model/Player";
import { GameManager } from "../GameManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { ParticleManager } from "../../par/ParticleManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { PhysicalObjFocusAnimation } from "../animations/PhysicalObjFocusAnimation";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { TombView } from "./TombView";
import { GamePet } from "./GamePet";
import { ShockMapAnimation } from "../animations/ShockMapAnimation";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ActionType } from "./ActionType";
import { SmallBomb } from "../view/smallMap/SmallBomb";
import type { Living } from "../model/Living";
import type { SmallObject } from "../../phy/object/SmallObject";
import type { GameInfo } from "../model/GameInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BombAsset } from "./BombAsset";
import type { Map } from "../../phy/maps/Map";
import type { Emitter } from "../../par/emitters/Emitter";
import type { BombAction } from "./BombAction";
import type { Physics } from "../../phy/object/Physics";

export class SimpleBomb extends BaseBomb {
  declare _info: Bomb;
  declare _lifeTime: number;
  declare _owner: Living;
  declare _emitters: any[];
  declare _spinV: number;
  declare _blastMC: MovieClipWrapper;
  declare _dir: number;
  declare _smallBall: SmallObject;
  declare _game: GameInfo;
  declare _bitmapNum: number;
  declare _refineryLevel: number;
  declare _bullet: MovieClip;
  declare _blastOut: MovieClip;
  declare _crater: Bitmap;
  declare _craterBrink: Bitmap;
  declare fastModel: boolean;

  constructor(param1: Bomb, param2: Living, param3: number = 0) {
    param3 |= 0;
    var $pre__info: Bomb = null;
    $pre__info = param1;
    var $pre__owner: Living = null;
    $pre__owner = param2;
    var $pre__refineryLevel: number = 0;
    $pre__refineryLevel = param3;
    super(...$pre(new.target, { "_info": $pre__info, "_owner": $pre__owner, "_refineryLevel": $pre__refineryLevel }, [$pre__info.Id, param1.Template.Mass, param1.Template.Weight, param1.Template.Wind, param1.Template.DragIndex]) as [any, any, any, any, any]);
    this.createBallAsset();
  }

  get map(): MapView {
    return $as(this._map, MapView);
  }

  get info(): Bomb {
    return this._info;
  }

  get owner(): Living {
    return this._owner;
  }

  createBallAsset(): void {
    var _loc1_: BombAsset = null;
    this._bullet = BallManager.createBulletMovie(this.info.Template.ID);
    this._blastOut = BallManager.createBlastOutMovie(this.info.Template.blastOutID);
    if (BallManager.hasBombAsset(this.info.Template.craterID)) {
      _loc1_ = BallManager.getBombAsset(this.info.Template.craterID);
      this._crater = _loc1_.crater;
      this._craterBrink = _loc1_.craterBrink;
    }
  }

  initMovie(): void {
    super.setMovie(this._bullet, this._crater, this._craterBrink);
    if (this._blastOut) {
      this._blastOut.x = 0;
      this._blastOut.y = 0;
    }
    if (!this._info) {
      return;
    }
    this._blastMC = new MovieClipWrapper(this._blastOut, false, true);
    this._testRect = new Rectangle(-3, -3, 6, 6);
    this.addSpeedXY(new Point(this._info.VX, this._info.VY));
    this._dir = this._info.VX >= 0 ? int(int(1)) : int(int(-1));
    this.x = this._info.X;
    this.y = this._info.Y;
    if (this._info.Template.SpinV > 0) {
      this._movie.scaleX = this._dir;
    }
    else {
      this._movie.scaleY = this._dir;
    }
    this.rotation = this.motionAngle * 180 / Math.PI;
    if (this.owner && !this.owner.isSelf && this._info.Template.ID == Bomb.FLY_BOMB && this.owner.isHidden) {
      this.visible = false;
      this._smallBall.visible = false;
    }
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.startMoving();
  }

  setMap(param1: Map): void {
    super.setMap(param1);
    if (param1) {
      this._game = this.map.game;
      this.initMovie();
    }
  }

  startMoving(): void {
    var _loc1_: number = 0;
    var _loc2_: Emitter = null;
    var _loc3_: Player = null;
    super.startMoving();
    if (GameManager.Instance.Current == null) {
      return;
    }
    if (SharedManager.Instance.showParticle && this.visible) {
      _loc1_ = 0;
      if (this._info.changedPartical != "") {
        if (this.owner.isPlayer()) {
          _loc3_ = $as(this.owner, Player);
          _loc1_ = _loc3_.currentWeapInfo.refineryLevel;
        }
        _loc2_ = ParticleManager.creatEmitter(int(this._info.changedPartical));
      }
      if (_loc2_) {
        this._map.particleEnginee.addEmitter(_loc2_);
        this._emitters.push(_loc2_);
      }
    }
    this._spinV = this._info.Template.SpinV * this._dir;
  }

  get smallView(): SmallObject {
    return this._smallBall;
  }

  moveTo(param1: Point): void {
    var _loc2_: BombAction = null;
    var _loc3_: Emitter = null;
    while (this._info.Actions.length > 0) {
      if (this._info.Actions[0].time > this._lifeTime) {
        break;
      }
      _loc2_ = this._info.Actions.shift();
      this._info.UsedActions.push(_loc2_);
      _loc2_.execute(this, this._game);
      if (!this._isLiving) {
        return;
      }
    }
    if (this._isLiving) {
      if (this._map.IsOutMap(param1.x, param1.y)) {
        this.die();
      }
      else {
        this.map.smallMap.updatePos(this._smallBall, this.pos);
        for (_loc3_ of $each(this._emitters)) {
          _loc3_.x = this.x;
          _loc3_.y = this.y;
          _loc3_.angle = this.motionAngle;
        }
        this.pos = param1;
        if (GameManager.Instance.Current.roomType != RoomInfo.ACTIVITY_DUNGEON_ROOM || GameManager.Instance.Current.roomType == RoomInfo.ACTIVITY_DUNGEON_ROOM && $is(this._owner, Player) && this._owner.LivingID == GameManager.Instance.Current.selfGamePlayer.LivingID) {
          this.map.animateSet.addAnimation(new PhysicalObjFocusAnimation(this, 25, 0));
        }
      }
    }
  }

  clearWG(): void {
    this._wf = 0;
    this._gf = 0;
    this._arf = 0;
  }

  bomb(): void {
    var _loc2_: Physics = null;
    var _loc3_: number = 0;
    this.map.transform.matrix = new Matrix();
    if (this._info.IsHole) {
      super.DigMap();
      this.map.smallMap.draw();
      this.map.resetMapChanged();
    }
    var _loc1_: any[] = this.map.getPhysicalObjectByPoint(this.pos, 100, this);
    for (_loc2_ of $each(_loc1_)) {
      if ($is(_loc2_, TombView) || $is(_loc2_, GamePet)) {
        _loc2_.startMoving();
      }
    }
    this.stopMoving();
    if (!this.fastModel) {
      if (this._info.Template.Shake) {
        _loc3_ = 7;
        if (this.info.damageMod < 1) {
          _loc3_ = 4;
        }
        if (this.info.damageMod > 2) {
          _loc3_ = 14;
        }
        this.map.animateSet.addAnimation(new ShockMapAnimation(this, _loc3_));
      }
      else if (GameManager.Instance.Current.roomType != RoomInfo.ACTIVITY_DUNGEON_ROOM || GameManager.Instance.Current.roomType == RoomInfo.ACTIVITY_DUNGEON_ROOM && $is(this._owner, Player) && this._owner.LivingID == GameManager.Instance.Current.selfGamePlayer.LivingID) {
        this.map.animateSet.addAnimation(new PhysicalObjFocusAnimation(this, 10));
      }
    }
    if (!this.fastModel) {
      if (this._isLiving) {
        SoundManager.instance.play(this._info.Template.BombSound);
      }
      if (this.visible) {
        this._blastMC.movie.x = this.x;
        this._blastMC.movie.y = this.y;
        this._map.addToPhyLayer(this._blastMC.movie);
        this._blastMC.addEventListener(Event.COMPLETE, $m(this, "__complete"));
        this._blastMC.play();
      }
      else {
        this.die();
      }
    }
    else {
      this.die();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  bombAtOnce(): void {
    var _loc1_: BombAction = null;
    var _loc5_: BombAction = null;
    this.fastModel = true;
    var _loc2_: number = 0;
    while (_loc2_ < this._info.Actions.length) {
      if (this._info.Actions[_loc2_].type == ActionType.BOMB) {
        _loc1_ = this._info.Actions[_loc2_];
        break;
      }
      _loc2_++;
    }
    var _loc3_: number = this._info.Actions.indexOf(_loc1_);
    var _loc4_: any[] = this._info.Actions.splice(_loc3_, 1);
    if (_loc1_) {
      this._info.Actions.push(_loc1_);
    }
    while (this._info.Actions.length > 0) {
      _loc5_ = this._info.Actions.shift();
      this._info.UsedActions.push(_loc5_);
      _loc5_.execute(this, this._game);
      if (!this._isLiving) {
        return;
      }
    }
    if (this._info) {
      this._info.Actions = [];
    }
  }

  __complete(param1: Event): void {
    this.die();
  }

  die(): void {
    super.die();
    this.dispose();
  }

  stopMoving(): void {
    var _loc1_: Emitter = null;
    for (_loc1_ of $each(this._emitters)) {
      this._map.particleEnginee.removeEmitter(_loc1_);
    }
    this._emitters = [];
    super.stopMoving();
  }

  updatePosition(param1: number): void {
    param1 = +param1;
    this._lifeTime += 40;
    super.updatePosition(param1);
    if (!this._isLiving) {
      return;
    }
    if (this._spinV > 1 || this._spinV < -1) {
      this._spinV = int(this._spinV * this._info.Template.SpinVA);
      this._movie.rotation += this._spinV;
    }
    this.rotation = this.motionAngle * 180 / Math.PI;
  }

  get target(): Point {
    if (this._info) {
      return this._info.target;
    }
    return null;
  }

  dispose(): void {
    super.dispose();
    if (this._blastMC) {
      this._blastMC.removeEventListener(Event.COMPLETE, $m(this, "__complete"));
      this._blastMC.dispose();
      this._blastMC = null;
    }
    if (this._map) {
      this._map.removePhysical(this);
    }
    if (this._smallBall) {
      if (this._smallBall.parent) {
        this._smallBall.parent.removeChild(this._smallBall);
      }
      this._smallBall.dispose();
      this._smallBall = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._crater = null;
    this._craterBrink = null;
    this._owner = null;
    this._emitters = null;
    this._info = null;
    this._game = null;
    this._bullet = null;
    this._blastOut = null;
  }

}
$class(SimpleBomb, "game.objects.SimpleBomb", {
  fields(this: SimpleBomb) {
    this._info ??= null;
    this._lifeTime ??= 0;
    this._owner ??= null;
    this._emitters ??= null;
    this._spinV ??= NaN;
    this._blastMC ??= null;
    this._dir = 1;
    this._smallBall ??= null;
    this._game ??= null;
    this._bitmapNum ??= 0;
    this._refineryLevel ??= 0;
    this._bullet ??= null;
    this._blastOut ??= null;
    this._crater ??= null;
    this._craterBrink ??= null;
    this.fastModel ??= false;
    this._lifeTime = 0;
    this._bitmapNum = 0;
    this._emitters = new Array();
    this._smallBall = new SmallBomb();
  },
  describe: "a:map:game.view.map::MapView:readonly;a:info:game.view::Bomb:readonly;a:owner:game.model::Living:readonly;a:smallView:phy.object::SmallObject:readonly;a:target:flash.geom::Point:readonly",
});
