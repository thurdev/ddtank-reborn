// Gerado de `labyrinth/view/LabyrinthBoxIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LabyrinthManager } from "../LabyrinthManager";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LabyrinthBoxIcon extends Sprite {
  declare _icon: Bitmap;
  declare _levelText: GradientText;
  declare _index: number;
  declare _level: number;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _myColorMatrix_filter: ColorMatrixFilter;

  constructor(param1: number) {
    param1 |= 0;
    var $pre__index: number = 0;
    $pre__index = param1;
    super(...$pre(new.target, { "_index": $pre__index }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this._icon = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.Box");
    this.addChild(this._icon);
    this._levelText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.BoxText");
    this.addChild(this._levelText);
    this.tipStyle = "labyrinth.view.LabyrinthBoxIconTips";
    this.tipDirctions = "7,2,5";
    this.update();
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  __updateInfo(param1: Event): void {
    this.update();
  }

  update(): void {
    var _loc1_: string = "";
    var _loc2_: number = LabyrinthManager.Instance.model.myProgress;
    if (_loc2_ <= 20) {
      this._level = this._index * 2;
    }
    else if (_loc2_ <= 40) {
      this._level = 20 + this._index * 2;
    }
    else {
      this._level = 40 + this._index * 2;
    }
    if (_loc2_ + 2 < this._level) {
      _loc1_ = "?";
      this.filters = [this._myColorMatrix_filter];
      ShowTipManager.Instance.removeTip(this);
    }
    else if (_loc2_ < this._level) {
      _loc1_ = this._level.toString() + LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIcon.floor");
      this.filters = [this._myColorMatrix_filter];
      ShowTipManager.Instance.addTip(this);
      if (this._level == 32) {
        this.tipData = { "label": LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII") };
        ShowTipManager.Instance.addTip(this);
      }
    }
    else {
      _loc1_ = this._level.toString() + LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIcon.floor");
      this.filters = null;
      ShowTipManager.Instance.addTip(this);
    }
    this._levelText.text = _loc1_;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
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
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    ObjectUtils.disposeObject(this._levelText);
    this._levelText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LabyrinthBoxIcon, "labyrinth.view.LabyrinthBoxIcon", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: LabyrinthBoxIcon) {
    this._icon ??= null;
    this._levelText ??= null;
    this._index ??= 0;
    this._level ??= 0;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._myColorMatrix_filter ??= null;
    this._myColorMatrix_filter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
