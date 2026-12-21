// Gerado de `calendar/view/CalendarState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ICalendar } from "./ICalendar";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { CalendarGrid } from "./CalendarGrid";
import type { SignAwardBar } from "./SignAwardBar";
import type { CalendarModel } from "../CalendarModel";

export class CalendarState extends Sprite {
  declare _calendarGrid: CalendarGrid;
  declare _awardBar: SignAwardBar;
  declare _model: CalendarModel;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
  }

  configUI(): void {
    this._calendarGrid = ComponentFactory.Instance.creatCustomObject("CalendarGrid", [this._model]);
    this.addChild(this._calendarGrid);
    this._awardBar = ComponentFactory.Instance.creatCustomObject("SignAwardBar", [this._model]);
    this.addChild(this._awardBar);
  }

  setData(param1: any = null): void {
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._calendarGrid);
    this._calendarGrid = null;
    ObjectUtils.disposeObject(this._awardBar);
    this._awardBar = null;
    this._model = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CalendarState, "calendar.view.CalendarState", {
  implements: [ICalendar],
  fields(this: CalendarState) {
    this._calendarGrid ??= null;
    this._awardBar ??= null;
    this._model ??= null;
  },
});
