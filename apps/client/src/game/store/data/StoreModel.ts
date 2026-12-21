// Gerado de `store/data/StoreModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { StoneType } from "../../ddt/data/StoneType";
import { BagEvent } from "../../ddt/events/BagEvent";
import { BagInfo } from "../../ddt/data/BagInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { UpdateItemEvent } from "../events/UpdateItemEvent";
import { StoreBagEvent } from "../events/StoreBagEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { HoleExpModel } from "./HoleExpModel";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { DictionaryEvent } from "../../road7th/data/DictionaryEvent";

export class StoreModel extends EventDispatcher {
  declare _info: SelfInfo;
  declare _equipmentBag: DictionaryData;
  declare _propBag: DictionaryData;
  declare _canCpsEquipmentList: DictionaryData;
  declare _canStrthEqpmtList: DictionaryData;
  declare _strthAndANchList: DictionaryData;
  declare _cpsAndANchList: DictionaryData;
  declare _cpsAndStrthAndformula: DictionaryData;
  declare _canRongLiangPropList: DictionaryData;
  declare _canTransEquipmengtList: DictionaryData;
  declare _canRongLiangEquipmengtList: DictionaryData;
  declare _canLianhuaEquipList: DictionaryData;
  declare _canLianhuaPropList: DictionaryData;
  declare _canEmbedEquipList: DictionaryData;
  declare _canEmbedPropList: DictionaryData;
  declare _canExaltEqpmtList: DictionaryData;
  declare _exaltRock: DictionaryData;
  declare _canWishBeadEqpmtList: DictionaryData;
  declare _canLatentEnergyEqpmtList: DictionaryData;
  declare _wishBeadRock: DictionaryData;
  declare _potentialRock: DictionaryData;
  declare _currentPanel: number;
  declare _needAutoLink: number;
  declare rateList1: Dictionary;
  declare rateList2: Dictionary;
  declare rateList3: Dictionary;
  declare rateList4: Dictionary;
  declare _canGhostEquipList: DictionaryData;
  declare _canGhostPropList: DictionaryData;

  static readonly FORMULA_FLOCCULANT: number = 11301;
  static readonly FORMULA_BIRD: number = 11201;
  static readonly FORMULA_SNAKE: number = 11202;
  static readonly FORMULA_DRAGON: number = 11203;
  static readonly FORMULA_TIGER: number = 11204;
  static readonly FORMULA_RING: number = 11302;
  static readonly FORMULA_BANGLE: number = 11303;
  static readonly RING_TIANYU: number = 9002;
  static readonly RIN_GZHUFU: number = 8002;
  static _holeExpModel: HoleExpModel = null;

  constructor(param1: PlayerInfo) {
    super();
    $init(this);
    this._info = $as(param1, SelfInfo);
    this._equipmentBag = this._info.Bag.items;
    this._propBag = this._info.PropBag.items;
    this.initData();
    this.initEvent();
  }

  static getHoleMaxLv(): number {
    if (StoreModel._holeExpModel == null) {
      StoreModel._holeExpModel = ComponentFactory.Instance.creatCustomObject("HoleExpModel");
    }
    return StoreModel._holeExpModel.getMaxLv();
  }

  static getHoleMaxOpLv(): number {
    if (StoreModel._holeExpModel == null) {
      StoreModel._holeExpModel = ComponentFactory.Instance.creatCustomObject("HoleExpModel");
    }
    return StoreModel._holeExpModel.getMaxOpLv();
  }

  static getHoleExpByLv(param1: number): number {
    param1 |= 0;
    if (StoreModel._holeExpModel == null) {
      StoreModel._holeExpModel = ComponentFactory.Instance.creatCustomObject("HoleExpModel");
    }
    return StoreModel._holeExpModel.getExpByLevel(param1);
  }

