// Gerado de `store/view/exalt/StoreExaltProgressBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Shape } from "@ddt/flash/display/Shape";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class StoreExaltProgressBar extends Sprite {
  declare _title: FilterFrameText;
  declare _explain: FilterFrameText;
  declare _percentage: FilterFrameText;
  declare _progressBarBG: Bitmap;
  declare _progressBar: Bitmap;
  declare _mask: Shape;
  declare _currentProgress: number;
  declare _maxWidth: number;
  declare _maxProgress: number;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._title = UICreatShortcut.creatTextAndAdd("ddt.store.view.exalt.StoreExaltProgressBar.title", LanguageMgr.GetTranslation("store.view.exalt.StoreExaltProgressBar.title"), this);
    this._explain = UICreatShortcut.creatTextAndAdd("ddt.store.view.exalt.StoreExaltProgressBar.explain", LanguageMgr.GetTranslation("store.view.exalt.StoreExaltProgressBar.explain"), this);
    this._progressBar = UICreatShortcut.creatAndAdd("asset.ddtstore.exalt.ProgressBar", this);
    this._progressBarBG = UICreatShortcut.creatAndAdd("asset.ddtstore.exalt.ProgressBarBG", this);
    this._percentage = UICreatShortcut.creatTextAndAdd("ddt.store.view.exalt.StoreExaltProgressBar.percentage", "100%", this);
    this._mask = new Shape();
    this._mask.graphics.beginFill(16777215, 1);
    this._mask.graphics.drawRect(0, 0, this._progressBar.width, this._progressBar.height);
    this._mask.graphics.endFill();
    this._mask.x = this._progressBar.x;
    this._mask.y = this._progressBar.y;
    this._progressBar.mask = this._mask;
    this.addChild(this._mask);
    this._maxWidth = int(this._progressBar.width);
  }

  progress(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this._currentProgress = param1;
    this._maxProgress = param2;
    this.update();
  }

  update(): void {
    if (this._maxProgress != 0) {
      this._mask.width = this._maxWidth * (this._currentProgress / this._maxProgress);
    }
    else {
      this._mask.width = 0;
    }
    this._percentage.text = String(this._currentProgress);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._explain);
    this._explain = null;
    ObjectUtils.disposeObject(this._percentage);
    this._percentage = null;
    ObjectUtils.disposeObject(this._progressBarBG);
    this._progressBarBG = null;
    ObjectUtils.disposeObject(this._progressBar);
    this._progressBar = null;
    ObjectUtils.disposeObject(this._mask);
    this._mask = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreExaltProgressBar, "store.view.exalt.StoreExaltProgressBar", {
  implements: [Disposeable],
  fields(this: StoreExaltProgressBar) {
    this._title ??= null;
    this._explain ??= null;
    this._percentage ??= null;
    this._progressBarBG ??= null;
    this._progressBar ??= null;
    this._mask ??= null;
    this._currentProgress ??= NaN;
    this._maxWidth ??= 0;
    this._maxProgress ??= NaN;
  },
});
