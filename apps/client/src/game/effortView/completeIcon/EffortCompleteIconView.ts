// Gerado de `effortView/completeIcon/EffortCompleteIconView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EffortRewardInfo } from "../../ddt/data/effort/EffortRewardInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EffortCompleteIconView extends Sprite {
  declare _iconBg: ScaleFrameImage;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _tipData: EffortInfo;
  declare _glowFilter: any[];

  static readonly MAX: number = 1;
  static readonly MIN: number = 2;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.graphics.beginFill(16777215, 0);
    this.graphics.drawRect(0, 0, this.width, this.height);
    this.graphics.endFill();
    this._iconBg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconView.EffortCompleteIconBg");
    this._iconBg.setFrame(EffortCompleteIconView.MAX);
    this.addChild(this._iconBg);
    this._tipStyle = "effortView.effortCompleteIconTipsView";
    this._tipGapV = 5;
    this._tipGapH = 5;
    this._tipDirctions = "7,6,5";
    ShowTipManager.Instance.addTip(this);
    this._tipData = new EffortInfo();
    this._glowFilter = ComponentFactory.Instance.creatFrameFilters("GF_15");
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__thisOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__thisOut"));
  }

  __thisOut(param1: MouseEvent): void {
    this.filters = null;
  }

  __thisOver(param1: MouseEvent): void {
    this.filters = this._glowFilter[0];
  }

  setInfo(param1: EffortInfo): void {
    this._tipData = param1;
    this.update();
  }

  update(): void {
    var _loc1_: number = 0;
    if (this._tipData.effortRewardArray) {
      _loc1_ = 0;
      while (_loc1_ < this._tipData.effortRewardArray.length) {
        if (($as(this._tipData.effortRewardArray[_loc1_], EffortRewardInfo)).RewardType == 1) {
          this._iconBg.setFrame(EffortCompleteIconView.MAX);
        }
        _loc1_++;
      }
    }
    else {
      this._iconBg.setFrame(EffortCompleteIconView.MIN);
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__thisOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__thisOut"));
    if (this._iconBg) {
      this._iconBg.dispose();
      this._iconBg = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  get tipData(): any {
    return this._tipData;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  get tipGapV(): number {
    return 0;
  }

  get tipGapH(): number {
    return 0;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, EffortInfo);
    this.update();
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipWidth(): number {
    return 0;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(EffortCompleteIconView, "effortView.completeIcon.EffortCompleteIconView", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: EffortCompleteIconView) {
    this._iconBg ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._glowFilter ??= null;
  },
  describe: "a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite;a:tipWidth:int:readwrite",
});
