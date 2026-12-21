// Gerado de `times/view/TimesThumbnailPoint.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesController } from "../TimesController";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { Circ } from "../../com/greensock/easing/Circ";
import { TweenLite } from "../../com/greensock/TweenLite";
import { TimesEvent } from "../data/TimesEvent";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TimesPicInfo } from "../data/TimesPicInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TimesThumbnailPoint extends Sprite {
  declare _controller: TimesController;
  declare _point: MovieClip;
  declare _info: TimesPicInfo;
  declare _type: number;
  declare _selected: boolean;
  declare _tipData: any;
  declare _tipDirections: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _lineLite: TimelineLite;

  static readonly THUMBNAIL_POINT_MAIN: number = 0;
  static readonly THUMBNAIL_POINT_CATEGORY: number = 1;
  static readonly THUMBNAIL_POINT_NORMAL: number = 2;

  constructor(param1: TimesPicInfo) {
    super();
    $init(this);
    this._info = param1;
    this.init();
  }

  init(): void {
    this._controller = TimesController.Instance;
    this.buttonMode = true;
    this._point = ComponentFactory.Instance.creat("asset.times.ThumbnailPoint");
    this.addEventListener(MouseEvent.CLICK, $m(this, "__pointClick"));
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__overEffect"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__outEffect"));
    this.addChild(this._point);
    ShowTipManager.Instance.addTip(this);
    this.mouseChildren = false;
  }

  pointPlay(param1: any): void {
    this._point.gotoAndPlay(param1);
  }

  pointStop(param1: any): void {
    this._point.gotoAndStop(param1);
  }

  __overEffect(param1: MouseEvent): void {
    if (this._lineLite == null) {
      this._lineLite = new TimelineLite();
      this._lineLite.append(new TweenLite(this, 0.2, { "x": "-3", "y": "-3", "scaleX": 1.5, "scaleY": 1.5, "ease": $m(Circ, "easeOut") }));
    }
    if (this._selected) {
      return;
    }
    this._lineLite.play();
    this.pointPlay("rollOver");
  }

  __outEffect(param1: MouseEvent): void {
    if (this._selected) {
      return;
    }
    this._lineLite.reverse();
    this.pointPlay("rollOut");
  }

  __pointClick(param1: MouseEvent): void {
    this._controller.dispatchEvent(new TimesEvent(TimesEvent.PLAY_SOUND));
    if (this._info) {
      this._controller.dispatchEvent(new TimesEvent(TimesEvent.GOTO_CONTENT, this._info));
    }
    else {
      this._controller.dispatchEvent(new TimesEvent(TimesEvent.GOTO_HOME_PAGE));
    }
  }

  set autoSelect(param1: boolean) {
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    if (this._lineLite == null) {
      this._lineLite = new TimelineLite();
      this._lineLite.append(new TweenLite(this, 0.2, { "x": "-3", "y": "-3", "scaleX": 1.5, "scaleY": 1.5, "ease": $m(Circ, "easeOut") }));
    }
    this._selected = param1;
    if (this._selected) {
      this._lineLite.play();
      this.pointStop("selected");
    }
    else {
      this._lineLite.reverse();
      this.pointPlay("rollOut");
    }
  }

  asDisplayObject(): DisplayObject {
    return null;
  }

  get tipData(): any {
    this._tipData.bitmapDatas = this._controller.thumbnailLoaders;
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirections;
  }

  set tipDirctions(param1: string) {
    this._tipDirections = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  dispose(): void {
    if (this._lineLite) {
      this._lineLite.kill();
    }
    this._lineLite = null;
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__pointClick"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__overEffect"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__outEffect"));
    ShowTipManager.Instance.removeTip(this);
    if (this._point) {
      this.removeChild(this._point);
      this._point = null;
    }
    this._info = null;
    if (this._tipData && this._tipData.bitmapData) {
      this._tipData.bitmapData.dispose();
      this._tipData.bitmapData = null;
    }
    this._tipData = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesThumbnailPoint, "times.view.TimesThumbnailPoint", {
  implements: [ISelectable, ITipedDisplay, Disposeable],
  fields(this: TimesThumbnailPoint) {
    this._controller ??= null;
    this._point ??= null;
    this._info ??= null;
    this._type ??= 0;
    this._selected ??= false;
    this._tipData ??= null;
    this._tipDirections ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._lineLite ??= null;
  },
  describe: "a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
