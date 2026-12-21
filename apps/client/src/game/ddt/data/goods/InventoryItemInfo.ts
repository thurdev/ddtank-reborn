// Gerado de `ddt/data/goods/InventoryItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $keys, $m, $statics, int, uint } from "@ddt/flash/as3";
import { ItemTemplateInfo } from "./ItemTemplateInfo";
import { Timer } from "@ddt/flash/utils/Timer";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { PlayerManager } from "../../manager/PlayerManager";
import { StateType } from "../../states/StateType";
import { GoodsEvent } from "../../events/GoodsEvent";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { EquipType } from "../EquipType";
import type { GemstListInfo } from "../../../gemstone/info/GemstListInfo";
import type { WishChangeInfo } from "../../../store/forge/wishBead/WishChangeInfo";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_TimeManager from "../../manager/TimeManager";
let TimeManager!: typeof $lazy_TimeManager.TimeManager; type TimeManager = $lazy_TimeManager.TimeManager;
$late(() => { TimeManager = $cls("ddt.manager.TimeManager"); });
import type * as $lazy_SocketManager from "../../manager/SocketManager";
let SocketManager!: typeof $lazy_SocketManager.SocketManager; type SocketManager = $lazy_SocketManager.SocketManager;
$late(() => { SocketManager = $cls("ddt.manager.SocketManager"); });
import type * as $lazy_StateManager from "../../manager/StateManager";
let StateManager!: typeof $lazy_StateManager.StateManager; type StateManager = $lazy_StateManager.StateManager;
$late(() => { StateManager = $cls("ddt.manager.StateManager"); });
import type * as $lazy_WishBeadManager from "../../../store/forge/wishBead/WishBeadManager";
let WishBeadManager!: typeof $lazy_WishBeadManager.WishBeadManager; type WishBeadManager = $lazy_WishBeadManager.WishBeadManager;
$late(() => { WishBeadManager = $cls("store.forge.wishBead.WishBeadManager"); });

export class InventoryItemInfo extends ItemTemplateInfo {
  declare _curExp: number;
  declare _checkTimeOutTimer: Timer;
  declare _checkColorValidTimer: Timer;
  declare ItemID: number;
  declare UserID: number;
  declare IsBinds: boolean;
  declare IsVisleBound: boolean;
  declare isDeleted: boolean;
  declare BagType: number;
  declare type: number;
  declare isInvalid: boolean;
  declare lock: boolean;
  declare isMoveSpace: boolean;
  declare Color: string;
  declare Skin: string;
  declare _isUsed: boolean;
  declare BeginDate: string;
  declare _ValidDate: number;
  declare _DiscolorValidDate: string;
  declare atLeastOnHour: boolean;
  declare _count: number;
  declare _StrengthenLevel: number;
  declare _isGold: boolean;
  declare Damage: number;
  declare Guard: number;
  declare Boold: number;
  declare Bless: number;
  declare _goldValidDate: number;
  declare _goldBeginTime: string;
  declare IsJudge: boolean;
  declare Place: number;
  declare AttackCompose: number;
  declare DefendCompose: number;
  declare LuckCompose: number;
  declare AgilityCompose: number;
  declare lockType: number;
  declare Hole1: number;
  declare Hole2: number;
  declare Hole3: number;
  declare Hole4: number;
  declare Hole5: number;
  declare Hole6: number;
  declare Hole5Level: number;
  declare Hole5Exp: number;
  declare Hole6Level: number;
  declare Hole6Exp: number;
  declare _StrengthenExp: number;
  declare gemstoneList: GemstListInfo[];
  declare latentEnergyCurStr: string;
  declare latentEnergyNewStr: string;
  declare latentEnergyEndTime: Date;
  declare isShowBind: boolean;
  declare cellLocked: boolean;
  declare fromBag: boolean;

  static _isTimerStarted: boolean = false;
  declare static _temp_Instances: any[];

  constructor() {
    super();
    if (!InventoryItemInfo._isTimerStarted) {
      InventoryItemInfo._temp_Instances.push(this);
    }
  }

