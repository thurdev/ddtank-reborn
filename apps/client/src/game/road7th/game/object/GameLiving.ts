// Gerado de `road7th/game/object/GameLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, int } from "@ddt/flash/as3";
import { PhysicalObj } from "../../../phy/object/PhysicalObj";
import { HealthBar } from "../view/living/HealthBar";
import { TextField } from "@ddt/flash/text/TextField";
import { SmallLiving } from "../view/smallMap/SmallLiving";
import { TeamUtils } from "../../utils/TeamUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { LivingEvent } from "../../events/LivingEvent";
import { GameManager } from "../../manager/GameManager";
import { Point } from "@ddt/flash/geom/Point";
import { LivingMoveAction } from "../actions/LivingMoveAction";
import { ClassUtils } from "../../utils/ClassUtils";
import { LivingActionType } from "../actions/LivingActionType";
import { LeftPlayerCartoonView } from "../left/LeftPlayerCartoonView";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { MapView } from "../view/MapView";
import { PhysicsLayer } from "../../../phy/object/PhysicsLayer";
import type { Living } from "../model/Living";
import type { ActionMovie } from "../../../road/game/resource/ActionMovie";
import type { SmallObject } from "../../../phy/object/SmallObject";
import type { BaseAction } from "../actions/BaseAction";

export class GameLiving extends PhysicalObj {
  declare _info: Living;
  declare _healthBar: HealthBar;
  declare _nicknameField: TextField;
  declare _smallView: SmallLiving;
  declare speedMult: number;
  declare _speedX: number;
  declare _speedY: number;
  declare isExist: boolean;
  declare _isDie: boolean;
  declare _actionMovie: ActionMovie;

  static readonly stepY: number = 7;

  constructor(living: Living) {
    var $pre__info: Living = null;
    $pre__info = living;
    super(...$pre(new.target, { "_info": $pre__info }, [$pre__info.LivingID]) as [any]);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._healthBar = new HealthBar(TeamUtils.getTeamColor(this._info.team));
    this._healthBar.x = -this._healthBar.width >> 1;
    this._healthBar.y = 10;
    this.addChild(this._healthBar);
    this._nicknameField = new TextField();
    var format: TextFormat = new TextFormat("Arial", 12, TeamUtils.getTeamColor(this._info.team), false, false, null, null, null, "left");
    this._nicknameField.defaultTextFormat = format;
    this._nicknameField.filters = [new GlowFilter(0, 1, 3, 3, 10)];
    this._nicknameField.x = this._healthBar.x;
    this._nicknameField.y = this._healthBar.y + this._healthBar.height;
    this._nicknameField.width = 100;
    this._nicknameField.height = 20;
    this._nicknameField.text = this._info.name;
    this.addChild(this._nicknameField);
    this.creatBody();
    this.creatSmallView();
    this.creatArm();
    this.x = this._info.pos.x;
    this.y = this._info.pos.y;
  }

  get smallView(): SmallObject {
    return this._smallView;
  }

  creatSmallView(): void {
    this._smallView = new SmallLiving();
    this._smallView.pos.x = this._info.pos.x;
    this._smallView.pos.y = this._info.pos.y;
    this._smallView.info = this._info;
  }

  get movie(): ActionMovie {
    return this._actionMovie;
  }

  addEvent(): void {
    this._info.addEventListener(LivingEvent.AttackChanged, $m(this, "__attackChanged"));
    this._info.addEventListener(LivingEvent.DirectionChanged, $m(this, "__directionChanged"));
    this._info.addEventListener(LivingEvent.PosChanged, $m(this, "__posChanged"));
    this._info.addEventListener(LivingEvent.Shoot, $m(this, "__shoot"));
    this._info.addEventListener(LivingEvent.MoveTo, $m(this, "__moveTo"));
    this._info.addEventListener(LivingEvent.PLAY_MOVIE, $m(this, "__playMovie"));
    this._info.addEventListener(LivingEvent.BloodChanged, $m(this, "_bloodChanged"));
  }

  _bloodChanged(e: LivingEvent): void {
    this._healthBar.drawByNum(this._info.blood / this._info.maxBlood);
  }

  __playMovie(event: LivingEvent): void {
    this._actionMovie.doAction(event.params[0]);
  }

