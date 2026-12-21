// Gerado de `calendar/view/ActivityDetail.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";
import type { Event } from "@ddt/flash/events/Event";

export class ActivityDetail extends Sprite {
  declare _discriptionField: FilterFrameText;
  declare _timeField: FilterFrameText;
  declare _awardField: FilterFrameText;
  declare _contentField: FilterFrameText;
  declare _discriptionWidth: number;
  declare _timeWidth: number;
  declare _awardWidth: number;
  declare _contentWidth: number;
  declare _time: DisplayObject;
  declare _award: DisplayObject;
  declare _content: DisplayObject;
  declare _input: DisplayObject;
  declare _lines: DisplayObject[];
  declare _inputField: TextInput;
  declare _hasKey: number;
  declare _timer: Timer;
  declare _info: ActiveEventsInfo;

  constructor() {
    super();
    $init(this);
    this.configUI();
  }

  static calculateLast(param1: Date, param2: Date): string {
    var _loc3_: number = int(param1.time - param2.time);
    var _loc4_: string = "";
    if (_loc3_ >= TimeManager.DAY_TICKS) {
      _loc4_ += Math.floor(_loc3_ / TimeManager.DAY_TICKS) + LanguageMgr.GetTranslation("day");
      _loc3_ = int(_loc3_ % TimeManager.DAY_TICKS);
    }
    if (_loc3_ >= TimeManager.HOUR_TICKS) {
      _loc4_ += Math.floor(_loc3_ / TimeManager.HOUR_TICKS) + LanguageMgr.GetTranslation("hour");
      _loc3_ = int(_loc3_ % TimeManager.HOUR_TICKS);
    }
    else if (_loc4_.length > 0) {
      _loc4_ += "00" + LanguageMgr.GetTranslation("hour");
    }
    if (_loc3_ >= TimeManager.Minute_TICKS) {
      _loc4_ += Math.floor(_loc3_ / TimeManager.Minute_TICKS) + LanguageMgr.GetTranslation("minute");
      _loc3_ = int(_loc3_ % TimeManager.Minute_TICKS);
    }
    else if (_loc4_.length > 0) {
      _loc4_ += "00" + LanguageMgr.GetTranslation("minute");
    }
    if (_loc3_ >= TimeManager.Second_TICKS) {
      _loc4_ += Math.floor(_loc3_ / TimeManager.Second_TICKS) + LanguageMgr.GetTranslation("second");
    }
    else if (_loc4_.length > 0) {
      _loc4_ += "00" + LanguageMgr.GetTranslation("second");
    }
    return _loc4_;
  }

  configUI(): void {
    this._discriptionField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.DiscriptionField");
    this._discriptionWidth = int(this._discriptionField.width);
    this.addChild(this._discriptionField);
    this._timeField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.TimeField");
    this._timeWidth = int(this._timeField.width);
    this.addChild(this._timeField);
    this._awardField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.AwardField");
    this._awardWidth = int(this._awardField.width);
    this.addChild(this._awardField);
    this._contentField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.StateContentField");
    this._contentWidth = int(this._contentField.width);
    this.addChild(this._contentField);
    var _loc1_: DisplayObject = ComponentFactory.Instance.creatBitmap("Calendar.Activity.Line");
    PositionUtils.setPos(_loc1_, "Calendar.Activity.LinePos" + this._lines.length);
    this._lines.push(_loc1_);
    this.addChild(_loc1_);
    _loc1_ = ComponentFactory.Instance.creatBitmap("Calendar.Activity.Line");
    PositionUtils.setPos(_loc1_, "Calendar.Activity.LinePos" + this._lines.length);
    this._lines.push(_loc1_);
    this.addChild(_loc1_);
    _loc1_ = ComponentFactory.Instance.creatBitmap("Calendar.Activity.Line");
    PositionUtils.setPos(_loc1_, "Calendar.Activity.LinePos" + this._lines.length);
    this._lines.push(_loc1_);
    this.addChild(_loc1_);
    this._time = ComponentFactory.Instance.creatBitmap("Calendar.Activity.iconTime");
    this.addChild(this._time);
    this._award = ComponentFactory.Instance.creatBitmap("Calendar.Activity.iconGive");
    this.addChild(this._award);
    this._content = ComponentFactory.Instance.creatBitmap("Calendar.Activity.iconContent");
    this.addChild(this._content);
    this._input = ComponentFactory.Instance.creatBitmap("Calendar.Activity.pwd");
    this.addChild(this._input);
    this._inputField = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.InputField");
    this.addChild(this._inputField);
  }