  static startTimer(): void {
    var _loc1_: InventoryItemInfo = null;
    if (!InventoryItemInfo._isTimerStarted) {
      InventoryItemInfo._isTimerStarted = true;
      for (_loc1_ of $each(InventoryItemInfo._temp_Instances)) {
        _loc1_.updateRemainDate();
      }
      InventoryItemInfo._temp_Instances = null;
    }
  }

  get IsUsed(): boolean {
    return this._isUsed;
  }

  set IsUsed(param1: boolean) {
    if (this._isUsed == param1) {
      return;
    }
    this._isUsed = param1;
    if (this._isUsed && InventoryItemInfo._isTimerStarted) {
      this.updateRemainDate();
    }
  }

  set ValidDate(param1: number) {
    param1 = +param1;
    this._ValidDate = param1;
  }

  get ValidDate(): number {
    return this._ValidDate;
  }

  getRemainDate(): number {
    var bg: Date = null;
    var diff: number = NaN;
    if (this.ValidDate == 0) {
      return Number(int.MAX_VALUE);
    }
    if (!this._isUsed) {
      return this.ValidDate;
    }
    bg = DateUtils.getDateByStr(this.BeginDate);
    diff = TimeManager.Instance.TotalDaysToNow(bg);
    diff = diff < 0 ? Number(0) : Number(diff);
    return this.ValidDate - diff;
  }

  getColorValidDate(): number {
    var _loc1_: Date = null;
    var _loc2_: number = NaN;
    if (!this._isUsed) {
      return Number(int.MAX_VALUE);
    }
    _loc1_ = DateUtils.getDateByStr(this.DiscolorValidDate);
    return Number(TimeManager.Instance.TotalDaysToNow(_loc1_) * -1);
  }

  set DiscolorValidDate(param1: string) {
    var _loc2_: Date = null;
    var _loc3_: number = NaN;
    this._DiscolorValidDate = param1;
    if (this.RefineryLevel >= 3 && this._isUsed) {
      _loc2_ = DateUtils.getDateByStr(this.DiscolorValidDate);
      _loc3_ = _loc2_.time - TimeManager.Instance.Now().time;
      if (_loc3_ <= 0) {
        SocketManager.Instance.out.sendChangeColorShellTimeOver(this.BagType, this.Place);
      }
      else {
        this.updateDiscolorValidDate();
      }
    }
  }

  get DiscolorValidDate(): string {
    return this._DiscolorValidDate;
  }

  updateDiscolorValidDate(): void {
    var _loc1_: Date = DateUtils.getDateByStr(this.DiscolorValidDate);
    var _loc2_: number = _loc1_.time - TimeManager.Instance.Now().time;
    if (this._checkColorValidTimer != null) {
      this._checkColorValidTimer.stop();
      this._checkColorValidTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerColorComplete"));
      this._checkColorValidTimer = null;
    }
    this._checkColorValidTimer = new Timer(_loc2_, 1);
    this._checkColorValidTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerColorComplete"));
    this._checkColorValidTimer.start();
  }

  updateRemainDate(): void {
    var _loc1_: Date = null;
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    var _loc4_: number = 0;
    var _loc5_: any = undefined;
    if (this.ValidDate != 0 && this._isUsed) {
      _loc1_ = DateUtils.getDateByStr(this.BeginDate);
      _loc2_ = TimeManager.Instance.TotalDaysToNow(_loc1_);
      _loc3_ = this.ValidDate - _loc2_;
      if (_loc3_ > 0) {
        if (this._checkTimeOutTimer != null) {
          this._checkTimeOutTimer.stop();
          this._checkTimeOutTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
          this._checkTimeOutTimer = null;
        }
        this.atLeastOnHour = _loc3_ * 24 > 1;
        _loc4_ = !!this.atLeastOnHour ? uint(uint(_loc3_ * TimeManager.DAY_TICKS - 1 * 60 * 60 * 1000)) : uint(uint(_loc3_ * TimeManager.DAY_TICKS));
        this._checkTimeOutTimer = new Timer(_loc4_, 1);
        this._checkTimeOutTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
        this._checkTimeOutTimer.start();
      }
      else {
        if (this.CategoryID == 50 || this.CategoryID == 51 || this.CategoryID == 52) {
          if (PlayerManager.Instance.Self.pets.length > 0) {
            for (_loc5_ of $keys(PlayerManager.Instance.Self.pets)) {
              SocketManager.Instance.out.delPetEquip(PlayerManager.Instance.Self.pets.get(_loc5_).Place, this.Place);
            }
          }
          return;
        }
        if (this.BagType > 51) {
          SocketManager.Instance.out.sendErrorMsg("BagType updateRemainDate: " + this.BagType);
        }
        SocketManager.Instance.out.sendItemOverDue(this.BagType, this.Place);
      }
    }
  }

