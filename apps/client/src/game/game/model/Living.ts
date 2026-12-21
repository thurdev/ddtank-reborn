// Gerado de `game/model/Living.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, $m, $sort, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ICommandedAble } from "../interfaces/ICommandedAble";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { FightContainerBuff } from "../../ddt/data/FightContainerBuff";
import { Point } from "@ddt/flash/geom/Point";
import { ActionManager } from "../actions/ActionManager";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { BuffType } from "../../ddt/data/BuffType";
import { BuffManager } from "../../ddt/manager/BuffManager";
import { LivingCommandEvent } from "../../ddt/events/LivingCommandEvent";
import { StringObject } from "../../road7th/data/StringObject";
import { Player } from "./Player";
import type { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import type { FightBuffInfo } from "../../ddt/data/FightBuffInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { BaseMirariEffectIcon } from "../view/effects/BaseMirariEffectIcon";
import type { BaseAction } from "../actions/BaseAction";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { SimpleBox } from "../objects/SimpleBox";

export class Living extends EventDispatcher {
  declare character: ShowCharacter;
  declare typeLiving: number;
  declare _state: number;
  declare _onChange: boolean;
  declare _mirariEffects: DictionaryData;
  declare _localBuffs: FightBuffInfo[];
  declare _turnBuffs: FightBuffInfo[];
  declare _petBuffs: FightBuffInfo[];
  declare outTurnBuffs: FightBuffInfo[];
  declare _noPicPetBuff: DictionaryData;
  declare maxEnergy: number;
  declare isExist: boolean;
  declare isBottom: boolean;
  declare isLocked: boolean;
  declare _isLockFly: boolean;
  declare _isLockAngle: boolean;
  declare _payBuff: FightContainerBuff;
  declare _name: string;
  declare _livingID: number;
  declare _team: number;
  declare _fallingType: number;
  declare _pos: Point;
  declare _direction: number;
  declare _maxBlood: number;
  declare _blood: number;
  declare _isFrozen: boolean;
  declare _isGemGlow: boolean;
  declare _gemDefense: boolean;
  declare _isHidden: boolean;
  declare _isNoNole: boolean;
  declare _lockState: boolean;
  declare _lockType: number;
  declare _isLiving: boolean;
  declare _playerAngle: number;
  declare _actionMovieName: string;
  declare _isMoving: boolean;
  declare isFalling: boolean;
  declare _actionManager: ActionManager;
  declare _actionMovie: Bitmap;
  declare _thumbnail: BitmapData;
  declare _defaultAction: string;
  declare _cmdList: Dictionary;
  declare outProperty: Dictionary;
  declare _shootInterval: number;
  declare _psychic: number;
  declare _energy: number;

  static readonly CRY_ACTION: string = "cry";
  static readonly STAND_ACTION: string = "stand";
  static readonly DIE_ACTION: string = "die";
  static readonly SHOOT_ACTION: string = "beat2";
  static readonly BORN_ACTION: string = "born";
  static readonly RENEW: string = "renew";
  static readonly ANGRY_ACTION: string = "angry";
  static readonly WALK_ACTION: string = "walk";
  static readonly DEFENCE_ACTION: string = "shield";
  static readonly SUICIDE: number = 6;
  static readonly WOUND: number = 3;
  static readonly FLASH_BACK: number = 7;

  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super();
    $init(this);
    this._livingID = param1;
    this._team = param2;
    this._maxBlood = param3;
    this._actionManager = new ActionManager();
    this._mirariEffects = new DictionaryData();
    this.reset();
  }

  get MirariEffects(): DictionaryData {
    return this._mirariEffects;
  }

  get isBoss(): boolean {
    return this.typeLiving == 4 || this.typeLiving == 5 || this.typeLiving == 6;
  }

  reset(): void {
    this._blood = this._maxBlood;
    this._isLiving = true;
    this._isFrozen = false;
    this._gemDefense = false;
    this._isHidden = false;
    this._isNoNole = false;
    this.isLockAngle = false;
    this._localBuffs = [];
    this._turnBuffs = [];
    this._petBuffs = [];
    ObjectUtils.disposeObject(this._payBuff);
    this._payBuff = null;
  }

  clearEffectIcon(): void {
    this._mirariEffects.clear();
  }

  set isLockFly(param1: boolean) {
    this._isLockFly = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.LOCKFLY_CHANGED, 0, 0, this._isLockFly));
  }

  get isLockFly(): boolean {
    return this._isLockFly;
  }

  get petBuffs(): FightBuffInfo[] {
    return this._petBuffs;
  }

  get isLockAngle(): boolean {
    return this._isLockAngle;
  }

  set isLockAngle(param1: boolean) {
    if (this._isLockAngle == param1) {
      return;
    }
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._isLockAngle) {
      _loc2_ = 1;
    }
    if (param1) {
      _loc3_ = 1;
    }
    this._isLockAngle = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.LOCKANGLE_CHANGE, _loc3_, _loc2_));
  }

  hasEffect(param1: BaseMirariEffectIcon): boolean {
    return this._mirariEffects.get(String(param1.mirariType)) != null;
  }

  get localBuffs(): FightBuffInfo[] {
    return this._localBuffs;
  }

  get turnBuffs(): FightBuffInfo[] {
    return this._turnBuffs;
  }

  set turnBuffs(param1: FightBuffInfo[]) {
    this._turnBuffs = param1;
  }

  addPayBuff(param1: FightBuffInfo): void {
    if (this._payBuff == null) {
      this._payBuff = new FightContainerBuff(-1);
      this._localBuffs.unshift(this._payBuff);
    }
    this._payBuff.addPayBuff(param1);
  }

  addBuff(param1: FightBuffInfo): void {
    param1.isSelf = this.isSelf;
    if (BuffType.isPayBuff(param1)) {
      this.addPayBuff(param1);
      return;
    }
    if (param1.type == BuffType.Local) {
      this._localBuffs.push(param1);
    }
    else {
      if (this.hasBuff(param1, this._turnBuffs)) {
        return;
      }
      this._turnBuffs.push(param1);
    }
    param1.execute(this);
    this.dispatchEvent(new LivingEvent(LivingEvent.BUFF_CHANGED, 0, 0, param1.type));
  }

  hasBuff(param1: FightBuffInfo, param2: FightBuffInfo[]): boolean {
    var _loc3_: FightBuffInfo = null;
    for (_loc3_ of $each(param2)) {
      if (_loc3_.id == param1.id) {
        return true;
      }
    }
    return false;
  }

  removeBuff(param1: number): void {
    param1 |= 0;
    var _loc2_: FightBuffInfo[] = null;
    var _loc3_: number = 0;
    if (BuffType.isLocalBuffByID(param1)) {
      _loc2_ = this._localBuffs;
      _loc3_ = BuffType.Local;
    }
    else {
      _loc2_ = this._turnBuffs;
      _loc3_ = BuffType.Turn;
    }
    var _loc4_: number = _loc2_.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      if (_loc2_[_loc5_].id == param1) {
        _loc2_[_loc5_].unExecute(this);
        _loc2_.splice(_loc5_, 1);
        if (_loc3_ == BuffType.Local) {
          this._localBuffs = $sort(this._localBuffs, $m(this, "buffCompare"));
        }
        else {
          this._turnBuffs = $sort(this._turnBuffs, $m(this, "buffCompare"));
        }
        this.dispatchEvent(new LivingEvent(LivingEvent.BUFF_CHANGED, 0, 0, _loc3_));
        break;
      }
      _loc5_++;
    }
  }

  buffCompare(param1: FightBuffInfo, param2: FightBuffInfo): number {
    if (param1.priority == param2.priority) {
      return 0;
    }
    if (param1.priority < param2.priority) {
      return 1;
    }
    return -1;
  }

  handleMirariEffect(param1: BaseMirariEffectIcon): void {
    if (param1.single) {
      if (!this.hasEffect(param1)) {
        this._mirariEffects.add(param1.mirariType, param1);
      }
    }
    else {
      this._mirariEffects.add(param1.mirariType, param1);
    }
    param1.excuteEffect(this);
  }

  removeMirariEffect(param1: BaseMirariEffectIcon): void {
    param1.dispose();
    this._mirariEffects.remove(param1.mirariType);
    param1.unExcuteEffect(this);
  }

  dispose(): void {
    this.isExist = false;
    if (this._actionMovie) {
      if (this._actionMovie.parent) {
        this._actionMovie.parent.removeChild(this._actionMovie);
      }
      this._actionMovie.bitmapData.dispose();
    }
    this._actionMovie = null;
    if (this._thumbnail) {
      this._thumbnail.dispose();
    }
    this._thumbnail = null;
    this.character = null;
    if (this._mirariEffects) {
      this._mirariEffects.clear();
    }
    this._mirariEffects = null;
    if (this._actionManager) {
      this._actionManager.clear();
    }
    this._actionManager = null;
  }

  set name(param1: string) {
    this._name = param1;
  }

  get name(): string {
    return this._name;
  }

  get LivingID(): number {
    return this._livingID;
  }

  get team(): number {
    return this._team;
  }

  set team(param1: number) {
    param1 |= 0;
    this._team = param1;
  }

  set fallingType(param1: number) {
    param1 |= 0;
    this._fallingType = 0;
  }

  get fallingType(): number {
    return this._fallingType;
  }

  get onChange(): boolean {
    return this._onChange;
  }

  set onChange(param1: boolean) {
    this._onChange = param1;
  }

  get pos(): Point {
    return this._pos;
  }

  set pos(param1: Point) {
    if (!param1) {
      return;
    }
    if (this._pos.equals(param1) == false) {
      this._pos = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.POS_CHANGED));
    }
  }

  get direction(): number {
    return this._direction;
  }

  set direction(param1: number) {
    param1 |= 0;
    if (this._direction == param1) {
      return;
    }
    this._direction = param1;
    this.sendCommand("changeDir");
    this.dispatchEvent(new LivingEvent(LivingEvent.DIR_CHANGED));
  }

  get maxBlood(): number {
    return this._maxBlood;
  }

  set maxBlood(param1: number) {
    param1 |= 0;
    this._maxBlood = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.MAX_HP_CHANGED));
  }

  get blood(): number {
    return this._blood;
  }

  set blood(param1: number) {
    param1 |= 0;
    this._blood = param1 > this.maxBlood ? int(int(this.maxBlood)) : int(int(param1));
  }

  initBlood(param1: number): void {
    param1 |= 0;
    this.blood = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.BLOOD_CHANGED, param1, 0, 5));
  }

  get isFrozen(): boolean {
    return this._isFrozen;
  }

  set isFrozen(param1: boolean) {
    if (this._isFrozen == param1) {
      return;
    }
    this._isFrozen = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.FORZEN_CHANGED));
  }

  get isGemGlow(): boolean {
    return this._isGemGlow;
  }

  set isGemGlow(param1: boolean) {
    if (this._isGemGlow != param1) {
      this._isGemGlow = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.GEM_GLOW_CHANGED));
    }
  }

  get gemDefense(): boolean {
    return this._gemDefense;
  }

  set gemDefense(param1: boolean) {
    if (this._gemDefense == param1) {
      return;
    }
    this._gemDefense = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.GEM_DEFENSE_CHANGED));
  }

  get isHidden(): boolean {
    return this._isHidden;
  }

  set isHidden(param1: boolean) {
    if (param1 == this._isHidden) {
      return;
    }
    this._isHidden = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.HIDDEN_CHANGED));
  }

  get isNoNole(): boolean {
    return this._isNoNole;
  }

  set isNoNole(param1: boolean) {
    if (this._isNoNole != param1) {
      this._isNoNole = param1;
      if (this._isNoNole) {
        this.addBuff(BuffManager.creatBuff(BuffType.NoHole));
      }
      else {
        this.removeBuff(BuffType.NoHole);
      }
    }
  }

  set LockState(param1: boolean) {
    if (this._lockState != param1) {
      this._lockState = param1;
      if (this._lockState) {
        if (this.LockType == 1 || this.LockType == 2 || this.LockType == 3) {
          this.addBuff(BuffManager.creatBuff(BuffType.LockState));
        }
      }
      else {
        this.removeBuff(BuffType.LockState);
      }
    }
  }

  get LockState(): boolean {
    return this._lockState;
  }

  set LockType(param1: number) {
    param1 |= 0;
    this._lockType = param1;
  }

  get LockType(): number {
    return this._lockType;
  }

  get isLiving(): boolean {
    return this._isLiving;
  }

  die(param1: boolean = true): void {
    if (this._isLiving) {
      this._isLiving = false;
      this.dispatchEvent(new LivingEvent(LivingEvent.DIE, 0, 0, param1));
      this._turnBuffs = [];
      this.dispatchEvent(new LivingEvent(LivingEvent.BUFF_CHANGED, 0, 0, BuffType.Turn));
    }
  }

  get playerAngle(): number {
    return this._playerAngle;
  }

  set playerAngle(param1: number) {
    param1 = +param1;
    this._playerAngle = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.ANGLE_CHANGED));
  }

  get actionMovieName(): string {
    return this._actionMovieName;
  }

  set actionMovieName(param1: string) {
    this._actionMovieName = param1;
  }

  get isMoving(): boolean {
    return this._isMoving;
  }

  set isMoving(param1: boolean) {
    this._isMoving = param1;
  }

  updateBlood(param1: number, param2: number, param3: number = 0): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (!this.isLiving) {
      return;
    }
    if (param2 == Living.WOUND) {
      this._blood = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.BLOOD_CHANGED, param1, this._blood, param2, param3));
    }
    if (param2 == Living.FLASH_BACK) {
      _loc4_ = this._blood;
      this._blood -= param3;
      this.dispatchEvent(new LivingEvent(LivingEvent.BLOOD_CHANGED, this._blood, _loc4_, param2, param3));
    }
    else if (this._blood != param1) {
      _loc5_ = this._blood;
      this.blood = param1;
      if (param2 != Living.SUICIDE && this._isLiving) {
        this.dispatchEvent(new LivingEvent(LivingEvent.BLOOD_CHANGED, param1, _loc5_, param2, param3));
      }
    }
    else if (param2 == 0 && param1 >= this._blood) {
      this.dispatchEvent(new LivingEvent(LivingEvent.BLOOD_CHANGED, param1, this._blood, param2, param3));
    }
    if (this._blood <= 0) {
      this._blood = 0;
      this.die(param2 != Living.SUICIDE);
    }
  }

  get actionCount(): number {
    if (this._actionManager) {
      return this._actionManager.actionCount;
    }
    return 0;
  }

  traceCurrentAction(): void {
    this._actionManager.traceAllRemainAction();
  }

  act(param1: BaseAction): void {
    this._actionManager.act(param1);
  }

  update(): void {
    if (this._actionManager != null) {
      this._actionManager.execute();
    }
  }

  actionManagerClear(): void {
    this._actionManager.clear();
  }

  excuteAtOnce(): void {
    this._actionManager.executeAtOnce();
    this._actionManager.clear();
  }

  set actionMovieBitmap(param1: Bitmap) {
    this._actionMovie = param1;
  }

  get actionMovieBitmap(): Bitmap {
    return this._actionMovie;
  }

  isPlayer(): boolean {
    return false;
  }

  get isSelf(): boolean {
    return false;
  }

  get playerInfo(): PlayerInfo {
    return null;
  }

  startMoving(): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.START_MOVING));
  }

  beginNewTurn(): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BEGIN_NEW_TURN));
  }

  shoot(param1: any[], param2: CrazyTankSocketEvent): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.SHOOT, 0, 0, param1, param2));
  }

  beat(param1: any[]): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BEAT, 0, 0, param1));
  }

  beatenBy(param1: Living): void {
    param1.addEventListener(LivingEvent.BEAT, $m(this, "__beatenBy"));
  }

  __beatenBy(param1: LivingEvent): void {
    var _loc2_: Living = param1.paras[1];
    var _loc3_: number = int(param1.paras[2]);
    var _loc4_: number = int(param1.value);
    var _loc5_: number = int(param1.paras[3]);
    if (this.isLiving) {
      this.isHidden = false;
      this.showAttackEffect(_loc5_);
      this.updateBlood(_loc4_, 3, _loc3_);
    }
  }

  transmit(param1: Point): void {
    if (this._pos.equals(param1) == false) {
      this._pos = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.POS_CHANGED));
    }
  }

  showAttackEffect(param1: number): void {
    param1 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.SHOW_ATTACK_EFFECT, 0, 0, param1));
  }

  moveTo(param1: number, param2: Point, param3: number, param4: boolean, param5: string = "", param6: number = 3, param7: string = ""): void {
    param1 = +param1; param3 = +param3; param6 |= 0;
    if (this.isPlayer() || this._isLiving) {
      if (param2.x > this._pos.x) {
        this.direction = 1;
      }
      else {
        this.direction = -1;
      }
      this.dispatchEvent(new LivingEvent(LivingEvent.MOVE_TO, 0, 0, param1, param2, param3, param4, param5, param6, param7));
    }
  }

  changePos(param1: Point, param2: string = ""): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.CHANGE_POS, 0, 0, param1));
  }

  fallTo(param1: Point, param2: number, param3: string = "", param4: number = 0): void {
    param2 |= 0; param4 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.FALL, 0, 0, param1, param2, param3, param4));
  }

  jumpTo(param1: Point, param2: number, param3: string = "", param4: number = 0): void {
    param2 |= 0; param4 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.JUMP, 0, 0, param1, param2, param3, param4));
  }

  set State(param1: number) {
    param1 |= 0;
    if (this._state == param1) {
      return;
    }
    this._state = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.CHANGE_STATE));
  }

  get State(): number {
    return this._state;
  }

  say(param1: string, param2: number = 0): void {
    param2 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.SAY, 0, 0, param1, param2));
  }

  playMovie(param1: string, param2: Function = null, param3: any[] = null): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAY_MOVIE, 0, 0, param1, param2, param3));
  }

  turnRotation(param1: number, param2: number, param3: string): void {
    param1 |= 0; param2 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.TURN_ROTATION, 0, 0, param1, param2, param3));
  }

  set defaultAction(param1: string) {
    this._defaultAction = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.DEFAULT_ACTION_CHANGED));
  }

  get defaultAction(): string {
    return this._defaultAction;
  }

  doDefaultAction(): void {
    this.playMovie(this._defaultAction);
  }

  pick(param1: SimpleBox): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BOX_PICK, 0, 0, param1));
  }

  cmdX(param1: number): void {
    param1 |= 0;
  }

  get commandList(): Dictionary {
    if (!this._cmdList) {
      this.initCommand();
    }
    return this._cmdList;
  }

  initCommand(): void {
    this._cmdList = new Dictionary();
    this._cmdList.set("x", $m(this, "cmdX"));
  }

  command(param1: string, param2: any): boolean {
    if (this.commandList.get(param1)) {
      this.commandList.get(param1)(param2);
    }
    return true;
  }

  sendCommand(param1: string, param2: any = null): void {
    this.dispatchEvent(new LivingCommandEvent("someCommand"));
  }

  setProperty(param1: string, param2: string): void {
    var property: string = param1;
    var value: string = param2;
    var vo: StringObject = new StringObject(value);
    try {
      if (vo.isBoolean) {
        $dset(this, property, vo.getBoolean());
        return;
      }
      if (vo.isInt) {
        $dset(this, property, vo.getInt());
        return;
      }
      $dset(this, property, vo);
    } catch (e: any) {
    }
  }

  bomd(): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BOMBED));
  }

  playSkillMovie(param1: string): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAYSKILLMOVIE, 0, 0, param1));
  }

  removeSkillMovie(param1: number): void {
    param1 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.REMOVESKILLMOVIE, 0, 0, param1));
  }

  applySkill(param1: number, ...rest: any[]): void {
    param1 |= 0;
    var _loc3_: LivingEvent = null;
    if (rest == null || rest.length == 0) {
      _loc3_ = new LivingEvent(LivingEvent.APPLY_SKILL, 0, 0, param1);
    }
    else if (rest.length == 1) {
      _loc3_ = new LivingEvent(LivingEvent.APPLY_SKILL, 0, 0, param1, rest[0]);
    }
    else if (rest.length == 2) {
      _loc3_ = new LivingEvent(LivingEvent.APPLY_SKILL, 0, 0, param1, rest[0], rest[1]);
    }
    else if (rest.length == 3) {
      _loc3_ = new LivingEvent(LivingEvent.APPLY_SKILL, 0, 0, param1, rest[0], rest[1], rest[2]);
    }
    else if (rest.length == 4) {
      _loc3_ = new LivingEvent(LivingEvent.APPLY_SKILL, 0, 0, param1, rest[0], rest[1], rest[2], rest[3]);
    }
    this.dispatchEvent(_loc3_);
  }

  get shootInterval(): number {
    return this._shootInterval;
  }

  set shootInterval(param1: number) {
    param1 |= 0;
    this._shootInterval = param1;
  }

  get maxPsychic(): number {
    return Player.MaxPsychic;
  }

  get psychic(): number {
    return this._psychic >= 0 ? int(int(this._psychic)) : int(int(0));
  }

  set psychic(param1: number) {
    param1 |= 0;
    if (this._psychic != param1 && param1 <= this.maxPsychic) {
      this._psychic = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.PSYCHIC_CHANGED));
    }
  }

  get energy(): number {
    return this._energy;
  }

  set energy(param1: number) {
    param1 = +param1;
    if (param1 != this._energy && param1 <= this.maxEnergy) {
      this._energy = param1 >= 0 ? Number(Number(param1)) : Number(Number(0));
      this.dispatchEvent(new LivingEvent(LivingEvent.ENERGY_CHANGED));
    }
  }

  get thumbnail(): BitmapData {
    return this._thumbnail;
  }

  set thumbnail(param1: BitmapData) {
    if (this._thumbnail != null) {
      this._thumbnail.dispose();
    }
    this._thumbnail = param1;
  }

  addPetBuff(param1: FightBuffInfo): void {
    var _loc2_: boolean = false;
    var _loc3_: FightBuffInfo = null;
    if (param1.buffPic != "-1") {
      _loc2_ = false;
      for (_loc3_ of $each(this._petBuffs)) {
        if (_loc3_.id == param1.id) {
          ++_loc3_.Count;
          _loc2_ = true;
          break;
        }
      }
      if (!_loc2_) {
        this._petBuffs.push(param1);
      }
    }
    else {
      this._noPicPetBuff.add(param1.id, true);
    }
    param1.execute(this);
    this.dispatchEvent(new LivingEvent(LivingEvent.BUFF_CHANGED, 0, 0, param1.type));
  }

  showEffect(param1: string): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAYSKILLMOVIE, 0, 0, param1));
  }

  showBuffEffect(param1: string, param2: number): void {
    param2 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAY_CONTINUOUS_EFFECT, 0, 0, param1, param2));
  }

  removeBuffEffect(param1: number): void {
    param1 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.REMOVE_CONTINUOUS_EFFECT, 0, 0, param1));
  }

  removePetBuff(param1: FightBuffInfo): void {
    var _loc2_: number = this._petBuffs.length;
    var _loc3_: number = param1.id;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      if (this._petBuffs[_loc4_].id == _loc3_) {
        this._petBuffs[_loc4_].unExecute(this);
        this._petBuffs.splice(_loc4_, 1);
        this.dispatchEvent(new LivingEvent(LivingEvent.BUFF_CHANGED, 0, 0, param1.type));
        break;
      }
      _loc4_++;
    }
    if (param1.buffPic == "-1" && this._noPicPetBuff.get(param1.id)) {
      this._noPicPetBuff.remove(param1.id);
      param1.unExecute(this);
    }
  }

}
$class(Living, "game.model.Living", {
  implements: [ICommandedAble],
  fields(this: Living) {
    this.character ??= null;
    this.typeLiving ??= 0;
    this._state = 0;
    this._onChange ??= false;
    this._mirariEffects ??= null;
    this._localBuffs ??= null;
    this._turnBuffs ??= null;
    this._petBuffs ??= null;
    this.outTurnBuffs ??= null;
    this._noPicPetBuff ??= null;
    this.maxEnergy = 240;
    this.isExist = true;
    this.isBottom ??= false;
    this.isLocked ??= false;
    this._isLockFly = false;
    this._isLockAngle ??= false;
    this._payBuff ??= null;
    this._name = "";
    this._livingID ??= 0;
    this._team ??= 0;
    this._fallingType = 0;
    this._pos ??= null;
    this._direction = 1;
    this._maxBlood ??= 0;
    this._blood ??= 0;
    this._isFrozen ??= false;
    this._isGemGlow ??= false;
    this._gemDefense ??= false;
    this._isHidden ??= false;
    this._isNoNole ??= false;
    this._lockState ??= false;
    this._lockType = 1;
    this._isLiving ??= false;
    this._playerAngle = 0;
    this._actionMovieName ??= null;
    this._isMoving ??= false;
    this.isFalling ??= false;
    this._actionManager ??= null;
    this._actionMovie ??= null;
    this._thumbnail ??= null;
    this._defaultAction = "";
    this._cmdList ??= null;
    this.outProperty ??= null;
    this._shootInterval ??= 0;
    this._psychic = 0;
    this._energy = 1;
    this._localBuffs = [];
    this._turnBuffs = [];
    this._petBuffs = [];
    this.outTurnBuffs = [];
    this._noPicPetBuff = new DictionaryData();
    this._pos = new Point(0, 0);
    this._shootInterval = Player.SHOOT_INTERVAL;
  },
  describe: "v:character:ddt.view.character::ShowCharacter;v:typeLiving:int;v:outTurnBuffs:__AS3__.vec::Vector.<ddt.data::FightBuffInfo>;v:maxEnergy:int;v:isExist:Boolean;v:isBottom:Boolean;v:isLocked:Boolean;v:isFalling:Boolean;v:outProperty:flash.utils::Dictionary;a:MirariEffects:road7th.data::DictionaryData:readonly;a:isBoss:Boolean:readonly;a:isLockFly:Boolean:readwrite;a:petBuffs:__AS3__.vec::Vector.<ddt.data::FightBuffInfo>:readonly;a:isLockAngle:Boolean:readwrite;a:localBuffs:__AS3__.vec::Vector.<ddt.data::FightBuffInfo>:readonly;a:turnBuffs:__AS3__.vec::Vector.<ddt.data::FightBuffInfo>:readwrite;a:name:String:readwrite;a:LivingID:int:readonly;a:team:int:readwrite;a:fallingType:int:readwrite;a:onChange:Boolean:readwrite;a:pos:flash.geom::Point:readwrite;a:direction:int:readwrite;a:maxBlood:int:readwrite;a:blood:int:readwrite;a:isFrozen:Boolean:readwrite;a:isGemGlow:Boolean:readwrite;a:gemDefense:Boolean:readwrite;a:isHidden:Boolean:readwrite;a:isNoNole:Boolean:readwrite;a:LockState:Boolean:readwrite;a:LockType:int:readwrite;a:isLiving:Boolean:readonly;a:playerAngle:Number:readwrite;a:actionMovieName:String:readwrite;a:isMoving:Boolean:readwrite;a:actionCount:int:readonly;a:actionMovieBitmap:flash.display::Bitmap:readwrite;a:isSelf:Boolean:readonly;a:playerInfo:ddt.data.player::PlayerInfo:readonly;a:State:int:readwrite;a:defaultAction:String:readwrite;a:commandList:flash.utils::Dictionary:readonly;a:shootInterval:int:readwrite;a:maxPsychic:int:readonly;a:psychic:int:readwrite;a:energy:Number:readwrite;a:thumbnail:flash.display::BitmapData:readwrite",
});
