// Gerado de `tryonSystem/TryonModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { EquipType } from "../ddt/data/EquipType";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";

export class TryonModel extends EventDispatcher {
  declare _playerInfo: PlayerInfo;
  declare _selectedItem: InventoryItemInfo;
  declare _items: any[];
  declare _bagItems: DictionaryData;

  constructor(param1: any[]) {
    var _loc3_: InventoryItemInfo = null;
    super();
    $init(this);
    this._items = param1;
    var _loc2_: PlayerInfo = PlayerManager.Instance.Self;
    this._playerInfo = new PlayerInfo();
    this._playerInfo.updateStyle(_loc2_.Sex, _loc2_.Hide, _loc2_.getPrivateStyle(), _loc2_.Colors, _loc2_.getSkinColor());
    this._bagItems = new DictionaryData();
    for (_loc3_ of $each(_loc2_.Bag.items)) {
      if (_loc3_.Place <= 30) {
        this._bagItems.add(_loc3_.Place, _loc3_);
      }
    }
  }

  set selectedItem(param1: InventoryItemInfo) {
    if (param1 == this._selectedItem) {
      return;
    }
    this._selectedItem = param1;
    if (EquipType.isAvatar(param1.CategoryID)) {
      this._playerInfo.setPartStyle(param1.CategoryID, param1.NeedSex, param1.TemplateID);
      if (param1.CategoryID == EquipType.FACE) {
        this._playerInfo.setSkinColor(param1.Skin);
      }
      this._bagItems.add(EquipType.CategeryIdToPlace(this._selectedItem.CategoryID)[0], this._selectedItem);
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get bagItems(): DictionaryData {
    return this._bagItems;
  }

  get items(): any[] {
    return this._items;
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

  get selectedItem(): InventoryItemInfo {
    return this._selectedItem;
  }

  dispose(): void {
    this._selectedItem = null;
    this._items = null;
    this._playerInfo = null;
    this._bagItems = null;
  }

}
$class(TryonModel, "tryonSystem.TryonModel", {
  fields(this: TryonModel) {
    this._playerInfo ??= null;
    this._selectedItem ??= null;
    this._items ??= null;
    this._bagItems ??= null;
  },
  describe: "a:selectedItem:ddt.data.goods::InventoryItemInfo:readwrite;a:bagItems:road7th.data::DictionaryData:readonly;a:items:Array:readonly;a:playerInfo:ddt.data.player::PlayerInfo:readonly",
});