  __timer(param1: Event): void {
    var _loc2_: Date = TimeManager.Instance.Now();
    if (_loc2_.time > this._info.end.time) {}
  }

  startMark(): void {
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    this._timer.start();
    this.__timer(null);
  }

  setData(param1: ActiveEventsInfo): void {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    if (this._timer == null) {
      this._timer = new Timer(TimeManager.Second_TICKS);
    }
    else {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    }
    this._discriptionField.autoSize = "none";
    this._discriptionField.width = this._discriptionWidth;
    this._discriptionField.text = param1.Description;
    this._discriptionField.autoSize = "left";
    this._lines[0].y = this._discriptionField.height + 8;
    this._timeField.y = this._lines[0].y + this._lines[0].height + 8;
    this._timeField.autoSize = "none";
    this._timeField.width = this._timeWidth;
    this._timeField.text = param1.activeTime();
    this._timeField.autoSize = "left";
    this._time.y = this._timeField.y - 2;
    var _loc2_: Date = TimeManager.Instance.Now();
    this._lines[1].y = this._timeField.y + this._timeField.height + 4;
    this._award.y = this._lines[1].y + this._lines[1].height + 4;
    this._awardField.y = this._award.y + this._award.height - 4;
    this._awardField.autoSize = "none";
    this._awardField.width = this._awardWidth;
    this._awardField.text = param1.AwardContent;
    this._awardField.autoSize = "left";
    this._lines[2].y = this._awardField.y + this._awardField.height + 8;
    this._content.y = this._lines[2].y + this._lines[2].height + 4;
    this._contentField.y = this._content.y + this._content.height - 8;
    this._contentField.autoSize = "none";
    this._contentField.width = this._contentWidth;
    this._contentField.text = param1.Content;
    this._contentField.autoSize = "left";
    this._hasKey = param1.HasKey;
    if (this._hasKey == 1) {
      this._input.visible = this._inputField.visible = true;
      this._inputField.y = this._contentField.y + this._contentField.height + 20;
      this._input.y = this._inputField.y + 4;
    }
    else {
      this._input.visible = this._inputField.visible = false;
    }
  }

  get height(): number {
    var _loc1_: number = 0;
    if (this._hasKey == 1) {
      _loc1_ = int(this._inputField.y + this._inputField.height + 10);
    }
    else {
      _loc1_ = int(this._contentField.y + this._contentField.height + 10);
    }
    return _loc1_;
  }

  getInputField(): TextInput {
    return this._inputField;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._discriptionField);
    this._discriptionField = null;
    ObjectUtils.disposeObject(this._timeField);
    this._timeField = null;
    ObjectUtils.disposeObject(this._awardField);
    this._awardField = null;
    ObjectUtils.disposeObject(this._contentField);
    this._contentField = null;
    ObjectUtils.disposeObject(this._time);
    this._time = null;
    ObjectUtils.disposeObject(this._award);
    this._award = null;
    ObjectUtils.disposeObject(this._content);
    this._content = null;
    ObjectUtils.disposeObject(this._input);
    this._input = null;
    ObjectUtils.disposeObject(this._inputField);
    this._inputField = null;
    var _loc1_: DisplayObject = this._lines.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
      _loc1_ = this._lines.shift();
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ActivityDetail, "calendar.view.ActivityDetail", {
  implements: [Disposeable],
  fields(this: ActivityDetail) {
    this._discriptionField ??= null;
    this._timeField ??= null;
    this._awardField ??= null;
    this._contentField ??= null;
    this._discriptionWidth ??= 0;
    this._timeWidth ??= 0;
    this._awardWidth ??= 0;
    this._contentWidth ??= 0;
    this._time ??= null;
    this._award ??= null;
    this._content ??= null;
    this._input ??= null;
    this._lines ??= null;
    this._inputField ??= null;
    this._hasKey ??= 0;
    this._timer ??= null;
    this._info ??= null;
    this._lines = [];
  },
  describe: "a:height:Number:readonly",
});