  initData(): void {
    this._canStrthEqpmtList = new DictionaryData();
    this._canCpsEquipmentList = new DictionaryData();
    this._strthAndANchList = new DictionaryData();
    this._cpsAndANchList = new DictionaryData();
    this._canTransEquipmengtList = new DictionaryData();
    this._canLianhuaEquipList = new DictionaryData();
    this._canLianhuaPropList = new DictionaryData();
    this._canEmbedEquipList = new DictionaryData();
    this._canEmbedPropList = new DictionaryData();
    this._canExaltEqpmtList = new DictionaryData();
    this._canWishBeadEqpmtList = new DictionaryData();
    this._canLatentEnergyEqpmtList = new DictionaryData();
    this._canGhostEquipList = new DictionaryData();
    this._exaltRock = new DictionaryData();
    this._wishBeadRock = new DictionaryData();
    this._potentialRock = new DictionaryData();
    this._canRongLiangPropList = new DictionaryData();
    this._canRongLiangEquipmengtList = new DictionaryData();
    this.pickValidItemsOutOf(this._equipmentBag, true);
    this.pickValidItemsOutOf(this._propBag, false);
    this._canStrthEqpmtList = this.sortEquipList(this._canStrthEqpmtList);
    this._canCpsEquipmentList = this.sortEquipList(this._canCpsEquipmentList);
    this._strthAndANchList = this.sortPropList(this._strthAndANchList);
    this._cpsAndANchList = this.sortPropList(this._cpsAndANchList, true);
    this._canRongLiangPropList = this.sortPropList(this._canRongLiangPropList);
    this._canTransEquipmengtList = this.sortEquipList(this._canTransEquipmengtList);
    this._canLianhuaEquipList = this.sortEquipList(this._canLianhuaEquipList);
    this._canLianhuaPropList = this.sortPropList(this._canLianhuaPropList);
    this._canEmbedEquipList = this.sortEquipList(this._canEmbedEquipList);
    this._canEmbedPropList = this.sortPropList(this._canEmbedPropList);
    this._canExaltEqpmtList = this.sortEquipList(this._canExaltEqpmtList);
    this._canWishBeadEqpmtList = this.sortEquipList(this._canWishBeadEqpmtList);
    this._canRongLiangEquipmengtList = this.sortRoogEquipList(this._canRongLiangEquipmengtList);
    this._canGhostEquipList = this.sortEquipList(this._canGhostEquipList);
    this._canGhostPropList = new DictionaryData();
  }

  pickValidItemsOutOf(param1: DictionaryData, param2: boolean): void {
    var _loc3_: InventoryItemInfo = null;
    for (_loc3_ of $each(param1)) {
      if (param2) {
        if (this.isProperTo_CanStrthEqpmtList(_loc3_)) {
          this._canStrthEqpmtList.add(this._canStrthEqpmtList.length, _loc3_);
        }
        if (this.isProperTo_CanCpsEquipmentList(_loc3_)) {
          this._canCpsEquipmentList.add(this._canCpsEquipmentList.length, _loc3_);
        }
        if (this.isProperTo_CanRongLiangEquipmengtList(_loc3_)) {
          this._canRongLiangEquipmengtList.add(this._canRongLiangEquipmengtList.length, _loc3_);
        }
        if (_loc3_.Quality >= 4 && (_loc3_.CanCompose || _loc3_.CanStrengthen || _loc3_.isCanLatentEnergy)) {
          if (this.isProperTo_CanTransEquipmengtList(_loc3_)) {
            this._canTransEquipmengtList.add(this._canTransEquipmengtList.length, _loc3_);
          }
        }
        if (this.isProperTo_canLianhuaEquipList(_loc3_)) {
          this._canLianhuaEquipList.add(this._canLianhuaEquipList.length, _loc3_);
        }
        if (this.isProperTo_CanEmbedEquipList(_loc3_)) {
          this._canEmbedEquipList.add(this._canEmbedEquipList.length, _loc3_);
        }
        if (this.isProperTo_CanExaltEqpmtList(_loc3_)) {
          this._canExaltEqpmtList.add(this._canExaltEqpmtList.length, _loc3_);
        }
        if (this.isProperTo_CanWishBeadEqpmtList(_loc3_)) {
          this._canWishBeadEqpmtList.add(this._canWishBeadEqpmtList.length, _loc3_);
        }
        if (this.isProperTo_CanLatentEnergyEqpmtList(_loc3_)) {
          this._canLatentEnergyEqpmtList.add(this._canLatentEnergyEqpmtList.length, _loc3_);
        }
        if (this.isProperTo_CanGhostEquipList(_loc3_)) {
          this._canGhostEquipList.add(this._canGhostEquipList.length, _loc3_);
        }
      }
      else {
        if (this.isProperTo_StrthAndANchList(_loc3_)) {
          this._strthAndANchList.add(this._strthAndANchList.length, _loc3_);
        }
        if (this.isProperTo_CpsAndANchList(_loc3_)) {
          this._cpsAndANchList.add(this._cpsAndANchList.length, _loc3_);
        }
        if (this.isProperTo_canLianhuaPropList(_loc3_)) {
          this._canLianhuaPropList.add(this._canLianhuaPropList.length, _loc3_);
        }
        if (this.isProperTo_CanEmbedPropList(_loc3_)) {
          this._canEmbedPropList.add(this._canEmbedPropList.length, _loc3_);
        }
        if (this.isProperTo_canRongLiangProperList(_loc3_)) {
          this._canRongLiangPropList.add(this._canRongLiangPropList.length, _loc3_);
        }
        if (this.isProperTo_ExaltList(_loc3_)) {
          this._exaltRock.add(this._exaltRock.length, _loc3_);
        }
        if (this.isProperTo_WishBeadList(_loc3_)) {
          this._wishBeadRock.add(this._wishBeadRock.length, _loc3_);
        }
        if (this.isProperTo_LatentEnergyList(_loc3_)) {
          this._potentialRock.add(this._potentialRock.length, _loc3_);
        }
        if (this.isProperTo_CanGhostPropList(_loc3_)) {
          this._canGhostPropList.add(this._canGhostPropList.length, _loc3_);
        }
      }
    }
  }