  __timerComplete(param1: TimerEvent): void {
    this._checkTimeOutTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._checkTimeOutTimer.stop();
    if (!this.IsBinds) {
      return;
    }
    if (this.atLeastOnHour) {
      this._checkTimeOutTimer.delay = 10000 + 1 * 60 * 60 * 1000;
    }
    else {
      this._checkTimeOutTimer.delay = 10000;
    }
    this._checkTimeOutTimer.reset();
    this._checkTimeOutTimer.addEventListener(TimerEvent.TIMER, $m(this, "__sendGoodsTimeOut"));
    this._checkTimeOutTimer.start();
  }

  _timerColorComplete(param1: TimerEvent): void {
    this._checkColorValidTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerColorComplete"));
    this._checkColorValidTimer.stop();
    SocketManager.Instance.out.sendChangeColorShellTimeOver(this.BagType, this.Place);
  }

  __sendGoodsTimeOut(param1: TimerEvent): void {
    var _loc2_: any = undefined;
    if (StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW) {
      if (this.CategoryID == 50 || this.CategoryID == 51 || this.CategoryID == 52) {
        if (PlayerManager.Instance.Self.pets.length > 0) {
          for (_loc2_ of $keys(PlayerManager.Instance.Self.pets)) {
            SocketManager.Instance.out.delPetEquip(PlayerManager.Instance.Self.pets.get(_loc2_).Place, this.Place);
          }
        }
        return;
      }
      if (this.BagType > 51) {
        SocketManager.Instance.out.sendErrorMsg("BagType __sendGoodsTimeOut:" + this.BagType);
      }
      SocketManager.Instance.out.sendItemOverDue(this.BagType, this.Place);
      this._checkTimeOutTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__sendGoodsTimeOut"));
      this._checkTimeOutTimer.stop();
    }
  }

  get Count(): number {
    return this._count;
  }

  set Count(param1: number) {
    param1 |= 0;
    if (this._count == param1) {
      return;
    }
    this._count = param1;
    this.dispatchEvent(new GoodsEvent(GoodsEvent.PROPERTY_CHANGE, "Count", this._count));
  }

  clone(): InventoryItemInfo {
    var _loc1_: ByteArray = new ByteArray();
    _loc1_.writeObject(this);
    return _loc1_.readObject();
  }

  set StrengthenLevel(param1: number) {
    param1 |= 0;
    this._StrengthenLevel = param1;
  }

  get StrengthenLevel(): number {
    return this._StrengthenLevel;
  }

  get isGold(): boolean {
    return this._isGold;
  }

