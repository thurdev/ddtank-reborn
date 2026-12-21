// Gerado de `bagAndInfo/bag/CellMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BagCell } from "../cell/BagCell";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class CellMenu extends Sprite {
  declare _bg: Bitmap;
  declare _bg2: Bitmap;
  declare _cell: BagCell;
  declare _addpriceitem: BaseButton;
  declare _moveitem: BaseButton;
  declare _openitem: BaseButton;
  declare _useitem: BaseButton;
  declare _openBatchItem: BaseButton;
  declare _list: Sprite;

  static readonly ADDPRICE: string = "addprice";
  static readonly MOVE: string = "move";
  static readonly OPEN_CellMenu: string = "open_CellMenu";
  static readonly USE: string = "use";
  static readonly OPEN_BATCH: string = "open_batch";
  static _instance: CellMenu = null;

  constructor(param1: SingletonFoce) {
    super();
    $init(this);
    this.init();
  }

  static get instance(): CellMenu {
    if (CellMenu._instance == null) {
      CellMenu._instance = new CellMenu(new SingletonFoce());
    }
    return CellMenu._instance;
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cellMenu.CellMenuBGAsset");
    this._bg2 = ComponentFactory.Instance.creatBitmap("bagAndInfo.cellMenu.CellMenuBG2Asset");
    this.addChild(this._bg);
    this.addChild(this._bg2);
    this._list = new Sprite();
    this._list.x = 5;
    this._list.y = 5;
    this.addChild(this._list);
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.graphics.endFill();
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this._addpriceitem = ComponentFactory.Instance.creatComponentByStylename("addPriceBtn");
    this._moveitem = ComponentFactory.Instance.creatComponentByStylename("moveGoodsBtn");
    this._openitem = ComponentFactory.Instance.creatComponentByStylename("openGoodsBtn");
    this._useitem = ComponentFactory.Instance.creatComponentByStylename("useGoodsBtn");
    this._openBatchItem = ComponentFactory.Instance.creatComponentByStylename("openBatchGoodsBtn");
    this._moveitem.y = 27;
    this._addpriceitem.addEventListener(MouseEvent.CLICK, $m(this, "__addpriceClick"));
    this._moveitem.addEventListener(MouseEvent.CLICK, $m(this, "__moveClick"));
    this._openitem.addEventListener(MouseEvent.CLICK, $m(this, "__openClick"));
    this._useitem.addEventListener(MouseEvent.CLICK, $m(this, "__useClick"));
    this._openBatchItem.addEventListener(MouseEvent.CLICK, $m(this, "__openBatchClick"));
  }

  get cell(): BagCell {
    return this._cell;
  }

  __mouseClick(param1: MouseEvent): void {
    this.hide();
    SoundManager.instance.play("008");
  }

  __addpriceClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(CellMenu.ADDPRICE));
    this.hide();
  }

  __moveClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(CellMenu.MOVE));
    this.hide();
  }

  __openClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(CellMenu.OPEN_CellMenu));
    this.hide();
  }

  __useClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(CellMenu.USE));
    this.hide();
  }

  __openBatchClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(CellMenu.OPEN_BATCH));
    this.hide();
  }

  show(param1: BagCell, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: ItemTemplateInfo = null;
    this._cell = param1;
    if (this._cell == null) {
      return;
    }
    _loc4_ = this._cell.info;
    if (_loc4_ == null) {
      return;
    }
    this._bg.visible = true;
    this._bg2.visible = false;
    this._openitem.x = 0;
    this._openitem.y = 0;
    this._moveitem.x = 0;
    this._moveitem.y = 27;
    if ((_loc4_ as InventoryItemInfo).getRemainDate() <= 0) {
      this._list.addChild(this._addpriceitem);
    }
    else if (EquipType.isCardBox(_loc4_) || EquipType.isPackage(_loc4_)) {
      this._list.addChild(this._openitem);
      if (EquipType.isCanBatchHandler($as(_loc4_, InventoryItemInfo))) {
        this._list.addChild(this._openBatchItem);
        this._bg.visible = false;
        this._bg2.visible = true;
        this._openitem.x = -2;
        this._openitem.y = -2;
        this._openBatchItem.x = -2;
        this._openBatchItem.y = 27;
        this._moveitem.x = -2;
        this._moveitem.y = 56;
      }
    }
    else if (EquipType.isPetEgg(_loc4_)) {
      this._list.addChild(this._openitem);
    }
    else if (EquipType.canBeUsed(_loc4_)) {
      this._list.addChild(this._useitem);
      if (EquipType.isCard(_loc4_) && EquipType.isCanBatchHandler($as(_loc4_, InventoryItemInfo))) {
        this._list.addChild(this._openBatchItem);
        this._bg.visible = false;
        this._bg2.visible = true;
        this._useitem.x = -2;
        this._useitem.y = -2;
        this._openBatchItem.x = -2;
        this._openBatchItem.y = 27;
        this._moveitem.x = -2;
        this._moveitem.y = 56;
      }
    }
    this._list.addChild(this._moveitem);
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
    this.x = param2;
    this.y = param3;
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._list.numChildren) {
      this._list.removeChildAt(_loc1_);
      _loc1_++;
    }
    this._cell = null;
  }

  get showed(): boolean {
    return this.stage != null;
  }

}
$class(CellMenu, "bagAndInfo.bag.CellMenu", {
  fields(this: CellMenu) {
    this._bg ??= null;
    this._bg2 ??= null;
    this._cell ??= null;
    this._addpriceitem ??= null;
    this._moveitem ??= null;
    this._openitem ??= null;
    this._useitem ??= null;
    this._openBatchItem ??= null;
    this._list ??= null;
  },
  describe: "a:cell:bagAndInfo.cell::BagCell:readonly;a:showed:Boolean:readonly",
});

class SingletonFoce {
  constructor() {
    $init(this);
  }

}
$class(SingletonFoce, "bagAndInfo.bag.SingletonFoce");
