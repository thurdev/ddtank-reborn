// Gerado de `ddt/manager/ItemManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { EquipSuitTemplateInfo } from "../data/goods/EquipSuitTemplateInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../data/EquipType";
import type { CateCoryInfo } from "../data/goods/CateCoryInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { PlayerInfo } from "../data/player/PlayerInfo";
import type { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { ItemTempleteAnalyzer } from "../data/analyze/ItemTempleteAnalyzer";
import type { GoodCategoryAnalyzer } from "../data/analyze/GoodCategoryAnalyzer";
import type { SuitTempleteAnalyzer } from "../data/analyze/SuitTempleteAnalyzer";
import type { EquipSuitTempleteAnalyzer } from "../data/analyze/EquipSuitTempleteAnalyzer";
import type { SuitTemplateInfo } from "../data/goods/SuitTemplateInfo";

export class ItemManager extends EventDispatcher {
  declare _categorys: CateCoryInfo[];
  declare _goodsTemplates: DictionaryData;
  declare _SuitTemplates: Dictionary;
  declare _EquipTemplates: Dictionary;
  declare _info: EquipSuitTemplateInfo;
  declare _EquipSuit: Dictionary;
  declare _playerinfo: PlayerInfo;
  declare _storeCateCory: any[];

  static _instance: ItemManager = null;

  constructor() {
    super();
    $init(this);
  }

  static fill(param1: InventoryItemInfo): InventoryItemInfo {
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1.TemplateID);
    ObjectUtils.copyProperties(param1, _loc2_);
    return param1;
  }

  static get Instance(): ItemManager {
    if (ItemManager._instance == null) {
      ItemManager._instance = new ItemManager();
    }
    return ItemManager._instance;
  }

  setupGoodsTemplates(param1: ItemTempleteAnalyzer): void {
    this._goodsTemplates = param1.list;
  }

  setupGoodsCategory(param1: GoodCategoryAnalyzer): void {
    this._categorys = param1.list;
  }

  setupSuitTemplates(param1: SuitTempleteAnalyzer): void {
    this._SuitTemplates = param1.list;
  }

  setupEquipSuitTemplates(param1: EquipSuitTempleteAnalyzer): void {
    this._EquipSuit = param1.dic;
    this._EquipTemplates = param1.data;
  }

  get EquipSuit(): Dictionary {
    return this._EquipSuit;
  }

  get playerInfo(): PlayerInfo {
    return this._playerinfo;
  }

  set playerInfo(param1: PlayerInfo) {
    this._playerinfo = param1;
  }

  getSuitTemplateByID(param1: string): SuitTemplateInfo {
    return this._SuitTemplates.get(param1);
  }

  getEquipSuitbyContainEquip(param1: string): EquipSuitTemplateInfo {
    return this._EquipTemplates.get(param1);
  }

  getTemplateById(param1: number): ItemTemplateInfo {
    param1 |= 0;
    return this._goodsTemplates.get(param1);
  }

  get categorys(): CateCoryInfo[] {
    return this._categorys.slice(0);
  }

  get storeCateCory(): any[] {
    return this._storeCateCory;
  }

  set storeCateCory(param1: any[]) {
    this._storeCateCory = param1;
  }

  get goodsTemplates(): DictionaryData {
    return this._goodsTemplates;
  }

  getFreeTemplateByCategoryId(param1: number, param2: number = 0): ItemTemplateInfo {
    param1 |= 0; param2 |= 0;
    if (param1 != EquipType.ARM) {
      return this.getTemplateById(Number(String(param1) + String(param2) + "01"));
    }
    return this.getTemplateById(Number(String(param1) + "00" + String(param2)));
  }

  searchGoodsNameByStr(param1: string): any[] {
    var _loc3_: ItemTemplateInfo = null;
    var _loc4_: number = 0;
    var _loc2_: any[] = new Array();
    for (_loc3_ of $each(this._goodsTemplates)) {
      if (_loc3_.Name.indexOf(param1) > -1) {
        if (_loc2_.length == 0) {
          _loc2_.push(_loc3_.Name);
        }
        else {
          _loc4_ = 0;
          while (_loc4_ < _loc2_.length) {
            if (_loc2_[_loc4_] == _loc3_.Name) {
              break;
            }
            if (_loc4_ == _loc2_.length - 1) {
              _loc2_.push(_loc3_.Name);
            }
            _loc4_++;
          }
        }
      }
    }
    return _loc2_;
  }

}
$class(ItemManager, "ddt.manager.ItemManager", {
  fields(this: ItemManager) {
    this._categorys ??= null;
    this._goodsTemplates ??= null;
    this._SuitTemplates ??= null;
    this._EquipTemplates ??= null;
    this._info ??= null;
    this._EquipSuit ??= null;
    this._playerinfo ??= null;
    this._storeCateCory ??= null;
    this._info = new EquipSuitTemplateInfo();
  },
  describe: "a:EquipSuit:flash.utils::Dictionary:readonly;a:playerInfo:ddt.data.player::PlayerInfo:readwrite;a:categorys:__AS3__.vec::Vector.<ddt.data.goods::CateCoryInfo>:readonly;a:storeCateCory:Array:readwrite;a:goodsTemplates:road7th.data::DictionaryData:readonly",
});
