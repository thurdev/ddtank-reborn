// Gerado de `petsBag/view/item/PetEquipItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { ShineObject } from "../../../ddt/command/ShineObject";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ShowPet } from "../ShowPet";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class PetEquipItem extends Sprite {
  declare _back: Bitmap;
  declare _cell: BagCell;
  declare id: number;
  declare _shiner: ShineObject;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this.initView(param1);
  }

  initView(param1: number): void {
    param1 |= 0;
    this._back = ComponentFactory.Instance.creat("assets.petsBag.equip" + String(param1));
    this.addChild(this._back);
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "onDoubleClick"));
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "onClick"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.petBagSystem.cellShine"));
    this._shiner.x = -5;
    this._shiner.y = -4;
    this._shiner.width = 48;
    this._shiner.height = 48;
    this.addChild(this._shiner);
    this._shiner.mouseEnabled = false;
    this._shiner.mouseChildren = false;
  }

  shinePlay(): void {
    this._shiner.shine();
  }

  shineStop(): void {
    this._shiner.stopShine();
  }

  onClick(param1: InteractiveEvent): void {
    if (this._cell) {
      this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, this._cell));
    }
  }

  onDoubleClick(param1: InteractiveEvent): void {
    SoundManager.instance.playButtonSound();
    if (this._cell) {
      this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, this));
    }
  }

  initBagCell(param1: InventoryItemInfo): void {
    this.clearBagCell();
    ShowPet.isPetEquip = true;
    this._cell = new BagCell(0, param1);
    this._cell.allowDrag = true;
    this.addChild(this._cell);
  }

  clearBagCell(): void {
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
      this._cell = null;
    }
  }

  dispose(): void {
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "onDoubleClick"));
    this.clearBagCell();
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
    }
  }

}
$class(PetEquipItem, "petsBag.view.item.PetEquipItem", {
  fields(this: PetEquipItem) {
    this._back ??= null;
    this._cell ??= null;
    this.id ??= 0;
    this._shiner ??= null;
  },
  describe: "v:id:int",
});
