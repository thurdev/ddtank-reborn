// Gerado de `calendar/view/CalendarFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { CalendarModel } from "../CalendarModel";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CalendarManager } from "../CalendarManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ICalendar } from "./ICalendar";
import type { ActivityList } from "./ActivityList";
import type { LuckyNumBar } from "./LuckyNumBar";
import type { Event } from "@ddt/flash/events/Event";

export class CalendarFrame extends Frame {
  declare _model: CalendarModel;
  declare _stateback: DisplayObject;
  declare _activityback: DisplayObject;
  declare _currentState: ICalendar;
  declare _state: number;
  declare _activityList: ActivityList;
  declare _titlebitmap: DisplayObject;
  declare _luckyNumBar: LuckyNumBar;

  constructor(param1: CalendarModel) {
    super();
    this._model = param1;
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._stateback = ComponentFactory.Instance.creatComponentByStylename("Calendar.StateBack");
    this.addToContent(this._stateback);
    this._activityback = ComponentFactory.Instance.creatComponentByStylename("Calendar.ActivityBack");
    this.addToContent(this._activityback);
    this._activityList = ComponentFactory.Instance.creatCustomObject("ActivityList", [this._model]);
    this.addToContent(this._activityList);
    this._luckyNumBar = ComponentFactory.Instance.creatCustomObject("LuckyNumBar", [this._model]);
    if (PathManager.getLuckyNumberEnable()) {
      this.addToContent(this._luckyNumBar);
    }
    else {
      this._activityList.y = this._stateback.y;
      this._activityList.setBackHeight(this._activityback.height - 45);
    }
    this._titlebitmap = ComponentFactory.Instance.creatBitmap("Calendar.List.Title");
    this.addToContent(this._titlebitmap);
  }

  lookActivity(param1: Date): void {
  }

  get activityList(): ActivityList {
    return this._activityList;
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        CalendarManager.getInstance().close();
    }
  }

  __signCountChanged(param1: Event): void {
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  setState(param1: number, param2: any = null): void {
    param1 |= 0;
    if (this._state != param1) {
      this._state = param1;
      ObjectUtils.disposeObject(this._currentState);
      this._currentState = null;
      if (this._state == CalendarModel.Calendar) {
        this._currentState = ComponentFactory.Instance.creatCustomObject("CalendarState", [this._model]);
        this.addToContent($as(this._currentState, DisplayObject));
      }
      else {
        this._currentState = ComponentFactory.Instance.creatCustomObject("ActivityState", [this._model]);
        this.addToContent($as(this._currentState, DisplayObject));
      }
    }
    if (this._currentState) {
      this._currentState.setData(param2);
    }
  }

  showByQQ(param1: number): void {
    param1 |= 0;
    this._activityList.showByQQ(param1);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._stateback);
    this._stateback = null;
    ObjectUtils.disposeObject(this._activityback);
    this._activityback = null;
    ObjectUtils.disposeObject(this._activityList);
    this._activityList = null;
    ObjectUtils.disposeObject(this._currentState);
    this._currentState = null;
    ObjectUtils.disposeObject(this._titlebitmap);
    this._titlebitmap = null;
    ObjectUtils.disposeObject(this._luckyNumBar);
    this._luckyNumBar = null;
    super.dispose();
  }

}
$class(CalendarFrame, "calendar.view.CalendarFrame", {
  fields(this: CalendarFrame) {
    this._model ??= null;
    this._stateback ??= null;
    this._activityback ??= null;
    this._currentState ??= null;
    this._state ??= 0;
    this._activityList ??= null;
    this._titlebitmap ??= null;
    this._luckyNumBar ??= null;
  },
  describe: "a:activityList:calendar.view::ActivityList:readonly",
});
