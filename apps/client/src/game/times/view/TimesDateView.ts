// Gerado de `times/view/TimesDateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesController } from "../TimesController";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimesUtils } from "../utils/TimesUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TimesDateView extends Sprite {
  declare _controller: TimesController;
  declare _currentDate: Date;
  declare _nextEditionDate: Date;
  declare _currentDateTxt: FilterFrameText;
  declare _nextEditionDateTxt: FilterFrameText;
  declare _currentEditionTxt: FilterFrameText;
  declare _nextDateText: string;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._controller = TimesController.Instance;
    this._currentDate = new Date();
    if (this._currentDate.getMonth() == 11) {
      this._nextEditionDate = new Date(this._currentDate.getFullYear() + 1, 0, 1);
    }
    else {
      this._nextEditionDate = new Date(this._currentDate.getFullYear(), this._currentDate.getMonth() + 1, 1);
    }
    this._currentDateTxt = ComponentFactory.Instance.creatComponentByStylename("times.NormalText");
    this._nextEditionDateTxt = ComponentFactory.Instance.creatComponentByStylename("times.NormalText");
    this._currentEditionTxt = ComponentFactory.Instance.creatComponentByStylename("times.NormalText");
    this._currentDateTxt.text = TimesUtils.getWords("times.CurrentDateText", this._currentDate.getFullYear(), this.formatDate(this._currentDate.getMonth() + 1), this.formatDate(this._currentDate.getDate()));
    if (this._controller.model.nextDate != "") {
      this._nextDateText = String(this._controller.model.nextDate);
      this._nextEditionDateTxt.text = TimesUtils.getWords("times.NextEditionDateText", this._nextDateText.substr(0, 4), this._nextDateText.substr(4, 2), this._nextDateText.substr(6, 2));
    }
    else {
      this._nextEditionDateTxt.text = TimesUtils.getWords("times.NextEditionDateText", this._nextEditionDate.getFullYear(), this.formatDate(this._nextEditionDate.getMonth() + 1), this.formatDate(this._nextEditionDate.getDate()));
    }
    this._currentEditionTxt.text = TimesUtils.getWords("times.CurrentEditionText", this.formatEdition(this._controller.model.edition));
    TimesUtils.setPos(this._currentDateTxt, "times.DateViewCurrentDateTextPos");
    TimesUtils.setPos(this._nextEditionDateTxt, "times.DateViewNextEditionDateTextPos");
    TimesUtils.setPos(this._currentEditionTxt, "times.DateViewCurrentEditionTextPos");
    this._currentDateTxt.mouseEnabled = this._nextEditionDateTxt.mouseEnabled = this._currentEditionTxt.mouseEnabled = false;
    this.addChild(this._currentDateTxt);
    this.addChild(this._nextEditionDateTxt);
    this.addChild(this._currentEditionTxt);
  }

  formatEdition(param1: number): string {
    param1 |= 0;
    if (param1 > 99) {
      return String(param1);
    }
    if (param1 > 9) {
      return "0" + String(param1);
    }
    return "00" + String(param1);
  }

  formatDate(param1: number): string {
    param1 = +param1;
    if (param1 > 9) {
      return String(param1);
    }
    return "0" + String(param1);
  }

  dispose(): void {
    this._controller = null;
    ObjectUtils.disposeObject(this._currentDateTxt);
    this._currentDateTxt = null;
    ObjectUtils.disposeObject(this._nextEditionDateTxt);
    this._nextEditionDateTxt = null;
    ObjectUtils.disposeObject(this._currentEditionTxt);
    this._currentEditionTxt = null;
    this._currentDate = null;
    this._nextEditionDate = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesDateView, "times.view.TimesDateView", {
  implements: [Disposeable],
  fields(this: TimesDateView) {
    this._controller ??= null;
    this._currentDate ??= null;
    this._nextEditionDate ??= null;
    this._currentDateTxt ??= null;
    this._nextEditionDateTxt ??= null;
    this._currentEditionTxt ??= null;
    this._nextDateText ??= null;
  },
});
