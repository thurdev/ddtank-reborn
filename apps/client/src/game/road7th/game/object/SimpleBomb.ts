// Gerado de `road7th/game/object/SimpleBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre, int } from "@ddt/flash/as3";
import { BaseBomb } from "../../../phy/bombs/BaseBomb";
import { Bomb } from "../model/Bomb";
import { MovieClipWrapper } from "../../utils/MovieClipWrapper";
import { SmallBomb } from "../view/smallMap/SmallBomb";
import { Point } from "@ddt/flash/geom/Point";
import { BallManager } from "../../manager/BallManager";
import { MapView } from "../view/MapView";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { GameManager } from "../../manager/GameManager";
import { ParticleManager } from "../../../par/ParticleManager";
import { PhysicalObjFocusAnimation } from "../animations/PhysicalObjFocusAnimation";
import { TombView } from "./TombView";
import { ShockMapAnimation } from "../animations/ShockMapAnimation";
import { SoundManager } from "../../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { BombActionType } from "../actions/BombActionType";
import { StepManager } from "../../manager/StepManager";
import type { Living } from "../model/Living";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GameInfo } from "../model/GameInfo";
import type { SmallObject } from "../../../phy/object/SmallObject";
import type { Map } from "../../../phy/maps/Map";

export class SimpleBomb extends BaseBomb {
  declare _info: Bomb;
  declare _lifeTime: number;
  declare _bitmapNum: number;
  declare _emitters: any[];
  declare _owner: Living;
  declare _bullet: MovieClip;
  declare _blastOut: MovieClip;
  declare _crater: Bitmap;
  declare _craterBrink: Bitmap;
  declare _game: GameInfo;
  declare _smallView: SmallObject;
  declare _blastMC: MovieClipWrapper;
  declare _dir: number;
  declare _spinV: number;
  declare fastModel: boolean;

  constructor(info: Bomb, owner: Living) {
    var $pre__info: Bomb = null;
    $pre__info = info;
    var $pre__owner: Living = null;
    $pre__owner = owner;
    var $pre__dir: number = 0;
    $pre__dir = owner.direction;
    super(...$pre(new.target, { "_info": $pre__info, "_owner": $pre__owner, "_dir": $pre__dir }, [$pre__info.Id, $pre__info.Template.Mass, info.Template.Weight, info.Template.Wind, info.Template.DragIndex]) as [any, any, any, any, any]);
    this.creatBody();
    this.creatSmallView();
  }

  creatSmallView(): void {
    this._smallView = new SmallBomb();
    this._smallView.pos.x = this.pos.x;
    this._smallView.pos.y = this.pos.y;
  }

  set pos(value: Point) {
    super.pos = value;
    this._smallView.pos.x = value.x;
    this._smallView.pos.y = value.y;
  }

  get smallView(): SmallObject {
    return this._smallView;
  }

  get info(): Bomb {
    return this._info;
  }

  creatBody(): void {
    var bombAsset: any = null;
    this._bullet = BallManager.createBulletMovie(this._info.Template.ID);
    this._blastOut = BallManager.createBlastOutMovie(this._info.Template.blastOutID);
    if (BallManager.hasBombAsset(this._info.Template.craterID)) {
      bombAsset = BallManager.getBombAsset(this._info.Template.craterID);
      this._crater = bombAsset.crater;
      this._craterBrink = bombAsset.craterBrink;
    }
  }

  get map(): MapView {
    return $as(this._map, MapView);
  }

  initMovie(): void {
    super.setMovie(this._bullet, this._crater, this._craterBrink);
    if (Boolean(this._blastOut)) {
      this._blastOut.x = 0;
      this._blastOut.y = 0;
    }
    if (!this._info) {
      return;
    }
    this._blastMC = new MovieClipWrapper(this._blastOut, false, true);
    this._testRect = new Rectangle(-3, -3, 6, 6);
    this.addSpeedXY(new Point(this._info.VX, this._info.VY));
    this._dir = this._info.VX >= 0 ? 1 : int(-1);
    this.x = this._info.X;
    this.y = this._info.Y;
    if (this._info.Template.SpinV > 0) {
      this._movie.scaleX = this._dir;
    }
    else {
      this._movie.scaleY = this._dir;
    }
    this.rotation = this.motionAngle * 180 / Math.PI;
    if (Boolean(this._owner && !this._owner.isSelf) && Boolean(this._info.Template.ID == Bomb.FLY_BOMB) && this._owner.isHidden) {
      this.visible = false;
    }
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.startMoving();
  }

  setMap(map: Map): void {
    super.setMap(map);
    if (Boolean(map)) {
      this._game = GameManager.Instance.Current;
      this.initMovie();
    }
  }

  startMoving(): void {
    var index: number = 0;
    var emitter: any = null;
    super.startMoving();
    if (GameManager.Instance.Current == null) {
      return;
    }
    if (this._info.Template.particalID >= 0 && this.visible) {
      index = 0;
      emitter = ParticleManager.creatEmitter(this._info.Template.particalID);
      if (Boolean(emitter)) {
        this._map.particleEnginee.addEmitter(emitter);
        this._emitters.push(emitter);
      }
    }
    this._spinV = this._info.Template.SpinV * this._dir;
  }

