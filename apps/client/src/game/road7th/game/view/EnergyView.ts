// Gerado de `road7th/game/view/EnergyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, trace } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ClassUtils } from "../../utils/ClassUtils";
import { KeyManager } from "../../manager/KeyManager";
import { GameKeyEvent } from "../../events/GameKeyEvent";
import { LivingEvent } from "../../events/LivingEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SelfMarkManager } from "./countDown/SelfMarkManager";
import { SoundManager } from "../../manager/SoundManager";
import { StepManager } from "../../manager/StepManager";
import { GameManager } from "../../manager/GameManager";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class EnergyView extends Sprite {
  declare _energyBg: Bitmap;
  declare _lastBuffBmp: Sprite;
  declare _nowBuffBmp: Sprite;
  declare _rulingBmp: Bitmap;
  declare _slider: Bitmap;
  declare _lastBuffBmpData: BitmapData;
  declare _nowBuffBmpData: BitmapData;
  declare _progress: number;
  declare _nowVol: number;
  declare _maxVol: number;
  declare _speed: number;
  declare _canShoot: boolean;
  declare RULING_X: number;
  declare RULING_Y: number;
  declare BUFF_WIDTH: number;
  declare BUFF_HEIGHT: number;
  declare SLIDER_X: number;
  declare SLIDER_Y: number;
  declare _self: LocalPlayer;
  declare _rulingSpr: Sprite;

  static readonly FORCE_MAX: number = 2000;

  constructor(self: LocalPlayer) {
    var $pre__self: LocalPlayer = null;
    $pre__self = self;
    super(...$pre(new.target, { "_self": $pre__self }, []) as []);
    $init(this);
    this._initUI();
    this._addEvent();
  }

  _initUI(): void {
    this._energyBg = new Bitmap(ClassUtils.CreatInstance("asset.trainer1.power.back"));
    this._rulingBmp = new Bitmap(ClassUtils.CreatInstance("asset.game.rulingAsset"));
    this._lastBuffBmp = new Sprite();
    this._nowBuffBmp = new Sprite();
    this._lastBuffBmpData = ClassUtils.CreatInstance("asset.game.rulingGrayStripAsset");
    this._nowBuffBmpData = ClassUtils.CreatInstance("asset.game.rulingLightStripAsset");
    this._slider = new Bitmap(ClassUtils.CreatInstance("asset.game.rulingBtnAsset"));
    this._lastBuffBmp.x = this._nowBuffBmp.x = this._rulingBmp.x = this.RULING_X;
    this._lastBuffBmp.y = this._nowBuffBmp.y = this._rulingBmp.y = this.RULING_Y;
    this._energyBg.x = 0;
    this._energyBg.y = 5;
    this._slider.x = this.SLIDER_X;
    this._slider.y = this.SLIDER_Y;
    this._rulingSpr = new Sprite();
    this._rulingSpr.addChild(this._rulingBmp);
    this._rulingSpr.buttonMode = true;
    this.addChild(this._energyBg);
    this.addChild(this._nowBuffBmp);
    this.addChild(this._lastBuffBmp);
    this.addChild(this._rulingSpr);
    this.addChild(this._slider);
  }

  setProgress(val: number, max: number): void {
    val |= 0; max |= 0;
    var progress: number = Number(val / max > 1 ? 1 : Number(val / max));
    this._progress = progress;
    var pen: Graphics = this._nowBuffBmp.graphics;
    pen.clear();
    pen.beginBitmapFill(this._nowBuffBmpData, null, false);
    pen.drawRect(0, 0, this.BUFF_WIDTH * progress, this.BUFF_HEIGHT);
    pen.endFill();
  }

  setLastProgress(val: number, max: number): void {
    val |= 0; max |= 0;
    var progress: number = Number(val / max > 1 ? 1 : Number(val / max));
    var pen: Graphics = this._lastBuffBmp.graphics;
    pen.clear();
    pen.beginBitmapFill(this._lastBuffBmpData, null, false);
    pen.drawRect(0, 0, this.BUFF_WIDTH * progress, this.BUFF_HEIGHT);
    pen.endFill();
  }

  set canShoot(boo: boolean) {
    this._canShoot = boo;
  }

  _addEvent(): void {
    KeyManager.Instance.addEventListener(GameKeyEvent.KEY_DOWN, $m(this, "_keyDown"));
    KeyManager.Instance.addEventListener(GameKeyEvent.KEY_UP, $m(this, "_keyUp"));
    this._self.addEventListener(LivingEvent.AttackChanged, $m(this, "__attackChanged"));
    this._rulingSpr.addEventListener(MouseEvent.CLICK, $m(this, "_clickSliderSpr"));
  }

  _clickSliderSpr(e: MouseEvent): void {
    this._slider.x = this._rulingSpr.stage.mouseX - this.x + this.SLIDER_X - this.RULING_X + 2;
    trace(this._rulingSpr.stage.mouseX, this._rulingSpr.stage.mouseY);
  }

  __attackChanged(event: Event): void {
    if (this._self.isAttacking) {
      this.canShoot = this._self.isAttacking;
    }
    else {
      this._drawRecord();
    }
  }

  _drawRecord(): void {
    this.setLastProgress(this._progress * 100, 100);
    this.setProgress(0, 100);
  }

  _removeEvent(): void {
    KeyManager.Instance.removeEventListener(GameKeyEvent.KEY_DOWN, $m(this, "_keyDown"));
    KeyManager.Instance.removeEventListener(GameKeyEvent.KEY_UP, $m(this, "_keyUp"));
  }

  _keyDown(e: GameKeyEvent): void {
    if (this._canShoot && !this.hasEventListener(Event.ENTER_FRAME) && e.charCode == Keyboard.SPACE) {
      this._nowVol = 0;
      this._speed = 1;
      this.addEventListener(Event.ENTER_FRAME, $m(this, "_inThisFrame"));
      SelfMarkManager.instance.pause();
    }
  }

  _keyUp(e: GameKeyEvent): void {
    if (e.charCode == Keyboard.SPACE) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "_inThisFrame"));
      SoundManager.instance.stop("020");
      if (StepManager.Instance.nowStep == StepManager.Instance.STEPV) {
        this.fire((this._progress + 0.03) * EnergyView.FORCE_MAX);
      }
      else {
        this.fire(this._progress * EnergyView.FORCE_MAX);
      }
    }
  }

  _inThisFrame(e: Event): void {
    if (this._nowVol <= 0) {
      this._nowVol = 0;
      this._speed = 1;
    }
    else if (this._nowVol >= this._maxVol) {
      this._nowVol = this._maxVol;
      this._speed = -1;
    }
    this._nowVol += this._speed;
    SoundManager.instance.play("020", false, false);
    this.setProgress(this._nowVol, this._maxVol);
  }

  fire(force: number): void {
    force |= 0;
    GameManager.Instance.shoot(this._self, force);
  }

  dispose(): void {
    if (Boolean(this._energyBg.bitmapData)) {
      this._energyBg.bitmapData.dispose();
    }
    if (Boolean(this._energyBg.parent)) {
      this._energyBg.parent.removeChild(this._energyBg);
    }
    if (Boolean(this._lastBuffBmp)) {
      this._lastBuffBmp.parent.removeChild(this._lastBuffBmp);
    }
    if (Boolean(this._nowBuffBmp)) {
      this._nowBuffBmp.parent.removeChild(this._nowBuffBmp);
    }
    if (Boolean(this._rulingBmp.bitmapData)) {
      this._rulingBmp.bitmapData.dispose();
    }
    if (Boolean(this._rulingBmp.parent)) {
      this._rulingBmp.parent.removeChild(this._rulingBmp);
    }
    if (Boolean(this._slider.bitmapData)) {
      this._slider.bitmapData.dispose();
    }
    if (Boolean(this._slider.parent)) {
      this._slider.parent.removeChild(this._slider);
    }
    if (Boolean(this._rulingSpr) && Boolean(this._rulingSpr.parent)) {
      this._rulingSpr.parent.removeChild(this._rulingSpr);
    }
    if (Boolean(this._lastBuffBmpData)) {
      this._lastBuffBmpData.dispose();
    }
    if (Boolean(this._nowBuffBmpData)) {
      this._nowBuffBmpData.dispose();
    }
    this._energyBg = null;
    this._lastBuffBmp = null;
    this._nowBuffBmp = null;
    this._rulingBmp = null;
    this._slider = null;
    this._lastBuffBmpData = null;
    this._nowBuffBmpData = null;
    this._rulingSpr = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(EnergyView, "road7th.game.view.EnergyView", {
  implements: [Disposeable],
  fields(this: EnergyView) {
    this._energyBg ??= null;
    this._lastBuffBmp ??= null;
    this._nowBuffBmp ??= null;
    this._rulingBmp ??= null;
    this._slider ??= null;
    this._lastBuffBmpData ??= null;
    this._nowBuffBmpData ??= null;
    this._progress ??= NaN;
    this._nowVol = 0;
    this._maxVol = 100;
    this._speed = 1;
    this._canShoot = false;
    this.RULING_X = 47;
    this.RULING_Y = 19;
    this.BUFF_WIDTH = 500;
    this.BUFF_HEIGHT = 20;
    this.SLIDER_X = 33;
    this.SLIDER_Y = 7;
    this._self ??= null;
    this._rulingSpr ??= null;
  },
  describe: "a:canShoot:Boolean:writeonly",
});
