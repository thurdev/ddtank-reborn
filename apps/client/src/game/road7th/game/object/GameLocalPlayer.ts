// Gerado de `road7th/game/object/GameLocalPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre } from "@ddt/flash/as3";
import { GameLiving } from "./GameLiving";
import { GameCharacter } from "./GameCharacter";
import { Point } from "@ddt/flash/geom/Point";
import { EnergyBar } from "../view/living/EnergyBar";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Global } from "../../core/Global";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { LeftPlayerCartoonView } from "../left/LeftPlayerCartoonView";
import { ClassUtils } from "../../utils/ClassUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SmallPlayer } from "../view/smallMap/SmallPlayer";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LivingEvent } from "../../events/LivingEvent";
import { SelfPlayerWalkAction } from "../actions/SelfPlayerWalkAction";
import { KeyManager } from "../../manager/KeyManager";
import { GameKeyEvent } from "../../events/GameKeyEvent";
import { Event } from "@ddt/flash/events/Event";
import { StepManager } from "../../manager/StepManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { PrepareShootAction } from "../actions/PrepareShootAction";
import { ShootBombAction } from "../actions/ShootBombAction";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";

export class GameLocalPlayer extends GameLiving {
  declare _body: GameCharacter;
  declare _self: LocalPlayer;
  declare _ballpos: Point;
  declare _lvIcon: DisplayObject;
  declare _energyBar: EnergyBar;
  declare _player: Sprite;
  declare _takeAim: MovieClip;
  declare _isShooting: boolean;
  declare _currentWeaponMovieAction: string;
  declare _currentWeaponMovie: MovieClip;
  declare _weaponMovie: MovieClip;
  declare _keyDownTime: number;

  static readonly MAX_MOVE_TIME: number = 10;

  constructor(self: LocalPlayer) {
    var $pre__self: LocalPlayer = null;
    $pre__self = self;
    super(...$pre(new.target, { "_self": $pre__self }, [self]) as [any]);
  }

  get aim(): MovieClip {
    return this._takeAim;
  }

  get localPlayer(): LocalPlayer {
    return this._self;
  }

  get body(): GameCharacter {
    return this._body;
  }

  creatBody(): void {
    this._player = new Sprite();
    this._player.y = -3;
    this.addChild(this._player);
    this._body = new GameCharacter(Global.selfCharacterData);
    this._player.addChild(this._body);
    this._body.doAction(GameCharacter.STAND);
    var shot: BitmapData = new BitmapData(LeftPlayerCartoonView.CartoonWidth, LeftPlayerCartoonView.CartoonHeight, true, 0);
    var src: BitmapData = ClassUtils.CreatInstance("asset.game.cartoon." + this._info.playerInfo.sex);
    var mat: Matrix = new Matrix(-LeftPlayerCartoonView.CartoonWidth / src.width, 0, 0, LeftPlayerCartoonView.CartoonHeight / src.height, LeftPlayerCartoonView.CartoonWidth);
    shot.draw(src, mat, null, null, null, true);
    ObjectUtils.disposeObject(src);
    this._info.shot = shot;
  }

  creatSmallView(): void {
    this._smallView = new SmallPlayer();
    this._smallView.pos.x = this._info.pos.x;
    this._smallView.pos.y = this._info.pos.y;
    this._smallView.info = this._info;
  }

  configUI(): void {
    super.configUI();
    this._energyBar = new EnergyBar();
    this._energyBar.x = this._healthBar.x + 22;
    this._energyBar.y = this._nicknameField.y + this._nicknameField.height + 4;
    this.addChild(this._energyBar);
    this._lvIcon = new Bitmap(ClassUtils.CreatInstance("asset.LevelIcon.Level_1"), "auto", true);
    this._lvIcon.scaleY = 0.7;
    this._lvIcon.scaleX = 0.7;
    this._lvIcon.x = this._healthBar.x - this._lvIcon.width - 2;
    this._lvIcon.y = this._healthBar.y;
    this.addChild(this._lvIcon);
  }

  creatArm(): void {
    this._takeAim = ClassUtils.CreatInstance("asset.game.TakeAimAsset");
    this._takeAim.x = 35;
    this._takeAim.y = -10;
    this._takeAim.scaleX = -1;
    this._takeAim["hand"].rotation = this.localPlayer.currentWeapInfo.armMinAngle;
    this._takeAim.mouseEnabled = false;
    this._takeAim.mouseChildren = false;
    this._player.addChild(this._takeAim);
  }

  __attackChanged(event: LivingEvent): void {
    super.__attackChanged(event);
    if (Boolean(this._takeAim)) {
      this._takeAim.visible = this._info.isAttacking;
    }
    if (this.localPlayer.isAttacking && this.localPlayer.isLiving) {
      this.act(new SelfPlayerWalkAction(this));
    }
  }

  __directionChanged(event: LivingEvent): void {
    this._player.scaleX = this._info.direction;
  }

  addEvent(): void {
    super.addEvent();
    this._self.addEventListener(LivingEvent.SendShootAction, $m(this, "__sendShoot"));
    this._self.addEventListener(LivingEvent.Dress, $m(this, "__dress"));
    this._self.addEventListener(LivingEvent.EnergyChanged, $m(this, "__energyChanged"));
    KeyManager.Instance.addEventListener(GameKeyEvent.KEY_DOWN, $m(this, "_keyDown"));
    KeyManager.Instance.addEventListener(GameKeyEvent.KEY_UP, $m(this, "_keyUp"));
  }

