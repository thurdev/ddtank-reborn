// Gerado de `calendar/view/DayCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TweenMax } from "../../com/greensock/TweenMax";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CalendarManager } from "../CalendarManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { Event } from "@ddt/flash/events/Event";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { CalendarModel } from "../CalendarModel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class DayCell extends Sprite {
  declare _dayField: FilterFrameText;
  declare _date: Date;
  declare _model: CalendarModel;
  declare _back: DisplayObject;
  declare _signShape: DisplayObject;
  declare _tweenMax: TweenMax;
  declare _signed: boolean;

  constructor(param1: Date, param2: CalendarModel) {
    super();
    $init(this);
    this._model = param2;
    this.configUI();
    this.addEvent();
    this.buttonMode = true;
    this.mouseChildren = false;
    this.date = param1;
    this.signed = this._model.hasSigned(this._date);
  }

  get signed(): boolean {
    return this._signed;
  }

  set signed(param1: boolean) {
    if (this._signed == param1) {
      return;
    }
    this._signed = param1;
    if (this._signed && this._signShape == null) {
      this._signShape = ComponentFactory.Instance.creatBitmap("Calendar.Grid.Signed");
      this.addChild(this._signShape);
      if (this._tweenMax) {
        this._tweenMax.pause();
      }
      this._back.filters = null;
    }
    else if (!this._signed) {
      if (this._tweenMax) {
        this._tweenMax.pause();
      }
      this._back.filters = null;
      ObjectUtils.disposeObject(this._signShape);
      this._signShape = null;
    }
  }

  get date(): Date {
    return this._date;
  }

  set date(param1: Date) {
    if (this._date == param1) {
      return;
    }
    this._date = param1;
    this._dayField.text = this._date.date.toString();
    if (this._date.month == this._model.today.month) {
      if (!this._model.hasSigned(this._date) && this._date.date == this._model.today.date) {
        DisplayUtils.setFrame(this._back, 1);
      }
      else if (!this._model.hasSigned(this._date) && this._date.date <= this._model.today.date) {
        DisplayUtils.setFrame(this._back, 2);
      }
      else {
        DisplayUtils.setFrame(this._back, 1);
      }
      if (this._date.day == 0) {
        this._dayField.setFrame(3);
      }
      else if (this._date.day == 6) {
        this._dayField.setFrame(2);
      }
      else {
        this._dayField.setFrame(1);
      }
    }
    else {
      DisplayUtils.setFrame(this._back, 1);
      if (this._date.day == 0) {
        this._dayField.setFrame(6);
      }
      else if (this._date.day == 6) {
        this._dayField.setFrame(5);
      }
      else {
        this._dayField.setFrame(4);
      }
    }
    var _loc2_: Date = this._model.today;
    if (this._date.fullYear == _loc2_.fullYear && this._date.month == _loc2_.month && this._date.date == _loc2_.date && !this._model.hasSigned(this._date)) {
      this._tweenMax = TweenMax.to(this._back, 0.4, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 13959168, "alpha": 1, "blurX": 4, "blurY": 4, "strength": 3 } });
      this._tweenMax.play();
    }
    else if (this._tweenMax) {
      this._tweenMax.pause();
      this._back.filters = null;
      ObjectUtils.disposeObject(this._signShape);
      this._signShape = null;
    }
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.DayBack");
    DisplayUtils.setFrame(this._back, 1);
    this.addChild(this._back);
    this._dayField = ComponentFactory.Instance.creatComponentByStylename("CalendarGrid.DayField");
    this.addChild(this._dayField);
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  __click(param1: MouseEvent): void {
    var _loc2_: MovieClip = null;
    var _loc3_: MovieClipWrapper = null;
    SoundManager.instance.play("008");
    if (CalendarManager.getInstance().sign(this._date)) {
      if (this._tweenMax) {
        this._tweenMax.pause();
        this._back.filters = null;
      }
      _loc2_ = ClassUtils.CreatInstance("Calendar.Grid.SignAnimation");
      _loc2_.x = 2;
      if (_loc2_) {
        _loc3_ = new MovieClipWrapper(_loc2_, true, true);
        _loc3_.addEventListener(Event.COMPLETE, $m(this, "__signAnimationComplete"));
        this.addChild(_loc3_.movie);
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.calendar.signed"));
    }
  }

  __signAnimationComplete(param1: Event): void {
    param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "__signAnimationComplete"));
    if (this.parent) {
      this.signed = true;
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  dispose(): void {
    this.removeEvent();
    TweenMax.killChildTweensOf(this);
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._dayField);
    this._dayField = null;
    ObjectUtils.disposeObject(this._signShape);
    this._signShape = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DayCell, "calendar.view.DayCell", {
  implements: [Disposeable],
  fields(this: DayCell) {
    this._dayField ??= null;
    this._date ??= null;
    this._model ??= null;
    this._back ??= null;
    this._signShape ??= null;
    this._tweenMax ??= null;
    this._signed ??= false;
  },
  describe: "a:signed:Boolean:readwrite;a:date:Date:readwrite",
});
