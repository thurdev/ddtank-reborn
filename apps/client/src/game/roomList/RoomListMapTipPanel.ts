// Gerado de `roomList/RoomListMapTipPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MapItemView } from "./MapItemView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { SocketManager } from "../ddt/manager/SocketManager";
import { LookupEnumerate } from "./LookupEnumerate";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";

export class RoomListMapTipPanel extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _list: VBox;
  declare _itemArray: any[];
  declare _cellWidth: number;
  declare _cellheight: number;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    var $pre__cellWidth: number = 0;
    $pre__cellWidth = param1;
    var $pre__cellheight: number = 0;
    $pre__cellheight = param2;
    super(...$pre(new.target, { "_cellWidth": $pre__cellWidth, "_cellheight": $pre__cellheight }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("roomList.RoomList.tipItemBg");
    this._bg.width = this._cellWidth;
    this._bg.height = 0;
    this.addChild(this._bg);
    this._list = new VBox();
    this.addChild(this._list);
    this._itemArray = [];
  }

  addItem(param1: number): void {
    param1 |= 0;
    var _loc2_: MapItemView = new MapItemView(param1, this._cellWidth, this._cellheight);
    _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this._list.addChild(_loc2_);
    this._itemArray.push(_loc2_);
    this._bg.height += this._cellheight + 0.5;
  }

  __itemOut(param1: MouseEvent): void {
    var _loc2_: Sprite = $as(param1.target, Sprite);
    _loc2_.graphics.clear();
  }

  __itemOver(param1: MouseEvent): void {
    var _loc2_: Sprite = $as(param1.target, Sprite);
    _loc2_.graphics.beginFill(16777215, 0.7);
    _loc2_.graphics.drawRect(0, 0, this._cellWidth, this._cellheight);
    _loc2_.graphics.endFill();
  }

  __itemClick(param1: MouseEvent): void {
    var _loc2_: number = ($as(param1.target, MapItemView)).id;
    if (StateManager.currentStateType == StateType.ROOM_LIST) {
      SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, _loc2_);
    }
    else {
      SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.DUNGEON_LIST, _loc2_);
    }
    this.visible = false;
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArray.length) {
      ($as(this._itemArray[_loc1_], MapItemView)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      ($as(this._itemArray[_loc1_], MapItemView)).removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
      ($as(this._itemArray[_loc1_], MapItemView)).removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
      ($as(this._itemArray[_loc1_], MapItemView)).dispose();
      _loc1_++;
    }
    this._itemArray = [];
  }

  dispose(): void {
    this.cleanItem();
    if (this._list && this._list.parent) {
      this._list.parent.removeChild(this._list);
      this._list.dispose();
      this._list = null;
    }
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg.dispose();
      this._bg = null;
    }
  }

}
$class(RoomListMapTipPanel, "roomList.RoomListMapTipPanel", {
  implements: [Disposeable],
  fields(this: RoomListMapTipPanel) {
    this._bg ??= null;
    this._list ??= null;
    this._itemArray ??= null;
    this._cellWidth ??= 0;
    this._cellheight ??= 0;
  },
});
