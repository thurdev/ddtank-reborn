// Gerado de `store/view/shortcutBuy/ShortcutBuyList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { ShortcutBuyCell } from "./ShortcutBuyCell";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class ShortcutBuyList extends Sprite {
  declare _list: SimpleTileList;
  declare _cells: ShortcutBuyCell[];
  declare _cow: number;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: any[]): void {
    this._cow = int(Math.ceil(param1.length / 4));
    this.init();
    this.createCells(param1);
  }

  init(): void {
    this._cells = [];
    this._list = new SimpleTileList(4);
    this._list.hSpace = 30;
    this._list.vSpace = 40;
    this.addChild(this._list);
  }

  get height(): number {
    return this._list.height;
  }

  createCells(param1: any[]): void {
    var _loc4_: ShortcutBuyCell = null;
    var _loc3_: ItemTemplateInfo = null;
    _loc4_ = null;
    this._list.beginChanges();
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = ItemManager.Instance.getTemplateById(param1[_loc2_]);
      _loc4_ = new ShortcutBuyCell(_loc3_);
      _loc4_.info = _loc3_;
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "cellClickHandler"));
      _loc4_.buttonMode = true;
      _loc4_.showBg();
      this._list.addChild(_loc4_);
      this._cells.push(_loc4_);
      _loc2_++;
    }
    this._list.commitChanges();
  }

  shine(): void {
    var _loc1_: ShortcutBuyCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.hideBg();
      _loc1_.startShine();
    }
  }

  noShine(): void {
    var _loc1_: ShortcutBuyCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.stopShine();
      _loc1_.showBg();
    }
  }

  cellClickHandler(param1: MouseEvent): void {
    var _loc2_: ShortcutBuyCell = null;
    SoundManager.instance.play("008");
    for (_loc2_ of $each(this._cells)) {
      _loc2_.selected = false;
      this.noShine();
    }
    (param1.currentTarget as ShortcutBuyCell).selected = true;
    this.dispatchEvent(new Event(Event.SELECT));
  }

  get selectedItemID(): number {
    var _loc1_: ShortcutBuyCell = null;
    for (_loc1_ of $each(this._cells)) {
      if (_loc1_.selected) {
        return _loc1_.info.TemplateID;
      }
    }
    return -1;
  }

  set selectedItemID(param1: number) {
    param1 |= 0;
    var _loc2_: ShortcutBuyCell = null;
    for (_loc2_ of $each(this._cells)) {
      if (_loc2_.info.TemplateID == param1) {
        _loc2_.selected = true;
        return;
      }
    }
  }

  dispose(): void {
    var _loc1_: ShortcutBuyCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "cellClickHandler"));
      ObjectUtils.disposeObject(_loc1_);
    }
    this._cells = null;
    this._list.disposeAllChildren();
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ShortcutBuyList, "store.view.shortcutBuy.ShortcutBuyList", {
  implements: [Disposeable],
  fields(this: ShortcutBuyList) {
    this._list ??= null;
    this._cells ??= null;
    this._cow ??= 0;
  },
  describe: "a:height:Number:readonly;a:selectedItemID:int:readwrite",
});