  set isGold(param1: boolean) {
    var _loc2_: WishChangeInfo = null;
    this._isGold = param1;
    if (this._isGold) {
      _loc2_ = WishBeadManager.instance.getWishInfoByTemplateID(this.TemplateID, this.CategoryID);
      if (!_loc2_) {
        return;
      }
      this.StrengthenLevel = _loc2_.Strengthen == 13 ? int(int(_loc2_.Strengthen)) : int(int(this.StrengthenLevel));
      this.Attack = _loc2_.Attack > 0 ? int(int(_loc2_.Attack)) : int(int(this.Attack));
      this.Defence = _loc2_.Defence > 0 ? int(int(_loc2_.Defence)) : int(int(this.Defence));
      this.Agility = _loc2_.Agility > 0 ? int(int(_loc2_.Agility)) : int(int(this.Agility));
      this.Luck = _loc2_.Luck > 0 ? int(int(_loc2_.Luck)) : int(int(this.Luck));
      this.Damage = _loc2_.Damage >= 0 ? int(int(_loc2_.Damage)) : int(int(this.Damage));
      this.Guard = _loc2_.Guard >= 0 ? int(int(_loc2_.Guard)) : int(int(this.Guard));
      this.Boold = _loc2_.Boold >= 0 ? int(int(_loc2_.Boold)) : int(int(this.Boold));
      this.Bless = _loc2_.BlessID;
      this.Pic = _loc2_.Pic != "" ? _loc2_.Pic : this.Pic;
    }
  }

  get goldValidDate(): number {
    return this._goldValidDate;
  }

  set goldValidDate(param1: number) {
    param1 |= 0;
    this._goldValidDate = param1;
  }

  get goldBeginTime(): string {
    return this._goldBeginTime;
  }

  set goldBeginTime(param1: string) {
    this._goldBeginTime = param1;
  }

  getGoldRemainDate(): number {
    var _loc1_: Date = DateUtils.getDateByStr(this._goldBeginTime);
    var _loc2_: number = TimeManager.Instance.TotalDaysToNow(_loc1_);
    _loc2_ = _loc2_ < 0 ? Number(Number(0)) : Number(Number(_loc2_));
    return this.goldValidDate - _loc2_;
  }

  set StrengthenExp(param1: number) {
    param1 |= 0;
    this._StrengthenExp = param1;
  }

  get StrengthenExp(): number {
    return this._StrengthenExp;
  }

  get isHasLatentEnergy(): boolean {
    if (!this.latentEnergyEndTime || this.latentEnergyEndTime.getTime() <= TimeManager.Instance.Now().getTime()) {
      return false;
    }
    var _loc1_: any[] = this.latentEnergyCurList;
    if (_loc1_[0] == "0" || _loc1_[1] == "0" || _loc1_[2] == "0" || _loc1_[3] == "0") {
      return false;
    }
    return true;
  }

  get latentEnergyCurList(): any[] {
    if (!this.isCanLatentEnergy) {
      this.latentEnergyCurStr = "0,0,0,0";
    }
    if (this.latentEnergyCurStr == "") {
      this.latentEnergyCurStr = "0,0,0,0";
    }
    return this.latentEnergyCurStr.split(",");
  }

  get latentEnergyNewList(): any[] {
    if (this.latentEnergyNewStr == "") {
      this.latentEnergyNewStr = "0,0,0,0";
    }
    if (!this.isHasLatentEnergy) {
      this.latentEnergyNewStr = "0,0,0,0";
    }
    return this.latentEnergyNewStr.split(",");
  }

  get isHasLatenetEnergyNew(): boolean {
    var _loc1_: any[] = this.latentEnergyNewList;
    if (_loc1_[0] == "0" || _loc1_[1] == "0" || _loc1_[2] == "0" || _loc1_[3] == "0") {
      return false;
    }
    return true;
  }

  get isCanLatentEnergy(): boolean {
    if (this.CategoryID == EquipType.HAIR || this.CategoryID == EquipType.SUITS || this.CategoryID == EquipType.GLASS || this.CategoryID == EquipType.EFF || this.CategoryID == EquipType.FACE || this.CategoryID == EquipType.WING) {
      return true;
    }
    return true;
  }

  get hasComposeAttribte(): boolean {
    return this.AttackCompose > 0 || this.DefendCompose > 0 || this.LuckCompose > 0 || this.AgilityCompose > 0;
  }

  get curExp(): number {
    return this._curExp;
  }

