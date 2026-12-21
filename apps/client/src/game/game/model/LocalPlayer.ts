// Gerado de `game/model/LocalPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $m, int } from "@ddt/flash/as3";
import { Player } from "./Player";
import { Timer } from "@ddt/flash/utils/Timer";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { GameManager } from "../GameManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { EquipType } from "../../ddt/data/EquipType";
import { UsePropErrorCode } from "../../ddt/data/UsePropErrorCode";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../../trainer/data/Step";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PropInfo } from "../../ddt/data/PropInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";
import type { TurnedLiving } from "./TurnedLiving";
import type { SimpleBox } from "../objects/SimpleBox";
import type { Living } from "./Living";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LocalPlayer extends Player {
  declare _isUsedItem: boolean;
  declare _isUsedPetSkillWithNoItem: boolean;
  declare twoKillEnabled: boolean;
  declare _numObject: any;
  declare _petSkillEnabled: boolean;
  declare _iscalcForce: boolean;
  declare shootType: number;
  declare shootCount: number;
  declare shootTime: number;
  declare _gunAngle: number;
  declare _force: number;
  declare _selfDieTimer: Timer;
  declare isLast: boolean;
  declare _selfDieTimeDelayPassed: boolean;
  declare _flyCoolDown: number;
  declare _flyEnabled: boolean;
  declare _deputyWeaponEnabled: boolean;
  declare _deputyWeaponCount: number;
  declare _blockDeputyWeapon: boolean;
  declare _deputyWeaponCoolDown: number;
  declare soulPropCount: number;
  declare _threeKillEnabled: boolean;
  declare _spellKillEnabled: boolean;
  declare _propEnabled: boolean;
  declare _customPropEnabled: boolean;
  declare _lockRightProp: boolean;
  declare _rightPropEnabled: boolean;
  declare _lockDeputyWeapon: boolean;
  declare _lockFly: boolean;
  declare _lockSpellKill: boolean;
  declare _lockProp: boolean;
  declare _soulPropEnabled: boolean;
  declare _flyCount: number;
  declare NewHandEnemyBlood: number;
  declare NewHandSelfBlood: number;
  declare NewHandHurtSelfCounter: number;
  declare NewHandHurtEnemyCounter: number;
  declare NewHandBeEnemyHurtCounter: number;
  declare NewHandBloodCounter: number;
  declare NewHandEnemyIsFrozen: boolean;
  declare lastFireBombs: any[];

  static readonly SET_ENABLE: string = "setEnable";

  constructor(param1: SelfInfo, param2: number, param3: number, param4: number) {
    param2 |= 0; param3 |= 0; param4 |= 0;
    super(param1, param2, param3, param4);
    if (param1.DeputyWeaponID > 0) {
      this.deputyWeaponCount = param1.DeputyWeapon.StrengthenLevel + 1;
    }
    this._numObject = {};
  }

  get selfInfo(): SelfInfo {
    return $as(this.playerInfo, SelfInfo);
  }

  get isUsedPetSkillWithNoItem(): boolean {
    return this._isUsedPetSkillWithNoItem;
  }

  set isUsedPetSkillWithNoItem(param1: boolean) {
    this._isUsedPetSkillWithNoItem = param1;
  }

  showMark(param1: number): void {
    param1 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.SHOW_MARK, 0, 0, param1 - 1));
  }

  set petSkillEnabled(param1: boolean) {
    if (this._petSkillEnabled != param1) {
      this._petSkillEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.PROPENABLED_CHANGED));
    }
  }

  set iscalcForce(param1: boolean) {
    if (this._iscalcForce == param1) {
      return;
    }
    this._iscalcForce = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.IS_CALCFORCE_CHANGE));
  }

  get iscalcForce(): boolean {
    return this._iscalcForce;
  }

  get isUsedItem(): boolean {
    return this._isUsedItem;
  }

  set isUsedItem(param1: boolean) {
    this._isUsedItem = param1;
  }

  get petSkillEnabled(): boolean {
    return this._petSkillEnabled;
  }

  set pos(param1: Point) {
    if (param1.equals(this._pos) == false) {
      if (this.isLiving && this.onChange == true) {
        this.energy -= Math.abs(param1.x - this._pos.x) * this.powerRatio;
      }
      super.pos = param1;
    }
  }

  manuallySetGunAngle(param1: number): boolean {
    param1 = +param1;
    var _loc2_: number = int(this.gunAngle);
    this.gunAngle = param1;
    return Boolean(_loc2_ != this.gunAngle);
  }

  get gunAngle(): number {
    return this._gunAngle;
  }

  set gunAngle(param1: number) {
    param1 = +param1;
    if (param1 == this._gunAngle) {
      return;
    }
    if (this.currentBomb == 3 && (param1 < 0 || param1 > 90)) {
      return;
    }
    if (this.currentBomb != 3 && param1 < this.currentWeapInfo.armMinAngle) {
      this._gunAngle = this.currentWeapInfo.armMinAngle;
      return;
    }
    if (this.currentBomb != 3 && param1 > this.currentWeapInfo.armMaxAngle) {
      this._gunAngle = this.currentWeapInfo.armMaxAngle;
      return;
    }
    this._gunAngle = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.GUNANGLE_CHANGED));
  }

  calcBombAngle(): number {
    return this.direction > 0 ? Number(Number(this.playerAngle - this._gunAngle)) : Number(Number(this.playerAngle + this._gunAngle - 180));
  }

  get force(): number {
    return this._force;
  }

  set force(param1: number) {
    param1 = +param1;
    this._force = Math.min(param1, Player.FORCE_MAX);
    this.dispatchEvent(new LivingEvent(LivingEvent.FORCE_CHANGED));
  }

  beginNewTurn(): void {
    super.beginNewTurn();
    this.checkAngle();
    this.dispatchEvent(new LivingEvent(LivingEvent.GUNANGLE_CHANGED));
    this.shootType = 0;
    this._isUsedPetSkillWithNoItem = false;
    this._isUsedItem = false;
  }

  checkAngle(): void {
    if (this._gunAngle < this.currentWeapInfo.armMinAngle) {
      this.gunAngle = this.currentWeapInfo.armMinAngle;
      return;
    }
    if (this._gunAngle > this.currentWeapInfo.armMaxAngle) {
      this.gunAngle = this.currentWeapInfo.armMaxAngle;
      return;
    }
  }

  skip(): void {
    if (this.isAttacking) {
      this.stopAttacking();
      this.dispatchEvent(new LivingEvent(LivingEvent.SKIP));
    }
  }

  sendShootAction(param1: number): void {
    param1 = +param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.SEND_SHOOT_ACTION, 0, 0, param1));
  }

  canUseProp(param1: TurnedLiving): boolean {
    return this == param1 && !this.LockState || !this.isLiving && this.team == param1.team;
  }

  pick(param1: SimpleBox): void {
    super.pick(param1);
    if (param1.isGhost) {
      this.psychic += param1.psychic;
    }
    SocketManager.Instance.out.sendGamePick(param1.Id);
  }

  setWeaponInfo(): void {
    super.setWeaponInfo();
    this.gunAngle = this.currentWeapInfo.armMinAngle;
  }

  reset(): void {
    super.reset();
    this.lockDeputyWeapon = this.lockFly = this.lockSpellKill = false;
    this.threeKillEnabled = this.flyEnabled = this.deputyWeaponEnabled = this.rightPropEnabled = this.customPropEnabled = true;
    this._flyCoolDown = this._deputyWeaponCoolDown = 0;
    if (this.currentWeapInfo) {
      this.gunAngle = this.currentWeapInfo.armMinAngle;
    }
    if (this.playerInfo.DeputyWeaponID > 0) {
      this.deputyWeaponCount = this.playerInfo.DeputyWeapon.StrengthenLevel + 1;
    }
  }

  die(param1: boolean = true): void {
    var _loc3_: Living = null;
    var _loc2_: DictionaryData = GameManager.Instance.Current.findTeam(this.team);
    for (_loc3_ of $each(_loc2_)) {
      if (!_loc3_.isSelf && _loc3_.isLiving) {
        this.isLast = false;
        break;
      }
    }
    super.die(param1);
    this._selfDieTimer = new Timer(500, 1);
    this._selfDieTimer.start();
    this._selfDieTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onDieDelayPassed"));
    this.rightPropEnabled = this.spellKillEnabled = this.flyEnabled = this.deputyWeaponEnabled = false;
    if (this.isSelf) {
      ChatManager.Instance.view.output.ghostState = param1;
    }
  }

  __onDieDelayPassed(param1: TimerEvent): void {
    this.removeSelfDieTimer();
    this._selfDieTimeDelayPassed = true;
  }

  removeSelfDieTimer(): void {
    if (this._selfDieTimer == null) {
      return;
    }
    this._selfDieTimer.stop();
    this._selfDieTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onDieDelayPassed"));
    this._selfDieTimer = null;
  }

  get selfDieTimeDelayPassed(): boolean {
    return this._selfDieTimeDelayPassed;
  }

  dispose(): void {
    super.dispose();
    this.removeSelfDieTimer();
  }

  set isAttacking(param1: boolean) {
    if (param1) {
      --this._flyCoolDown;
      --this._deputyWeaponCoolDown;
    }
    if (this._flyCoolDown <= 0 && this.energy >= EquipType.FLY_ENERGY && !this._lockFly) {
      this.flyEnabled = true;
    }
    if (this.hasDeputyWeapon() && this._deputyWeaponCoolDown <= 0 && this.energy >= this.currentDeputyWeaponInfo.energy && !this._lockDeputyWeapon && this._isLiving) {
      this.deputyWeaponEnabled = true;
    }
    this.propEnabled = this.spellKillEnabled = this.threeKillEnabled = true;
    super.isAttacking = param1;
  }

  get flyCoolDown(): number {
    return this._flyCoolDown;
  }

  useFly(): string {
    if (this.flyEnabled && this._isAttacking) {
      this.useFlyImp();
    }
    else {
      if (!this._isAttacking) {
        return UsePropErrorCode.NotAttacking;
      }
      if ((this._lockFly || this._lockState) && this._lockType != 0) {
        return UsePropErrorCode.LockState;
      }
      if (this._isLiving && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
        if (this._flyCoolDown > 0) {
          return UsePropErrorCode.FlyNotCoolDown;
        }
        if (this._energy < EquipType.FLY_ENERGY) {
          return UsePropErrorCode.EmptyEnergy;
        }
      }
    }
    return UsePropErrorCode.None;
  }

  useFlyImp(): void {
    this._flyCoolDown = EquipType.FLY_CD;
    SocketManager.Instance.out.sendAirPlane();
    var _loc1_: InventoryItemInfo = new InventoryItemInfo();
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(10016);
    _loc1_.TemplateID = _loc2_.TemplateID;
    _loc1_.Pic = "2";
    _loc1_.Property4 = _loc2_.Property4;
    var _loc3_: PropInfo = new PropInfo(_loc1_);
    this.useItem(_loc3_.Template);
    this.currentBomb = 3;
    this.flyEnabled = false;
    this.rightPropEnabled = false;
    if (this.hasDeputyWeapon() && EquipType.isAngel(this.currentDeputyWeaponInfo.Template)) {
      this.deputyWeaponEnabled = false;
    }
    this.spellKillEnabled = false;
  }

  get flyEnabled(): boolean {
    return this._isLiving && !this._lockFly && this._flyEnabled && this._flyCoolDown <= 0 && this._energy >= EquipType.FLY_ENERGY;
  }

  set flyEnabled(param1: boolean) {
    if (this._flyEnabled != param1) {
      this._flyEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.FLY_CHANGED));
    }
  }

  set deputyWeaponEnabled(param1: boolean) {
    if (this._deputyWeaponEnabled != param1) {
      this._deputyWeaponEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.DEPUTYWEAPON_CHANGED));
    }
  }

  get deputyWeaponEnabled(): boolean {
    if (this.hasDeputyWeapon()) {
      return this._isLiving && !this._lockDeputyWeapon && !this._blockDeputyWeapon && this._deputyWeaponEnabled && this._deputyWeaponCount > 0 && this._deputyWeaponCoolDown <= 0 && this._energy >= this.currentDeputyWeaponInfo.energy;
    }
    return false;
  }

  get deputyWeaponCount(): number {
    return this._deputyWeaponCount;
  }

  set deputyWeaponCount(param1: number) {
    param1 |= 0;
    if (this._deputyWeaponCount != param1) {
      this._deputyWeaponCount = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.DEPUTYWEAPON_CHANGED));
    }
  }

  blockDeputyWeapon(): void {
    this._blockDeputyWeapon = true;
    this._deputyWeaponCoolDown = 100000;
    this.deputyWeaponEnabled = false;
  }

  allowDeputyWeapon(): void {
    this._blockDeputyWeapon = false;
    this.deputyWeaponEnabled = true;
  }

  useDeputyWeaponImp(): void {
    this._deputyWeaponCoolDown = this.currentDeputyWeaponInfo.coolDown;
    SocketManager.Instance.out.useDeputyWeapon();
    var _loc1_: DisplayObject = this.currentDeputyWeaponInfo.getDeputyWeaponIcon();
    _loc1_.x += 7;
    this.useItemByIcon(_loc1_);
    this.energy -= Number(this.currentDeputyWeaponInfo.energy);
    if (this.hasDeputyWeapon() && this.currentDeputyWeaponInfo.ballId > 0) {
      this.currentBomb = this.currentDeputyWeaponInfo.ballId;
    }
    this.deputyWeaponEnabled = false;
    if (EquipType.isAngel(this.currentDeputyWeaponInfo.Template)) {
      this.spellKillEnabled = false;
      this.flyEnabled = false;
      this.rightPropEnabled = false;
    }
  }

  get deputyWeaponCoolDown(): number {
    return this._deputyWeaponCoolDown;
  }

  useDeputyWeapon(): string {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
      SoundManager.instance.play("008");
    }
    var _loc1_: number = Number(this.currentDeputyWeaponInfo.energy);
    if (this.deputyWeaponEnabled && this._isAttacking) {
      this.useDeputyWeaponImp();
    }
    else if (this.hasDeputyWeapon()) {
      if (!this._isAttacking) {
        return UsePropErrorCode.NotAttacking;
      }
      if ((this._lockDeputyWeapon || this._lockState) && this._lockType != 0) {
        return UsePropErrorCode.LockState;
      }
      if (this._deputyWeaponCount <= 0) {
        return UsePropErrorCode.DeputyWeaponEmpty;
      }
      if (this._deputyWeaponCoolDown > 0) {
        return UsePropErrorCode.DeputyWeaponNotCoolDown;
      }
      if (this._energy < _loc1_) {
        return UsePropErrorCode.EmptyEnergy;
      }
    }
    return UsePropErrorCode.None;
  }

  setDeputyWeaponInfo(): void {
    super.setDeputyWeaponInfo();
    if (this.hasDeputyWeapon()) {
      this.deputyWeaponCount = this.playerInfo.DeputyWeapon.StrengthenLevel + 1;
    }
  }

  useProp(param1: PropInfo, param2: number): string {
    param2 |= 0;
    if (this._isLiving) {
      return this.usePropAtLive(param1, param2);
    }
    return this.usePropAtSoul(param1, param2);
  }

  set dander(param1: number) {
    param1 |= 0;
    super.dander = param1;
  }

  usePropAtSoul(param1: PropInfo, param2: number): string {
    param2 |= 0;
    if (this._soulPropEnabled) {
      if (this.soulPropCount >= Player.MaxSoulPropUsedCount) {
        return UsePropErrorCode.SoulPropOverFlow;
      }
      if (param2 == 2) {
        this.useItem(param1.Template);
        GameInSocketOut.sendUseProp(param2, param1.Place, param1.Template.TemplateID);
        ++this.soulPropCount;
      }
      else {
        if (this.psychic < param1.needPsychic) {
          return UsePropErrorCode.EmptyPsychic;
        }
        this.useItem(param1.Template);
        GameInSocketOut.sendUseProp(param2, param1.Place, param1.Template.TemplateID);
        this.psychic -= param1.needPsychic;
        ++this.soulPropCount;
      }
    }
    return UsePropErrorCode.None;
  }

  usePropAtLive(param1: PropInfo, param2: number): string {
    param2 |= 0;
    if (!this._isLiving && param2 == 1) {
      return UsePropErrorCode.NotLiving;
    }
    if (!this._isAttacking) {
      return UsePropErrorCode.NotAttacking;
    }
    if (this._lockState) {
      if (this._lockType != 0) {
        return UsePropErrorCode.LockState;
      }
    }
    else {
      if (this._energy < param1.needEnergy) {
        return UsePropErrorCode.EmptyEnergy;
      }
      this.updateNums(param1);
      if (param1.TemplateID == EquipType.ADD_TWO_ATTACK || param1.TemplateID == EquipType.ADD_ONE_ATTACK || param1.TemplateID == EquipType.THREEKILL) {
        if (!this.twoKillEnabled) {
          GameInSocketOut.sendUseProp(param2, param1.Place, param1.Template.TemplateID);
          return UsePropErrorCode.Done;
        }
        if (this.pushUseProp(param2, param1)) {
          return UsePropErrorCode.Done;
        }
      }
      if (param1.TemplateID != EquipType.THREEKILL) {
        this.useItem(param1.Template);
        GameInSocketOut.sendUseProp(param2, param1.Place, param1.Template.TemplateID);
        return UsePropErrorCode.Done;
      }
      if (this.threeKillEnabled) {
        this.useItem(param1.Template);
        GameInSocketOut.sendUseProp(param2, param1.Place, param1.Template.TemplateID);
        return UsePropErrorCode.Done;
      }
    }
    return UsePropErrorCode.None;
  }

  pushUseProp(param1: number, param2: PropInfo): boolean {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc3_: boolean = false;
    if (param2.TemplateID == EquipType.ADD_TWO_ATTACK || param2.TemplateID == EquipType.ADD_ONE_ATTACK) {
      _loc4_ = $as(this._numObject[param2.TemplateID], "int");
      if (_loc4_ == 2) {
        this.sendProp(param1, param2);
        _loc3_ = true;
      }
      else if (_loc4_ > 2) {
        _loc3_ = true;
      }
    }
    if (param2.TemplateID == EquipType.ADD_TWO_ATTACK || param2.TemplateID == EquipType.ADD_ONE_ATTACK || param2.TemplateID == EquipType.THREEKILL) {
      _loc5_ = $as(this._numObject[EquipType.ADD_TWO_ATTACK], "int");
      _loc6_ = $as(this._numObject[EquipType.THREEKILL], "int");
      _loc7_ = $as(this._numObject[EquipType.ADD_ONE_ATTACK], "int");
      if (_loc5_ >= 1 && _loc6_ >= 1) {
        this.sendProp(param1, param2);
        _loc3_ = true;
      }
      else if (_loc6_ >= 1 && _loc7_ >= 1) {
        this.sendProp(param1, param2);
        _loc3_ = true;
      }
      else if (_loc5_ >= 1 && _loc7_ >= 1) {
        this.sendProp(param1, param2);
        _loc3_ = true;
      }
    }
    return _loc3_;
  }

  sendProp(param1: number, param2: PropInfo): void {
    param1 |= 0;
    this.useItem(param2.Template);
    GameInSocketOut.sendUseProp(param1, param2.Place, param2.Template.TemplateID);
    this.dispatchEvent(new Event(LocalPlayer.SET_ENABLE));
    this.twoKillEnabled = false;
  }

  updateNums(param1: PropInfo): void {
    var _loc2_: number = 0;
    if (this._numObject.hasOwnProperty(param1.TemplateID)) {
      _loc2_ = $as(this._numObject[param1.TemplateID], "int");
    }
    _loc2_++;
    $dset(this._numObject, param1.TemplateID, _loc2_);
  }

  useItem(param1: ItemTemplateInfo): void {
    if (param1.TemplateID == EquipType.THREEKILL) {
      this.useThreeKillImp();
    }
    super.useItem(param1);
  }

  clearPropArr(): void {
    this._numObject = {};
    this.twoKillEnabled = true;
  }

  get threeKillEnabled(): boolean {
    return this._threeKillEnabled && this._propEnabled && this._rightPropEnabled;
  }

  set threeKillEnabled(param1: boolean) {
    if (this._threeKillEnabled != param1) {
      this._threeKillEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.THREEKILL_CHANGED));
    }
  }

  useThreeKillImp(): void {
    this.threeKillEnabled = false;
    this.spellKillEnabled = false;
    if (this.hasDeputyWeapon() && EquipType.isAngel(this.currentDeputyWeaponInfo.Template)) {
      this.deputyWeaponEnabled = false;
    }
  }

  useSpellKill(): string {
    if (this.spellKillEnabled && this._isAttacking) {
      this.useSpellKillImp();
      return UsePropErrorCode.Done;
    }
    return UsePropErrorCode.None;
  }

  useSpellKillImp(): void {
    this.spellKillEnabled = this.flyEnabled = this.threeKillEnabled = false;
    if (this.hasDeputyWeapon() && EquipType.isAngel(this.currentDeputyWeaponInfo.Template)) {
      this.deputyWeaponEnabled = false;
    }
    this.skill = 0;
    this.isSpecialSkill = true;
    this.dander = 0;
    GameInSocketOut.sendGameCMDStunt();
  }

  get spellKillEnabled(): boolean {
    return this._spellKillEnabled && this._dander >= Player.TOTAL_DANDER && !this._lockSpellKill && this._isLiving;
  }

  set spellKillEnabled(param1: boolean) {
    if (this._spellKillEnabled != param1) {
      this._spellKillEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.SPELLKILL_CHANGED));
    }
  }

  set propEnabled(param1: boolean) {
    if (this._propEnabled != param1) {
      this._propEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.PROPENABLED_CHANGED));
    }
  }

  get propEnabled(): boolean {
    return this._propEnabled && !this._lockProp;
  }

  get customPropEnabled(): boolean {
    return this._customPropEnabled && this._propEnabled;
  }

  set customPropEnabled(param1: boolean) {
    if (this._customPropEnabled != param1) {
      this._customPropEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.CUSTOMENABLED_CHANGED));
    }
  }

  set lockRightProp(param1: boolean) {
    if (this._lockRightProp != param1) {
      this._lockRightProp = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.RIGHTENABLED_CHANGED));
    }
  }

  get lockRightProp(): boolean {
    return this._lockRightProp;
  }

  get rightPropEnabled(): boolean {
    return this._rightPropEnabled && this._propEnabled && this._isLiving && !this._lockRightProp;
  }

  set rightPropEnabled(param1: boolean) {
    if (this._rightPropEnabled != param1) {
      this._rightPropEnabled = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.RIGHTENABLED_CHANGED));
    }
  }

  get lockDeputyWeapon(): boolean {
    return this._lockDeputyWeapon;
  }

  set lockDeputyWeapon(param1: boolean) {
    if (this._lockDeputyWeapon != param1) {
      this._lockDeputyWeapon = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.DEPUTYWEAPON_CHANGED));
    }
  }

  get lockFly(): boolean {
    return this._lockFly;
  }

  set lockFly(param1: boolean) {
    if (this._lockFly != param1) {
      this._lockFly = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.FLY_CHANGED));
    }
  }

  get lockSpellKill(): boolean {
    return this._lockSpellKill;
  }

  set lockSpellKill(param1: boolean) {
    if (this._lockSpellKill != param1) {
      this._lockSpellKill = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.SPELLKILL_CHANGED));
    }
  }

  set lockProp(param1: boolean) {
    if (this._lockProp != param1) {
      this._lockProp = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.PROPENABLED_CHANGED));
    }
  }

  get lockProp(): boolean {
    return this._lockProp;
  }

  get shootEnabled(): boolean {
    return this._isAttacking && this._isLiving;
  }

  get soulPropEnabled(): boolean {
    return this._soulPropEnabled;
  }

  set soulPropEnabled(param1: boolean) {
    this._soulPropEnabled = param1;
  }

  setCenter(param1: number, param2: number, param3: boolean): void {
    param1 = +param1; param2 = +param2;
    this.dispatchEvent(new LivingEvent(LivingEvent.SETCENTER, 0, 0, param1, param2, param3));
  }

  get flyCount(): number {
    return this._flyCount;
  }

  set flyCount(param1: number) {
    param1 |= 0;
    this._flyCount = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.FLY_CHANGED));
  }

  get pos(): any { return super.pos; }
  get isAttacking(): any { return super.isAttacking; }
  get dander(): any { return super.dander; }
}
$class(LocalPlayer, "game.model.LocalPlayer", {
  fields(this: LocalPlayer) {
    this._isUsedItem = false;
    this._isUsedPetSkillWithNoItem = false;
    this.twoKillEnabled = true;
    this._numObject ??= null;
    this._petSkillEnabled = true;
    this._iscalcForce = false;
    this.shootType = 0;
    this.shootCount = 0;
    this.shootTime ??= 0;
    this._gunAngle = 0;
    this._force = 0;
    this._selfDieTimer ??= null;
    this.isLast = true;
    this._selfDieTimeDelayPassed = false;
    this._flyCoolDown = 0;
    this._flyEnabled = true;
    this._deputyWeaponEnabled = true;
    this._deputyWeaponCount ??= 0;
    this._blockDeputyWeapon = false;
    this._deputyWeaponCoolDown ??= 0;
    this.soulPropCount = 0;
    this._threeKillEnabled = true;
    this._spellKillEnabled = true;
    this._propEnabled = true;
    this._customPropEnabled = true;
    this._lockRightProp = false;
    this._rightPropEnabled = true;
    this._lockDeputyWeapon = false;
    this._lockFly = false;
    this._lockSpellKill = false;
    this._lockProp ??= false;
    this._soulPropEnabled = true;
    this._flyCount ??= 0;
    this.NewHandEnemyBlood ??= 0;
    this.NewHandSelfBlood ??= 0;
    this.NewHandHurtSelfCounter ??= 0;
    this.NewHandHurtEnemyCounter ??= 0;
    this.NewHandBeEnemyHurtCounter ??= 0;
    this.NewHandBloodCounter ??= 0;
    this.NewHandEnemyIsFrozen ??= false;
    this.lastFireBombs ??= null;
  },
  describe: "v:twoKillEnabled:Boolean;v:_numObject:Object;v:shootType:int;v:shootCount:int;v:shootTime:int;v:isLast:Boolean;v:soulPropCount:int;v:NewHandEnemyBlood:int;v:NewHandSelfBlood:int;v:NewHandHurtSelfCounter:int;v:NewHandHurtEnemyCounter:int;v:NewHandBeEnemyHurtCounter:int;v:NewHandBloodCounter:int;v:NewHandEnemyIsFrozen:Boolean;v:lastFireBombs:Array;a:selfInfo:ddt.data.player::SelfInfo:readonly;a:isUsedPetSkillWithNoItem:Boolean:readwrite;a:petSkillEnabled:Boolean:readwrite;a:iscalcForce:Boolean:readwrite;a:isUsedItem:Boolean:readwrite;a:pos:flash.geom::Point:writeonly;a:gunAngle:Number:readwrite;a:force:Number:readwrite;a:selfDieTimeDelayPassed:Boolean:readonly;a:isAttacking:Boolean:writeonly;a:flyCoolDown:int:readonly;a:flyEnabled:Boolean:readwrite;a:deputyWeaponEnabled:Boolean:readwrite;a:deputyWeaponCount:int:readwrite;a:deputyWeaponCoolDown:int:readonly;a:dander:int:writeonly;a:threeKillEnabled:Boolean:readwrite;a:spellKillEnabled:Boolean:readwrite;a:propEnabled:Boolean:readwrite;a:customPropEnabled:Boolean:readwrite;a:lockRightProp:Boolean:readwrite;a:rightPropEnabled:Boolean:readwrite;a:lockDeputyWeapon:Boolean:readwrite;a:lockFly:Boolean:readwrite;a:lockSpellKill:Boolean:readwrite;a:lockProp:Boolean:readwrite;a:shootEnabled:Boolean:readonly;a:soulPropEnabled:Boolean:readwrite;a:flyCount:int:readwrite",
});
