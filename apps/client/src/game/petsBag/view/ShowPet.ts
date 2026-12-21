// Gerado de `petsBag/view/ShowPet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { StarBar } from "./item/StarBar";
import { PersonalInfoDragInArea } from "../../bagAndInfo/info/PersonalInfoDragInArea";
import { PetEquipItem } from "./item/PetEquipItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellEvent } from "../../ddt/events/CellEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { PetBagController } from "../controller/PetBagController";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PetBigItem } from "./item/PetBigItem";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { Event } from "@ddt/flash/events/Event";
import type { PetInfo } from "../../pet/date/PetInfo";

export class ShowPet extends Sprite {
  declare _starBar: StarBar;
  declare _petBigItem: PetBigItem;
  declare _equipLockBitmapData: BitmapData;
  declare _vbox: VBox;
  declare _equipList: any[];
  declare _currentPetIndex: number;
  declare _dragDropArea: PersonalInfoDragInArea;

  static isPetEquip: boolean = false;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    var _loc2_: PetEquipItem = null;
    this._dragDropArea = new PersonalInfoDragInArea();
    this._equipList = new Array();
    this._vbox = ComponentFactory.Instance.creatCustomObject("petsBag.showPet.vbox");
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      _loc2_ = new PetEquipItem(_loc1_);
      _loc2_.id = _loc1_;
      _loc2_.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "doubleClickHander"));
      _loc2_.addEventListener(CellEvent.ITEM_CLICK, $m(this, "onClickHander"));
      this._vbox.addChild(_loc2_);
      this._equipList.push(_loc2_);
      _loc1_++;
    }
    this._starBar = new StarBar();
    this._starBar.x = this._vbox.x + this._vbox.width;
    this._starBar.y = 9;
    this.addChild(this._starBar);
    this._petBigItem = ComponentFactory.Instance.creat("petsBag.petBigItem");
    this._petBigItem.initTips();
    this.addChild(this._dragDropArea);
    this.addChild(this._petBigItem);
    this.addChild(this._vbox);
  }

  __showPetTip(param1: Event): void {
    if (ShowPet.isPetEquip == true) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ShowPet.Tip"));
    }
  }

  onClickHander(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    if (PlayerInfoViewControl.isOpenFromBag) {
      _loc2_ = $as(param1.data, BagCell);
      PetBagController.instance().isEquip = true;
      _loc2_.dragStart();
    }
  }

  doubleClickHander(param1: CellEvent): void {
    if (PlayerInfoViewControl.isOpenFromBag) {
      SocketManager.Instance.out.delPetEquip(PetBagController.instance().petModel.currentPetInfo.Place, param1.currentTarget.id);
    }
  }

  addPetEquip(param1: InventoryItemInfo): void {
    this.getBagCell(param1.Place).initBagCell(param1);
  }

  getBagCell(param1: number): PetEquipItem {
    param1 |= 0;
    return $as(this._equipList[param1], PetEquipItem);
  }

  delPetEquip(param1: number): void {
    param1 |= 0;
    if (this.getBagCell(param1)) {
      this.getBagCell(param1).clearBagCell();
    }
  }

  update(): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    this.clearCell();
    var _loc1_: PetInfo = PetBagController.instance().petModel.currentPetInfo;
    if (!_loc1_) {
      this._starBar.starNum(!!Boolean(_loc1_) ? int(int(_loc1_.StarLevel)) : int(int(0)));
      this._petBigItem.info = _loc1_;
      return;
    }
    this._starBar.starNum(!!Boolean(_loc1_) ? int(int(_loc1_.StarLevel)) : int(int(0)));
    this._petBigItem.info = _loc1_;
    var _loc2_: number = 0;
    while (_loc2_ < 3) {
      _loc3_ = _loc1_.equipList.get(_loc2_);
      if (_loc3_) {
        _loc4_ = $as(ItemManager.fill(_loc3_), InventoryItemInfo);
        this.addPetEquip(_loc3_);
      }
      _loc2_++;
    }
  }

  update2(param1: PetInfo): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    this.clearCell();
    var _loc2_: PetInfo = param1;
    if (!_loc2_) {
      this._starBar.starNum(!!Boolean(_loc2_) ? int(int(_loc2_.StarLevel)) : int(int(0)));
      this._petBigItem.info = _loc2_;
      return;
    }
    this._starBar.starNum(!!Boolean(_loc2_) ? int(int(_loc2_.StarLevel)) : int(int(0)));
    this._petBigItem.info = _loc2_;
    var _loc3_: number = 0;
    while (_loc3_ < 3) {
      _loc4_ = _loc2_.equipList.get(_loc3_);
      if (_loc4_) {
        _loc5_ = $as(ItemManager.fill(_loc4_), InventoryItemInfo);
        this.addPetEquip(_loc4_);
      }
      _loc3_++;
    }
  }

  removeEvent(): void {
    var _loc1_: number = this._equipList.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this.getBagCell(this._equipList[_loc2_]).removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "doubleClickHander"));
      _loc2_++;
    }
  }

  clearCell(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      this.delPetEquip(_loc1_);
      _loc1_++;
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._petBigItem) {
      ObjectUtils.disposeObject(this._petBigItem);
      this._petBigItem = null;
    }
    if (this._equipLockBitmapData) {
      ObjectUtils.disposeObject(this._equipLockBitmapData);
      this._equipLockBitmapData = null;
    }
    if (this._vbox) {
      ObjectUtils.disposeAllChildren(this._vbox);
      ObjectUtils.disposeObject(this._vbox);
      this._vbox = null;
    }
    if (this._starBar) {
      ObjectUtils.disposeObject(this._starBar);
      this._starBar = null;
    }
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(ShowPet, "petsBag.view.ShowPet", {
  implements: [Disposeable],
  fields(this: ShowPet) {
    this._starBar ??= null;
    this._petBigItem ??= null;
    this._equipLockBitmapData ??= null;
    this._vbox ??= null;
    this._equipList ??= null;
    this._currentPetIndex ??= 0;
    this._dragDropArea ??= null;
  },
});
