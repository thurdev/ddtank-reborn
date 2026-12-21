// Gerado de `accumulativeLogin/view/AccumulativeMovieSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { AccumulativeLoginRewardData } from "../data/AccumulativeLoginRewardData";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AccumulativeMovieSprite extends Sprite {
  declare _state: number;
  declare _movieClip: MovieClip;
  declare _tipData: any;
  declare _tipDirection: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _data: AccumulativeLoginRewardData;

  constructor(param1: string) {
    super();
    $init(this);
    this.tipStyle = "core.GoodsTip";
    this.tipDirctions = "4,1,0,5,2";
    this.mouseChildren = true;
    this.mouseEnabled = false;
    this.buttonMode = true;
    this._movieClip = ComponentFactory.Instance.creat(param1);
    this._movieClip.gotoAndStop(1);
    this.addChild(this._movieClip);
    ShowTipManager.Instance.addTip(this);
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirection;
  }

  set tipDirctions(param1: string) {
    this._tipDirection = param1;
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

  dispose(): void {
    this.removeChild(this._movieClip);
    this._movieClip = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set state(param1: number) {
    param1 |= 0;
    this._state = param1;
    this._movieClip.gotoAndStop(this._state);
  }

  get state(): number {
    return this._state;
  }

  get data(): AccumulativeLoginRewardData {
    return this._data;
  }

  set data(param1: AccumulativeLoginRewardData) {
    this._data = param1;
  }

}
$class(AccumulativeMovieSprite, "accumulativeLogin.view.AccumulativeMovieSprite", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: AccumulativeMovieSprite) {
    this._state ??= 0;
    this._movieClip ??= null;
    this._tipData ??= null;
    this._tipDirection ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._data ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite;a:state:int:readwrite;a:data:accumulativeLogin.data::AccumulativeLoginRewardData:readwrite",
});
