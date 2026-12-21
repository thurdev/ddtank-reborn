// Gerado de `store/equipGhost/EquipGhostManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GhostModel } from "./data/GhostModel";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PkgEvent } from "../../ddt/events/PkgEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { CEvent } from "../../ddt/events/CEvent";
import { EquipGhostData } from "./data/EquipGhostData";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GhostPropertyData } from "./data/GhostPropertyData";
import { StaticFormula } from "../../ddt/utils/StaticFormula";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { getTimer } from "@ddt/flash/utils/functions";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { GhostDataAnalyzer } from "./data/GhostDataAnalyzer";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { GhostData } from "./data/GhostData";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class EquipGhostManager extends EventDispatcher {
  declare _model: GhostModel;
  declare _equip: InventoryItemInfo;
  declare _luckyMaterial: InventoryItemInfo;
  declare _stoneMaterial: InventoryItemInfo;
  declare _protectedID: number;
  declare _lastTime: number;

  static readonly _TIME: number = 1;
  static readonly _WAIT_TIME: number = 1000;
  static _instance: EquipGhostManager = null;

  constructor(param1: SingleTon) {
    super();
    $init(this);
    if (!param1) {
      throw new Error("this is a single instance");
    }
    this.init();
  }

  static getInstance(): EquipGhostManager {
    EquipGhostManager._instance = EquipGhostManager._instance || new EquipGhostManager(new SingleTon());
    return EquipGhostManager._instance;
  }

  init(): void {
    this.initData();
    this.initEvent();
  }

  initData(): void {
    this._model = new GhostModel();
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(PkgEvent.format(391), $m(this, "__equipGhost"));
    SocketManager.Instance.addEventListener(PkgEvent.format(392), $m(this, "__syncEquipGhost"));
  }

  analyzerCompleteHandler(param1: GhostDataAnalyzer): void {
    this._model.initModel(param1.data);
  }

  get model(): GhostModel {
    return this._model;
  }

  chooseEquip(param1: InventoryItemInfo): void {
    this._equip = param1;
    if (this._equip != null) {
      this.calulateRatio();
    }
  }

  clearEquip(): void {
    this._equip = null;
  }

  isGhostEquip(param1: number): boolean {
    param1 = +param1;
    if (this._equip != null && this._equip.ItemID == param1) {
      return true;
    }
    return false;
  }

  isEquipGhosting(): boolean {
    return this._equip != null;
  }

  getGhostEquipPlace(): number {
    var _loc1_: any = null;
    if (this._equip != null) {
      _loc1_ = this.model.getGhostData(this._equip.CategoryID, 1);
      if (_loc1_ == null) {
        return -1;
      }
      return int(_loc1_.place);
    }
    return -1;
  }

  chooseLuckyMaterial(param1: InventoryItemInfo): void {
    this._luckyMaterial = param1;
    this.calulateRatio();
  }

  chooseStoneMaterial(param1: InventoryItemInfo): void {
    this._stoneMaterial = param1;
    this.calulateRatio();
  }

  calulateRatio(): void {
    var _loc1_: any = null;
    var _loc2_: number = NaN;
    var _loc3_: any = 0;
    var _loc4_: number = 0;
    if (this._stoneMaterial && this._equip) {
      _loc4_ = (_loc1_ = PlayerManager.Instance.Self.getGhostDataByCategoryID(this._equip.CategoryID)) == null ? int(0) : int(_loc1_.level);
      _loc2_ = this._luckyMaterial == null ? Number(1) : Number(Number(1 + parseFloat(this._luckyMaterial.Property2) / 100));
      _loc3_ = Number(5 * Math.pow(2, Math.pow(2, this._stoneMaterial.Level - 1) + 2 - _loc4_) * _loc2_);
    }
    _loc3_ = Number(Math.min(100, _loc3_));
    this.dispatchEvent(new CEvent("equip_ghost_ratio", uint(_loc3_)));
  }

  checkEquipGhost(): boolean {
    if (this._equip == null) {
      return false;
    }
    var _loc1_: EquipGhostData = PlayerManager.Instance.Self.getGhostDataByCategoryID(this._equip.CategoryID);
    if (!_loc1_) {
      return this._stoneMaterial != null;
    }
    if (_loc1_.level < this._model.topLvDic.get(this._equip.CategoryID)) {
      return true;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("equipGhost.upLevel"));
    return false;
  }

  getPorpertyData(param1: InventoryItemInfo, param2: PlayerInfo = null): GhostPropertyData {
    var _loc3_: any = 0;
    var _loc4_: any = 0;
    var _loc5_: any = NaN;
    var _loc6_: any = null;
    var _loc7_: any = 0;
    var _loc8_: any = 0;
    var _loc9_: any = 0;
    var _loc10_: any = 0;
    var _loc11_: any = null;
    if (param1 == null) {
      return null;
    }
    param2 = param2 || PlayerManager.Instance.Self;
    var _loc12_: EquipGhostData = param2.getGhostDataByCategoryID(param1.CategoryID);
    var _loc13_: any = 0;
    if (param1.StrengthenLevel > 0) {
      _loc3_ = uint(!!param1.isGold ? param1.StrengthenLevel + 1 : param1.StrengthenLevel);
      _loc13_ = Number(StaticFormula.getHertAddition(int(param1.Property7), _loc3_));
    }
    var _loc14_: number = uint(parseInt(param1.Property7) + _loc13_);
    var _loc15_: number = 0;
    if (_loc12_) {
      _loc4_ = uint(param1.Property7);
      _loc5_ = 0;
      if (param1.CategoryID == 7) {
        _loc5_ = Number(_loc4_ / 200 * Math.pow(_loc12_.level, 1.2) / 100);
      }
      else if (param1.CategoryID == 1 || param1.CategoryID == 5) {
        _loc5_ = Number(_loc4_ / 60 * Math.pow(_loc12_.level, 1.2) / 100);
      }
      _loc15_ = uint(_loc5_ * _loc14_);
      _loc6_ = this.model.getGhostData(_loc12_.categoryID, _loc12_.level);
      _loc7_ = uint(0);
      _loc8_ = uint(0);
      _loc9_ = uint(0);
      _loc10_ = uint(0);
      if (_loc6_) {
        _loc11_ = ItemManager.Instance.getTemplateById(param1.TemplateID);
        _loc7_ = uint(_loc11_.Attack * _loc6_.attackAdd / 1000);
        _loc8_ = uint(_loc11_.Luck * _loc6_.luckAdd / 1000);
        _loc9_ = uint(_loc11_.Defence * _loc6_.defendAdd / 1000);
        _loc10_ = uint(_loc11_.Agility * _loc6_.agilityAdd / 1000);
      }
      return new GhostPropertyData(_loc15_, _loc7_, _loc8_, _loc9_, _loc10_);
    }
    return null;
  }

  getPropertyDataByLv(param1: InventoryItemInfo, param2: number): GhostPropertyData {
    param2 |= 0;
    var _loc3_: any = 0;
    var _loc4_: any = null;
    if (param1 == null || param2 < 0) {
      return null;
    }
    if (param2 == 0) {
      return new GhostPropertyData(0, 0, 0, 0, 0);
    }
    var _loc5_: any = 0;
    if (param1.StrengthenLevel > 0) {
      _loc3_ = uint(!!param1.isGold ? param1.StrengthenLevel + 1 : param1.StrengthenLevel);
      _loc5_ = Number(StaticFormula.getHertAddition(int(param1.Property7), _loc3_));
    }
    var _loc6_: number = uint(parseInt(param1.Property7) + _loc5_);
    var _loc7_: number = 0;
    var _loc8_: number = uint(parseInt(param1.Property7));
    var _loc9_: any = 0;
    if (param1.CategoryID == 7) {
      _loc9_ = Number(_loc8_ / 200 * Math.pow(param2, 1.2) / 100);
    }
    else if (param1.CategoryID == 1 || param1.CategoryID == 5) {
      _loc9_ = Number(_loc8_ / 60 * Math.pow(param2, 1.2) / 100);
    }
    _loc7_ = uint(_loc9_ * _loc6_);
    var _loc10_: GhostData = this.model.getGhostData(param1.CategoryID, param2);
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: number = 0;
    if (_loc10_) {
      _loc4_ = ItemManager.Instance.getTemplateById(param1.TemplateID);
      _loc11_ = uint(_loc4_.Attack * _loc10_.attackAdd / 1000);
      _loc12_ = uint(_loc4_.Luck * _loc10_.luckAdd / 1000);
      _loc13_ = uint(_loc4_.Defence * _loc10_.defendAdd / 1000);
      _loc14_ = uint(_loc4_.Agility * _loc10_.agilityAdd / 1000);
    }
    return new GhostPropertyData(_loc7_, _loc11_, _loc12_, _loc13_, _loc14_);
  }

  requestEquipGhost(): void {
    if (getTimer() - this._lastTime < 1000) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.storeIIStrength.startStrengthClickTimerMsg"));
    }
    else if (this.checkEquipGhost()) {
      SocketManager.Instance.out.sendEquipGhost();
      this._lastTime = getTimer();
    }
  }

  __equipGhost(param1: PkgEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    this.dispatchEvent(new CEvent("equip_ghost_result", _loc2_));
    if (this._equip != null) {
      this.calulateRatio();
    }
  }

  __syncEquipGhost(param1: PkgEvent): void {
    var _loc2_: number = 0;
    var _loc3_: PackageIn = param1.pkg;
    var _loc4_: number = _loc3_.readInt();
    var _loc5_: EquipGhostData = null;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    _loc2_ = 0;
    while (_loc2_ < _loc4_) {
      _loc6_ = _loc3_.readInt();
      _loc7_ = _loc3_.readInt();
      (_loc5_ = new EquipGhostData(_loc6_, _loc7_)).level = uint(_loc3_.readInt());
      _loc5_.totalGhost = uint(_loc3_.readInt());
      PlayerManager.Instance.Self.addGhostData(_loc5_);
      _loc2_++;
    }
  }

}
$class(EquipGhostManager, "store.equipGhost.EquipGhostManager", {
  fields(this: EquipGhostManager) {
    this._model ??= null;
    this._equip ??= null;
    this._luckyMaterial ??= null;
    this._stoneMaterial ??= null;
    this._protectedID ??= 0;
    this._lastTime = 0;
  },
  describe: "a:model:store.equipGhost.data::GhostModel:readonly",
});

class SingleTon {
  constructor() {
    $init(this);
  }

}
$class(SingleTon, "store.equipGhost.SingleTon");
