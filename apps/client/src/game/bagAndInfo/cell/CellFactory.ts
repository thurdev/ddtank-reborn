// Gerado de `bagAndInfo/cell/CellFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is } from "@ddt/flash/as3";
import { ICellFactory } from "../../ddt/interfaces/ICellFactory";
import { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import { BagCell } from "./BagCell";
import { PersonalInfoCell } from "./PersonalInfoCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ShopPlayerCell } from "../../shop/view/ShopPlayerCell";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { LockableBagCell } from "./LockableBagCell";
import type { ICell } from "../../ddt/interfaces/ICell";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CellFactory {
  static _instance: CellFactory = null;

  constructor() {
    $init(this);
  }

  static get instance(): CellFactory {
    if (CellFactory._instance == null) {
      CellFactory._instance = new CellFactory();
    }
    return CellFactory._instance;
  }

  createBagCell(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true): ICell {
    param1 |= 0;
    var _loc4_: BagCell = new BagCell(param1, param2, param3);
    this.fillTipProp(_loc4_);
    return _loc4_;
  }

  createPersonalInfoCell(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true): ICell {
    param1 |= 0;
    var _loc4_: BagCell = new PersonalInfoCell(param1, param2, param3);
    this.fillTipProp(_loc4_);
    return _loc4_;
  }

  createShopPlayerItemCell(): ICell {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 45, 45);
    _loc1_.graphics.endFill();
    var _loc2_: ShopPlayerCell = new ShopPlayerCell(_loc1_);
    this.fillTipProp(_loc2_);
    return _loc2_;
  }

  createShopCartItemCell(): ICell {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 50, 50);
    _loc1_.graphics.endFill();
    var _loc2_: ShopPlayerCell = new ShopPlayerCell(_loc1_);
    this.fillTipProp(_loc2_);
    return _loc2_;
  }

  createShopColorItemCell(): ICell {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 90, 90);
    _loc1_.graphics.endFill();
    var _loc2_: ShopPlayerCell = new ShopPlayerCell(_loc1_);
    this.fillTipProp(_loc2_);
    return _loc2_;
  }

  createShopItemCell(param1: DisplayObject, param2: ItemTemplateInfo = null, param3: boolean = true, param4: boolean = true): ICell {
    var _loc5_: ShopItemCell = new ShopItemCell(param1, param2, param3, param4);
    this.fillTipProp(_loc5_);
    return _loc5_;
  }

  fillTipProp(param1: ICell): void {
    param1.tipDirctions = "7,6,2,1,5,4,0,3,6";
    param1.tipGapV = 10;
    param1.tipGapH = 10;
    param1.tipStyle = "core.GoodsTip";
  }

  createWeeklyItemCell(param1: DisplayObject, param2: number): ICell {
    param2 |= 0;
    var _loc5_: ShopCarItemInfo = null;
    var _loc3_: any = ShopManager.Instance.getShopItemByGoodsID(param2);
    if (!_loc3_) {
      _loc3_ = ItemManager.Instance.getTemplateById(param2);
    }
    var _loc4_: ShopPlayerCell = new ShopPlayerCell(param1);
    if ($is(_loc3_, ItemTemplateInfo)) {
      _loc4_.info = _loc3_;
    }
    if ($is(_loc3_, ShopItemInfo)) {
      _loc5_ = new ShopCarItemInfo(_loc3_.GoodsID, _loc3_.TemplateID);
      ObjectUtils.copyProperties(_loc5_, _loc3_);
      _loc4_.shopItemInfo = _loc5_;
    }
    ShowTipManager.Instance.removeTip(_loc4_);
    return _loc4_;
  }

  creteLockableBagCell(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null): ICell {
    param1 |= 0;
    var _loc5_: LockableBagCell = new LockableBagCell(param1, param2, param3, param4);
    this.fillTipProp(_loc5_);
    return _loc5_;
  }

}
$class(CellFactory, "bagAndInfo.cell.CellFactory", {
  implements: [ICellFactory],
});
