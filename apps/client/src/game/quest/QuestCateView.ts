// Gerado de `quest/QuestCateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { QuestCateTitleView } from "./QuestCateTitleView";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { QuestCateListView } from "./QuestCateListView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { TaskPannelStripView } from "./TaskPannelStripView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { TaskManager } from "../ddt/manager/TaskManager";
import { TaskEvent } from "../ddt/events/TaskEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { QuestCategory } from "../ddt/data/quest/QuestCategory";

export class QuestCateView extends Sprite {
  declare ITEM_HEIGHT: number;
  declare LIST_SPACE: number;
  declare LIST_PADDING: number;
  declare _data: QuestCategory;
  declare _titleView: QuestCateTitleView;
  declare _listView: ScrollPanel;
  declare _itemList: VBox;
  declare _itemArr: any[];
  declare _isExpanded: boolean;
  declare questType: number;

  static TITLECLICKED: string = "titleClicked";
  static EXPANDED: string = "expanded";
  static COLLAPSED: string = "collapsed";
  static readonly ENABLE_CHANGE: string = "enableChange";

  constructor(param1: number = -1) {
    param1 |= 0;
    super();
    $init(this);
    this._itemArr = new Array();
    this.questType = param1;
    this.initView();
    this.initEvent();
    this.collapse();
  }

  get contentHeight(): number {
    var _loc1_: number = int(this._titleView.height);
    if (!this._isExpanded) {
      return _loc1_;
    }
    if (this._data.list.length <= QuestCateListView.MAX_LIST_LENGTH) {
      return _loc1_ + this._data.list.length * this.ITEM_HEIGHT;
    }
    return int(_loc1_ + this._listView.height);
  }

  get length(): number {
    if (this.data && this.data.list) {
      return this.data.list.length;
    }
    return 0;
  }

  get data(): QuestCategory {
    return this._data;
  }

  initView(): void {
    this._titleView = new QuestCateTitleView(this.questType);
    this._titleView.x = 0;
    this._titleView.y = 0;
    this.addChild(this._titleView);
    this._itemList = new VBox();
    this._itemList.spacing = this.LIST_SPACE;
    this._listView = ComponentFactory.Instance.creat("core.quest.QuestItemList");
    this._listView.setView(this._itemList);
    this._listView.vScrollProxy = ScrollPanel.AUTO;
    this._listView.hScrollProxy = ScrollPanel.OFF;
    this.addChild(this._listView);
    this.updateData();
  }

  set taskStyle(param1: number) {
    param1 |= 0;
    this._titleView.taskStyle = param1;
    var _loc2_: number = 0;
    while (_loc2_ < this._itemArr.length) {
      ($as(this._itemArr[_loc2_], TaskPannelStripView)).taskStyle = param1;
      _loc2_++;
    }
  }

  set y(param1: number) {
    param1 = +param1;
    super.y = param1;
  }

  initEvent(): void {
    this._titleView.addEventListener(MouseEvent.CLICK, $m(this, "__onTitleClicked"));
    this._listView.addEventListener(Event.CHANGE, $m(this, "__onListChange"));
    TaskManager.addEventListener(TaskEvent.CHANGED, $m(this, "__onQuestData"));
  }

  removeEvent(): void {
    this._titleView.removeEventListener(MouseEvent.CLICK, $m(this, "__onTitleClicked"));
    this._listView.removeEventListener(Event.CHANGE, $m(this, "__onListChange"));
    TaskManager.removeEventListener(TaskEvent.CHANGED, $m(this, "__onQuestData"));
  }

  initData(): void {
    this.updateData();
  }

  active(): boolean {
    if (this._data.list.length == 0) {
      return false;
    }
    TaskManager.currentCategory = this.questType;
    this.expand();
    this.updateView();
    this.dispatchEvent(new Event(QuestCateView.TITLECLICKED));
    return true;
  }

  __onQuestData(param1: TaskEvent): void {
    if (!TaskManager.MainFrame) {
      return;
    }
    this.updateData();
    if (this.isExpanded) {
      this.dispatchEvent(new Event(QuestCateView.TITLECLICKED));
    }
  }

  __onTitleClicked(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    TaskManager.MainFrame.currentNewCateView = null;
    if (!this._isExpanded) {
      this.active();
    }
  }

  __onListChange(param1: Event): void {
    this.updateView();
  }

  set dataProvider(param1: any[]) {
  }

