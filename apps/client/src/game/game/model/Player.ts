// Gerado de `game/model/Player.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, $pre, int } from "@ddt/flash/as3";
import { TurnedLiving } from "./TurnedLiving";
import { WeaponInfo } from "../../room/model/WeaponInfo";
import { WebSpeedInfo } from "../../room/model/WebSpeedInfo";
import { DeputyWeaponInfo } from "../../room/model/DeputyWeaponInfo";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { RoomManager } from "../../room/RoomManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import type { MapView } from "../view/map/MapView";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { GameCharacter } from "../../ddt/view/character/GameCharacter";
import type { PetLiving } from "./PetLiving";
import type { Pet } from "./Pet";
import type { Point } from "@ddt/flash/geom/Point";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";

export class Player extends TurnedLiving {
  declare _currentMap: MapView;
  declare _maxForce: number;
  declare _info: PlayerInfo;
  declare _movie: GameCharacter;
  declare _expObj: any;
  declare isUpGrade: boolean;
  declare _isWin: boolean;
  declare CurrentLevel: number;
  declare CurrentGP: number;
  declare TotalKill: number;
  declare TotalHurt: number;
  declare TotalHitTargetCount: number;
  declare TotalShootCount: number;
  declare GetCardCount: number;
  declare _bossCardCount: number;
  declare GainOffer: number;
  declare GainGP: number;
  declare VipGP: number;
  declare MarryGP: number;
  declare AcademyGP: number;
  declare zoneName: string;
  declare _powerRatio: number;
  declare _skill: number;
  declare _isSpecialSkill: boolean;
  declare _dander: number;
  declare _currentWeapInfo: WeaponInfo;
  declare _currentBomb: number;
  declare webSpeedInfo: WebSpeedInfo;
  declare _currentDeputyWeaponInfo: DeputyWeaponInfo;
  declare _isReady: boolean;
  declare _turnTime: number;
  declare _reverse: number;
  declare _isAutoGuide: boolean;
  declare _petLiving: PetLiving;
  declare hasLevelAgain: boolean;
  declare hasGardGet: boolean;
  declare _pet: Pet;
  declare _snapPet: Pet;

  static readonly MaxPsychic: number = 999;
  static readonly MaxSoulPropUsedCount: number = 2;
  static MOVE_SPEED: number = 2;
  static GHOST_MOVE_SPEED: number = 8;
  static FALL_SPEED: number = 12;
  static readonly FORCE_MAX: number = 2000;
  static readonly FORCE_STEP: number = 24;
  static readonly TOTAL_DANDER: number = 200;
  static readonly SHOOT_INTERVAL: number = 24;
  static readonly SHOOT_TIMER: number = 1000;
  static readonly TOTAL_BLOOD: number = 1000;
  static readonly TOTAL_LEADER_BLOOD: number = 2000;
  static readonly FULL_HP: number = 1;
  static readonly LACK_HP: number = 2;