  isProperTo_ExaltList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    //if(param1.CategoryID == 11 && param1.Property1 == "45")
    if (param1.TemplateID == 11150) {
      return true;
    }
    return false;
  }

  isProperTo_WishBeadList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    //if(param1.CategoryID == 11 && param1.Property1 == "10")
    if (param1.TemplateID == 11560 || param1.TemplateID == 11561 || param1.TemplateID == 11562) {
      return true;
    }
    return false;
  }

  isProperTo_LatentEnergyList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (param1.CategoryID == 11 && param1.Property1 == "101") {
      return true;
    }
    return false;
  }

  isProperTo_canRongLiangProperList(param1: InventoryItemInfo): boolean {
    if (param1.Property1 == StoneType.FORMULA) {
      return true;
    }
    if (param1.FusionType != 0 && param1.getRemainDate() > 0) {
      return true;
    }
    return false;
  }

  initEvent(): void {
    this._info.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "updateBag"));
    this._info.Bag.addEventListener(BagEvent.UPDATE, $m(this, "updateBag"));
    this._info.PropBag.addEventListener(BagEvent.UPDATE_Exalt, $m(this, "updateBag"));
    this._info.Bag.addEventListener(BagEvent.UPDATE_Exalt, $m(this, "updateBag"));
  }

  updateBag(param1: BagEvent): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: BagInfo = $as(param1.target, BagInfo);
    var _loc3_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = _loc2_.getItemAt(_loc4_.Place);
      if (_loc5_) {
        if (_loc2_.BagType == BagInfo.EQUIPBAG) {
          this.__updateEquip(_loc5_);
        }
        else if (_loc2_.BagType == BagInfo.PROPBAG) {
          this.__updateProp(_loc5_);
        }
      }
      else if (_loc2_.BagType == BagInfo.EQUIPBAG) {
        this.removeFrom(_loc4_, this._canStrthEqpmtList);
        this.removeFrom(_loc4_, this._canCpsEquipmentList);
        this.removeFrom(_loc4_, this._canTransEquipmengtList);
        this.removeFrom(_loc4_, this._canLianhuaEquipList);
        this.removeFrom(_loc4_, this._canEmbedEquipList);
        this.removeFrom(_loc4_, this._canRongLiangEquipmengtList);
        this.removeFrom(_loc4_, this._canExaltEqpmtList);
        this.removeFrom(_loc4_, this._canWishBeadEqpmtList);
        this.removeFrom(_loc4_, this._canLatentEnergyEqpmtList);
        this.removeFrom(_loc4_, this._canGhostEquipList);
      }
      else {
        this.removeFrom(_loc4_, this._strthAndANchList);
        this.removeFrom(_loc4_, this._cpsAndANchList);
        this.removeFrom(_loc4_, this._canRongLiangPropList);
        this.removeFrom(_loc4_, this._canLianhuaPropList);
        this.removeFrom(_loc4_, this._canEmbedPropList);
        this.removeFrom(_loc4_, this._exaltRock);
        this.removeFrom(_loc4_, this._wishBeadRock);
        this.removeFrom(_loc4_, this._potentialRock);
        this.removeFrom(_loc4_, this._canGhostPropList);
      }
    }
  }

  __updateEquip(param1: InventoryItemInfo): void {
    if (this.isProperTo_CanStrthEqpmtList(param1)) {
      this.updateDic(this._canStrthEqpmtList, param1);
    }
    else {
      this.removeFrom(param1, this._canStrthEqpmtList);
    }
    if (this.isProperTo_CanCpsEquipmentList(param1)) {
      this.updateDic(this._canCpsEquipmentList, param1);
    }
    else {
      this.removeFrom(param1, this._canCpsEquipmentList);
    }
    if (this.isProperTo_CanTransEquipmengtList(param1)) {
      this.updateDic(this._canTransEquipmengtList, param1);
    }
    else {
      this.removeFrom(param1, this._canTransEquipmengtList);
    }
    if (this.isProperTo_CanRongLiangEquipmengtList(param1)) {
      this.updateDic(this._canRongLiangEquipmengtList, param1);
    }
    else {
      this.removeFrom(param1, this._canRongLiangEquipmengtList);
    }
    if (this.isProperTo_canLianhuaEquipList(param1)) {
      this.updateDic(this._canLianhuaEquipList, param1);
    }
    else {
      this.removeFrom(param1, this._canLianhuaEquipList);
    }
    if (this.isProperTo_CanEmbedEquipList(param1)) {
      this.updateDic(this._canEmbedEquipList, param1);
    }
    else {
      this.removeFrom(param1, this._canEmbedEquipList);
    }
    if (this.isProperTo_CanExaltEqpmtList(param1)) {
      this.updateDic(this._canExaltEqpmtList, param1);
    }
    else {
      this.removeFrom(param1, this._canExaltEqpmtList);
    }
    if (this.isProperTo_CanWishBeadEqpmtList(param1)) {
      this.updateDic(this._canWishBeadEqpmtList, param1);
    }
    else {
      this.removeFrom(param1, this._canWishBeadEqpmtList);
    }
    if (this.isProperTo_CanLatentEnergyEqpmtList(param1)) {
      this.updateDic(this._canLatentEnergyEqpmtList, param1);
    }
    else {
      this.removeFrom(param1, this._canLatentEnergyEqpmtList);
    }
    if (this.isProperTo_CanGhostEquipList(param1)) {
      this.updateDic(this._canGhostEquipList, param1);
    }
    else {
      this.removeFrom(param1, this._canGhostEquipList);
    }
  }

  __updateProp(param1: InventoryItemInfo): void {
    if (this.isProperTo_CpsAndANchList(param1)) {
      this.updateDic(this._cpsAndANchList, param1);
    }
    else {
      this.removeFrom(param1, this._cpsAndANchList);
    }
    if (this.isProperTo_ExaltList(param1)) {
      this.updateDic(this._exaltRock, param1);
    }
    else {
      this.removeFrom(param1, this._exaltRock);
    }
    if (this.isProperTo_WishBeadList(param1)) {
      this.updateDic(this._wishBeadRock, param1);
    }
    else {
      this.removeFrom(param1, this._wishBeadRock);
    }
    if (this.isProperTo_LatentEnergyList(param1)) {
      this.updateDic(this._potentialRock, param1);
    }
    else {
      this.removeFrom(param1, this._potentialRock);
    }
    if (this.isProperTo_canRongLiangProperList(param1)) {
      this.updateDic(this._canRongLiangPropList, param1);
    }
    else {
      this.removeFrom(param1, this._canRongLiangPropList);
    }
    if (this.isProperTo_StrthAndANchList(param1)) {
      this.updateDic(this._strthAndANchList, param1);
    }
    else {
      this.removeFrom(param1, this._strthAndANchList);
    }
    if (this.isProperTo_canLianhuaPropList(param1)) {
      this.updateDic(this._canLianhuaPropList, param1);
    }
    else {
      this.removeFrom(param1, this._canLianhuaPropList);
    }
    if (this.isProperTo_CanEmbedPropList(param1)) {
      this.updateDic(this._canEmbedPropList, param1);
    }
    else {
      this.removeFrom(param1, this._canEmbedPropList);
    }
    if (this.isProperTo_CanGhostPropList(param1)) {
      this.updateDic(this._canGhostPropList, param1);
    }
    else {
      this.removeFrom(param1, this._canGhostPropList);
    }
  }

  isProperTo_CanCpsEquipmentList(param1: InventoryItemInfo): boolean {
    if (param1.CanCompose && param1.getRemainDate() > 0) {
      return true;
    }
    return false;
  }

  isProperTo_CanStrthEqpmtList(param1: InventoryItemInfo): boolean {
    if (param1.CanStrengthen && param1.getRemainDate() > 0) {
      return true;
    }
    return false;
  }

  isProperTo_StrthAndANchList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (EquipType.isStrengthStone(param1) || param1.CategoryID == 11 && param1.Property1 == StoneType.SOULSYMBOL || param1.CategoryID == 11 && param1.Property1 == StoneType.LUCKY) {
      return true;
    }
    return false;
  }

  isProperTo_CpsAndANchList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (EquipType.isComposeStone(param1) || param1.CategoryID == 11 && param1.Property1 == StoneType.LUCKY) {
      return true;
    }
    return false;
  }

  isProperTo_CpsAndStrthAndformula(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (param1.FusionType != 0) {
      return true;
    }
    if (EquipType.isComposeStone(param1) || param1.CategoryID == 11 && param1.Property1 == StoneType.FORMULA || EquipType.isStrengthStone(param1)) {
      return true;
    }
    if (param1.CategoryID == 11 && param1.Property1 == "31") {
      return true;
    }
    return false;
  }

  isProperTo_CanRongLiangEquipmengtList(param1: InventoryItemInfo): boolean {
    if (param1.FusionType != 0 && param1.getRemainDate() > 0 && param1.FusionRate > 0) {
      return true;
    }
    return false;
  }

  isProperTo_canLianhuaEquipList(param1: InventoryItemInfo): boolean {
    if (param1.RefineryLevel >= 0 && param1.getRemainDate() >= 0) {
      return true;
    }
    return false;
  }

  isProperTo_canLianhuaPropList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (param1.CategoryID == 11 && (param1.Property1 == "32" || param1.Property1 == "33") || param1.CategoryID == 11 && param1.Property1 == StoneType.LUCKY) {
      return true;
    }
    return false;
  }

  isProperTo_CanTransEquipmengtList(param1: InventoryItemInfo): boolean {
    if (param1.CategoryID == 27) {
      return false;
    }
    if (param1.Quality >= 4 && (param1.CanCompose || param1.CanStrengthen || param1.isHasLatentEnergy)) {
      return true;
    }
    return false;
  }

  isProperTo_CanEmbedEquipList(param1: InventoryItemInfo): boolean {
    var _loc3_: string = null;
    var _loc4_: any[] = null;
    if (param1.getRemainDate() <= 0 || param1.CategoryID == 27) {
      return false;
    }
    var _loc2_: any[] = param1.Hole.split("|");
    for (_loc3_ of $each(_loc2_)) {
      _loc4_ = _loc3_.split(",");
      if (_loc4_[1] == "-1") {
        return false;
      }
    }
    return true;
  }

  isProperTo_CanExaltEqpmtList(param1: InventoryItemInfo): boolean {
    if (param1.CanStrengthen && param1.getRemainDate() > 0 && param1.StrengthenLevel >= 12) {
      return true;
    }
    return false;
  }

  isProperTo_CanWishBeadEqpmtList(param1: InventoryItemInfo): boolean {
    if (param1.CanStrengthen && param1.getRemainDate() > 0 && param1.StrengthenLevel >= 12) {
      return true;
    }
    return false;
  }

  isProperTo_CanLatentEnergyEqpmtList(param1: InventoryItemInfo): boolean {
    if (param1.CategoryID == 2 || param1.CategoryID == 3 || param1.CategoryID == 4 || param1.CategoryID == 6 || param1.CategoryID == 13 || param1.CategoryID == 15) {
      return true;
    }
    return false;
  }

  isProperTo_CanEmbedPropList(param1: InventoryItemInfo): boolean {
    if (param1.getRemainDate() <= 0) {
      return false;
    }
    if (EquipType.isDrill(param1)) {
      return true;
    }
    if (param1.CategoryID == 11 && (param1.Property1 == "31" || param1.Property1 == "16")) {
      return true;
    }
    return false;
  }

  updateDic(param1: DictionaryData, param2: InventoryItemInfo): void {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (param1.get(_loc3_) != null && param1.get(_loc3_).Place == param2.Place) {
        param1.add(_loc3_, param2);
        param1.dispatchEvent(new UpdateItemEvent(UpdateItemEvent.UPDATEITEMEVENT, _loc3_, param2));
        return;
      }
      _loc3_++;
    }
    this.addItemToTheFirstNullCell(param2, param1);
  }

  __removeEquip(param1: DictionaryEvent): void {
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    this.removeFrom(_loc2_, this._canCpsEquipmentList);
    this.removeFrom(_loc2_, this._canStrthEqpmtList);
    this.removeFrom(_loc2_, this._canTransEquipmengtList);
    this.removeFrom(_loc2_, this._canRongLiangEquipmengtList);
  }

  addItemToTheFirstNullCell(param1: InventoryItemInfo, param2: DictionaryData): void {
    param2.add(this.findFirstNullCellID(param2), param1);
  }

  findFirstNullCellID(param1: DictionaryData): number {
    var _loc2_: number = -1;
    var _loc3_: number = param1.length;
    var _loc4_: number = 0;
    while (_loc4_ <= _loc3_) {
      if (param1.get(_loc4_) == null) {
        _loc2_ = _loc4_;
        break;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  removeFrom(param1: InventoryItemInfo, param2: DictionaryData): void {
    var _loc3_: number = param2.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (param2.get(_loc4_) && param2.get(_loc4_).Place == param1.Place) {
        param2.set(_loc4_, null);
        param2.dispatchEvent(new StoreBagEvent(StoreBagEvent.REMOVE, _loc4_, param1));
        break;
      }
      _loc4_++;
    }
  }

  sortEquipList(param1: DictionaryData): DictionaryData {
    var _loc2_: DictionaryData = param1;
    param1 = new DictionaryData();
    this.fillByCategoryID(_loc2_, param1, EquipType.ARM);
    this.fillByCategoryID(_loc2_, param1, EquipType.CLOTH);
    this.fillByCategoryID(_loc2_, param1, EquipType.HEAD);
    this.fillByCategoryID(_loc2_, param1, EquipType.GLASS);
    this.fillByCategoryID(_loc2_, param1, EquipType.ARMLET);
    this.fillByCategoryID(_loc2_, param1, EquipType.RING);
    this.fillByCategoryID(_loc2_, param1, EquipType.OFFHAND);
    return param1;
  }

  sortRoogEquipList(param1: DictionaryData): DictionaryData {
    var _loc2_: DictionaryData = param1;
    param1 = new DictionaryData();
    this.rongLiangFill(_loc2_, param1, EquipType.ARM);
    this.rongLiangFill(_loc2_, param1, EquipType.OFFHAND);
    this.rongLiangFill(_loc2_, param1, EquipType.ARMLET);
    this.rongLiangFill(_loc2_, param1, EquipType.RING);
    this.rongLiangFill(_loc2_, param1, EquipType.NECKLACE);
    this.rongLiangFill(_loc2_, param1, EquipType.HEALSTONE);
    return param1;
  }

  fillByCategoryID(param1: DictionaryData, param2: DictionaryData, param3: number): void {
    param3 |= 0;
    var _loc4_: InventoryItemInfo = null;
    for (_loc4_ of $each(param1)) {
      if (_loc4_.CategoryID == param3) {
        param2.add(param2.length, _loc4_);
      }
    }
  }

  rongLiangFill(param1: DictionaryData, param2: DictionaryData, param3: number): void {
    param3 |= 0;
    var _loc4_: InventoryItemInfo = null;
    for (_loc4_ of $each(param1)) {
      if (_loc4_.CategoryID == param3) {
        param2.add(param2.length, _loc4_);
      }
    }
  }

  rongLiangFunFill(param1: DictionaryData, param2: DictionaryData): void {
    var _loc3_: InventoryItemInfo = null;
    for (_loc3_ of $each(param1)) {
      if (_loc3_.Property1 == StoneType.FORMULA) {
        param2.add(param2.length, _loc3_);
      }
    }
  }

  fillByTemplateID(param1: DictionaryData, param2: DictionaryData, param3: number): void {
    param3 |= 0;
    var _loc4_: InventoryItemInfo = null;
    for (_loc4_ of $each(param1)) {
      if (_loc4_.TemplateID == param3) {
        param2.add(param2.length, _loc4_);
      }
    }
  }

  fillByProperty1AndProperty3(param1: DictionaryData, param2: DictionaryData, param3: string, param4: string): void {
    var _loc6_: InventoryItemInfo = null;
    var _loc5_: any[] = [];
    for (_loc6_ of $each(param1)) {
      if (_loc6_.Property1 == param3 && _loc6_.Property3 == param4) {
        _loc5_.push(_loc6_);
      }
    }
    this.bubbleSort(_loc5_);
    for (_loc6_ of $each(_loc5_)) {
      param2.add(param2.length, _loc6_);
    }
  }

  fillByProperty1(param1: DictionaryData, param2: DictionaryData, param3: string): void {
    var _loc5_: InventoryItemInfo = null;
    var _loc4_: any[] = [];
    for (_loc5_ of $each(param1)) {
      if (_loc5_.Property1 == param3) {
        _loc4_.push(_loc5_);
      }
    }
    this.bubbleSort(_loc4_);
    for (_loc5_ of $each(_loc4_)) {
      param2.add(param2.length, _loc5_);
    }
  }

  findByTemplateID(param1: DictionaryData, param2: DictionaryData, param3: number): void {
    param3 |= 0;
    var _loc5_: InventoryItemInfo = null;
    var _loc4_: any[] = [];
    for (_loc5_ of $each(param1)) {
      if (_loc5_.TemplateID == param3) {
        _loc4_.push(_loc5_);
      }
    }
    this.bubbleSort(_loc4_);
    for (_loc5_ of $each(_loc4_)) {
      param2.add(param2.length, _loc5_);
    }
  }

  sortPropList(param1: DictionaryData, param2: boolean = false): DictionaryData {
    var _loc3_: DictionaryData = param1;
    param1 = new DictionaryData();
    this.rongLiangFunFill(_loc3_, param1);
    this.fillByProperty1(_loc3_, param1, StoneType.STRENGTH);
    this.fillByProperty1(_loc3_, param1, StoneType.STRENGTH_1);
    this.fillByProperty1(_loc3_, param1, StoneType.LIANHUA_MAIN_MATIERIAL);
    this.fillByProperty1(_loc3_, param1, StoneType.LIANHUA_AIDED_MATIERIAL);
    this.fillByProperty1(_loc3_, param1, StoneType.OPENHOLE);
    this.fillByProperty1(_loc3_, param1, "31");
    this.fillByProperty1AndProperty3(_loc3_, param1, StoneType.COMPOSE, StoneType.BIRD);
    this.fillByProperty1AndProperty3(_loc3_, param1, StoneType.COMPOSE, StoneType.SNAKE);
    this.fillByProperty1AndProperty3(_loc3_, param1, StoneType.COMPOSE, StoneType.DRAGON);
    this.fillByProperty1AndProperty3(_loc3_, param1, StoneType.COMPOSE, StoneType.TIGER);
    if (!param2) {
      this.fillByProperty1(_loc3_, param1, StoneType.SOULSYMBOL);
    }
    this.fillByProperty1(_loc3_, param1, StoneType.LUCKY);
    this.rongLiangFill(_loc3_, param1, 8);
    this.rongLiangFill(_loc3_, param1, 9);
    this.rongLiangFill(_loc3_, param1, 14);
    this.fillByProperty1(_loc3_, param1, StoneType.BADGE);
    return param1;
  }

  bubbleSort(param1: any[]): void {
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
    var _loc6_: InventoryItemInfo = null;
    var _loc2_: number = param1.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = true;
      _loc5_ = 0;
      while (_loc5_ < _loc2_ - 1) {
        if (param1[_loc5_].Quality < param1[_loc5_ + 1].Quality) {
          _loc6_ = param1[_loc5_];
          param1[_loc5_] = param1[_loc5_ + 1];
          param1[_loc5_ + 1] = _loc6_;
          _loc4_ = false;
        }
        _loc5_++;
      }
      if (_loc4_) {
        return;
      }
      _loc3_++;
    }
  }

  get info(): PlayerInfo {
    return this._info;
  }

  set currentPanel(param1: number) {
    param1 |= 0;
    this._currentPanel = param1;
  }

  get currentPanel(): number {
    return this._currentPanel;
  }

  get canCpsEquipmentList(): DictionaryData {
    return this._canCpsEquipmentList;
  }

  get canLianhuaEquipList(): DictionaryData {
    return this._canLianhuaEquipList;
  }

  get canLianhuaPropList(): DictionaryData {
    return this._canLianhuaPropList;
  }

  get exaltRock(): DictionaryData {
    return this._exaltRock;
  }

  get wishBeadRock(): DictionaryData {
    return this._wishBeadRock;
  }

  get PotentialRock(): DictionaryData {
    return this._potentialRock;
  }

  get canStrthEqpmtList(): DictionaryData {
    return this._canStrthEqpmtList;
  }

  get strthAndANchList(): DictionaryData {
    return this._strthAndANchList;
  }

  get cpsAndANchList(): DictionaryData {
    return this._cpsAndANchList;
  }

  get canExaltEqpmtList(): DictionaryData {
    return this._canExaltEqpmtList;
  }

  get canWishBeadEqpmtList(): DictionaryData {
    return this._canWishBeadEqpmtList;
  }

  get canLatentEnergyEqpmtList(): DictionaryData {
    return this._canLatentEnergyEqpmtList;
  }

  get cpsAndStrthAndformula(): DictionaryData {
    return this._cpsAndStrthAndformula;
  }

  get canRongLiangPropList(): DictionaryData {
    return this._canRongLiangPropList;
  }

  get canTransEquipmengtList(): DictionaryData {
    return this._canTransEquipmengtList;
  }

  get canRongLiangEquipmengtList(): DictionaryData {
    return this._canRongLiangEquipmengtList;
  }

  get canEmbedEquipList(): DictionaryData {
    return this._canEmbedEquipList;
  }

  get canEmbedPropList(): DictionaryData {
    return this._canEmbedPropList;
  }

  isProperTo_CanGhostPropList(param1: InventoryItemInfo): boolean {
    if (param1.CategoryID == 11 && (param1.Property1 == "117" || param1.Property1 == "118")) {
      return true;
    }
    return false;
  }

  isProperTo_CanGhostEquipList(param1: InventoryItemInfo): boolean {
    var _loc2_: any[] = [1, 5, 7];
    if (param1.Place > 30 || _loc2_.lastIndexOf(param1.CategoryID) == -1) {
      return false;
    }
    var _loc3_: InventoryItemInfo = PlayerManager.Instance.Self.Bag.getItemAt(param1.Place);
    return _loc3_ != null;
  }

  set NeedAutoLink(param1: number) {
    param1 |= 0;
    this._needAutoLink = param1;
  }

  get NeedAutoLink(): number {
    return this._needAutoLink;
  }

  checkEmbeded(): boolean {
    var _loc1_: any = null;
    var _loc2_: InventoryItemInfo = null;
    for (_loc1_ of $keys(this._canEmbedEquipList)) {
      _loc2_ = $as(this._canEmbedEquipList.get(int(_loc1_)), InventoryItemInfo);
      if (_loc2_ && _loc2_.Hole1 != -1 && _loc2_.Hole1 != 0) {
        return false;
      }
      if (_loc2_ && _loc2_.Hole2 != -1 && _loc2_.Hole2 != 0) {
        return false;
      }
      if (_loc2_ && _loc2_.Hole3 != -1 && _loc2_.Hole3 != 0) {
        return false;
      }
      if (_loc2_ && _loc2_.Hole4 != -1 && _loc2_.Hole4 != 0) {
        return false;
      }
      if (_loc2_ && _loc2_.Hole5 != -1 && _loc2_.Hole5 != 0) {
        return false;
      }
      if (_loc2_ && _loc2_.Hole6 != -1 && _loc2_.Hole6 != 0) {
        return false;
      }
    }
    return true;
  }

  loadBagData(): void {
    this.initData();
  }

  clear(): void {
    this._info.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "updateBag"));
    this._info.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "updateBag"));
    this._info.PropBag.removeEventListener(BagEvent.UPDATE_Exalt, $m(this, "updateBag"));
    this._info.Bag.removeEventListener(BagEvent.UPDATE_Exalt, $m(this, "updateBag"));
    this._info = null;
    this._propBag = null;
    this._equipmentBag = null;
  }

  get canGhostEquipList(): DictionaryData {
    return this._canGhostEquipList;
  }

  get canGhostPropList(): DictionaryData {
    return this._canGhostPropList;
  }

}
$class(StoreModel, "store.data.StoreModel", {
  fields(this: StoreModel) {
    this._info ??= null;
    this._equipmentBag ??= null;
    this._propBag ??= null;
    this._canCpsEquipmentList ??= null;
    this._canStrthEqpmtList ??= null;
    this._strthAndANchList ??= null;
    this._cpsAndANchList ??= null;
    this._cpsAndStrthAndformula ??= null;
    this._canRongLiangPropList ??= null;
    this._canTransEquipmengtList ??= null;
    this._canRongLiangEquipmengtList ??= null;
    this._canLianhuaEquipList ??= null;
    this._canLianhuaPropList ??= null;
    this._canEmbedEquipList ??= null;
    this._canEmbedPropList ??= null;
    this._canExaltEqpmtList ??= null;
    this._exaltRock ??= null;
    this._canWishBeadEqpmtList ??= null;
    this._canLatentEnergyEqpmtList ??= null;
    this._wishBeadRock ??= null;
    this._potentialRock ??= null;
    this._currentPanel ??= 0;
    this._needAutoLink = 0;
    this.rateList1 ??= null;
    this.rateList2 ??= null;
    this.rateList3 ??= null;
    this.rateList4 ??= null;
    this._canGhostEquipList ??= null;
    this._canGhostPropList ??= null;
  },
  describe: "v:rateList1:flash.utils::Dictionary;v:rateList2:flash.utils::Dictionary;v:rateList3:flash.utils::Dictionary;v:rateList4:flash.utils::Dictionary;a:info:ddt.data.player::PlayerInfo:readonly;a:currentPanel:int:readwrite;a:canCpsEquipmentList:road7th.data::DictionaryData:readonly;a:canLianhuaEquipList:road7th.data::DictionaryData:readonly;a:canLianhuaPropList:road7th.data::DictionaryData:readonly;a:exaltRock:road7th.data::DictionaryData:readonly;a:wishBeadRock:road7th.data::DictionaryData:readonly;a:PotentialRock:road7th.data::DictionaryData:readonly;a:canStrthEqpmtList:road7th.data::DictionaryData:readonly;a:strthAndANchList:road7th.data::DictionaryData:readonly;a:cpsAndANchList:road7th.data::DictionaryData:readonly;a:canExaltEqpmtList:road7th.data::DictionaryData:readonly;a:canWishBeadEqpmtList:road7th.data::DictionaryData:readonly;a:canLatentEnergyEqpmtList:road7th.data::DictionaryData:readonly;a:cpsAndStrthAndformula:road7th.data::DictionaryData:readonly;a:canRongLiangPropList:road7th.data::DictionaryData:readonly;a:canTransEquipmengtList:road7th.data::DictionaryData:readonly;a:canRongLiangEquipmengtList:road7th.data::DictionaryData:readonly;a:canEmbedEquipList:road7th.data::DictionaryData:readonly;a:canEmbedPropList:road7th.data::DictionaryData:readonly;a:NeedAutoLink:int:readwrite;a:canGhostEquipList:road7th.data::DictionaryData:readonly;a:canGhostPropList:road7th.data::DictionaryData:readonly",
});
