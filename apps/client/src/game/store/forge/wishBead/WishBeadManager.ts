// Gerado de `store/forge/wishBead/WishBeadManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { WishChangeInfo } from "./WishChangeInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { WishInfoAnalyzer } from "../../../ddt/data/analyze/WishInfoAnalyzer";

export class WishBeadManager extends EventDispatcher {
  declare wishInfoList: WishChangeInfo[];

  static readonly EQUIP_MOVE: string = "wishBead_equip_move";
  static readonly EQUIP_MOVE2: string = "wishBead_equip_move2";
  static readonly ITEM_MOVE: string = "wishBead_item_move";
  static readonly ITEM_MOVE2: string = "wishBead_item_move2";
  static _instance: WishBeadManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): WishBeadManager {
    if (WishBeadManager._instance == null) {
      WishBeadManager._instance = new WishBeadManager();
    }
    return WishBeadManager._instance;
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

  getIsEquipMatchWishBead(param1: number, param2: number, param3: boolean): boolean {
    param1 |= 0; param2 |= 0;
    switch (param1) {
      case EquipType.WISHBEAD_ATTACK:
        if (param2 == EquipType.ARM) {
          return true;
        }
        if (param3) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBeadMainView.noMatchTipTxt"));
        }
        return false;
        break;
      case EquipType.WISHBEAD_DEFENSE:
        if (param2 == EquipType.CLOTH) {
          return true;
        }
        if (param3) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBeadMainView.noMatchTipTxt2"));
        }
        return false;
        break;
      case EquipType.WISHBEAD_AGILE:
        if (param2 == EquipType.HEAD) {
          return true;
        }
        if (param3) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBeadMainView.noMatchTipTxt3"));
        }
        return false;
        break;
      default:
        return false;
    }
  }

  getwishInfo(param1: WishInfoAnalyzer): void {
    this.wishInfoList = param1._wishChangeInfo;
  }

  getWishInfoByTemplateID(param1: number, param2: number): WishChangeInfo {
    param1 |= 0; param2 |= 0;
    var _loc4_: WishChangeInfo = null;
    var _loc3_: WishChangeInfo = null;
    for (_loc4_ of $each(this.wishInfoList)) {
      if (_loc4_.OldTemplateId == param1) {
        return _loc4_;
      }
      if (_loc4_.OldTemplateId == -1 && _loc4_.CategoryID == param2) {
        _loc3_ = _loc4_;
      }
    }
    return _loc3_;
  }

}
$class(WishBeadManager, "store.forge.wishBead.WishBeadManager", {
  fields(this: WishBeadManager) {
    this.wishInfoList ??= null;
  },
  describe: "v:wishInfoList:__AS3__.vec::Vector.<store.forge.wishBead::WishChangeInfo>",
});
