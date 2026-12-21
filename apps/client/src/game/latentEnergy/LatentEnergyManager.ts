// Gerado de `latentEnergy/LatentEnergyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { BagInfo } from "../ddt/data/BagInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { DictionaryData } from "../road7th/data/DictionaryData";

export class LatentEnergyManager extends EventDispatcher {
  declare _cacheDataList: any[];
  declare _timer: Timer;

  static readonly EQUIP_MOVE: string = "latentEnergy_equip_move";
  static readonly EQUIP_MOVE2: string = "latentEnergy_equip_move2";
  static readonly ITEM_MOVE: string = "latentEnergy_item_move";
  static readonly ITEM_MOVE2: string = "latentEnergy_item_move2";
  static readonly EQUIP_CHANGE: string = "latentEnergy_equip_change";
  static _instance: LatentEnergyManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): LatentEnergyManager {
    if (LatentEnergyManager._instance == null) {
      LatentEnergyManager._instance = new LatentEnergyManager();
    }
    return LatentEnergyManager._instance;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LATENT_ENERGY, $m(this, "equipChangeHandler"));
    this._cacheDataList = [];
    this._timer = new Timer(200, 25);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "timerHandler"), false, 0, true);
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "timerCompleteHandler"), false, 0, true);
  }

  equipChangeHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: any = {};
    _loc3_.place = _loc2_.readInt();
    _loc3_.curStr = _loc2_.readUTF();
    _loc3_.newStr = _loc2_.readUTF();
    _loc3_.endTime = _loc2_.readDate();
    var _loc4_: InventoryItemInfo = $as(PlayerManager.Instance.Self.Bag.items.get(_loc3_.place), InventoryItemInfo);
    if (_loc4_) {
      this.doChange(_loc4_, _loc3_);
    }
    else {
      this._cacheDataList.push(_loc3_);
      this._timer.reset();
      this._timer.start();
    }
  }

  doChange(param1: InventoryItemInfo, param2: any): void {
    param1.latentEnergyCurStr = param2.curStr;
    param1.latentEnergyNewStr = param2.newStr;
    param1.latentEnergyEndTime = param2.endTime;
    param1.IsBinds = true;
    this.dispatchEvent(new Event(LatentEnergyManager.EQUIP_CHANGE));
  }

  timerHandler(param1: TimerEvent): void {
    var _loc3_: number = 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: number = this._cacheDataList.length;
    if (_loc2_ > 0) {
      _loc3_ = _loc2_ - 1;
      while (_loc3_ >= 0) {
        _loc4_ = $as(PlayerManager.Instance.Self.Bag.items.get(this._cacheDataList[_loc3_].place), InventoryItemInfo);
        if (_loc4_) {
          this.doChange(_loc4_, this._cacheDataList[_loc3_]);
          this._cacheDataList.splice(_loc3_, 1);
        }
        _loc3_--;
      }
    }
    else {
      this._timer.stop();
    }
  }

  timerCompleteHandler(param1: TimerEvent): void {
    this._cacheDataList = [];
  }

  getCanLatentEnergyData(): BagInfo {
    var _loc3_: InventoryItemInfo = null;
    var _loc1_: DictionaryData = PlayerManager.Instance.Self.Bag.items;
    var _loc2_: BagInfo = new BagInfo(BagInfo.EQUIPBAG, 21);
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.isCanLatentEnergy) {
        if (_loc3_.getRemainDate() > 0) {
          _loc2_.addItem(_loc3_);
        }
      }
    }
    return _loc2_;
  }

  getLatentEnergyItemData(): BagInfo {
    var _loc3_: InventoryItemInfo = null;
    var _loc1_: DictionaryData = PlayerManager.Instance.Self.PropBag.items;
    var _loc2_: BagInfo = new BagInfo(BagInfo.PROPBAG, 21);
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.CategoryID == 11 && int(_loc3_.Property1) == 101) {
        _loc2_.addItem(_loc3_);
      }
    }
    return _loc2_;
  }

}
$class(LatentEnergyManager, "latentEnergy.LatentEnergyManager", {
  fields(this: LatentEnergyManager) {
    this._cacheDataList ??= null;
    this._timer ??= null;
  },
});