  moveTo(p: Point): void {
    var dx: number = NaN;
    var dy: number = NaN;
    var count: number = 0;
    var dt: number = NaN;
    var cur: any = null;
    var dest: any = null;
    var t: number = 0;
    var rect: any = null;
    var list: any = null;
    var e: any = null;
    if (Point.distance(p, this.pos) >= 3) {
      dx = Math.abs(int(p.x) - int(this.x));
      dy = Math.abs(int(p.y) - int(this.y));
      count = dx > dy ? int(dx) : int(dy);
      dt = 1 / Number(count);
      cur = this.pos;
      for (t = int(Math.abs(count)); t > 0; t -= 3) {
        dest = Point.interpolate(cur, p, dt * t);
        rect = this.getCollideRect();
        rect.offset(dest.x, dest.y);
        list = this._map.getPhysicalObjects(rect, this);
        if (list.length > 0) {
          this.pos = dest;
          this.collideGround();
        }
        else if (!this._map.IsRectangleEmpty(rect)) {
          this.pos = dest;
          this.collideGround();
        }
        else if (this._map.IsOutMap(dest.x, dest.y)) {
          this.pos = dest;
          this.flyOutMap();
        }
        if (!this._isMoving) {
          return;
        }
      }
      this.pos = p;
      this.map.animateSet.addAnimation(new PhysicalObjFocusAnimation(this, 25));
    }
    if (this._isLiving) {
      if (this._map.IsOutMap(p.x, p.y)) {
        this.die();
      }
      else {
        for (e of $each(this._emitters)) {
          e.x = this.x;
          e.y = this.y;
          e.angle = this.motionAngle;
        }
        this.pos = p;
        this.map.animateSet.addAnimation(new PhysicalObjFocusAnimation(this, 25));
      }
    }
  }

  clearWG(): void {
    this._wf = 0;
    this._gf = 0;
    this._arf = 0;
  }

  bomb(): void {
    var p: any = null;
    var radius: number = 0;
    if (this._info.IsHole) {
      super.DigMap();
      this.map.resetMapChanged();
    }
    var list: any[] = this.map.getPhysicalObjectByPoint(this.pos, 100, this);
    for (p of $each(list)) {
      if ($is(p, TombView)) {
        (p as TombView).startMoving();
      }
    }
    this.stopMoving();
    this._info.X = int(this.x);
    this._info.Y = int(this.y);
    GameManager.Instance.bomb(this._info);
    if (!this.fastModel) {
      if (this._info.Template.Shake) {
        radius = 7;
        if (this._info.damageMod < 1) {
          radius = 4;
        }
        if (this._info.damageMod > 2) {
          radius = 14;
        }
        this.map.animateSet.addAnimation(new ShockMapAnimation(this, radius));
      }
      else {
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
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  bombAtOnce(): void {
    var boomAction: any = null;
    var action: any = null;
    this.fastModel = true;
    for (var i: number = 0; i < this._info.Actions.length; i++) {
      if (this._info.Actions[i].type == BombActionType.BOMB) {
        boomAction = this._info.Actions[i];
        break;
      }
    }
    var boomIndex: number = this._info.Actions.indexOf(boomAction);
    var newActions: any[] = this._info.Actions.splice(boomIndex, 1);
    if (Boolean(boomAction)) {
      this._info.Actions.push(boomAction);
    }
    while (this._info.Actions.length > 0) {
      action = this._info.Actions.shift();
      this._info.UsedActions.push(action);
      action.execute(this, this._game);
      if (!this._isLiving) {
        return;
      }
    }
    if (Boolean(this._info)) {
      this._info.Actions = [];
    }
  }

  __complete(event: Event): void {
    this.die();
  }

  die(): void {
    super.die();
    this.dispose();
  }

  stopMoving(): void {
    var e: any = null;
    for (e of $each(this._emitters)) {
      this._map.particleEnginee.removeEmitter(e);
    }
    this._emitters = [];
    super.stopMoving();
  }

  updatePosition(dt: number): void {
    dt = +dt;
    this._lifeTime += 60;
    dt = 0.03;
    super.updatePosition(dt);
    if (Boolean(this._info) && this._info.Template.SpinV != 0) {
      this._movie.rotation += this._info.Template.SpinV * this._dir;
    }
    this.rotation = this.motionAngle * 180 / Math.PI;
  }

  get target(): Point {
    if (Boolean(this._info)) {
      return this._info.target;
    }
    return null;
  }

  dispose(): void {
    super.dispose();
    if (StepManager.Instance.nowStep == StepManager.Instance.STEPIV) {
      StepManager.Instance.gotoStep(StepManager.Instance.STEPV);
    }
    else if (StepManager.Instance.nowStep != StepManager.Instance.STEPVI) {
      GameManager.Instance.nextTurn();
    }
    if (Boolean(this._blastMC)) {
      this._blastMC.removeEventListener(Event.COMPLETE, $m(this, "__complete"));
      this._blastMC.dispose();
      this._blastMC = null;
    }
    if (Boolean(this.parent)) {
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

  get pos(): any { return super.pos; }
}
$class(SimpleBomb, "road7th.game.object.SimpleBomb", {
  fields(this: SimpleBomb) {
    this._info ??= null;
    this._lifeTime = 0;
    this._bitmapNum = 0;
    this._emitters = new Array();
    this._owner ??= null;
    this._bullet ??= null;
    this._blastOut ??= null;
    this._crater ??= null;
    this._craterBrink ??= null;
    this._game ??= null;
    this._smallView ??= null;
    this._blastMC ??= null;
    this._dir ??= 0;
    this._spinV ??= NaN;
    this.fastModel ??= false;
  },
  describe: "a:pos:flash.geom::Point:writeonly;a:smallView:phy.object::SmallObject:readonly;a:info:road7th.game.model::Bomb:readonly;a:map:road7th.game.view::MapView:readonly;a:target:flash.geom::Point:readonly",
});
