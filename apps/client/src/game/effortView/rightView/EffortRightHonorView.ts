// Gerado de `effortView/rightView/EffortRightHonorView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { EffortEvent } from "../../ddt/events/EffortEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { EffortController } from "../EffortController";
import type { GoodTip } from "../../ddt/view/tips/GoodTip";
import type { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import type { CaddyEvent } from "../../ddt/view/caddyII/CaddyEvent";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";

export class EffortRightHonorView extends Sprite {
  declare _listPanel: ListPanel;
  declare _currentSelectItem: EffortInfo;
  declare _effortRigthItemArray: any[];
  declare _currentListArray: any[];
  declare _controller: EffortController;
  declare _goodTip: GoodTip;
  declare _tipStageClickCount: number;

  static readonly GOODSCLICK: string = "goods_click_awardsItem";

  constructor(param1: EffortController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
  }

  init(): void {
    this._listPanel = ComponentFactory.Instance.creatComponentByStylename("effortView.effortHonorlistPanel");
    this._listPanel.vScrollProxy = ScrollPanel.AUTO;
    this.update();
    this._listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onListItemClick"));
    this.addChild(this._listPanel);
    EffortManager.Instance.addEventListener(EffortEvent.TYPE_CHANGED, $m(this, "__typeChanged"));
    var _loc1_: IListCell[] = this._listPanel.list.getAllCells();
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      ($as(_loc1_[_loc2_], DisplayObject)).addEventListener(EffortRightHonorView.GOODSCLICK, $m(this, "__goodsClick"));
      _loc2_++;
    }
  }

  __goodsClick(param1: CaddyEvent): void {
    this.showLinkGoodsInfo(param1.itemTemplateInfo, param1.point);
  }

  showLinkGoodsInfo(param1: ItemTemplateInfo, param2: Point, param3: number = 0): void {
    param3 >>>= 0;
    if (!this._goodTip) {
      this._goodTip = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTip");
    }
    this._goodTip.showTip(param1);
    this.setTipPos(this._goodTip, param2);
    this._tipStageClickCount = param3;
  }

  setTipPos(param1: BaseTip, param2: Point): void {
    param1.x = param2.x - param1.width;
    param1.y = param2.y - param1.height - 10;
    if (param1.y < 0) {
      param1.y = 10;
    }
    StageReferance.stage.addChild(param1);
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
  }

  __stageClickHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (this._tipStageClickCount > 0) {
      if (this._goodTip) {
        this._goodTip.parent.removeChild(this._goodTip);
      }
      if (StageReferance.stage) {
        StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClickHandler"));
      }
    }
    else {
      ++this._tipStageClickCount;
    }
  }

  __typeChanged(param1: EffortEvent): void {
    this.update();
  }

  update(): void {
    if (EffortManager.Instance.isSelf) {
      switch (this._controller.currentViewType) {
        case 0:
          this.setCurrentList(EffortManager.Instance.getHonorEfforts());
          break;
        case 1:
          this.setCurrentList(EffortManager.Instance.getCompleteHonorEfforts());
          break;
        case 2:
          this.setCurrentList(EffortManager.Instance.getInCompleteHonorEfforts());
      }
    }
    else {
      switch (this._controller.currentViewType) {
        case 0:
          this.setCurrentList(EffortManager.Instance.getTempHonorEfforts());
          break;
        case 1:
          this.setCurrentList(EffortManager.Instance.getTempCompleteHonorEfforts());
          break;
        case 2:
          this.setCurrentList(EffortManager.Instance.getTempInCompleteHonorEfforts());
      }
    }
  }

  setCurrentList(param1: any[]): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    this._currentListArray = [];
    this._effortRigthItemArray = [];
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
    EffortManager.Instance.removeEventListener(EffortEvent.TYPE_CHANGED, $m(this, "__typeChanged"));
    if (this._currentSelectItem) {
      this._currentSelectItem.isSelect = false;
    }
    if (this._goodTip && this._goodTip.parent) {
      this._goodTip.parent.removeChild(this._goodTip);
    }
    this._goodTip = null;
    var _loc1_: IListCell[] = this._listPanel.list.getAllCells();
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      ($as(_loc1_[_loc2_], DisplayObject)).removeEventListener(EffortRightHonorView.GOODSCLICK, $m(this, "__goodsClick"));
      _loc2_++;
    }
    if (this._listPanel && this._listPanel.parent) {
      this._listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__onListItemClick"));
      this._listPanel.vectorListModel.clear();
      this._listPanel.parent.removeChild(this._listPanel);
      this._listPanel.dispose();
      this._listPanel = null;
    }
  }

}
$class(EffortRightHonorView, "effortView.rightView.EffortRightHonorView", {
  implements: [Disposeable],
  fields(this: EffortRightHonorView) {
    this._listPanel ??= null;
    this._currentSelectItem ??= null;
    this._effortRigthItemArray ??= null;
    this._currentListArray ??= null;
    this._controller ??= null;
    this._goodTip ??= null;
    this._tipStageClickCount ??= 0;
  },
});
