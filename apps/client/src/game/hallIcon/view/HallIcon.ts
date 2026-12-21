// Gerado de `hallIcon/view/HallIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { HallIconInfo } from "../info/HallIconInfo";

export class HallIcon extends Sprite {
  declare _timeTxt: FilterFrameText;
  declare _glowMovie: MovieClip;
  declare _icon: DisplayObject;
  declare _iconString: string;
  declare _iconNumBg: Bitmap;
  declare _iconTxt: FilterFrameText;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare iconInfo: HallIconInfo;

  static readonly WONDERFULPLAY: number = 1;
  static readonly ACTIVITY: number = 2;

  constructor($iconString: string, $iconInfo: HallIconInfo) {
    super();
    $init(this);
    this._iconString = $iconString;
    this.iconInfo = $iconInfo;
    this.initView();
    this.buttonCursorMode(true);
    this.mouseChildren = false;
  }

  initView(): void {
    this._icon = ComponentFactory.Instance.creat(this._iconString);
    this.addChild(this._icon);
    this._timeTxt = ComponentFactory.Instance.creatComponentByStylename("hallicon.IconTimeTxt");
    this.addChild(this._timeTxt);
    this._glowMovie = ClassUtils.CreatInstance("assets.hallIcon.iconGlow" + this.iconInfo.halltype);
    this._glowMovie.stop();
    this._glowMovie.visible = false;
    PositionUtils.setPos(this._glowMovie, "hallIcon.iconGlowPos" + this.iconInfo.halltype);
    this.addChild(this._glowMovie);
    this._iconNumBg = ComponentFactory.Instance.creatBitmap("assets.hallIcon.numIconBg");
    this._iconNumBg.visible = false;
    this.addChild(this._iconNumBg);
    this._iconTxt = ComponentFactory.Instance.creatComponentByStylename("assets.hallIcon.numTxt");
    this._iconTxt.visible = false;
    this.addChild(this._iconTxt);
  }

  updateIcon($iconInfo: HallIconInfo): void {
    this.iconInfo = $iconInfo;
    if (this.iconInfo.timemsg == null) {
      this.iconInfo.timemsg = "";
    }
    this.setTimeTxt(this.iconInfo.timemsg);
    if (this.iconInfo.timemsg == "") {
      this.setFightState(this.iconInfo.fightover);
    }
    if (this.iconInfo.timemsg == "" && !this.iconInfo.fightover) {
      this.setGlow(true);
    }
    else {
      this.setGlow(false);
    }
    this.setNumShow(this.iconInfo.num);
  }

  setTimeTxt(str: string): void {
    if (str == "") {
      this._icon.alpha = 1;
      this.buttonCursorMode(true);
    }
    else {
      this._icon.alpha = 0.6;
      this.buttonCursorMode(false);
    }
    this._timeTxt.text = str;
  }

  setGlow($isglow: boolean): void {
    if ($isglow) {
      this._glowMovie.play();
      this._glowMovie.visible = true;
    }
    else if (this._glowMovie) {
      this._glowMovie.stop();
      this._glowMovie.visible = false;
    }
  }

  setFightState($fightover: boolean): void {
    if ($fightover) {
      this._icon.alpha = 0.6;
    }
    else {
      this._icon.alpha = 1;
    }
  }

  setNumShow(num: number): void {
    num |= 0;
    this._iconTxt.text = num.toString();
    if (num > -1) {
      this._iconNumBg.visible = true;
      this._iconTxt.visible = true;
    }
    else {
      this._iconNumBg.visible = false;
      this._iconTxt.visible = false;
    }
  }

  buttonCursorMode($isBool: boolean): void {
    this.buttonMode = $isBool;
    this.mouseEnabled = $isBool;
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
    return this._tipGapV;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipStyle(value: string) {
    this._tipStyle = value;
  }

  set tipData(value: any) {
    this._tipData = value;
  }

  set tipDirctions(value: string) {
    this._tipDirctions = value;
  }

  set tipGapV(value: number) {
    value |= 0;
    this._tipGapV = value;
  }

  set tipGapH(value: number) {
    value |= 0;
    this._tipGapH = value;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._timeTxt);
    this._timeTxt = null;
    if (this._glowMovie) {
      this._glowMovie.stop();
      ObjectUtils.disposeObject(this._glowMovie);
      this._glowMovie = null;
    }
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HallIcon, "hallIcon.view.HallIcon", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: HallIcon) {
    this._timeTxt ??= null;
    this._glowMovie ??= null;
    this._icon ??= null;
    this._iconString ??= null;
    this._iconNumBg ??= null;
    this._iconTxt ??= null;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this.iconInfo ??= null;
  },
  describe: "v:iconInfo:hallIcon.info::HallIconInfo;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