  updateView(): void {
    this.updateTitleView();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get isExpanded(): boolean {
    return this._isExpanded;
  }

  collapse(): void {
    if (this._isExpanded == false) {
      return;
    }
    this._isExpanded = false;
    this._titleView.isExpanded = this._isExpanded;
    this._listView.visible = false;
    if (this._listView.parent == this) {
      this.removeChild(this._listView);
    }
    this.updateTitleView();
    this.dispatchEvent(new Event(QuestCateView.COLLAPSED));
  }

  expand(): void {
    var item: TaskPannelStripView = null;
    var hasActive: boolean = false;
    var i: TaskPannelStripView = null;
    var strip: TaskPannelStripView = null;
    this._isExpanded = true;
    this.updateData();
    this._titleView.isExpanded = this._isExpanded;
    this._listView.visible = true;
    this.addChild(this._listView);
    for (item of $each(this._itemArr)) {
      item.onShow();
    }
    this.updateTitleView();
    hasActive = false;
    for (i of $each(this._itemArr)) {
      if (i.info == TaskManager.currentNewQuest) {
        i.active();
        hasActive = true;
        break;
      }
    }
    if (!hasActive) {
      strip = $as(this._itemList.getChildAt(0), TaskPannelStripView);
      strip.active();
    }
  }

  set enable(param1: boolean) {
    if (param1) {
      this._titleView.enable = true;
    }
    else {
      this._titleView.haveNoTag();
      this._titleView.enable = false;
      this.collapse();
    }
    if (this.visible != param1) {
      this.visible = param1;
      this.dispatchEvent(new Event(QuestCateView.ENABLE_CHANGE));
    }
  }

  updateData(): void {
    var _loc1_: TaskPannelStripView = null;
    var _loc2_: boolean = false;
    var _loc3_: number = 0;
    var _loc4_: boolean = false;
    var _loc5_: TaskPannelStripView = null;
    this._data = TaskManager.getAvailableQuests(this.questType);
    if (this._data.list.length == 0 || this.questType == 4 && PlayerManager.Instance.Self.Grade < 3) {
      this.enable = false;
      return;
    }
    this.enable = true;
    this.updateTitleView();
    if (!this.isExpanded) {
      return;
    }
    if (this._data.list.length > QuestCateListView.MAX_LIST_LENGTH) {
      _loc4_ = true;
    }
    for (_loc1_ of $each(this._itemArr)) {
      _loc1_.dispose();
    }
    this._itemList.disposeAllChildren();
    this._itemArr = new Array();
    _loc2_ = false;
    _loc3_ = 0;
    while (_loc3_ < this._data.list.length) {
      _loc5_ = new TaskPannelStripView(this._data.list[_loc3_]);
      _loc5_.addEventListener(TaskEvent.CHANGED, $m(this, "__onItemActived"));
      if (_loc4_) {
        _loc5_.x = 3;
      }
      else {
        _loc5_.x = this.LIST_PADDING;
      }
      if (_loc5_.info == TaskManager.selectedQuest) {
        _loc5_.active();
        _loc2_ = true;
      }
      this._itemArr.push(_loc5_);
      this._itemList.addChild(_loc5_);
      _loc3_++;
    }
    if (!_loc2_) {
      ($as(this._itemArr[0], TaskPannelStripView)).active();
    }
    this._listView.invalidateViewport();
  }

  __onItemActived(param1: TaskEvent): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._itemList.numChildren) {
      if (($as(this._itemList.getChildAt(_loc2_), TaskPannelStripView)).info != param1.info) {
        ($as(this._itemList.getChildAt(_loc2_), TaskPannelStripView)).status = "normal";
      }
      ($as(this._itemList.getChildAt(_loc2_), TaskPannelStripView)).update();
      _loc2_++;
    }
  }

  updateTitleView(): void {
    if (this._isExpanded) {
      this._titleView.haveNoTag();
      return;
    }
    if (this._data.haveCompleted) {
      this._titleView.haveCompleted();
    }
    else if (this._data.haveRecommend) {
      this._titleView.haveRecommond();
    }
    else if (this._data.haveNew) {
      this._titleView.haveNew();
    }
    else {
      this._titleView.haveNoTag();
    }
    if (this._isExpanded) {}
  }

  dispose(): void {
    var _loc1_: TaskPannelStripView = null;
    this.removeEvent();
    this._data = null;
    if (this._titleView) {
      ObjectUtils.disposeObject(this._titleView);
    }
    this._titleView = null;
    if (this._itemList) {
      this._itemList.disposeAllChildren();
      ObjectUtils.disposeObject(this._itemList);
      this._itemList = null;
    }
    if (this._listView) {
      ObjectUtils.disposeObject(this._listView);
    }
    this._listView = null;
    while (_loc1_ = this._itemArr.pop()) {
      if (_loc1_) {
        _loc1_.removeEventListener(TaskEvent.CHANGED, $m(this, "__onItemActived"));
        _loc1_.dispose();
      }
      _loc1_ = null;
    }
    this._itemArr = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get y(): any { return super.y; }
}
$class(QuestCateView, "quest.QuestCateView", {
  implements: [Disposeable],
  fields(this: QuestCateView) {
    this.ITEM_HEIGHT = 38;
    this.LIST_SPACE = 2;
    this.LIST_PADDING = 10;
    this._data ??= null;
    this._titleView ??= null;
    this._listView ??= null;
    this._itemList ??= null;
    this._itemArr ??= null;
    this._isExpanded ??= false;
    this.questType ??= 0;
  },
  describe: "v:questType:int;a:contentHeight:int:readonly;a:length:int:readonly;a:data:ddt.data.quest::QuestCategory:readonly;a:taskStyle:int:writeonly;a:y:Number:writeonly;a:dataProvider:Array:writeonly;a:isExpanded:Boolean:readonly",
});
