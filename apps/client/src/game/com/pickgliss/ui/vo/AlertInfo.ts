// Gerado de `com/pickgliss/ui/vo/AlertInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { InteractiveEvent } from "../../events/InteractiveEvent";
import { ComponentSetting } from "../ComponentSetting";
import type { Point } from "@ddt/flash/geom/Point";

export class AlertInfo extends EventDispatcher {
  declare _type: number;
  declare _customPos: Point;
  declare _autoButtonGape: boolean;
  declare _autoDispose: boolean;
  declare _bottomGap: number;
  declare _buttonGape: number;
  declare _cancelLabel: string;
  declare _data: any;
  declare _enableHtml: boolean;
  declare _enterEnable: boolean;
  declare _escEnable: boolean;
  declare _frameCenter: boolean;
  declare _moveEnable: boolean;
  declare _mutiline: boolean;
  declare _showCancel: boolean;
  declare _showSubmit: boolean;
  declare _submitEnabled: boolean;
  declare _cancelEnabled: boolean;
  declare _submitLabel: string;
  declare _textShowHeight: number;
  declare _textShowWidth: number;
  declare _title: string;
  declare _soundID: any;
  declare _selectBtnY: number;

  static readonly CANCEL_LABEL: string = "Cancelar";
  static readonly SUBMIT_LABEL: string = "Confirmar";

  constructor(param1: string = "", param2: string = "Confirmar", param3: string = "Cancelar", param4: boolean = true, param5: boolean = true, param6: any = null, param7: boolean = true, param8: boolean = true, param9: boolean = true, param10: boolean = true, param11: number = 20, param12: number = 30, param13: boolean = false, param14: number = 0) {
    param11 |= 0; param12 |= 0; param14 |= 0;
    super();
    $init(this);
    this.title = param1;
    this.type = param14;
    this.submitLabel = param2;
    this.cancelLabel = param3;
    this.showSubmit = param4;
    this.showCancel = param5;
    this.data = param6;
    this.frameCenter = param7;
    this.moveEnable = param8;
    this.enterEnable = param9;
    this.escEnable = param10;
    this.bottomGap = param11;
    this.buttonGape = param12;
    this.autoDispose = param13;
  }

  get autoButtonGape(): boolean {
    return this._autoButtonGape;
  }

  set autoButtonGape(param1: boolean) {
    if (this._autoButtonGape == param1) {
      return;
    }
    this._autoButtonGape = param1;
    this.fireChange();
  }

  get autoDispose(): boolean {
    return this._autoDispose;
  }

  set autoDispose(param1: boolean) {
    if (this._autoDispose == param1) {
      return;
    }
    this._autoDispose = param1;
    this.fireChange();
  }

  get type(): number {
    return this._type;
  }

  set type(param1: number) {
    param1 |= 0;
    if (this._type == param1) {
      return;
    }
    this._type = param1;
    this.fireChange();
  }

  get bottomGap(): number {
    return this._bottomGap;
  }

  set bottomGap(param1: number) {
    param1 |= 0;
    if (this._bottomGap == param1) {
      return;
    }
    this._bottomGap = param1;
    this.fireChange();
  }

  get buttonGape(): number {
    return this._buttonGape;
  }

  set buttonGape(param1: number) {
    param1 |= 0;
    if (this._buttonGape == param1) {
      return;
    }
    this._buttonGape = param1;
    this.fireChange();
  }

  get cancelLabel(): string {
    return this._cancelLabel;
  }

  set cancelLabel(param1: string) {
    if (this._cancelLabel == param1) {
      return;
    }
    this._cancelLabel = param1;
    this.fireChange();
  }

  get submitEnabled(): boolean {
    return this._submitEnabled;
  }

  set submitEnabled(param1: boolean) {
    if (this._submitEnabled != param1) {
      this._submitEnabled = param1;
      this.fireChange();
    }
  }

  get cancelEnabled(): boolean {
    return this._cancelEnabled;
  }

  set cancelEnabled(param1: boolean) {
    if (this._cancelEnabled != param1) {
      this._cancelEnabled = param1;
      this.fireChange();
    }
  }

  get data(): any {
    return this._data;
  }

  set data(param1: any) {
    if (this._data == param1) {
      return;
    }
    this._data = param1;
    this.fireChange();
  }

  get enableHtml(): boolean {
    return this._enableHtml;
  }

  set enableHtml(param1: boolean) {
    if (this._enableHtml == param1) {
      return;
    }
    this._enableHtml = param1;
    this.fireChange();
  }

  get enterEnable(): boolean {
    return this._enterEnable;
  }

  set enterEnable(param1: boolean) {
    if (this._enterEnable == param1) {
      return;
    }
    this._enterEnable = param1;
    this.fireChange();
  }

  get escEnable(): boolean {
    return this._escEnable;
  }

