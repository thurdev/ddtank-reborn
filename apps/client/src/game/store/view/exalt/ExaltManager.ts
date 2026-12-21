// Gerado de `store/view/exalt/ExaltManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipType } from "../../../ddt/data/EquipType";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";

export class ExaltManager extends EventDispatcher {
  static readonly EQUIP_MOVE: string = "exalt_equip_move";
  static readonly EQUIP_MOVE2: string = "exalt_equip_move2";
  static readonly ITEM_MOVE: string = "exalt_item_move";
  static readonly ITEM_MOVE2: string = "exalt_item_move2";
  static _instance: ExaltManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): ExaltManager {
    if (ExaltManager._instance == null) {
      ExaltManager._instance = new ExaltManager();
    }
    return ExaltManager._instance;
  }

  getCanWishBeadData(): BagInfo {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc1_: DictionaryData = PlayerManager.Instance.Self.Bag.items;
    var _loc2_: BagInfo = new BagInfo(BagInfo.EQUIPBAG, 21);
    var _loc3_: any[] = new Array();
    for (_loc4_ of $each(_loc1_)) {
      if (_loc4_.StrengthenLevel >= 12 && (_loc4_.CategoryID == EquipType.ARM || _loc4_.CategoryID == EquipType.CLOTH || _loc4_.CategoryID == EquipType.HEAD)) {
        if (_loc4_.Place < 17) {
          _loc2_.addItem(_loc4_);
        }
        else {
          _loc3_.push(_loc4_);
        }
      }
    }
    for (_loc5_ of $each(_loc3_)) {
      _loc2_.addItem(_loc5_);
    }
    return _loc2_;
  }

  getWishBeadItemData(): BagInfo {
    var _loc3_: InventoryItemInfo = null;
    var _loc1_: DictionaryData = PlayerManager.Instance.Self.PropBag.items;
    var _loc2_: BagInfo = new BagInfo(BagInfo.PROPBAG, 21);
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.TemplateID == EquipType.WISHBEAD_ATTACK || _loc3_.TemplateID == EquipType.WISHBEAD_DEFENSE || _loc3_.TemplateID == EquipType.WISHBEAD_AGILE) {
        _loc2_.addItem(_loc3_);
      }
    }
    return _loc2_;
  }

}
$class(ExaltManager, "store.view.exalt.ExaltManager");
