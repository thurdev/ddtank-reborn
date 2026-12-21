// Gerado de `game/view/arrow/ArrowView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ArrowBg } from "./ArrowBg";
import { LocalPlayer } from "../../model/LocalPlayer";
import { GradientText } from "../../../ddt/view/common/GradientText";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GraphicsUtils } from "../../../ddt/utils/GraphicsUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { RoomManager } from "../../../room/RoomManager";
import { FightLibManager } from "../../../ddt/manager/FightLibManager";
import { LessonType } from "../../../fightLib/LessonType";
import { EffectManager } from "../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../com/pickgliss/effect/EffectTypes";
import { EffectColorType } from "../../../com/pickgliss/effect/EffectColorType";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { getTimer } from "@ddt/flash/utils/functions";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { WeaponInfo } from "../../../room/model/WeaponInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { IEffect } from "../../../com/pickgliss/effect/IEffect";
import type { Point } from "@ddt/flash/geom/Point";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class ArrowView extends Sprite {
  declare _bg: ArrowBg;
  declare _info: LocalPlayer;
  declare _sector: Sprite;
  declare _recordChangeBefore: number;
  declare _flyCoolDown: number;
  declare _flyEnable: boolean;
  declare _isLockFly: boolean;
  declare rotationCountField: GradientText;
  declare _hammerCoolDown: number;
  declare _hammerEnable: boolean;
  declare _deputyWeaponResCount: number;
  declare _AngelLine: MovieClip;
  declare _ShineKey: boolean;
  declare _AnglelShineEffect: IEffect;
  declare _hideState: boolean;
  declare _enableArrow: boolean;
  declare _currentAngleChangeTime: number;
  declare _first: boolean;
  declare _recordRotation: number;
  declare _hammerBlocked: boolean;

  static readonly FLY_CD: number = 2;
  static readonly HIDE_BAR: string = "hide bar";
  static readonly USE_TOOL: string = "use_tool";
  static readonly ADD_BLOOD_CD: number = 2;
  static readonly RANDOW_COLORSII: any[] = [[1351165, 16768512], [1478655, 2607344], [1555258, 14293039], [7912215, 14293199], [12862218, 7721224], [14577152, 15970051], [6011902, 832292], [521814, 13411850], [15035908, 11327256], [15118867, 8369930], [2213785, 8116729], [10735137, 14497882], [15460371, 15430666], [13032456, 2861311], [16670299, 12510266], [44799, 7721224]];
  static readonly ANGLE_NEXTCHANGE_TIME: number = 100;

  constructor(param1: LocalPlayer) {
    var _loc3_: Point = null;
    _loc3_ = null;
    super();
    $init(this);
    this._info = param1;
    this._bg = $as(ComponentFactory.Instance.creatCustomObject("game.view.arrowBg"), ArrowBg);
    this.addChild(this._bg);
    this._bg.arrowSub.arrowClone_mc.visible = false;
    this._bg.arrowSub.arrowChonghe_mc.visible = false;
    this._sector = GraphicsUtils.drawSector(0, 0, 55, 0, 90);
    this._sector.y = 1;
    this._bg.arrowSub.circle_mc.mask = this._sector;
    this._bg.arrowSub.circle_mc.visible = true;
    this._bg.arrowSub.green_mc.visible = false;
    this._bg.arrowSub.addChild(this._sector);
    var _loc2_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("asset.game.rotationCountFieldText");
    this.rotationCountField = new GradientText(_loc2_, ArrowView.RANDOW_COLORSII);
    _loc3_ = ComponentFactory.Instance.creatCustomObject("asset.game.rotationCountPos");
    this.rotationCountField.x = _loc3_.x;
    this.rotationCountField.y = _loc3_.y;
    this.addChild(this.rotationCountField);
    this.rotationCountField.filters = ComponentFactory.Instance.creatFilters("game.rotationCountField_Filter");
    this.rotationCountField.setText(this.rotationCountField.text);
    this.reset();
    this.__weapAngle(null);
    this.__changeDirection(null);
    this.flyEnable = true;
    this.hammerEnable = true;
    this._flyCoolDown = 0;
    this._hammerCoolDown = 0;
    if (this._info.selfInfo && this._info.selfInfo.DeputyWeapon) {
      this._deputyWeaponResCount = this._info.selfInfo.DeputyWeapon.StrengthenLevel + 1;
    }
    this.updataAngleLine();
  }

  set flyEnable(param1: boolean) {
    if (param1 == this._flyEnable) {
      return;
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
      param1 = false;
    }
    this._flyEnable = param1;
    if (this._isLockFly) {
      this._info.flyEnabled = false;
    }
    else {
      this._info.flyEnabled = this._flyEnable;
    }
  }

  __sendShootAction(param1: LivingEvent): void {
    var _loc2_: LocalPlayer = $as(param1.currentTarget, LocalPlayer);
    if (_loc2_.currentBomb == 3) {
      this._info.removeEventListener(LivingEvent.SEND_SHOOT_ACTION, $m(this, "__sendShootAction"));
      SocketManager.Instance.out.syncWeakStep(Step.GUIDE_PLANE);
    }
  }

  set hammerEnable(param1: boolean) {
    if (param1 == this._hammerEnable) {
      return;
    }
    if (!this._info.hasDeputyWeapon()) {
      this._hammerEnable = false;
    }
    else {
      this._hammerEnable = param1;
    }
    this._info.deputyWeaponEnabled = this._hammerEnable;
  }

  get hammerEnable(): boolean {
    return this._hammerEnable;
  }

  disable(): void {
    this.flyEnable = false;
    if (!this._info.currentDeputyWeaponInfo.isShield) {
      this.hammerEnable = false;
    }
  }

  updataAngleLine(): void {
    if (RoomManager.Instance.current.gameMode == 8) {
      this.showAngleLine(FightLibManager.Instance.currentInfo.id);
    }
  }

  showAngleLine(param1: number): void {
    param1 |= 0;
    if (!this._AngelLine) {
      this._AngelLine = ComponentFactory.Instance.creatCustomObject("game.fightLib.AngleStyle");
      this.addChild(this._AngelLine);
      this._AngelLine.gotoAndStop("stand");
    }
    switch (param1) {
      case LessonType.Twenty:
        this._AngelLine.gotoAndStop("20Degree");
        break;
      case LessonType.SixtyFive:
        this._AngelLine.gotoAndStop("65Degree");
        break;
      case LessonType.HighThrow:
        this._AngelLine.gotoAndStop("90Degree");
        break;
      default:
        return;
    }
    this._AnglelShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._AngelLine, { "color": EffectColorType.GOLD });
  }

  setTip(param1: BaseButton, param2: string, param3: string, param4: string, param5: string = "0", param6: boolean = true, param7: number = 10): void {
    param7 |= 0;
    param1.tipStyle = "core.ToolPropTips";
    param1.tipDirctions = param5;
    param1.tipGapV = 0;
    param1.tipGapH = param7;
    var _loc8_: ItemTemplateInfo = new ItemTemplateInfo();
    _loc8_.Name = param2;
    _loc8_.Property4 = param3;
    _loc8_.Description = param4;
    var _loc9_: ToolPropInfo = new ToolPropInfo();
    _loc9_.info = _loc8_;
    _loc9_.count = 1;
    _loc9_.showPrice = false;
    _loc9_.showThew = param6;
    _loc9_.showCount = false;
    param1.tipData = _loc9_;
  }

  reset(): void {
    this._bg.arrowSub.green_mc.mask = null;
    this._bg.arrowSub.circle_mc.mask = this._sector;
    this._bg.arrowSub.circle_mc.visible = true;
    this._bg.arrowSub.green_mc.visible = false;
    if (this._info && this._info.currentWeapInfo) {
      GraphicsUtils.changeSectorAngle(this._sector, 0, 0, 55, this._info.currentWeapInfo.armMinAngle, this._info.currentWeapInfo.armMaxAngle - this._info.currentWeapInfo.armMinAngle + 1);
    }
  }

  set hideState(param1: boolean) {
    this._hideState = param1;
  }

  get hideState(): boolean {
    return this._hideState;
  }

  carrayAngle(): void {
    this._bg.arrowSub.circle_mc.mask = null;
    this._bg.arrowSub.green_mc.mask = this._sector;
    this._bg.arrowSub.circle_mc.visible = false;
    this._bg.arrowSub.green_mc.visible = true;
    GraphicsUtils.changeSectorAngle(this._sector, 0, 0, 55, 0, 90);
  }

  dispose(): void {
    if (this._AnglelShineEffect) {
      EffectManager.Instance.removeEffect(this._AnglelShineEffect);
    }
    FightLibManager.Instance.isWork = false;
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    ObjectUtils.disposeObject(this._sector);
    ObjectUtils.disposeObject(this.rotationCountField);
    ObjectUtils.disposeObject(this._AngelLine);
    this._bg = null;
    this._info = null;
    this._sector = null;
    this.rotationCountField = null;
    this._AngelLine = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  initEvents(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_PLANE) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
      this._info.addEventListener(LivingEvent.SEND_SHOOT_ACTION, $m(this, "__sendShootAction"));
    }
    this._info.addEventListener(LivingEvent.GUNANGLE_CHANGED, $m(this, "__weapAngle"));
    this._info.addEventListener(LivingEvent.DIR_CHANGED, $m(this, "__changeDirection"));
    this._info.addEventListener(LivingEvent.ANGLE_CHANGED, $m(this, "__changeAngle"));
    this._info.addEventListener(LivingEvent.BOMB_CHANGED, $m(this, "__changeBall"));
    this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__setArrowClone"));
    this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__change"));
    this._info.addEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__onTurnChange"));
    this._info.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info.addEventListener(LivingEvent.LOCKANGLE_CHANGE, $m(this, "__lockAngleChangeHandler"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__inputKeyDown"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USE_DEPUTY_WEAPON, $m(this, "__setDeputyWeaponNumber"));
  }

  removeEvent(): void {
    this._info.removeEventListener(LivingEvent.SEND_SHOOT_ACTION, $m(this, "__sendShootAction"));
    this._info.removeEventListener(LivingEvent.GUNANGLE_CHANGED, $m(this, "__weapAngle"));
    this._info.removeEventListener(LivingEvent.DIR_CHANGED, $m(this, "__changeDirection"));
    this._info.removeEventListener(LivingEvent.ANGLE_CHANGED, $m(this, "__changeAngle"));
    this._info.removeEventListener(LivingEvent.BOMB_CHANGED, $m(this, "__changeBall"));
    this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__setArrowClone"));
    this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__change"));
    this._info.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info.removeEventListener(LivingEvent.BEGIN_NEW_TURN, $m(this, "__onTurnChange"));
    this._info.removeEventListener(LivingEvent.LOCKANGLE_CHANGE, $m(this, "__lockAngleChangeHandler"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__inputKeyDown"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.USE_DEPUTY_WEAPON, $m(this, "__setDeputyWeaponNumber"));
  }

  __lockAngleChangeHandler(param1: LivingEvent): void {
    this.enableArrow = this._info.isLockAngle;
  }

  set enableArrow(param1: boolean) {
    this._enableArrow = param1;
    if (!param1) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__inputKeyDown"));
    }
    else {
      KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__inputKeyDown"));
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    }
  }

  __onTurnChange(param1: LivingEvent): void {
    this.rotationCountField.setText(this.rotationCountField.text);
  }

  __die(param1: Event): void {
    if (!this._info.isLiving) {
      this.flyEnable = false;
      this.hammerEnable = false;
    }
  }

  __enterFrame(param1: Event): void {
    var _loc4_: boolean = false;
    var _loc2_: number = getTimer();
    if (_loc2_ - this._currentAngleChangeTime < ArrowView.ANGLE_NEXTCHANGE_TIME) {
      return;
    }
    var _loc3_: boolean = false;
    if (KeyboardManager.isDown(KeyStroke.VK_S.getCode()) || KeyboardManager.isDown(Keyboard.DOWN)) {
      if (this._currentAngleChangeTime != 0) {
        _loc3_ = this._info.manuallySetGunAngle(this._info.gunAngle - WeaponInfo.ROTATITON_SPEED * this._info.reverse);
      }
      else {
        this._currentAngleChangeTime = getTimer();
      }
      _loc4_ = true;
    }
    else if (KeyboardManager.isDown(KeyStroke.VK_W.getCode()) || KeyboardManager.isDown(Keyboard.UP)) {
      if (this._currentAngleChangeTime != 0) {
        _loc3_ = this._info.manuallySetGunAngle(this._info.gunAngle + WeaponInfo.ROTATITON_SPEED * this._info.reverse);
      }
      if (this._currentAngleChangeTime == 0) {
        this._currentAngleChangeTime = getTimer();
      }
      _loc4_ = true;
    }
    if (!_loc4_) {
      this._currentAngleChangeTime = 0;
    }
    if (_loc3_) {
      SoundManager.instance.play("006");
    }
  }

  __inputKeyDown(param1: KeyboardEvent): void {
    var _loc2_: boolean = false;
    if (!ChatManager.Instance.input.inputField.isFocus()) {
      _loc2_ = false;
      if (param1.keyCode == KeyStroke.VK_S.getCode() || param1.keyCode == Keyboard.DOWN) {
        _loc2_ = this._info.manuallySetGunAngle(this._info.gunAngle - WeaponInfo.ROTATITON_SPEED * this._info.reverse);
        this._currentAngleChangeTime = 0;
      }
      else if (param1.keyCode == KeyStroke.VK_W.getCode() || param1.keyCode == Keyboard.UP) {
        _loc2_ = this._info.manuallySetGunAngle(this._info.gunAngle + WeaponInfo.ROTATITON_SPEED * this._info.reverse);
        this._currentAngleChangeTime = 0;
      }
      if (_loc2_) {
        SoundManager.instance.play("006");
      }
    }
  }

  __keydown(param1: KeyboardEvent): void {
    if (param1.keyCode != KeyStroke.VK_F.getCode()) {
      if (param1.keyCode == KeyStroke.VK_T.getCode()) {
        this.dispatchEvent(new Event(ArrowView.HIDE_BAR));
      }
      else if (param1.keyCode == KeyStroke.VK_R.getCode()) {}
    }
  }

  __changeBall(param1: LivingEvent): void {
    if (this._info.currentBomb == 3) {
      this.carrayAngle();
    }
    else {
      this.resetAngle();
    }
  }

  resetAngle(): void {
    this.reset();
  }

  __change(param1: LivingEvent): void {
    if (this._info == null) {
      return;
    }
    var _loc2_: number = Number(this._info.currentDeputyWeaponInfo.energy);
    this.resetAngle();
  }

  __weapAngle(param1: LivingEvent): void {
    if (RoomManager.Instance.current.gameMode == 8) {
      this.checkAngle();
    }
    var _loc2_: number = 0;
    if (this._info.direction == -1) {
      _loc2_ = 0;
    }
    else {
      _loc2_ = 180;
    }
    if (this._info.gunAngle < 0) {
      this._bg.arrowSub.arrow.rotation = 360 - (this._info.gunAngle - 180 + _loc2_) * this._info.direction;
    }
    else {
      this._bg.arrowSub.arrow.rotation = 360 - (this._info.gunAngle + 180 + _loc2_) * this._info.direction;
    }
    this._recordChangeBefore = this._info.gunAngle;
    this.rotationCountField.setText(String(this._info.gunAngle + this._info.playerAngle * -1 * this._info.direction), false);
    if (this._bg.arrowSub.arrow.rotation == this._bg.arrowSub.arrowClone_mc.rotation) {
      this._bg.arrowSub.arrowChonghe_mc.visible = true;
      this._bg.arrowSub.arrowChonghe_mc.rotation = this._bg.arrowSub.arrow.rotation;
      this._bg.arrowSub.arrowClone_mc.visible = false;
      this._bg.arrowSub.arrow.visible = false;
    }
    else {
      this._bg.arrowSub.arrowChonghe_mc.visible = false;
      this._bg.arrowSub.arrowClone_mc.visible = !!this._first ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      this._bg.arrowSub.arrow.visible = true;
    }
  }

  checkAngle(): void {
    if (this._info.direction !== 1 || !this._AnglelShineEffect) {
      return;
    }
    var _loc1_: number = int(this._info.gunAngle + this._info.playerAngle * -1 * this._info.direction);
    if (FightLibManager.Instance.currentInfo) {
      switch (FightLibManager.Instance.currentInfo.id) {
        case LessonType.Twenty:
          if (_loc1_ > 30 || _loc1_ < 10) {
            this.ShineKey = true;
          }
          else {
            this.ShineKey = false;
          }
          break;
        case LessonType.SixtyFive:
          if (_loc1_ > 75 || _loc1_ < 55) {
            this.ShineKey = true;
          }
          else {
            this.ShineKey = false;
          }
          break;
        case LessonType.HighThrow:
          if (_loc1_ > 100 || _loc1_ < 60) {
            this.ShineKey = true;
          }
          else {
            this.ShineKey = false;
          }
      }
    }
  }

  set ShineKey(param1: boolean) {
    if (this._ShineKey == param1) {
      return;
    }
    this._ShineKey = param1;
    this.shineAngleLine();
  }

  get ShineKey(): boolean {
    return this._ShineKey;
  }

  shineAngleLine(): void {
    if (this._ShineKey == true) {
      FightLibManager.Instance.isWork = true;
      this._AnglelShineEffect.play();
    }
    else {
      FightLibManager.Instance.isWork = false;
      this._AnglelShineEffect.stop();
    }
  }

  __changeDirection(param1: LivingEvent): void {
    this.__weapAngle(null);
    if (this._info.direction == -1) {
      this._sector.scaleX = -1;
      if (this._AnglelShineEffect) {
        this.ShineKey = true;
      }
    }
    else {
      this._sector.scaleX = 1;
    }
  }

  __changeAngle(param1: LivingEvent): void {
    if (RoomManager.Instance.current.gameMode == 8) {
      this.checkAngle();
    }
    var _loc2_: number = this._bg.arrowSub.rotation - this._info.playerAngle;
    this._bg.arrowSub.rotation = this._info.playerAngle;
    this._recordRotation += _loc2_;
    this._bg.arrowSub.arrowClone_mc.rotation = this._recordRotation;
    this.rotationCountField.setText(String(this._info.gunAngle + this._info.playerAngle * -1 * this._info.direction), false);
    if (this._bg.arrowSub.arrow.rotation == this._bg.arrowSub.arrowClone_mc.rotation) {
      this._bg.arrowSub.arrowChonghe_mc.visible = true;
      this._bg.arrowSub.arrowChonghe_mc.rotation = this._bg.arrowSub.arrow.rotation;
      this._bg.arrowSub.arrowClone_mc.visible = false;
      this._bg.arrowSub.arrow.visible = false;
    }
    else {
      this._bg.arrowSub.arrowChonghe_mc.visible = false;
      this._bg.arrowSub.arrowClone_mc.visible = !!this._first ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      this._bg.arrowSub.arrow.visible = true;
    }
  }

  __setArrowClone(param1: Event): void {
    if (!this._info.isAttacking) {
      this._first = false;
      this._bg.arrowSub.arrowClone_mc.visible = true;
      this._recordRotation = this._bg.arrowSub.arrow.rotation;
      this._bg.arrowSub.arrowClone_mc.rotation = this._bg.arrowSub.arrow.rotation;
    }
  }

  setRecordRotation(): void {
    this._first = false;
    this._bg.arrowSub.arrowClone_mc.visible = true;
    this._recordRotation = this._bg.arrowSub.arrow.rotation;
    this._bg.arrowSub.arrowClone_mc.rotation = this._bg.arrowSub.arrow.rotation;
  }

  blockHammer(): void {
    this._hammerBlocked = true;
    this._hammerCoolDown = 100000;
  }

  allowHammer(): void {
    this._hammerBlocked = false;
    this._hammerCoolDown = 0;
  }

  __setDeputyWeaponNumber(param1: CrazyTankSocketEvent): void {
    this._deputyWeaponResCount = param1.pkg.readInt();
    this._info.deputyWeaponCount = this._deputyWeaponResCount;
  }

  get transparentBtn(): SimpleBitmapButton {
    return null;
  }

  setPlaneBtnVisible(param1: boolean): void {
    this.flyEnable = param1;
  }

  setOffHandedBtnVisible(param1: boolean): void {
    this.hammerEnable = param1;
  }

  enter(): void {
    this.initEvents();
    this.__changeAngle(null);
  }

  leaving(): void {
    this.removeEvent();
  }

}
$class(ArrowView, "game.view.arrow.ArrowView", {
  implements: [Disposeable],
  fields(this: ArrowView) {
    this._bg ??= null;
    this._info ??= null;
    this._sector ??= null;
    this._recordChangeBefore ??= NaN;
    this._flyCoolDown = 0;
    this._flyEnable ??= false;
    this._isLockFly = false;
    this.rotationCountField ??= null;
    this._hammerCoolDown = 0;
    this._hammerEnable ??= false;
    this._deputyWeaponResCount ??= 0;
    this._AngelLine ??= null;
    this._ShineKey ??= false;
    this._AnglelShineEffect ??= null;
    this._hideState ??= false;
    this._enableArrow ??= false;
    this._currentAngleChangeTime = 0;
    this._first = true;
    this._recordRotation ??= NaN;
    this._hammerBlocked ??= false;
  },
  describe: "v:_AnglelShineEffect:com.pickgliss.effect::IEffect;a:flyEnable:Boolean:writeonly;a:hammerEnable:Boolean:readwrite;a:hideState:Boolean:readwrite;a:enableArrow:Boolean:writeonly;a:ShineKey:Boolean:readwrite;a:transparentBtn:com.pickgliss.ui.controls::SimpleBitmapButton:readonly",
});
