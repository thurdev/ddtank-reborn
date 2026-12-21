// Gerado de `AvatarCollection/view/AvatarCollectionUnitView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { AvatarCollectionManager } from "../AvatarCollectionManager";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { IntPoint } from "../../com/pickgliss/geom/IntPoint";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AvatarCollectionRightView } from "./AvatarCollectionRightView";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { IListModel } from "../../com/pickgliss/ui/controls/list/IListModel";

export class AvatarCollectionUnitView extends Sprite {
  declare _index: number;
  declare _rightView: AvatarCollectionRightView;
  declare _selectedBtn: SelectedButton;
  declare _bg: Bitmap;
  declare _list: ListPanel;
  declare _dataList: any[];
  declare _selectedValue: AvatarCollectionUnitVo;
  declare _isFilter: boolean;
  declare _isBuyFilter: boolean;

  static readonly SELECTED_CHANGE: string = "avatarCollectionUnitView_selected_change";

  constructor(param1: number, param2: AvatarCollectionRightView) {
    param1 |= 0;
    super();
    $init(this);
    this._index = param1;
    this._rightView = param2;
    this.initView();
    this.initEvent();
    this.initData();
    this.initStatus();
  }

  set isBuyFilter(param1: boolean) {
    this._isBuyFilter = param1;
    if (this._isBuyFilter) {
      this._isFilter = false;
    }
    this.refreshList();
  }

  set isFilter(param1: boolean) {
    this._isFilter = param1;
    if (this._isFilter) {
      this._isBuyFilter = false;
    }
    this.refreshList();
  }

  initStatus(): void {
    if (this._index == 1) {
      this.extendSelecteTheFirst();
    }
  }

  initView(): void {
    this._selectedBtn = this.getSelectedBtn();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.avatarColl.selectUnitBg");
    this._bg.visible = false;
    this._list = ComponentFactory.Instance.creatComponentByStylename("avatarColl.unitCellList");
    this._list.visible = false;
    this.addChild(this._selectedBtn);
    this.addChild(this._bg);
    this.addChild(this._list);
  }

  initEvent(): void {
    this._selectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"), false, 0, true);
    this._list.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    AvatarCollectionManager.instance.addEventListener(AvatarCollectionManager.REFRESH_VIEW, $m(this, "toDoRefresh"));
  }

  initData(): void {
    this._dataList = this.getDataList();
    this._list.vectorListModel.clear();
    this._list.vectorListModel.appendAll(this._dataList);
    this._list.list.updateListView();
  }

  toDoRefresh(param1: Event): void {
    this.refreshList();
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    this._selectedValue = $as(param1.cellValue, AvatarCollectionUnitVo);
    if (this._rightView) {
      this._rightView.refreshView(this._selectedValue);
    }
  }

  clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.extendSelecteTheFirst();
    this.dispatchEvent(new Event(AvatarCollectionUnitView.SELECTED_CHANGE));
  }

  extendSelecteTheFirst(): void {
    this.extendHandler();
    this.autoSelect();
  }

  extendHandler(): void {
    this._bg.visible = true;
    this._list.visible = true;
    this._selectedBtn.enable = false;
  }

  autoSelect(): void {
    var _loc3_: number = 0;
    var _loc4_: IntPoint = null;
    var _loc1_: IListModel = this._list.list.model;
    var _loc2_: number = _loc1_.getSize();
    if (_loc2_ > 0) {
      if (!this._selectedValue) {
        this._selectedValue = $as(_loc1_.getElementAt(0), AvatarCollectionUnitVo);
      }
      _loc3_ = _loc1_.indexOf(this._selectedValue);
      _loc4_ = new IntPoint(0, _loc1_.getCellPosFromIndex(_loc3_));
      this._list.list.viewPosition = _loc4_;
      this._list.list.currentSelectedIndex = _loc3_;
    }
    else {
      this._selectedValue = null;
    }
    this._rightView.refreshView(this._selectedValue);
  }

  unextendHandler(): void {
    this._selectedBtn.selected = false;
    this._selectedBtn.enable = true;
    this._bg.visible = false;
    this._list.visible = false;
  }

  refreshList(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc1_: any[] = [];
    if (this._isFilter) {
      _loc2_ = this._dataList.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        if (($as(this._dataList[_loc3_], AvatarCollectionUnitVo)).canActivityCount > 0) {
          _loc1_.push(this._dataList[_loc3_]);
        }
        _loc3_++;
      }
    }
    else if (this._isBuyFilter) {
      _loc4_ = this._dataList.length;
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        if (($as(this._dataList[_loc5_], AvatarCollectionUnitVo)).canBuyCount > 0) {
          _loc1_.push(this._dataList[_loc5_]);
        }
        _loc5_++;
      }
    }
    else {
      _loc1_ = this._dataList;
    }
    this._list.vectorListModel.clear();
    this._list.vectorListModel.appendAll(_loc1_);
    this._list.list.updateListView();
    if (this._selectedValue && _loc1_.indexOf(this._selectedValue) == -1) {
      this._selectedValue = null;
    }
    if (this._list.visible) {
      this.autoSelect();
    }
  }

  getDataList(): any[] {
    var _loc1_: any[] = null;
    switch (this._index) {
      case 1:
        _loc1_ = AvatarCollectionManager.instance.maleUnitList;
        break;
      case 2:
        _loc1_ = AvatarCollectionManager.instance.femaleUnitList;
        break;
      default:
        _loc1_ = [];
    }
    return Boolean(_loc1_) ? _loc1_ : [];
  }

  getSelectedBtn(): SelectedButton {
    var _loc1_: SelectedButton = null;
    switch (this._index) {
      case 1:
        _loc1_ = ComponentFactory.Instance.creatComponentByStylename("avatarColl.maleBtn");
        break;
      case 2:
        _loc1_ = ComponentFactory.Instance.creatComponentByStylename("avatarColl.femaleBtn");
    }
    return _loc1_;
  }

  get height(): number {
    if (this._selectedBtn && this._bg) {
      if (this._bg.visible) {
        return this._bg.y + this._bg.height;
      }
      return this._selectedBtn.height;
    }
    return super.height;
  }

  removeEvent(): void {
    this._selectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    this._list.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    AvatarCollectionManager.instance.removeEventListener(AvatarCollectionManager.REFRESH_VIEW, $m(this, "toDoRefresh"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._rightView = null;
    this._selectedBtn = null;
    this._bg = null;
    this._list = null;
    this._dataList = null;
    this._selectedValue = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(AvatarCollectionUnitView, "AvatarCollection.view.AvatarCollectionUnitView", {
  implements: [Disposeable],
  fields(this: AvatarCollectionUnitView) {
    this._index ??= 0;
    this._rightView ??= null;
    this._selectedBtn ??= null;
    this._bg ??= null;
    this._list ??= null;
    this._dataList ??= null;
    this._selectedValue ??= null;
    this._isFilter = false;
    this._isBuyFilter = false;
  },
  describe: "a:isBuyFilter:Boolean:writeonly;a:isFilter:Boolean:writeonly;a:height:Number:readonly",
});