  set escEnable(param1: boolean) {
    if (this._escEnable == param1) {
      return;
    }
    this._escEnable = param1;
    this.fireChange();
  }

  get frameCenter(): boolean {
    return this._frameCenter;
  }

  set frameCenter(param1: boolean) {
    if (this._frameCenter == param1) {
      return;
    }
    this._frameCenter = param1;
    this.fireChange();
  }

  get moveEnable(): boolean {
    return this._moveEnable;
  }

  set moveEnable(param1: boolean) {
    if (this._moveEnable == param1) {
      return;
    }
    this._moveEnable = param1;
    this.fireChange();
  }

  get mutiline(): boolean {
    return this._mutiline;
  }

  set mutiline(param1: boolean) {
    if (this._mutiline == param1) {
      return;
    }
    this._mutiline = param1;
    this.fireChange();
  }

  get showCancel(): boolean {
    return this._showCancel;
  }

  set showCancel(param1: boolean) {
    if (this._showCancel == param1) {
      return;
    }
    this._showCancel = param1;
    this.fireChange();
  }

  get showSubmit(): boolean {
    return this._showSubmit;
  }

  set showSubmit(param1: boolean) {
    if (this._showSubmit == param1) {
      return;
    }
    this._showSubmit = param1;
    this.fireChange();
  }

  get submitLabel(): string {
    return this._submitLabel;
  }

  set submitLabel(param1: string) {
    if (this._submitLabel == param1) {
      return;
    }
    this._submitLabel = param1;
    this.fireChange();
  }

  get textShowHeight(): number {
    return this._textShowHeight;
  }

  set textShowHeight(param1: number) {
    param1 |= 0;
    if (this._textShowHeight == param1) {
      return;
    }
    this._textShowHeight = param1;
    this.fireChange();
  }

  get textShowWidth(): number {
    return this._textShowWidth;
  }

  set textShowWidth(param1: number) {
    param1 |= 0;
    if (this._textShowWidth == param1) {
      return;
    }
    this._textShowWidth = param1;
    this.fireChange();
  }

  get title(): string {
    return this._title;
  }

  set title(param1: string) {
    if (this._title == param1) {
      return;
    }
    this._title = param1;
    this.fireChange();
  }

  get sound(): any {
    return this._soundID;
  }

  set sound(param1: any) {
    if (this._soundID == param1) {
      return;
    }
    this._soundID = param1;
    this.fireChange();
  }

  fireChange(): void {
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  get customPos(): Point {
    return this._customPos;
  }

  set customPos(param1: Point) {
    this._customPos = param1;
  }

  get selectBtnY(): number {
    return this._selectBtnY;
  }

  set selectBtnY(param1: number) {
    param1 |= 0;
    this._selectBtnY = param1;
  }

}
$class(AlertInfo, "com.pickgliss.ui.vo.AlertInfo", {
  fields(this: AlertInfo) {
    this._type ??= 0;
    this._customPos ??= null;
    this._autoButtonGape = true;
    this._autoDispose = false;
    this._bottomGap ??= 0;
    this._buttonGape ??= 0;
    this._cancelLabel = "Cancelar";
    this._data ??= null;
    this._enableHtml ??= false;
    this._enterEnable = true;
    this._escEnable = true;
    this._frameCenter = true;
    this._moveEnable = true;
    this._mutiline ??= false;
    this._showCancel = true;
    this._showSubmit = true;
    this._submitEnabled = true;
    this._cancelEnabled = true;
    this._submitLabel = "Confirmar";
    this._textShowHeight ??= 0;
    this._textShowWidth ??= 0;
    this._title ??= null;
    this._soundID ??= undefined;
    this._selectBtnY ??= 0;
    this._buttonGape = ComponentSetting.ALERT_BUTTON_GAPE;
  },
  describe: "a:autoButtonGape:Boolean:readwrite;a:autoDispose:Boolean:readwrite;a:type:int:readwrite;a:bottomGap:int:readwrite;a:buttonGape:int:readwrite;a:cancelLabel:String:readwrite;a:submitEnabled:Boolean:readwrite;a:cancelEnabled:Boolean:readwrite;a:data:Object:readwrite;a:enableHtml:Boolean:readwrite;a:enterEnable:Boolean:readwrite;a:escEnable:Boolean:readwrite;a:frameCenter:Boolean:readwrite;a:moveEnable:Boolean:readwrite;a:mutiline:Boolean:readwrite;a:showCancel:Boolean:readwrite;a:showSubmit:Boolean:readwrite;a:submitLabel:String:readwrite;a:textShowHeight:int:readwrite;a:textShowWidth:int:readwrite;a:title:String:readwrite;a:sound:*:readwrite;a:customPos:flash.geom::Point:readwrite;a:selectBtnY:int:readwrite",
});