  __moveTo(event: LivingEvent): void {
    var offset: any = null;
    var action: string = event.params[4];
    this.doAction(action);
    var speed: number = int(event.params[5]);
    if (speed == 0) {
      speed = GameManager.LivingDefaultSpeed;
    }
    var pt: Point = $as(event.params[1], Point);
    var dir: number = int(event.params[2]);
    var endAction: string = event.params[6];
    var endFunc: Function = event.params[7];
    if (this.x == pt.x && this.y == pt.y) {
      return;
    }
    var path: any = [];
    var tx: number = int(this.x);
    var ty: number = int(this.y);
    var thisPos: Point = new Point(this.x, this.y);
    var direction: number = pt.x > tx ? 1 : int(-1);
    var p: Point = new Point(this.x, this.y);
    if (action.substr(0, 3) == "fly") {
      offset = new Point(pt.x - p.x, pt.y - p.y);
      while (offset.length > speed) {
        offset.normalize(speed);
        p = new Point(p.x + offset.x, p.y + offset.y);
        offset = new Point(pt.x - p.x, pt.y - p.y);
        if (!p) {
          path.push(pt);
        }
        path.push(p);
      }
    }
    else {
      while ((pt.x - tx) * direction > 0) {
        p = this._map.findNextWalkPoint(tx, ty, direction, speed * GameManager.npcStepX, speed * GameManager.npcStepY);
        if (!p) {
          break;
        }
        path.push(p);
        tx = int(p.x);
        ty = int(p.y);
      }
    }
    if (path.length > 0) {
      this._info.act(new LivingMoveAction(this, path, dir, endAction, endFunc));
    }
    else {
      if (endAction != "") {
        this.doAction(endAction);
      }
      else {
        this._info.doDefaultAction();
      }
      if (endFunc != null) {
        endFunc();
      }
    }
  }

  __shoot(event: LivingEvent): void {
  }

  __posChanged(event: LivingEvent): void {
    var angle: number = NaN;
    this.pos = this._info.pos;
    if (this._isLiving) {
      angle = this.calcObjectAngle(16);
    }
    if (Boolean(this._smallView)) {
      this._smallView.pos.x = this.x;
      this._smallView.pos.y = this.y;
    }
  }

  __directionChanged(event: LivingEvent): void {
  }

  __attackChanged(event: LivingEvent): void {
    if (Boolean(this._smallView)) {
      this._smallView.isAttacking = this._info.isAttacking;
    }
  }

  creatBody(): void {
    var shot: any = null;
    var mat: any = null;
    if (ClassUtils.hasDefinition(this._info.actionMovieName)) {
      this._actionMovie = ClassUtils.CreatInstance(this._info.actionMovieName);
      this._actionMovie.mouseEnabled = false;
      this._actionMovie.mouseChildren = false;
      this._actionMovie.scrollRect = null;
      this.addChild(this._actionMovie);
      this._actionMovie.gotoAndStop(LivingActionType.Show2);
      this._actionMovie.scaleX = -this._info.direction;
      this._actionMovie.doAction(LivingActionType.Show2);
      shot = new BitmapData(LeftPlayerCartoonView.CartoonWidth, LeftPlayerCartoonView.CartoonHeight, true, 0);
      mat = new Matrix(1, 0, 0, 1, 80, 100);
      shot.draw(this._actionMovie, mat);
      this._info.shot = shot;
      this._actionMovie.gotoAndStop(1);
      return;
    }
    throw new Error("找不到 info.actionMovieName : " + this.info.actionMovieName);
  }

  creatArm(): void {
  }

  get info(): Living {
    return this._info;
  }

  get map(): MapView {
    return $as(this._map, MapView);
  }

  needFocus(offsetX: number = 0, offsetY: number = 0, data: any = null): void {
    offsetX |= 0; offsetY |= 0;
    if (this._info.focus) {
      this.map.livingSetCenter(this.x + offsetX, this.y + offsetY - 150, true, 2, data);
    }
  }

  canMoveDirection(dir: number): boolean {
    dir = +dir;
    return !this.map.IsOutMap(this.x + (15 + GameManager.MOVE_SPEED) * dir, this.y);
  }

  get stepX(): number {
    return int(this._speedX * this.speedMult);
  }

  get stepY(): number {
    return int(this._speedY * this.speedMult);
  }

  getNextWalkPoint(dir: number): Point {
    dir |= 0;
    if (this.canMoveDirection(dir)) {
      return this._map.findNextWalkPoint(this.x, this.y, dir, this.stepX, this.stepY);
    }
    return null;
  }

  canStand(x: number, y: number): boolean {
    x |= 0; y |= 0;
    return !this.map.IsEmpty(x - 1, y) || !this.map.IsEmpty(x + 1, y);
  }

  act(action: BaseAction): void {
    this._info.act(action);
  }

  update(dt: number): void {
    dt = +dt;
    if (this._isDie) {
      return;
    }
    super.update(dt);
    this._info.update();
  }

  doAction(actionType: any, callBack: Function = null, args: any[] = null): void {
    if (this._actionMovie != null) {
      this._actionMovie.doAction(actionType, callBack, args);
    }
  }

  get layer(): number {
    return PhysicsLayer.GameLiving;
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
    this.isExist = false;
  }

}
$class(GameLiving, "road7th.game.object.GameLiving", {
  fields(this: GameLiving) {
    this._info ??= null;
    this._healthBar ??= null;
    this._nicknameField ??= null;
    this._smallView ??= null;
    this.speedMult = 1;
    this._speedX = 3;
    this._speedY = 7;
    this.isExist = true;
    this._isDie = false;
    this._actionMovie ??= null;
  },
  describe: "v:isExist:Boolean;a:smallView:phy.object::SmallObject:readonly;a:movie:road.game.resource::ActionMovie:readonly;a:info:road7th.game.model::Living:readonly;a:map:road7th.game.view::MapView:readonly;a:stepX:int:readonly;a:stepY:int:readonly;a:layer:int:readonly",
});