  set curExp(param1: number) {
    param1 |= 0;
    this._curExp = param1;
  }

}
$class(InventoryItemInfo, "ddt.data.goods.InventoryItemInfo", {
  fields(this: InventoryItemInfo) {
    this._curExp ??= 0;
    this._checkTimeOutTimer ??= null;
    this._checkColorValidTimer ??= null;
    this.ItemID ??= NaN;
    this.UserID ??= NaN;
    this.IsBinds ??= false;
    this.IsVisleBound = true;
    this.isDeleted ??= false;
    this.BagType ??= 0;
    this.type ??= 0;
    this.isInvalid ??= false;
    this.lock = false;
    this.isMoveSpace = true;
    this.Color ??= null;
    this.Skin ??= null;
    this._isUsed ??= false;
    this.BeginDate ??= null;
    this._ValidDate ??= NaN;
    this._DiscolorValidDate ??= null;
    this.atLeastOnHour ??= false;
    this._count = 1;
    this._StrengthenLevel ??= 0;
    this._isGold ??= false;
    this.Damage ??= 0;
    this.Guard ??= 0;
    this.Boold ??= 0;
    this.Bless ??= 0;
    this._goldValidDate ??= 0;
    this._goldBeginTime ??= null;
    this.IsJudge ??= false;
    this.Place ??= 0;
    this.AttackCompose ??= 0;
    this.DefendCompose ??= 0;
    this.LuckCompose ??= 0;
    this.AgilityCompose ??= 0;
    this.lockType ??= 0;
    this.Hole1 = -1;
    this.Hole2 = -1;
    this.Hole3 = -1;
    this.Hole4 = -1;
    this.Hole5 = -1;
    this.Hole6 = -1;
    this.Hole5Level ??= 0;
    this.Hole5Exp = 0;
    this.Hole6Level ??= 0;
    this.Hole6Exp = 0;
    this._StrengthenExp ??= 0;
    this.gemstoneList ??= null;
    this.latentEnergyCurStr = "0,0,0,0";
    this.latentEnergyNewStr = "0,0,0,0";
    this.latentEnergyEndTime ??= null;
    this.isShowBind = true;
    this.cellLocked ??= false;
    this.fromBag = false;
  },
  describe: "v:ItemID:Number;v:UserID:Number;v:IsBinds:Boolean;v:IsVisleBound:Boolean;v:isDeleted:Boolean;v:BagType:int;v:type:int;v:isInvalid:Boolean;v:lock:Boolean;v:isMoveSpace:Boolean;v:Color:String;v:Skin:String;v:BeginDate:String;v:_StrengthenLevel:int;v:Damage:int;v:Guard:int;v:Boold:int;v:Bless:int;v:IsJudge:Boolean;v:Place:int;v:AttackCompose:int;v:DefendCompose:int;v:LuckCompose:int;v:AgilityCompose:int;v:lockType:int;v:Hole1:int;v:Hole2:int;v:Hole3:int;v:Hole4:int;v:Hole5:int;v:Hole6:int;v:Hole5Level:int;v:Hole5Exp:int;v:Hole6Level:int;v:Hole6Exp:int;v:_StrengthenExp:int;v:gemstoneList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:latentEnergyCurStr:String;v:latentEnergyNewStr:String;v:latentEnergyEndTime:Date;v:isShowBind:Boolean;v:cellLocked:Boolean;v:fromBag:Boolean;a:IsUsed:Boolean:readwrite;a:ValidDate:Number:readwrite;a:DiscolorValidDate:String:readwrite;a:Count:int:readwrite;a:StrengthenLevel:int:readwrite;a:isGold:Boolean:readwrite;a:goldValidDate:int:readwrite;a:goldBeginTime:String:readwrite;a:StrengthenExp:int:readwrite;a:isHasLatentEnergy:Boolean:readonly;a:latentEnergyCurList:Array:readonly;a:latentEnergyNewList:Array:readonly;a:isHasLatenetEnergyNew:Boolean:readonly;a:isCanLatentEnergy:Boolean:readonly;a:hasComposeAttribte:Boolean:readonly;a:curExp:int:readwrite",
});
$statics(InventoryItemInfo, ["_temp_Instances"], () => {
  InventoryItemInfo._temp_Instances = new Array();
});
