// Gerado de `calendar/view/ActivityCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CalendarManager } from "../CalendarManager";
import { CalendarModel } from "../CalendarModel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class ActivityCell extends Sprite {
  declare _back: DisplayObject;
  declare _icon: DisplayObject;
  declare _titleField: FilterFrameText;
  declare _info: ActiveEventsInfo;
  declare _selected: boolean;

  constructor(param1: ActiveEventsInfo) {
    super();
    $init(this);
    this._info = param1;
    this.buttonMode = true;
    this.configUI();
    this.addEvent();
  }

  get info(): ActiveEventsInfo {
    return this._info;
  }

  addEvent(): void {
  }

  __detailClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    CalendarManager.getInstance().setState(CalendarModel.Activity, this._info);
  }

  removeEvent(): void {
  }

  configUI(): void {
    var _loc1_: number = 0;
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.CellBack");
    DisplayUtils.setFrame(this._back, !!this._selected ? int(int(2)) : int(int(1)));
    this.addChild(this._back);
    this._titleField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.CellTitle");
    this._titleField.htmlText = "<b>·</b> " + this._info.Title;
    if (this._titleField.textWidth > 90) {
      _loc1_ = this._titleField.getCharIndexAtPoint(this._titleField.x + 86, this._titleField.y + 2);
      this._titleField.htmlText = "<b>·</b> " + this._info.Title.substring(0, _loc1_) + "...";
    }
    this.addChild(this._titleField);
    if (this._info.Type > 0 && this._info.Type <= 2) {
      this._icon = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.TitleIcon");
      DisplayUtils.setFrame(this._icon, this._info.Type);
      this._icon.x = this._titleField.x + this._titleField.width + 2;
      this.addChild(this._icon);
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    DisplayUtils.setFrame(this._back, !!this._selected ? int(int(2)) : int(int(1)));
    DisplayUtils.setFrame(this._titleField, !!this._selected ? int(int(2)) : int(int(1)));
  }

  openCell(): void {
    this.__detailClick(null);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._titleField);
    this._titleField = null;
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ActivityCell, "calendar.view.ActivityCell", {
  implements: [Disposeable],
  fields(this: ActivityCell) {
    this._back ??= null;
    this._icon ??= null;
    this._titleField ??= null;
    this._info ??= null;
    this._selected = false;
  },
  describe: "a:info:activeEvents.data::ActiveEventsInfo:readonly;a:selected:Boolean:readwrite",
});
