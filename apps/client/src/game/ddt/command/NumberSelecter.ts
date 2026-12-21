// Gerado de `ddt/command/NumberSelecter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../manager/SoundManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class NumberSelecter extends Sprite {
  declare _minNum: number;
  declare _maxNum: number;
  declare _num: number;
  declare _reduceBtn: BaseButton;
  declare _addBtn: BaseButton;
  declare numText: FilterFrameText;
  declare _ennable: boolean;

  static readonly NUMBER_CLOSE: string = "number_close";
  static readonly NUMBER_ENTER: string = "number_enter";

  constructor(param1: number = 1, param2: number = 99) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._minNum = param1;
    this._maxNum = param2;
    this.init();
    this.initEvents();
  }

  get ennable(): boolean {
    return this._ennable;
  }

  set ennable(param1: boolean) {
    this._ennable = param1;
    if (!this._ennable) {
      this._reduceBtn.enable = this._addBtn.enable = this._ennable;
      this.numText.mouseEnabled = false;
    }
  }

  init(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.core.QuickNumberTextBG");
    this.addChild(_loc1_);
    this._reduceBtn = ComponentFactory.Instance.creatComponentByStylename("core.quickNumberLeftBtn");
    this.addChild(this._reduceBtn);
    this._addBtn = ComponentFactory.Instance.creatComponentByStylename("core.quickNumberRightBtn");
    this.addChild(this._addBtn);
    this.numText = ComponentFactory.Instance.creatComponentByStylename("core.quickNumberText");
    this.addChild(this.numText);
    this._num = 1;
    this.updateView();
  }

  initEvents(): void {
    this._reduceBtn.addEventListener(MouseEvent.CLICK, $m(this, "reduceBtnClickHandler"));
    this._addBtn.addEventListener(MouseEvent.CLICK, $m(this, "addBtnClickHandler"));
    this.numText.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    this.numText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this.numText.addEventListener(Event.CHANGE, $m(this, "changeHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "addtoStageHandler"));
  }

  removeEvents(): void {
    this._reduceBtn.removeEventListener(MouseEvent.CLICK, $m(this, "reduceBtnClickHandler"));
    this._addBtn.removeEventListener(MouseEvent.CLICK, $m(this, "addBtnClickHandler"));
    this.numText.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    this.numText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this.numText.removeEventListener(Event.CHANGE, $m(this, "changeHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "addtoStageHandler"));
  }

  addtoStageHandler(param1: Event): void {
    this.setFocus();
  }

  clickHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
  }

  changeHandler(param1: Event): void {
    this.number = int(this.numText.text);
  }

  onKeyDown(param1: KeyboardEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.number = int(this.numText.text);
      this.dispatchEvent(new Event(NumberSelecter.NUMBER_ENTER, true));
    }
    if (param1.keyCode == Keyboard.ESCAPE) {
      this.dispatchEvent(new Event(NumberSelecter.NUMBER_CLOSE));
    }
  }

  reduceBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.number -= 1;
  }

  addBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.number += 1;
  }

  setFocus(): void {
    if (this.stage.focus != this.numText) {
      this.numText.text = "";
      this.numText.appendText(String(this._num));
      this.stage.focus = this.numText;
    }
  }

  set maximum(param1: number) {
    param1 |= 0;
    this._maxNum = param1;
    this.number = this._num;
  }

  set minimum(param1: number) {
    param1 |= 0;
    this._minNum = param1;
    this.number = this._num;
  }

  set number(param1: number) {
    param1 |= 0;
    if (param1 < this._minNum) {
      param1 = this._minNum;
    }
    else if (param1 > this._maxNum) {
      param1 = this._maxNum;
    }
    this._num = param1;
    this.updateView();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get number(): number {
    return this._num;
  }

  updateView(): void {
    this.numText.text = this._num.toString();
    this._reduceBtn.enable = this._num > this._minNum;
    this._addBtn.enable = this._num < this._maxNum;
  }

  dispose(): void {
    this.removeEvents();
    if (this._reduceBtn) {
      ObjectUtils.disposeObject(this._reduceBtn);
    }
    this._reduceBtn = null;
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
    }
    this._addBtn = null;
    if (this.numText) {
      ObjectUtils.disposeObject(this.numText);
    }
    this.numText = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NumberSelecter, "ddt.command.NumberSelecter", {
  implements: [Disposeable],
  fields(this: NumberSelecter) {
    this._minNum ??= 0;
    this._maxNum ??= 0;
    this._num ??= 0;
    this._reduceBtn ??= null;
    this._addBtn ??= null;
    this.numText ??= null;
    this._ennable = true;
  },
  describe: "a:ennable:Boolean:readwrite;a:maximum:int:writeonly;a:minimum:int:writeonly;a:number:int:readwrite",
});
