// Gerado de `game/view/EnergyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FightLibManager } from "../../ddt/manager/FightLibManager";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MapView } from "./map/MapView";

export class EnergyView extends Sprite {
  declare _recordeWidth: number;
  declare _self: LocalPlayer;
  declare _force: number;
  declare _hitArea: Sprite;
  declare _forceSpeed: number;
  declare _hitX: number;
  declare _bg: Bitmap;
  declare _grayStrip: Bitmap;
  declare _lightStrip: Bitmap;
  declare _ruling: Bitmap;
  declare _slider: Sprite;
  declare _maxForce: number;
  declare _shootMsgShape: DisplayObject;
  declare _firstShoot: boolean;
  declare _onProcess: boolean;
  declare _keyDown: boolean;
  declare _dir: number;

  static readonly STRIP_WIDTH: number = 498;
  static readonly FORCE_MAX: number = 2000;
  static readonly SHOOT_FORCE_STEP: number = 20;
  static readonly HIT_FORCE_STEP: number = 40;

  constructor(param1: LocalPlayer, param2: MapView = null) {
    var _loc3_: string = null;
    super();
    $init(this);
    if (NewHandGuideManager.Instance.mapID == 111) {
      _loc3_ = "asset.trainer1.power.back";
    }
    else {
      _loc3_ = "asset.game.power.back";
    }
    this._bg = ComponentFactory.Instance.creatBitmap(_loc3_);
    this.addChild(this._bg);
    this._lightStrip = ComponentFactory.Instance.creatBitmap("asset.game.rulingLightStripAsset");
    this.addChild(this._lightStrip);
    this._grayStrip = ComponentFactory.Instance.creatBitmap("asset.game.rulingGrayStripAsset");
    this.addChild(this._grayStrip);
    this._ruling = ComponentFactory.Instance.creatBitmap("asset.game.rulingAsset");
    this.addChild(this._ruling);
    this._slider = new Sprite();
    this._slider.addChild(ComponentFactory.Instance.creatBitmap("asset.game.rulingBtnAsset"));
    this.addChild(this._slider);
    this._slider.x = this._lightStrip.x;
    this._slider.y = this._lightStrip.y;
    this._hitArea = new Sprite();
    this._hitArea.graphics.beginFill(16776960, 1);
    this._hitArea.graphics.drawRect(0, 0, 499, 25);
    this._hitArea.graphics.endFill();
    this._hitArea.x = this._lightStrip.x;
    this._hitArea.y = this._lightStrip.y;
    this._hitArea.buttonMode = true;
    this._hitArea.alpha = 0;
    this.addChild(this._hitArea);
    this._lightStrip.width = 0;
    this._recordeWidth = 0;
    this._grayStrip.width = 0;
    this._self = param1;
    if (NewHandGuideManager.Instance.hasShowEnergyMsg()) {
      this._shootMsgShape = ComponentFactory.Instance.creatBitmap("asset.game.power.ShootMsg");
      this.addChildAt(this._shootMsgShape, this.getChildIndex(this._hitArea));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__over"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_OVER, $m(this, "__over"));
  }

  __maxForceChanged(param1: LivingEvent): void {
    this._maxForce = int(param1.value);
  }

  __over(param1: CrazyTankSocketEvent): void {
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__over"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_OVER, $m(this, "__over"));
  }

  __keyDownSpace(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.SPACE) {
      if (this._self.isLiving) {
        if (!this._self.isAttacking && !this._onProcess) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.ArrowViewIII.fall"));
        }
      }
      if (FightLibManager.Instance.isWork == true) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.fightLib.AngleMessage"));
      }
    }
  }

  __attackingChanged(param1: LivingEvent): void {
    if (this._self.isAttacking && this._self.isLiving) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._keyDown = false;
      this._force = 0;
      this._dir = 1;
      this._onProcess = true;
    }
    else {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._onProcess = false;
    }
  }

  __enterFrame(param1: Event): void {
    if (KeyboardManager.isDown(Keyboard.SPACE)) {
      if (this._keyDown) {
        this.calcForce();
      }
      else if (!this._self.isMoving) {
        this._keyDown = true;
        this._onProcess = true;
        this._self.beginShoot();
        this._self.setCenter(this._self.pos.x, this._self.pos.y - 150, true);
        if (!this._firstShoot) {
          this._firstShoot = true;
          ObjectUtils.disposeObject(this._shootMsgShape);
          this._shootMsgShape = null;
        }
      }
    }
    else if (this._keyDown) {
      SoundManager.instance.stop("020");
      SoundManager.instance.play("019");
      this._onProcess = false;
      if (this._self.shootType == 0) {
        this._self.sendShootAction(this._force);
      }
      else {
        this._self.sendShootAction(this._force - this._hitX);
      }
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    }
  }

  __beginNewTurn(param1: LivingEvent): void {
    this._lightStrip.width = 0;
    this._grayStrip.width = this._recordeWidth;
    this._forceSpeed = EnergyView.SHOOT_FORCE_STEP;
  }

  calcForce(): void {
    if (this._force >= this._maxForce) {
      this._dir = -1;
    }
    this._force += this._dir * this._forceSpeed;
    this._force = this._force > this._maxForce ? Number(Number(this._maxForce)) : Number(Number(this._force));
    this._lightStrip.width = Math.ceil(EnergyView.STRIP_WIDTH / EnergyView.FORCE_MAX * this._force);
    this._recordeWidth = this._lightStrip.width;
    SoundManager.instance.play("020", false, false);
    if (this._force <= 0) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      SoundManager.instance.stop("020");
      this._self.skip();
    }
  }

  get force(): number {
    return (this._slider.x - this._hitArea.x) / EnergyView.STRIP_WIDTH * EnergyView.FORCE_MAX;
  }

  __click(param1: MouseEvent): void {
    if (!this._firstShoot) {
      this._firstShoot = true;
      ObjectUtils.disposeObject(this._shootMsgShape);
      this._shootMsgShape = null;
    }
    this._slider.x = this._hitArea.x + param1.localX;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  enter(): void {
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
    this._self.addEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__beginNewTurn"));
    this._self.addEventListener(LivingEvent.MAXFORCE_CHANGED, $m(this, "__maxForceChanged"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__over"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_OVER, $m(this, "__over"));
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"));
    this._hitArea.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    if (this._self.isAttacking && this._self.isLiving) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._keyDown = false;
      this._force = 0;
      this._dir = 1;
      this._onProcess = true;
    }
    else {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._onProcess = false;
    }
  }

  removeEvent(): void {
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__over"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_OVER, $m(this, "__over"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__over"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GAME_OVER, $m(this, "__over"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    if (this._hitArea) {
      this._hitArea.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    }
    if (this._self) {
      this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
      this._self.removeEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__beginNewTurn"));
      this._self.removeEventListener(LivingEvent.MAXFORCE_CHANGED, $m(this, "__maxForceChanged"));
    }
  }

  leaving(): void {
    this.removeEvent();
  }

  dispose(): void {
    this.removeEvent();
    this._self = null;
    ObjectUtils.disposeObject(this._shootMsgShape);
    this._shootMsgShape = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    this.removeChild(this._grayStrip);
    this._grayStrip.bitmapData.dispose();
    this._grayStrip = null;
    this.removeChild(this._lightStrip);
    this._lightStrip.bitmapData.dispose();
    this._lightStrip = null;
    this.removeChild(this._ruling);
    this._ruling.bitmapData.dispose();
    this._ruling = null;
    ObjectUtils.disposeAllChildren(this._slider);
    this.removeChild(this._slider);
    this._slider = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EnergyView, "game.view.EnergyView", {
  implements: [Disposeable],
  fields(this: EnergyView) {
    this._recordeWidth ??= NaN;
    this._self ??= null;
    this._force = 0;
    this._hitArea ??= null;
    this._forceSpeed = 20;
    this._hitX ??= 0;
    this._bg ??= null;
    this._grayStrip ??= null;
    this._lightStrip ??= null;
    this._ruling ??= null;
    this._slider ??= null;
    this._maxForce = 2000;
    this._shootMsgShape ??= null;
    this._firstShoot = false;
    this._onProcess = false;
    this._keyDown ??= false;
    this._dir = 1;
  },
  describe: "a:force:Number:readonly",
});