  __energyChanged(event: LivingEvent): void {
    this._energyBar.setProgress(this._self.energy / this._self.maxEnergy);
  }

  _keyDown(e: GameKeyEvent): void {
    if (e.charCode == KeyManager.VK_A || e.charCode == KeyManager.VK_LEFT) {
      this.__turnLeft();
    }
    else if (e.charCode == KeyManager.VK_D || e.charCode == KeyManager.VK_RIGHT) {
      this.__turnRight();
    }
  }

  _keyUp(e: GameKeyEvent): void {
    this._keyDownTime = 0;
  }

  __dress(event: LivingEvent): void {
    this._body.dress(event.params[0], event.params[1]);
  }

  __sendShoot(event: Event): void {
  }

  __keyUp(event: KeyboardEvent): void {
    this._keyDownTime = 0;
  }

  __turnLeft(): void {
    if (StepManager.Instance.localLock) {
      if (this.info.direction == 1) {
        this.info.direction = -1;
      }
      return;
    }
    if (!this._isShooting) {
      if (this.info.direction == 1) {
        this.info.direction = -1;
        if (this._keyDownTime == 0) {
          this._keyDownTime = getTimer();
        }
      }
      this.walk();
    }
  }

  __turnRight(): void {
    if (StepManager.Instance.localLock) {
      if (this.info.direction == -1) {
        this.info.direction = 1;
      }
      return;
    }
    if (!this._isShooting) {
      if (this.info.direction == -1) {
        this.info.direction = 1;
        if (this._keyDownTime == 0) {
          this._keyDownTime = getTimer();
        }
      }
      this.walk();
    }
  }

  setWeaponMoiveActionSyc(action: string): void {
    if (Boolean(this._currentWeaponMovie)) {
      this._currentWeaponMovie.gotoAndPlay(action);
    }
    else {
      this._currentWeaponMovieAction = action;
    }
  }

  checkCurrentMovie(e: Event): void {
    if (this._weaponMovie == null) {
      return;
    }
    this._currentWeaponMovie = $as(this._weaponMovie.getChildAt(0), MovieClip);
    if (Boolean(this._currentWeaponMovie) && this._currentWeaponMovieAction != "") {
      this._weaponMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
      this.setWeaponMoiveActionSyc(this._currentWeaponMovieAction);
    }
  }

  shootPoint(): Point {
    var p: Point = this._ballpos;
    p = this._body.localToGlobal(p);
    return this._map.globalToLocal(p);
  }

  set weaponMovie(value: MovieClip) {
    if (value != this._weaponMovie) {
      if (Boolean(this._weaponMovie) && Boolean(this._weaponMovie.parent)) {
        this._weaponMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
        this._weaponMovie.parent.removeChild(this._weaponMovie);
      }
      this._weaponMovie = value;
      this._currentWeaponMovie = null;
      this._currentWeaponMovieAction = "";
      if (Boolean(this._weaponMovie)) {
        this._weaponMovie.stop();
        this._weaponMovie.addEventListener(Event.ENTER_FRAME, $m(this, "checkCurrentMovie"));
        this._weaponMovie.x = this._body.weaponX * this._body.scaleX;
        this._weaponMovie.y = this._body.weaponY * this._body.scaleY;
        this._weaponMovie.scaleX = this._body.scaleX;
        this._weaponMovie.scaleY = this._body.scaleY;
        this._weaponMovie.visible = false;
        this._player.addChild(this._weaponMovie);
      }
    }
  }

  get weaponMovie(): MovieClip {
    return this._weaponMovie;
  }

  walk(): void {
    if (!this._isMoving && this.localPlayer.isAttacking && (this._keyDownTime == 0 || getTimer() - this._keyDownTime > GameLocalPlayer.MAX_MOVE_TIME)) {
      this.act(new SelfPlayerWalkAction(this));
    }
  }

  doAction(actionType: any, callBack: Function = null, args: any[] = null): void {
    if (Boolean(this._body)) {
      this._body.doAction(actionType);
    }
  }

  __shoot(event: LivingEvent): void {
    if (!this._info.isShootPrepared) {
      this.map.act(new PrepareShootAction(this));
    }
    this.map.act(new ShootBombAction(this, event.params[0], 20));
  }

}
$class(GameLocalPlayer, "road7th.game.object.GameLocalPlayer", {
  fields(this: GameLocalPlayer) {
    this._body ??= null;
    this._self ??= null;
    this._ballpos = new Point(30, 40);
    this._lvIcon ??= null;
    this._energyBar ??= null;
    this._player ??= null;
    this._takeAim ??= null;
    this._isShooting = false;
    this._currentWeaponMovieAction = "";
    this._currentWeaponMovie ??= null;
    this._weaponMovie ??= null;
    this._keyDownTime ??= 0;
  },
  describe: "a:aim:flash.display::MovieClip:readonly;a:localPlayer:road7th.game.model::LocalPlayer:readonly;a:body:road7th.game.object::GameCharacter:readonly;a:weaponMovie:flash.display::MovieClip:readwrite",
});
