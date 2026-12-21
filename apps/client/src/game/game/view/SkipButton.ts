// Gerado de `game/view/SkipButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SkipButton extends Sprite {
  declare _back: Bitmap;
  declare _shine: Bitmap;
  declare _tipData: string;
  declare _enabled: boolean;

  constructor() {
    super();
    $init(this);
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.mark.SkipBack");
    this.addChild(this._back);
    this._shine = ComponentFactory.Instance.creatBitmap("asset.game.mark.SkipShine");
    this.buttonMode = true;
    this.mouseChildren = false;
    this._tipData = LanguageMgr.GetTranslation("tank.game.SelfMark.Skip");
    ShowTipManager.Instance.addTip(this);
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  set enabled(param1: boolean) {
    if (this._enabled != param1) {
      this._enabled = param1;
      if (this._enabled) {
        this.filters = null;
      }
      else {
        this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        if (this._shine.parent) {
          this._shine.parent.removeChild(this._shine);
        }
      }
    }
  }

  get enabled(): boolean {
    return this._enabled;
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._shine.parent) {
      this._shine.parent.removeChild(this._shine);
    }
  }

  __mouseOver(param1: MouseEvent): void {
    if (this._enabled) {
      this._shine.x = -3;
      this._shine.y = -3;
      this.addChild(this._shine);
    }
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeEvent();
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
      this._back = null;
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
  }

  get tipDirctions(): string {
    return "7";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 4;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 4;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "ddt.view.tips.OneLineTip";
  }

  set tipStyle(param1: string) {
  }

  asDisplayObject(): DisplayObject {
    return null;
  }

}
$class(SkipButton, "game.view.SkipButton", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: SkipButton) {
    this._back ??= null;
    this._shine ??= null;
    this._tipData ??= null;
    this._enabled = true;
  },
  describe: "a:enabled:Boolean:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
