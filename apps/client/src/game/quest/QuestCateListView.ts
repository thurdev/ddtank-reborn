// Gerado de `quest/QuestCateListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { TaskPannelStripView } from "./TaskPannelStripView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { TaskManager } from "../ddt/manager/TaskManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";

export class QuestCateListView extends ScrollPanel {
  declare _content: VBox;
  declare _stripArr: any[];
  declare _currentStrip: TaskPannelStripView;

  static MAX_LIST_LENGTH: number = 4;

  constructor() {
    super();
    this._stripArr = new Array();
    this.initView();
  }

  initView(): void {
  }

  set dataProvider(param1: any[]) {
    var _loc4_: TaskPannelStripView = null;
    if (param1.length == 0) {
      return;
    }
    this.height = 0;
    this.clear();
    this._content = new VBox();
    var _loc2_: boolean = false;
    if (param1.length > QuestCateListView.MAX_LIST_LENGTH) {
      _loc2_ = true;
    }
    var _loc3_: number = 0;
    while (param1[_loc3_]) {
      _loc4_ = new TaskPannelStripView(param1[_loc3_]);
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__onStripClicked"));
      this._content.addChild(_loc4_);
      this._stripArr.push(_loc4_);
      _loc3_++;
    }
    this.setView(this._content);
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  active(): void {
    var _loc1_: TaskPannelStripView = null;
    for (_loc1_ of $each(this._stripArr)) {
      if (_loc1_.info == TaskManager.selectedQuest) {
        this.gotoStrip(_loc1_);
        _loc1_.active();
        return;
      }
    }
    if (this._stripArr[0]) {
      this.gotoStrip(this._stripArr[0]);
      this._stripArr[0].active();
      return;
    }
  }

  gotoStrip(param1: TaskPannelStripView): void {
    if (this._currentStrip == param1) {
      return;
    }
    if (this._currentStrip) {
      this._currentStrip.deactive();
    }
    this._currentStrip = param1;
    TaskManager.jumpToQuest(this._currentStrip.info);
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  __onStripClicked(param1: MouseEvent): void {
    this.gotoStrip($as(param1.target, TaskPannelStripView));
  }

  clear(): void {
    var _loc1_: TaskPannelStripView = null;
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
      this._content = null;
    }
    for (_loc1_ of $each(this._stripArr)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__onStripClicked"));
      _loc1_.dispose();
      this._stripArr = new Array();
    }
  }

  dispose(): void {
    this.clear();
    this._currentStrip.dispose();
    this._currentStrip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuestCateListView, "quest.QuestCateListView", {
  fields(this: QuestCateListView) {
    this._content ??= null;
    this._stripArr ??= null;
    this._currentStrip ??= null;
  },
  describe: "a:dataProvider:Array:writeonly",
});
