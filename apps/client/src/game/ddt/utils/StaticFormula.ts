// Gerado de `ddt/utils/StaticFormula.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { StateManager } from "../manager/StateManager";
import { StateType } from "../states/StateType";
import { PlayerManager } from "../manager/PlayerManager";
import { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import { TotemManager } from "../../totem/TotemManager";
import { ItemManager } from "../manager/ItemManager";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { EquipGhostManager } from "../../store/equipGhost/EquipGhostManager";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { PlayerInfo } from "../data/player/PlayerInfo";
import type { GhostPropertyData } from "../../store/equipGhost/data/GhostPropertyData";

export class StaticFormula {
  constructor() {
    $init(this);
  }

  static getHertAddition(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 * Math.pow(1.1, param2) - param1;
    return Math.round(_loc3_);
  }

  static getDefenseAddition(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 * Math.pow(1.1, param2) - param1;
    return Math.round(_loc3_);
  }

  static getRecoverHPAddition(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 * Math.pow(1.1, param2) - param1;
    return Math.floor(_loc3_);
  }

  static getImmuneHertAddition(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0.95 * param1 / (param1 + 500);
    _loc2_ *= 100;
    return Number(_loc2_.toFixed(1));
  }

  static isDeputyWeapon(param1: ItemTemplateInfo): boolean {
    if (param1.TemplateID >= 17000 && param1.TemplateID <= 17010) {
      return true;
    }
    return false;
  }

  static getActionValue(param1: PlayerInfo): number {
    var _loc2_: number = 0;
    return int((param1.Attack + param1.Agility + param1.Luck + param1.Defence + 1000) * (Math.pow(StaticFormula.getDamage(param1), 3) + Math.pow(StaticFormula.getRecovery(param1), 3) * 3.5) / 100000000 + StaticFormula.getMaxHp(param1) * 0.95 - 950);
  }

  static isShield(param1: PlayerInfo): boolean {
    return false;
  }

  static getDamage(param1: PlayerInfo): number {
    var _loc2_: number = 0;
    var _loc33_: any = null;
    if (param1.ZoneID != 0 && StateManager.currentStateType == StateType.FIGHTING && param1.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      return -1;
    }
    var _loc3_: InventoryItemInfo = $as(param1.Bag.items.get(6), InventoryItemInfo);
    if (_loc3_) {
      _loc2_ = int(StaticFormula.getHertAddition(int(_loc3_.Property7), _loc3_.StrengthenLevel + (!!_loc3_.isGold ? 1 : 0)) + int(_loc3_.Property7) + StaticFormula.getJewelDamage(_loc3_));
      _loc33_ = StaticFormula.getGhostPropertyData(_loc3_);
      if (_loc33_) {
        _loc2_ = int(_loc2_ + _loc33_.mainProperty);
      }
    }
    if (param1.Bag.items.get(0)) {
      _loc2_ += StaticFormula.getJewelDamage(param1.Bag.items.get(0));
    }
    if (param1.Bag.items.get(4)) {
      _loc2_ += StaticFormula.getJewelDamage(param1.Bag.items.get(4));
    }
    _loc2_ += TotemManager.instance.getAddInfo(TotemManager.instance.getTotemPointLevel(param1.totemId)).Damage;
    return _loc2_;
  }

  static getRecovery(param1: PlayerInfo): number {
    var _loc2_: number = 0;
    var _loc33_: any = null;
    if (param1.ZoneID != 0 && StateManager.currentStateType == StateType.FIGHTING && param1.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      return -1;
    }
    var _loc3_: InventoryItemInfo = $as(param1.Bag.items.get(0), InventoryItemInfo);
    if (_loc3_) {
      _loc2_ = int(StaticFormula.getDefenseAddition(int(_loc3_.Property7), _loc3_.StrengthenLevel + (!!_loc3_.isGold ? 1 : 0)) + int(_loc3_.Property7) + StaticFormula.getJewelRecovery(_loc3_));
      _loc33_ = StaticFormula.getGhostPropertyData(_loc3_);
      if (_loc33_) {
        _loc2_ = int(_loc2_ + _loc33_.mainProperty);
      }
    }
    _loc3_ = $as(param1.Bag.items.get(4), InventoryItemInfo);
    if (_loc3_) {
      _loc2_ = int(_loc2_ + (StaticFormula.getDefenseAddition(int(_loc3_.Property7), _loc3_.StrengthenLevel + (!!_loc3_.isGold ? 1 : 0)) + int(_loc3_.Property7) + StaticFormula.getJewelRecovery(_loc3_)));
      _loc33_ = StaticFormula.getGhostPropertyData(_loc3_);
      if (_loc33_) {
        _loc2_ = int(_loc2_ + _loc33_.mainProperty);
      }
    }
    _loc3_ = $as(param1.Bag.items.get(6), InventoryItemInfo);
    if (_loc3_) {
      _loc2_ += StaticFormula.getJewelRecovery(_loc3_);
    }
    _loc2_ += TotemManager.instance.getAddInfo(TotemManager.instance.getTotemPointLevel(param1.totemId)).Guard;
    return _loc2_;
  }

  static getMaxHp(param1: PlayerInfo): number {
    return param1.hp;
  }

  static getEnergy(param1: PlayerInfo): number {
    if (param1.ZoneID != 0 && StateManager.currentStateType == StateType.FIGHTING && param1.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      return -1;
    }
    var _loc2_: number = 0;
    return int(240 + param1.Agility / 30);
  }

  static isDamageJewel(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID == 11 && param1.Property1 == "31" && param1.Property2 == "3") {
      return true;
    }
    return false;
  }

  static getJewelDamage(param1: InventoryItemInfo): number {
    var _loc2_: number = 0;
    if (!param1) {
      return 0;
    }
    if (param1.Hole1 != -1 && param1.Hole1 != 0 && int(param1.StrengthenLevel / 3) >= 1) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole1))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole1).Property7);
      }
    }
    if (param1.Hole2 != -1 && param1.Hole2 != 0 && int(param1.StrengthenLevel / 3) >= 2) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole2))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole2).Property7);
      }
    }
    if (param1.Hole3 != -1 && param1.Hole3 != 0 && int(param1.StrengthenLevel / 3) >= 3) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole3))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole3).Property7);
      }
    }
    if (param1.Hole4 != -1 && param1.Hole4 != 0 && int(param1.StrengthenLevel / 3) >= 4) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole4))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole4).Property7);
      }
    }
    if (param1.Hole5 != -1 && param1.Hole5 != 0 && param1.Hole5Level > 0) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole5))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole5).Property7);
      }
    }
    if (param1.Hole6 != -1 && param1.Hole6 != 0 && param1.Hole6Level > 0) {
      if (StaticFormula.isDamageJewel(ItemManager.Instance.getTemplateById(param1.Hole6))) {
        _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole6).Property7);
      }
    }
    return _loc2_;
  }

  static getGhostPropertyData(param1: InventoryItemInfo): GhostPropertyData {
    var _loc4_: PlayerInfo = null;
    var _loc2_: GhostPropertyData = null;
    var _loc3_: any = param1;
    if (_loc3_ == null) {
      return null;
    }
    var _loc5_: any = (_loc4_ = PlayerInfoViewControl.currentPlayer || PlayerManager.Instance.Self).ID != PlayerManager.Instance.Self.ID;
    var _loc6_: boolean = _loc3_.BagType == 0 && _loc3_.Place <= 30;
    return !!_loc6_ ? EquipGhostManager.getInstance().getPorpertyData(_loc3_, _loc4_) : null;
  }

  static getJewelRecovery(param1: InventoryItemInfo): number {
    var _loc2_: number = 0;
    if (!param1) {
      return 0;
    }
    if (param1.Hole1 != -1 && param1.Hole1 != 0 && int(param1.StrengthenLevel / 3) >= 1) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole1).Property8);
    }
    if (param1.Hole2 != -1 && param1.Hole2 != 0 && int(param1.StrengthenLevel / 3) >= 2) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole2).Property8);
    }
    if (param1.Hole3 != -1 && param1.Hole3 != 0 && int(param1.StrengthenLevel / 3) >= 3) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole3).Property8);
    }
    if (param1.Hole4 != -1 && param1.Hole4 != 0 && int(param1.StrengthenLevel / 3) >= 4) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole4).Property8);
    }
    if (param1.Hole5 != -1 && param1.Hole5 != 0 && param1.Hole5Level > 0) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole5).Property8);
    }
    if (param1.Hole6 != -1 && param1.Hole6 != 0 && param1.Hole6Level > 0) {
      _loc2_ += int(ItemManager.Instance.getTemplateById(param1.Hole6).Property8);
    }
    return _loc2_;
  }

}
$class(StaticFormula, "ddt.utils.StaticFormula");
