// Gerado de `game/view/prop/PropLayerButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropLayerButton extends Sprite {
  declare _background: ScaleFrameImage;
  declare _shine: Bitmap;
  declare _tipData: string;
  declare _mode: number;
  declare _mouseOver: boolean;
  declare _tipDirction: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._mode = param1;
    this.configUI();
    this.addEvent();
    this.buttonMode = true;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._shine && this._shine.parent) {
      this._shine.parent.removeChild(this._shine);
    }
    this._mouseOver = false;
  }

  set enabled(param1: boolean) {
  }

  get enabled(): boolean {
    return true;
  }

  __mouseOver(param1: MouseEvent): void {
    if (this._shine) {
      this.addChild(this._shine);
    }
    this._mouseOver = true;
  }

  configUI(): void {
    this._background = ComponentFactory.Instance.creatComponentByStylename("asset.game.prop.ModeBack");
    this.addChild(this._background);
    this.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.proplayer" + this._mode);
    DisplayUtils.setFrame(this._background, this._mode);
    this._shine = ComponentFactory.Instance.creatBitmap("asset.game.prop.ModeShine");
    ShowTipManager.Instance.addTip(this);
    this._shine.y = -3;
    this._shine.x = -3;
  }

  setMode(param1: number): void {
    param1 |= 0;
    this.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.proplayer" + param1);
    DisplayUtils.setFrame(this._background, param1);
    if (this._mouseOver) {
      ShowTipManager.Instance.showTip(this);
    }
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeEvent();
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
      this._background = null;
    }
    if (this._shine) {
      ObjectUtils.disposeObject(this._shine);
      this._shine = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1.toString();
  }

  get tipDirctions(): string {
    return this._tipDirction;
  }

  set tipDirctions(param1: string) {
    this._tipDirction = param1;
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

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(PropLayerButton, "game.view.prop.PropLayerButton", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: PropLayerButton) {
    this._background ??= null;
    this._shine ??= null;
    this._tipData ??= null;
    this._mode ??= 0;
    this._mouseOver = false;
    this._tipDirction ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
  },
  describe: "a:enabled:Boolean:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
