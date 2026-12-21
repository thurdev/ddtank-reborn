// Gerado de `calendar/view/CalendarGrid.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DayCell } from "./DayCell";
import { CalendarModel } from "../CalendarModel";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DropShadowFilter } from "@ddt/flash/filters/DropShadowFilter";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { CalendarEvent } from "../CalendarEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CalendarManager } from "../CalendarManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { Event } from "@ddt/flash/events/Event";

export class CalendarGrid extends Sprite {
  declare _dayCells: DayCell[];
  declare _model: CalendarModel;
  declare _monthField: FilterFrameText;
  declare _enMonthField: FilterFrameText;
  declare _dateField: FilterFrameText;
  declare _todyField: FilterFrameText;
  declare _back: DisplayObject;
  declare _backGrid: Shape;
  declare _title: DisplayObject;
  declare _getButton: BaseButton;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    var _loc2_: Date = null;
    var _loc7_: DayCell = null;
    var _loc3_: Point = null;
    _loc2_ = null;
    var _loc5_: number = 0;
    var _loc6_: Date = null;
    _loc7_ = null;
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.GridBack");
    this.addChild(this._back);
    this._backGrid = new Shape();
    this._backGrid.x = 10;
    this._backGrid.y = 40;
    this._backGrid.filters = [new DropShadowFilter(1, 45, 4993566, 0.6)];
    var _loc1_: Graphics = this._backGrid.graphics;
    _loc1_.lineStyle(1, 8414016, 1, true, "normal");
    _loc1_.beginFill(16513516);
    _loc1_.drawRoundRect(0, 0, 410, 220, 16);
    _loc1_.endFill();
    this.addChild(this._backGrid);
    this._title = ComponentFactory.Instance.creatBitmap("Calendar.Grid.Title");
    this.addChild(this._title);
    _loc2_ = this._model.today;
    this._monthField = ComponentFactory.Instance.creatComponentByStylename("CalendarGrid.NumMonthField");
    this._monthField.text = String(_loc2_.month + 1);
    this.addChild(this._monthField);
    this._enMonthField = ComponentFactory.Instance.creatComponentByStylename("CalendarGrid.EnMonthField");
    this._enMonthField.text = LanguageMgr.GetTranslation("tank.calendar.grid.month" + _loc2_.month);
    this._enMonthField.x = this._monthField.x + this._monthField.width;
    this.addChild(this._enMonthField);
    this._todyField = ComponentFactory.Instance.creatComponentByStylename("CalendarGrid.TodayField");
    this._todyField.text = LanguageMgr.GetTranslation("tank.calendar.grid.today", _loc2_.fullYear, _loc2_.month + 1, _loc2_.date);
    this._todyField.text += LanguageMgr.GetTranslation("tank.calendar.grid.week" + _loc2_.day);
    this.addChild(this._todyField);
    this._getButton = ComponentFactory.Instance.creatComponentByStylename("Calendar.Grid.GetButton");
    this.addChild(this._getButton);
    _loc3_ = ComponentFactory.Instance.creatCustomObject("CalendarGrid.TopLeft");
    var _loc4_: Date = new Date();
    _loc4_.time = _loc2_.time;
    _loc4_.setDate(1);
    if (_loc4_.day != 0) {
      if (_loc4_.month > 0) {
        _loc4_.setMonth(_loc2_.month - 1, CalendarModel.getMonthMaxDay(_loc2_.month - 1, _loc2_.fullYear) - _loc4_.day + 1);
      }
      else {
        _loc4_.setFullYear(_loc2_.fullYear - 1, 11, 31 - _loc4_.day + 1);
      }
    }
    _loc5_ = 0;
    while (_loc5_ < 42) {
      _loc6_ = new Date();
      _loc6_.time = _loc4_.time + _loc5_ * CalendarModel.MS_of_Day;
      _loc7_ = new DayCell(_loc6_, this._model);
      _loc7_.x = _loc3_.x + _loc5_ % 7 * 57;
      _loc7_.y = _loc3_.y + Math.floor(_loc5_ / 7) * 26;
      this.addChild(_loc7_);
      this._dayCells.push(_loc7_);
      _loc5_++;
    }
  }

  drawLayer(): void {
  }

  addEvent(): void {
    this._model.addEventListener(CalendarEvent.TodayChanged, $m(this, "__todayChanged"));
    this._getButton.addEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
  }

  __getAward(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    CalendarManager.getInstance().reciveDayAward();
  }

  __signCountChanged(param1: Event): void {
    var _loc2_: number = this._dayCells.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this._dayCells[_loc3_].signed = this._model.hasSigned(this._dayCells[_loc3_].date);
      _loc3_++;
    }
  }

  __todayChanged(param1: Event): void {
    var _loc2_: Date = null;
    var _loc6_: Date = null;
    _loc2_ = this._model.today;
    this._monthField.text = String(_loc2_.month + 1);
    this._enMonthField.text = LanguageMgr.GetTranslation("tank.calendar.grid.month" + _loc2_.month);
    this._enMonthField.x = this._monthField.x + this._monthField.width;
    this._todyField.text = LanguageMgr.GetTranslation("tank.calendar.grid.today", _loc2_.fullYear, _loc2_.month + 1, _loc2_.date);
    this._todyField.text += LanguageMgr.GetTranslation("tank.calendar.grid.week" + _loc2_.day);
    var _loc3_: Date = new Date();
    _loc3_.time = _loc2_.time;
    _loc3_.setDate(1);
    if (_loc3_.day != 0) {
      if (_loc3_.month > 0) {
        _loc3_.setMonth(_loc2_.month - 1, CalendarModel.getMonthMaxDay(_loc2_.month - 1, _loc2_.fullYear) - _loc3_.day + 1);
      }
      else {
        _loc3_.setUTCFullYear(_loc2_.fullYear - 1, 11, 31 - _loc3_.day + 1);
      }
    }
    var _loc4_: number = this._dayCells.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new Date();
      _loc6_.time = _loc3_.time + _loc5_ * CalendarModel.MS_of_Day;
      this._dayCells[_loc5_].date = _loc6_;
      this._dayCells[_loc5_].signed = this._model.hasSigned(this._dayCells[_loc5_].date);
      _loc5_++;
    }
  }

  removeEvent(): void {
    this._model.removeEventListener(CalendarEvent.TodayChanged, $m(this, "__todayChanged"));
    this._getButton.removeEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._backGrid);
    this._backGrid = null;
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._monthField);
    this._monthField = null;
    ObjectUtils.disposeObject(this._enMonthField);
    this._enMonthField = null;
    ObjectUtils.disposeObject(this._todyField);
    this._todyField = null;
    if (this._getButton) {
      ObjectUtils.disposeObject(this._getButton);
    }
    this._getButton = null;
    var _loc1_: DayCell = this._dayCells.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._dayCells.shift();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CalendarGrid, "calendar.view.CalendarGrid", {
  implements: [Disposeable],
  fields(this: CalendarGrid) {
    this._dayCells ??= null;
    this._model ??= null;
    this._monthField ??= null;
    this._enMonthField ??= null;
    this._dateField ??= null;
    this._todyField ??= null;
    this._back ??= null;
    this._backGrid ??= null;
    this._title ??= null;
    this._getButton ??= null;
    this._dayCells = [];
  },
});