  constructor(param1: PlayerInfo, param2: number, param3: number, param4: number) {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var $pre__info: PlayerInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, [param2, param3, param4]) as [any, any, any]);
    this.setWeaponInfo();
    this.setDeputyWeaponInfo();
    this.webSpeedInfo = new WebSpeedInfo(this._info.webSpeed);
    this.initEvent();
  }

  get BossCardCount(): number {
    return this._bossCardCount;
  }

  set BossCardCount(param1: number) {
    param1 |= 0;
    this._bossCardCount = param1;
  }

  initEvent(): void {
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerPropChanged"));
  }

  removeEvent(): void {
    this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerPropChanged"));
  }

  get currentMap(): MapView {
    return this._currentMap;
  }

  set currentMap(param1: MapView) {
    this._currentMap = param1;
  }

  dispose(): void {
    this.removeEvent();
    this.movie = null;
    this.character = null;
    if (this._currentWeapInfo) {
      this._currentWeapInfo.dispose();
    }
    this._currentWeapInfo = null;
    if (this._currentDeputyWeaponInfo) {
      this._currentDeputyWeaponInfo.dispose();
    }
    this._currentDeputyWeaponInfo = null;
    this.webSpeedInfo = null;
    this._info = null;
    super.dispose();
  }

  reset(): void {
    super.reset();
    this._isAttacking = false;
    this._dander = 0;
    if (this._movie) {
      this._movie.State = Player.FULL_HP;
    }
  }

  get playerInfo(): PlayerInfo {
    return this._info;
  }

  get isSelf(): boolean {
    return $is(this._info, SelfInfo);
  }

  get movie(): GameCharacter {
    return this._movie;
  }

  set movie(param1: GameCharacter) {
    this._movie = param1;
  }

  get isWin(): boolean {
    return this._isWin;
  }

  set isWin(param1: boolean) {
    this._isWin = param1;
  }

  set expObj(param1: any) {
    this._expObj = param1;
  }

  get expObj(): any {
    return this._expObj;
  }

  playerMoveTo(param1: number, param2: Point, param3: number, param4: boolean, param5: any[] = null): void {
    param1 = +param1; param3 = +param3;
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAYER_MOVETO, 0, 0, param1, param2, param3, param4, param5));
  }

  beginShoot(): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.BEGIN_SHOOT));
  }

  useItem(param1: ItemTemplateInfo): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.USING_ITEM, 0, 0, param1));
  }

  useItemByIcon(param1: DisplayObject): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.USING_ITEM, 0, 0, param1));
  }

  get maxForce(): number {
    return this._maxForce;
  }

  set maxForce(param1: number) {
    param1 |= 0;
    if (this._maxForce != param1) {
      this._maxForce = param1;
      this.dispatchEvent(new LivingEvent(LivingEvent.MAXFORCE_CHANGED, this._maxForce));
    }
  }

  get powerRatio(): number {
    return this._powerRatio / 100;
  }

  set powerRatio(param1: number) {
    param1 = +param1;
    this._powerRatio = int(param1);
  }

  get skill(): number {
    return this._skill;
  }

  set skill(param1: number) {
    param1 |= 0;
    this._skill = param1;
    if (this._skill >= 0) {
      this.dispatchEvent(new LivingEvent(LivingEvent.USING_SPECIAL_SKILL));
    }
  }

  get isSpecialSkill(): boolean {
    return this._isSpecialSkill;
  }

  set isSpecialSkill(param1: boolean) {
    if (this._isSpecialSkill != param1) {
      this._isSpecialSkill = param1;
      if (param1) {
        this.dispatchEvent(new LivingEvent(LivingEvent.USING_SPECIAL_SKILL));
      }
    }
  }

  get dander(): number {
    return this._dander;
  }

  set dander(param1: number) {
    param1 |= 0;
    if (RoomManager.Instance.current) {
      if (RoomManager.Instance.current.gameMode == 8) {
        return;
      }
    }
    if (this._dander == param1) {
      return;
    }
    if (this._dander > param1 && param1 > 0) {
      return;
    }
    if (this._dander < 0) {
      this._dander = 0;
    }
    else {
      this._dander = param1 > Player.TOTAL_DANDER ? int(int(Player.TOTAL_DANDER)) : int(int(param1));
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.DANDER_CHANGED, this._dander));
  }

  reduceDander(param1: number): void {
    param1 |= 0;
    if (this._dander == param1) {
      return;
    }
    if (this._dander < 0) {
      this._dander = 0;
    }
    else {
      this._dander = param1 > Player.TOTAL_DANDER ? int(int(Player.TOTAL_DANDER)) : int(int(param1));
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.DANDER_CHANGED, this._dander));
  }

  get currentWeapInfo(): WeaponInfo {
    return this._currentWeapInfo;
  }

  get currentBomb(): number {
    return this._currentBomb;
  }

  set currentBomb(param1: number) {
    param1 |= 0;
    if (param1 == this._currentBomb) {
      return;
    }
    this._currentBomb = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.BOMB_CHANGED, this._currentBomb, 0));
  }

  beginNewTurn(): void {
    super.beginNewTurn();
    this._currentBomb = this._currentWeapInfo.commonBall;
    this._isSpecialSkill = false;
    this.gemDefense = false;
  }

  die(param1: boolean = true): void {
    if (this.isLiving) {
      this._movie.State = Player.LACK_HP;
      super.die();
      this.isSpecialSkill = false;
      this.dander = 0;
      SoundManager.instance.play("Sound042");
    }
  }

  isPlayer(): boolean {
    return true;
  }

  setWeaponInfo(): void {
    var _loc1_: InventoryItemInfo = new InventoryItemInfo();
    _loc1_.TemplateID = this.playerInfo.WeaponID;
    ItemManager.fill(_loc1_);
    if (this._currentWeapInfo) {
      this._currentWeapInfo.dispose();
    }
    this._currentWeapInfo = new WeaponInfo(_loc1_);
    this.currentBomb = this._currentWeapInfo.commonBall;
  }

  setDeputyWeaponInfo(): void {
    var _loc1_: InventoryItemInfo = new InventoryItemInfo();
    _loc1_.TemplateID = this._info.DeputyWeaponID;
    ItemManager.fill(_loc1_);
    this._currentDeputyWeaponInfo = new DeputyWeaponInfo(_loc1_);
  }

  get currentDeputyWeaponInfo(): DeputyWeaponInfo {
    return this._currentDeputyWeaponInfo;
  }

  hasDeputyWeapon(): boolean {
    return this._info != null && this._info.DeputyWeaponID > 0;
  }

  __playerPropChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("WeaponID")) {
      this.setWeaponInfo();
    }
    else if (param1.changedProperties.get("DeputyWeaponID")) {
      this.setDeputyWeaponInfo();
    }
    if (param1.changedProperties.get("Grade") && StateManager.currentStateType != StateType.MISSION_ROOM) {
      this.isUpGrade = this._info.IsUpGrade;
      if (this.isSelf) {
        PlayerManager.Instance.Self.isUpGradeInGame = true;
      }
    }
  }

  get isReady(): boolean {
    return this._isReady;
  }

  set isReady(param1: boolean) {
    this._isReady = param1;
  }

  updateBlood(param1: number, param2: number, param3: number = 0): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super.updateBlood(param1, param2, param3);
    if (this._movie == null) {
      return;
    }
    if (this.blood <= this.maxBlood * 0.3) {
      this._movie.State = Player.LACK_HP;
    }
    else {
      this._movie.State = Player.FULL_HP;
    }
    this._movie.isLackHp = param2 != 0 && param3 >= this.maxBlood * 0.1;
  }

  get turnTime(): number {
    return this._turnTime;
  }

  set turnTime(param1: number) {
    param1 |= 0;
    this._turnTime = param1;
  }

  get reverse(): number {
    return this._reverse;
  }

  set reverse(param1: number) {
    param1 |= 0;
    this._reverse = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.REVERSE_CHANGED, 0, 0, this._reverse));
  }

  get isAutoGuide(): boolean {
    if (this._isAutoGuide == true) {
      this._isAutoGuide = false;
      return true;
    }
    return this._isAutoGuide;
  }

  set isAutoGuide(param1: boolean) {
    if (this._isAutoGuide == param1) {
      return;
    }
    this._isAutoGuide = param1;
  }

  get petLiving(): PetLiving {
    return this._petLiving;
  }

  set petLiving(param1: PetLiving) {
    this._petLiving = param1;
  }

  get currentPet(): Pet {
    return this._pet;
  }

  set currentPet(param1: Pet) {
    this._pet = param1;
  }

  get currentSnapPet(): Pet {
    return this._snapPet;
  }

  set currentSnapPet(param1: Pet) {
    this._snapPet = param1;
  }

  onUsePetSkill(param1: LivingEvent): void {
    this.dispatchEvent(new LivingEvent(param1.type, param1.value, 0, param1.paras[0]));
  }

  petBeat(param1: string, param2: Point, param3: any[]): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.PET_BEAT, 0, 0, param1, param2, param3));
  }

  usePetSkill(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PetSkillTemplateInfo = PetSkillManager.getSkillByID(param1);
    if (_loc3_ && param2) {
      this.currentPet.MP -= _loc3_.CostMP;
      this.currentPet.useSkill(param1, param2);
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.USE_PET_SKILL, param1, 0, param2));
  }

}
$class(Player, "game.model.Player", {
  fields(this: Player) {
    this._currentMap ??= null;
    this._maxForce = 2000;
    this._info ??= null;
    this._movie ??= null;
    this._expObj ??= null;
    this.isUpGrade ??= false;
    this._isWin ??= false;
    this.CurrentLevel ??= 0;
    this.CurrentGP ??= 0;
    this.TotalKill ??= 0;
    this.TotalHurt ??= 0;
    this.TotalHitTargetCount ??= 0;
    this.TotalShootCount ??= 0;
    this.GetCardCount ??= 0;
    this._bossCardCount ??= 0;
    this.GainOffer ??= 0;
    this.GainGP ??= 0;
    this.VipGP ??= 0;
    this.MarryGP ??= 0;
    this.AcademyGP ??= 0;
    this.zoneName ??= null;
    this._powerRatio = 100;
    this._skill = -1;
    this._isSpecialSkill ??= false;
    this._dander ??= 0;
    this._currentWeapInfo ??= null;
    this._currentBomb ??= 0;
    this.webSpeedInfo ??= null;
    this._currentDeputyWeaponInfo ??= null;
    this._isReady ??= false;
    this._turnTime = 0;
    this._reverse = 1;
    this._isAutoGuide = false;
    this._petLiving ??= null;
    this.hasLevelAgain = false;
    this.hasGardGet = false;
    this._pet ??= null;
    this._snapPet ??= null;
  },
  describe: "v:_expObj:Object;v:isUpGrade:Boolean;v:CurrentLevel:int;v:CurrentGP:int;v:TotalKill:int;v:TotalHurt:int;v:TotalHitTargetCount:int;v:TotalShootCount:int;v:GetCardCount:int;v:GainOffer:int;v:GainGP:int;v:VipGP:int;v:MarryGP:int;v:AcademyGP:int;v:zoneName:String;v:webSpeedInfo:room.model::WebSpeedInfo;v:hasLevelAgain:Boolean;v:hasGardGet:Boolean;a:BossCardCount:int:readwrite;a:currentMap:game.view.map::MapView:readwrite;a:playerInfo:ddt.data.player::PlayerInfo:readonly;a:isSelf:Boolean:readonly;a:movie:ddt.view.character::GameCharacter:readwrite;a:isWin:Boolean:readwrite;a:expObj:Object:readwrite;a:maxForce:int:readwrite;a:powerRatio:Number:readwrite;a:skill:int:readwrite;a:isSpecialSkill:Boolean:readwrite;a:dander:int:readwrite;a:currentWeapInfo:room.model::WeaponInfo:readonly;a:currentBomb:int:readwrite;a:currentDeputyWeaponInfo:room.model::DeputyWeaponInfo:readonly;a:isReady:Boolean:readwrite;a:turnTime:int:readwrite;a:reverse:int:readwrite;a:isAutoGuide:Boolean:readwrite;a:petLiving:game.model::PetLiving:readwrite;a:currentPet:game.model::Pet:readwrite;a:currentSnapPet:game.model::Pet:readwrite",
});
