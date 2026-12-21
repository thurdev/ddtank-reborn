// Gerado de `im/ConsortiaListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { ListItemEvent } from "../com/pickgliss/events/ListItemEvent";
import { ConsortionModelControl } from "../consortion/ConsortionModelControl";
import { ConsortionEvent } from "../consortion/event/ConsortionEvent";
import { IntPoint } from "../com/pickgliss/geom/IntPoint";
import type { ListPanel } from "../com/pickgliss/ui/controls/ListPanel";

export class ConsortiaListView extends Sprite {
  declare _list: ListPanel;
  declare _consortiaPlayerArray: any[];
  declare _currentItem: ConsortiaPlayerInfo;
  declare _pos: number;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._list = ComponentFactory.Instance.creat("IM.ConsortiaListPanel");
    this._list.vScrollProxy = ScrollPanel.AUTO;
    this.addChild(this._list);
    this._list.list.updateListView();
    this._list.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this.update();
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MEMBER_ADD, $m(this, "__updateList"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MEMBER_REMOVE, $m(this, "__updateList"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MEMBER_UPDATA, $m(this, "__updateList"));
  }

  __updateList(param1: ConsortionEvent): void {
    this._pos = this._list.list.viewPosition.y;
    this.update();
    var _loc2_: IntPoint = new IntPoint(0, this._pos);
    this._list.list.viewPosition = _loc2_;
  }

  __itemClick(param1: ListItemEvent): void {
    if (!this._currentItem) {
      this._currentItem = $as(param1.cellValue, ConsortiaPlayerInfo);
      this._currentItem.isSelected = true;
    }
    else if (this._currentItem != $as(param1.cellValue, ConsortiaPlayerInfo)) {
      this._currentItem.isSelected = false;
      this._currentItem = $as(param1.cellValue, ConsortiaPlayerInfo);
      this._currentItem.isSelected = true;
    }
    this._list.list.updateListView();
  }

  update(): void {
    var _loc5_: ConsortiaPlayerInfo = null;
    this._consortiaPlayerArray = [];
    this._consortiaPlayerArray = ConsortionModelControl.Instance.model.onlineConsortiaMemberList;
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < this._consortiaPlayerArray.length) {
      _loc5_ = $as(this._consortiaPlayerArray[_loc3_], ConsortiaPlayerInfo);
      if (_loc5_.IsVIP) {
        _loc1_.push(_loc5_);
      }
      else {
        _loc2_.push(_loc5_);
      }
      _loc3_++;
    }
    _loc1_ = _loc1_.sortOn("Grade", Array.NUMERIC | Array.DESCENDING);
    _loc2_ = _loc2_.sortOn("Grade", Array.NUMERIC | Array.DESCENDING);
    this._consortiaPlayerArray = _loc1_.concat(_loc2_);
    var _loc4_: any[] = ConsortionModelControl.Instance.model.offlineConsortiaMemberList;
    _loc4_ = _loc4_.sortOn("Grade", Array.NUMERIC | Array.DESCENDING);
    this._consortiaPlayerArray = this._consortiaPlayerArray.concat(_loc4_);
    this._list.vectorListModel.clear();
    this._list.vectorListModel.appendAll(this._consortiaPlayerArray);
    this._list.list.updateListView();
  }

  dispose(): void {
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MEMBER_ADD, $m(this, "__updateList"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MEMBER_REMOVE, $m(this, "__updateList"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MEMBER_UPDATA, $m(this, "__updateList"));
    if (this._list && this._list.parent) {
      this._list.parent.removeChild(this._list);
      this._list.dispose();
      this._list = null;
    }
    if (this._currentItem) {
      this._currentItem.isSelected = false;
    }
  }

}
$class(ConsortiaListView, "im.ConsortiaListView", {
  implements: [Disposeable],
  fields(this: ConsortiaListView) {
    this._list ??= null;
    this._consortiaPlayerArray ??= null;
    this._currentItem ??= null;
    this._pos ??= 0;
  },
});
