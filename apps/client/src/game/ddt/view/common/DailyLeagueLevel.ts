// Gerado de `ddt/view/common/DailyLeagueLevel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { DailyLeagueManager } from "../../manager/DailyLeagueManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../manager/PathManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DailyLeagueLevel extends Sprite {
  declare _rankIcon: Bitmap;
  declare _level: number;
  declare _score: number;
  declare _leagueFirst: boolean;
  declare _loader: DisplayLoader;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _tipData: any;
  declare _size: number;

  static readonly SIZE_BIG: number = 0;
  static readonly SIZE_SMALL: number = 1;

  constructor() {
    super();
    $init(this);
  }

  set leagueFirst(_arg_1: boolean) {
    if (this._leagueFirst == _arg_1) {
      return;
    }
    this._leagueFirst = _arg_1;
  }

  set score(_arg_1: number) {
    _arg_1 |= 0;
    if (_arg_1 == this._score) {
      return;
    }
    this._score = _arg_1;
    this._level = DailyLeagueManager.Instance.getLeagueLevelByScore(this._score, this._leagueFirst).Level;
    this.updateView();
    this.updateSize();
  }

  updateView(): void {
    if (this._rankIcon) {
      if (this._rankIcon.parent) {
        this._rankIcon.parent.removeChild(this._rankIcon);
      }
      this._rankIcon.bitmapData.dispose();
      this._rankIcon = null;
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveLeagueRankPath(this._level), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    this._loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  set size(_arg_1: number) {
    _arg_1 |= 0;
    this._size = _arg_1;
    this.updateSize();
  }

  updateSize(): void {
    if (this._size == DailyLeagueLevel.SIZE_SMALL) {
      this.scaleX = this.scaleY = 0.875;
    }
    else if (this._size == DailyLeagueLevel.SIZE_BIG) {
      this.scaleX = this.scaleY = 1;
    }
  }

  __onLoadComplete(_arg_1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    if (this._loader.isSuccess) {
      this._rankIcon = $as(this._loader.content, Bitmap);
      this.addChild(this._rankIcon);
    }
  }

  __onLoadError(_arg_1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(_arg_1: any) {
    this._tipData = _arg_1;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(_arg_1: string) {
    this._tipDirctions = _arg_1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(_arg_1: number) {
    _arg_1 |= 0;
    this._tipGapH = _arg_1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(_arg_1: number) {
    _arg_1 |= 0;
    this._tipGapV = _arg_1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(_arg_1: string) {
    this._tipStyle = _arg_1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    if (this._rankIcon) {
      ObjectUtils.disposeObject(this._rankIcon);
    }
    this._rankIcon = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
      this._loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    }
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DailyLeagueLevel, "ddt.view.common.DailyLeagueLevel", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: DailyLeagueLevel) {
    this._rankIcon ??= null;
    this._level ??= 0;
    this._score = -1;
    this._leagueFirst ??= false;
    this._loader ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._size ??= 0;
  },
  describe: "a:leagueFirst:Boolean:writeonly;a:score:int:writeonly;a:size:int:writeonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
