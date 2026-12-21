// Gerado de `changeColor/ChangeColorModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { SelfInfo } from "../ddt/data/player/SelfInfo";
import { BagInfo } from "../ddt/data/BagInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BagEvent } from "../ddt/events/BagEvent";
import { EquipType } from "../ddt/data/EquipType";
import { ChangeColorCellEvent } from "./ChangeColorCellEvent";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class ChangeColorModel extends EventDispatcher {
  declare _colorEditableThings: DictionaryData;
  declare _self: SelfInfo;
  declare _currentItem: InventoryItemInfo;
  declare _oldHideHat: boolean;
  declare _oldHideGlass: boolean;
  declare _oldHideSuit: boolean;
  declare _changed: boolean;
  declare _tempColor: string;
  declare _tempSkin: string;
  declare _equipBag: BagInfo;
  declare place: number;
  declare colorEditableBag: BagInfo;
  declare initColor: string;
  declare initSkinColor: string;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._self = new SelfInfo();
    this._self.beginChanges();
    this._self.Sex = PlayerManager.Instance.Self.Sex;
    this._self.Hide = PlayerManager.Instance.Self.Hide;
    this._self.Style = PlayerManager.Instance.Self.getPrivateStyle();
    this._self.Colors = PlayerManager.Instance.Self.Colors;
    this._self.Skin = PlayerManager.Instance.Self.Skin;
    this._self.commitChanges();
    this._oldHideHat = this._self.getHatHide();
    this._oldHideGlass = this._self.getGlassHide();
    this._oldHideSuit = this._self.getSuitesHide();
    this._equipBag = PlayerManager.Instance.Self.Bag;
    this.colorEditableBag = new BagInfo(BagInfo.EQUIPBAG, 76);
    this._colorEditableThings = new DictionaryData();
    this.colorEditableBag.items = this._colorEditableThings;
    this.getColorEditableThings();
    this.initEvents();
  }

  initEvents(): void {
    this._equipBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateItem"));
  }

  removeEvents(): void {
    this._equipBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateItem"));
  }

  __updateItem(param1: BagEvent): void {
    var _loc2_: Dictionary = param1.changedSlots;
    param1.stopImmediatePropagation();
    this.colorEditableBag.dispatchEvent(new BagEvent(BagEvent.UPDATE, _loc2_));
  }

  getColorEditableThings(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(this._equipBag.items)) {
      if (_loc2_.Place > BagInfo.PERSONAL_EQUIP_COUNT) {
        if ((EquipType.isEditable(_loc2_) || _loc2_.CategoryID == EquipType.FACE) && _loc2_.getRemainDate() > 0) {
          this._colorEditableThings.add(_loc1_++, _loc2_);
        }
      }
    }
  }

  savaItemInfo(): void {
    this._tempColor = this._currentItem.Color;
    this._tempSkin = this._currentItem.Skin;
  }

  restoreItem(): void {
    if (this._currentItem) {
      this._currentItem.Color = this._tempColor;
      this._currentItem.Skin = this._tempSkin;
    }
  }

  get colorEditableThings(): DictionaryData {
    return this._colorEditableThings;
  }

  set self(param1: SelfInfo) {
  }

  get self(): SelfInfo {
    return this._self;
  }

  set currentItem(param1: InventoryItemInfo) {
    this._currentItem = param1;
  }

  findBodyThingByCategoryID(param1: number): InventoryItemInfo {
    param1 |= 0;
    return this._equipBag.findFirstItem(param1);
  }

  get currentItem(): InventoryItemInfo {
    return this._currentItem;
  }

  set changed(param1: boolean) {
    this._changed = param1;
    this.dispatchEvent(new Event(ChangeColorCellEvent.SETCOLOR));
  }

  get changed(): boolean {
    return this._changed;
  }

  get oldHideHat(): boolean {
    return this._oldHideHat;
  }

  get oldHideGlass(): boolean {
    return this._oldHideGlass;
  }

  get oldHideSuit(): boolean {
    return this._oldHideSuit;
  }

  unlockAll(): void {
    this._equipBag.unLockAll();
  }

  clear(): void {
    this.restoreItem();
    this.removeEvents();
    this._colorEditableThings = null;
    this._equipBag = null;
    this._self = null;
    this.initColor = null;
    this.initSkinColor = null;
  }

}
$class(ChangeColorModel, "changeColor.ChangeColorModel", {
  fields(this: ChangeColorModel) {
    this._colorEditableThings ??= null;
    this._self ??= null;
    this._currentItem ??= null;
    this._oldHideHat ??= false;
    this._oldHideGlass ??= false;
    this._oldHideSuit ??= false;
    this._changed = false;
    this._tempColor = "";
    this._tempSkin = "";
    this._equipBag ??= null;
    this.place = -1;
    this.colorEditableBag ??= null;
    this.initColor ??= null;
    this.initSkinColor ??= null;
  },
  describe: "v:place:int;v:colorEditableBag:ddt.data::BagInfo;v:initColor:String;v:initSkinColor:String;a:colorEditableThings:road7th.data::DictionaryData:readonly;a:self:ddt.data.player::SelfInfo:readwrite;a:currentItem:ddt.data.goods::InventoryItemInfo:readwrite;a:changed:Boolean:readwrite;a:oldHideHat:Boolean:readonly;a:oldHideGlass:Boolean:readonly;a:oldHideSuit:Boolean:readonly",
});
