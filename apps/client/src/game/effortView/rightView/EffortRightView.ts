// Gerado de `effortView/rightView/EffortRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { EffortEvent } from "../../ddt/events/EffortEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { EffortController } from "../EffortController";

export class EffortRightView extends Sprite {
  declare _listPanel: ListPanel;
  declare _currentSelectItem: EffortInfo;
  declare _currentListArray: any[];
  declare _controller: EffortController;

  constructor(param1: EffortController) {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._listPanel = ComponentFactory.Instance.creatComponentByStylename("effortView.effortlistPanel");
    this._listPanel.vScrollProxy = ScrollPanel.AUTO;
    this.getNearCompleteEfforts(EffortManager.Instance.currentEffortList);
    this._listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onListItemClick"));
    this.addChild(this._listPanel);
  }

  initEvent(): void {
    EffortManager.Instance.addEventListener(EffortEvent.LIST_CHANGED, $m(this, "__listChanged"));
  }

  __listChanged(param1: EffortEvent): void {
    this.getNearCompleteEfforts(EffortManager.Instance.currentEffortList);
  }

  getNearCompleteEfforts(param1: any[]): void {
    if (EffortManager.Instance.isSelf) {
      this.getSelfNearCompleteEfforts(param1);
    }
    else {
      this.getOtherNearCompleteEfforts(param1);
    }
  }

  getSelfNearCompleteEfforts(param1: any[]): void {
    var _loc4_: any[] = null;
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (($as(param1[_loc3_], EffortInfo)).CompleteStateInfo) {
        _loc4_ = [];
        _loc4_ = EffortManager.Instance.getCompleteNextEffort(param1[_loc3_].ID);
        if (_loc4_[0]) {
          _loc2_.push(_loc4_[_loc4_.length - 1]);
        }
      }
      else {
        _loc2_.push(param1[_loc3_]);
      }
      _loc3_++;
    }
    this.setCurrentList(_loc2_);
  }

  getOtherNearCompleteEfforts(param1: any[]): void {
    var _loc4_: any[] = null;
    var _loc2_: any[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (EffortManager.Instance.tempEffortIsComplete(($as(param1[_loc3_], EffortInfo)).ID)) {
        _loc4_ = [];
        _loc4_ = EffortManager.Instance.getTempCompleteNextEffort(param1[_loc3_].ID);
        if (_loc4_[0]) {
          _loc2_.push(_loc4_[_loc4_.length - 1]);
        }
      }
      else {
        _loc2_.push(param1[_loc3_]);
      }
      _loc3_++;
    }
    this.setCurrentList(_loc2_);
  }

  setCurrentList(param1: any[]): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    this._currentListArray = [];
    var _loc2_: any[] = param1;
    var _loc3_: any[] = [];
    _loc2_.sortOn("ID", Array.DESCENDING);
    if (EffortManager.Instance.isSelf) {
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        if (($as(_loc2_[_loc4_], EffortInfo)).CompleteStateInfo) {
          this._currentListArray.unshift(_loc2_[_loc4_]);
        }
        else {
          _loc3_.unshift(_loc2_[_loc4_]);
        }
        _loc4_++;
      }
      this._currentListArray = this._currentListArray.concat(_loc3_);
    }
    else {
      _loc5_ = 0;
      while (_loc5_ < _loc2_.length) {
        if (EffortManager.Instance.tempEffortIsComplete(_loc2_[_loc5_].ID)) {
          this._currentListArray.unshift(_loc2_[_loc5_]);
        }
        else {
          _loc3_.unshift(_loc2_[_loc5_]);
        }
        _loc5_++;
      }
      this._currentListArray = this._currentListArray.concat(_loc3_);
    }
    this.updateCurrentList();
  }

  updateCurrentList(): void {
    this._listPanel.vectorListModel.clear();
    this._listPanel.vectorListModel.appendAll(this._currentListArray);
    this._listPanel.list.updateListView();
  }

  __onListItemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    if (!this._currentSelectItem) {
      this._currentSelectItem = $as(param1.cellValue, EffortInfo);
    }
    if (this._currentSelectItem != $as(param1.cellValue, EffortInfo)) {
      this._currentSelectItem.isSelect = false;
    }
    this._currentSelectItem = $as(param1.cellValue, EffortInfo);
    this._currentSelectItem.isSelect = true;
    this._listPanel.list.updateListView();
  }

  dispose(): void {
    if (this._currentSelectItem) {
      this._currentSelectItem.isSelect = false;
    }
    EffortManager.Instance.removeEventListener(EffortEvent.LIST_CHANGED, $m(this, "__listChanged"));
    if (this._listPanel && this._listPanel.parent) {
      this._listPanel.vectorListModel.clear();
      this._listPanel.parent.removeChild(this._listPanel);
      this._listPanel.dispose();
      this._listPanel = null;
    }
  }

}
$class(EffortRightView, "effortView.rightView.EffortRightView", {
  implements: [Disposeable],
  fields(this: EffortRightView) {
    this._listPanel ??= null;
    this._currentSelectItem ??= null;
    this._currentListArray ??= null;
    this._controller ??= null;
  },
});
