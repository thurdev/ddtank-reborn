// Gerado de `room/view/bigMapInfoPanel/DropList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { Point } from "@ddt/flash/geom/Point";
import { IntPoint } from "../../../com/pickgliss/geom/IntPoint";
import { Event } from "@ddt/flash/events/Event";
import type { ScaleUpDownImage } from "../../../com/pickgliss/ui/image/ScaleUpDownImage";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class DropList extends Sprite {
  declare _bg: ScaleUpDownImage;
  declare _scrollPanel: ScrollPanel;
  declare _list: SimpleTileList;
  declare _cells: any[];
  declare _scrollPanelRect: Rectangle;

  static readonly LARGE: string = "large";
  static readonly SMALL: string = "small";

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.room.dropListBg");
    this.addChild(this._bg);
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("asset.room.dropListPanel");
    this._scrollPanel.vScrollProxy = ScrollPanel.ON;
    this._scrollPanel.hScrollProxy = ScrollPanel.OFF;
    this.addChild(this._scrollPanel);
    this._scrollPanelRect = ComponentFactory.Instance.creatCustomObject("asset.dropList.scrollPanelRect");
    this._list = new SimpleTileList(5);
    this._list.hSpace = 4;
    this._list.vSpace = 5;
    this._cells = [];
    this._scrollPanel.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__overHandler"));
    this._scrollPanel.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__outHandler"));
  }

  set info(param1: any[]) {
    var _loc3_: number = 0;
    var _loc4_: BaseCell = null;
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: BaseCell = null;
    while (this._cells.length > 0) {
      _loc4_ = this._cells.shift();
      _loc4_.dispose();
    }
    var _loc2_: Rectangle = ComponentFactory.Instance.creatCustomObject("asset.dropList.cellRect");
    for (_loc3_ of $each(param1)) {
      _loc5_ = ItemManager.Instance.getTemplateById(_loc3_);
      _loc6_ = new BaseCell(ComponentFactory.Instance.creatBitmap("asset.room.dropCellBgAsset"), _loc5_);
      _loc6_.overBg = ComponentFactory.Instance.creatBitmap("asset.room.dropCellOverBgAsset");
      _loc6_.setContentSize(_loc2_.width, _loc2_.height);
      _loc6_.PicPos = new Point(_loc2_.x, _loc2_.y);
      this._list.addChild(_loc6_);
      this._cells.push(_loc6_);
    }
    this._scrollPanel.setView(this._list);
    this._scrollPanel.height = this._scrollPanelRect.width;
    this._scrollPanel.invalidateViewport();
  }

  __overHandler(param1: MouseEvent): void {
    this._bg.height = this._scrollPanelRect.x;
    this._scrollPanel.height = this._scrollPanelRect.height;
    this._scrollPanel.invalidateViewport();
    this._scrollPanel.viewPort.viewPosition = new IntPoint(0, 0);
    this.dispatchEvent(new Event(DropList.LARGE));
  }

  __outHandler(param1: MouseEvent): void {
    this._bg.height = this._scrollPanelRect.y;
    this._scrollPanel.height = this._scrollPanelRect.width;
    this._scrollPanel.invalidateViewport();
    this._scrollPanel.viewPort.viewPosition = new IntPoint(0, 0);
    this.dispatchEvent(new Event(DropList.SMALL));
  }

  dispose(): void {
    this._scrollPanel.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__overHandler"));
    this._scrollPanel.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__outHandler"));
    this._list.dispose();
    this._list = null;
    this._scrollPanel.dispose();
    this._scrollPanel = null;
    this._bg.dispose();
    this._bg = null;
    this._cells = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DropList, "room.view.bigMapInfoPanel.DropList", {
  implements: [Disposeable],
  fields(this: DropList) {
    this._bg ??= null;
    this._scrollPanel ??= null;
    this._list ??= null;
    this._cells ??= null;
    this._scrollPanelRect ??= null;
  },
  describe: "a:info:Array:writeonly",
});
