// Gerado de `effortView/rightView/EffortScaleStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class EffortScaleStrip extends Sprite {
  declare _bgWidth: number;
  declare _bgHigh: number;
  declare _stripWidth: number;
  declare _stripHigh: number;
  declare _totalValue: number;
  declare _currentVlaue: number;
  declare _title: string;
  declare _blackBg: ScaleBitmapImage;
  declare _greenBg: ScaleBitmapImage;
  declare _light: Bitmap;
  declare _titleText: FilterFrameText;
  declare _scaleText: FilterFrameText;
  declare _exp_mask: Sprite;

  static readonly BG_DEFAULT_WIDTH: number = 315;
  static readonly BG_DEFAULT_HEIGHT: number = 28;
  static readonly STRIP_WIDTH_OFSET: number = 7;
  static readonly STRIP_HEIGHT_OFSET: number = 10;
  static readonly MASK_SIZE: any[] = [1, 40];
  static readonly SCALETEXT_POS_OFSET: number = 15;

  constructor(param1: number, param2: string = "", param3: number = 315, param4: number = 28) {
    param1 |= 0; param3 |= 0; param4 |= 0;
    var $pre__totalValue: number = 0;
    $pre__totalValue = param1;
    var $pre__bgWidth: number = 0;
    $pre__bgWidth = param3;
    var $pre__bgHigh: number = 0;
    $pre__bgHigh = param4;
    var $pre__title: string = null;
    $pre__title = param2;
    super(...$pre(new.target, { "_totalValue": $pre__totalValue, "_bgWidth": $pre__bgWidth, "_bgHigh": $pre__bgHigh, "_title": $pre__title }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this.initBg();
    this.initStrip();
    this._exp_mask = new Sprite();
    this._exp_mask.graphics.beginFill(13434624, 0);
    this._exp_mask.graphics.drawRect(0, 0, EffortScaleStrip.MASK_SIZE[0], EffortScaleStrip.MASK_SIZE[1]);
    this._exp_mask.graphics.endFill();
    this.addChild(this._exp_mask);
    this._greenBg.mask = this._exp_mask;
    this._light = ComponentFactory.Instance.creatBitmap("asset.Effort.ScaleStripBG_light");
    this.addChild(this._light);
    this._light.visible = false;
    this._titleText = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortScaleStrip.ScaleStripTitleText");
    this._titleText.text = this._title;
    this.addChild(this._titleText);
    this._scaleText = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortScaleStrip.ScaleStripScaleText");
    this.addChild(this._scaleText);
    if (this._titleText.text == "") {
      this._scaleText.x = this._stripWidth / 2 - this._scaleText.width / 2;
    }
    else {
      this._scaleText.x = this._blackBg.width - this._scaleText.width - EffortScaleStrip.SCALETEXT_POS_OFSET;
    }
    this._scaleText.mouseEnabled = false;
    this._titleText.mouseEnabled = false;
  }

  initBg(): void {
    this._blackBg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortScaleStrip.ScaleStripBG_01");
    this._blackBg.width = this._bgWidth;
    this._blackBg.height = this._bgHigh;
    this.addChild(this._blackBg);
  }

  initStrip(): void {
    this._greenBg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortScaleStrip.ScaleStripBG_02");
    this._greenBg.width = this._stripWidth;
    this._greenBg.height = this._stripHigh;
    this.addChild(this._greenBg);
  }

  __stripOver(param1: MouseEvent): void {
    this._light.visible = true;
  }

  __stripOut(param1: MouseEvent): void {
    this._light.visible = false;
  }

  setInfo(param1: number, param2: string = "", param3: number = 315, param4: number = 28): void {
    param1 |= 0; param3 |= 0; param4 |= 0;
    this._totalValue = param1;
    this._bgWidth = param3;
    this._bgHigh = param4;
    this._stripWidth = this._bgWidth - EffortScaleStrip.STRIP_WIDTH_OFSET;
    this._stripHigh = this._bgHigh - EffortScaleStrip.STRIP_HEIGHT_OFSET;
    this._title = param2;
  }

  updateScaleStrip(): void {
    this._blackBg.width = this._bgWidth;
    this._blackBg.height = this._bgHigh;
    this._greenBg.width = this._stripWidth;
    this._greenBg.height = this._stripHigh;
    this._titleText.text = this._title;
    if (this._titleText.text == "") {
      this._scaleText.x = this._stripWidth / 2 - this._scaleText.width / 2;
    }
    else {
      this._scaleText.x = this._blackBg.width - this._scaleText.width - EffortScaleStrip.SCALETEXT_POS_OFSET;
    }
  }

  set currentVlaue(param1: number) {
    param1 |= 0;
    this._currentVlaue = param1;
    this.update();
  }

  setButtonMode(param1: boolean): void {
    this.buttonMode = param1;
    if (this.buttonMode) {
      this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__stripOver"));
      this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__stripOut"));
    }
  }

  update(): void {
    this._exp_mask.width = this._currentVlaue / this._totalValue * this._stripWidth + 1;
    this._scaleText.text = String(this._currentVlaue) + "/" + String(this._totalValue);
    if (this._titleText.text == "") {
      this._scaleText.x = this._stripWidth / 2 - this._scaleText.width / 2;
    }
    else {
      this._scaleText.x = this._blackBg.width - this._scaleText.width - EffortScaleStrip.SCALETEXT_POS_OFSET;
    }
  }

  dispose(): void {
    this._blackBg.dispose();
    this._greenBg.dispose();
    this._light.bitmapData.dispose();
    this._light = null;
    this._titleText.dispose();
    this._scaleText.dispose();
    this._exp_mask = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__stripOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__stripOut"));
  }

}
$class(EffortScaleStrip, "effortView.rightView.EffortScaleStrip", {
  implements: [Disposeable],
  fields(this: EffortScaleStrip) {
    this._bgWidth ??= 0;
    this._bgHigh ??= 0;
    this._stripWidth ??= 0;
    this._stripHigh ??= 0;
    this._totalValue ??= 0;
    this._currentVlaue ??= 0;
    this._title ??= null;
    this._blackBg ??= null;
    this._greenBg ??= null;
    this._light ??= null;
    this._titleText ??= null;
    this._scaleText ??= null;
    this._exp_mask ??= null;
    this._stripWidth = this._bgWidth - EffortScaleStrip.STRIP_WIDTH_OFSET;
    this._stripHigh = this._bgHigh - EffortScaleStrip.STRIP_HEIGHT_OFSET;
  },
  describe: "a:currentVlaue:int:writeonly",
});
