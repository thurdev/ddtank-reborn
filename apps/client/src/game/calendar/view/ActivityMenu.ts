// Gerado de `calendar/view/ActivityMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ActivityCell } from "./ActivityCell";
import { CalendarModel } from "../CalendarModel";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CalendarManager } from "../CalendarManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { ActivityContentHolder } from "./ActivityContentHolder";
import type { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";

export class ActivityMenu extends Sprite {
  declare _cells: ActivityCell[];
  declare _model: CalendarModel;
  declare _contentHolder: ActivityContentHolder;
  declare _selectedItem: ActivityCell;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
  }

  cleanCells(): void {
    var _loc1_: ActivityCell = this._cells.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      _loc1_ = this._cells.shift();
    }
  }

  setActivityDate(param1: Date): void {
    var _loc5_: ActiveEventsInfo = null;
    var _loc6_: ActivityCell = null;
    this.cleanCells();
    var _loc2_: number = this._model.eventActives.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc5_ = this._model.eventActives[_loc4_];
      if (this.isAfterToday(param1) && _loc5_.IsAdvance && this.isInValidDate(param1, _loc5_) || this.isBeforeToday(param1) && this.isInValidDate(param1, _loc5_)) {
        _loc6_ = new ActivityCell(_loc5_);
        _loc6_.y = _loc4_ * 44;
        _loc6_.addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
        this.addChild(_loc6_);
        this._cells.push(_loc6_);
      }
      _loc4_++;
    }
    if (this._cells.length > 0) {
      this.setSeletedItem(this._cells[0]);
      this._contentHolder.visible = true;
    }
    else if (param1.time != this._model.today.time) {
      this._contentHolder.visible = false;
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.calendar.NoneActivity"));
    }
    else {
      this._contentHolder.visible = false;
    }
  }

  isInValidDate(param1: Date, param2: ActiveEventsInfo): boolean {
    var _loc3_: Date = new Date(param1.fullYear, param1.month, param1.date);
    var _loc4_: Date = new Date(param2.start.fullYear, param2.start.month, param2.start.date);
    var _loc5_: Date = new Date(param2.end.fullYear, param2.end.month, param2.end.date);
    if (_loc3_.time <= _loc5_.time && _loc3_.time >= _loc4_.time) {
      return true;
    }
    return false;
  }

  isBeforeToday(param1: Date): boolean {
    var _loc2_: Date = new Date(param1.fullYear, param1.month, param1.date);
    return _loc2_ <= TimeManager.Instance.Now();
  }

  isAfterToday(param1: Date): boolean {
    var _loc2_: Date = new Date(param1.fullYear, param1.month, param1.date);
    return _loc2_ > TimeManager.Instance.Now();
  }

  configUI(): void {
    this._contentHolder = ComponentFactory.Instance.creatCustomObject("ActivityContentHolder");
  }

  setSeletedItem(param1: ActivityCell): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param1 != this._selectedItem) {
      if (this._selectedItem) {
        this._selectedItem.selected = false;
      }
      this._selectedItem = param1;
      this._selectedItem.selected = true;
      this._contentHolder.setContent(this._selectedItem.info);
      this.addChildAt(this._contentHolder, 0);
      _loc2_ = this._cells.indexOf(this._selectedItem);
      _loc3_ = this._cells.length;
      _loc4_ = 0;
      while (_loc4_ < _loc3_) {
        if (_loc4_ <= _loc2_) {
          this._cells[_loc4_].y = _loc4_ * 44;
        }
        else {
          this._cells[_loc4_].y = _loc4_ * 44 + this._contentHolder.height - 10;
        }
        _loc4_++;
      }
      this._contentHolder.y = this._selectedItem.y + 32;
    }
  }

  __cellClick(param1: MouseEvent): void {
    var _loc2_: ActivityCell = $as(param1.currentTarget, ActivityCell);
    this.setSeletedItem(_loc2_);
    CalendarManager.getInstance().setState(CalendarModel.Activity, _loc2_.info);
    SoundManager.instance.play("008");
  }

  get height(): number {
    var _loc1_: number = 0;
    if (this._cells.length == 1) {
      _loc1_ = int(this._contentHolder.y + this._contentHolder.height);
    }
    else if (this._cells.length > 0) {
      _loc1_ = int(44 * this._cells.length + this._contentHolder.height - 8);
    }
    return _loc1_;
  }

  showByQQ(param1: number): void {
    param1 |= 0;
    var _loc2_: ActivityCell = null;
    for (_loc2_ of $each(this._cells)) {
      if (_loc2_.info.ActiveID == param1) {
        _loc2_.dispatchEvent(new MouseEvent(MouseEvent.CLICK));
        _loc2_.openCell();
        this._contentHolder.visible = true;
        break;
      }
    }
  }

  dispose(): void {
    var _loc1_: ActivityCell = this._cells.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      _loc1_ = this._cells.shift();
    }
    ObjectUtils.disposeObject(this._contentHolder);
    this._contentHolder = null;
    this._selectedItem = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ActivityMenu, "calendar.view.ActivityMenu", {
  implements: [Disposeable],
  fields(this: ActivityMenu) {
    this._cells ??= null;
    this._model ??= null;
    this._contentHolder ??= null;
    this._selectedItem ??= null;
    this._cells = [];
  },
  describe: "a:height:Number:readonly",
});
