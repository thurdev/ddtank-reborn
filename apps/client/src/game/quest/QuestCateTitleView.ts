// Gerado de `quest/QuestCateTitleView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class QuestCateTitleView extends Sprite {
  declare _type: number;
  declare _isExpanded: boolean;
  declare rLum: number;
  declare gLum: number;
  declare bLum: number;
  declare bwMatrix: any[];
  declare cmf: ColorMatrixFilter;
  declare bg: ScaleFrameImage;
  declare titleImg: ScaleFrameImage;
  declare bmpNEW: MovieClip;
  declare bmpOK: Bitmap;
  declare bmpRecommond: Bitmap;

  constructor(param1: number = 0) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.cmf = new ColorMatrixFilter(this.bwMatrix);
    this.initView();
    this.initEvent();
    this.isExpanded = false;
  }

  get width(): number {
    return this.bg.width;
  }

  get height(): number {
    return this.bg.height;
  }

  initView(): void {
    this.buttonMode = true;
    this.bg = ComponentFactory.Instance.creatComponentByStylename("quest.QuestCateTitleBG");
    this.addChild(this.bg);
    this.bg.setFrame(1);
    this.titleImg = ComponentFactory.Instance.creat("core.quest.MCQuestCateTitle");
    this.addChild(this.titleImg);
    this.bmpNEW = $as(ClassUtils.CreatInstance("asset.quest.newMovie"), MovieClip);
    this.bmpNEW.visible = false;
    this.addChild(this.bmpNEW);
    PositionUtils.setPos(this.bmpNEW, "quest.bmpNEWPos");
    this.bmpOK = ComponentFactory.Instance.creat("asset.core.quest.textImg.OK");
    this.bmpOK.visible = false;
    this.addChild(this.bmpOK);
    this.bmpRecommond = ComponentFactory.Instance.creatBitmap("asset.core.quest.recommend");
    this.bmpRecommond.rotation = 15;
    this.bmpRecommond.smoothing = true;
    PositionUtils.setPos(this.bmpRecommond, "quest.cateTitleView.recommendPos");
    this.bmpRecommond.visible = false;
    this.addChild(this.bmpRecommond);
  }

  initEvent(): void {
  }

  set taskStyle(param1: number) {
    param1 |= 0;
    this.bg.setFrame(param1);
  }

  set enable(param1: boolean) {
    if (!param1) {
      this.filters = [this.cmf];
      this.buttonMode = false;
      this.mouseChildren = false;
      this.mouseEnabled = false;
    }
    else {
      this.filters = null;
      this.buttonMode = true;
      this.mouseEnabled = true;
      this.mouseChildren = true;
    }
  }

  get isExpanded(): boolean {
    return this._isExpanded;
  }

  set isExpanded(param1: boolean) {
    this._isExpanded = param1;
    if (param1 == true) {
      this.titleImg.setFrame(this._type + 8);
    }
    else {
      this.titleImg.setFrame(this._type + 1);
    }
  }

  haveNew(): void {
    this.bmpNEW.visible = true;
    this.bmpNEW.gotoAndPlay(1);
    this.bmpOK.visible = false;
    this.bmpRecommond.visible = false;
  }

  haveCompleted(): void {
    this.bmpNEW.visible = false;
    this.bmpOK.visible = true;
    this.bmpRecommond.visible = false;
  }

  haveNoTag(): void {
    this.bmpNEW.visible = false;
    this.bmpOK.visible = false;
    this.bmpRecommond.visible = false;
  }

  haveRecommond(): void {
    this.bmpNEW.visible = false;
    this.bmpOK.visible = false;
    this.bmpRecommond.visible = true;
  }

  dispose(): void {
    this.bwMatrix = null;
    this.cmf = null;
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    this.bg = null;
    if (this.titleImg) {
      ObjectUtils.disposeObject(this.titleImg);
    }
    this.titleImg = null;
    if (this.bmpNEW) {
      ObjectUtils.disposeObject(this.bmpNEW);
    }
    this.bmpNEW = null;
    if (this.bmpOK) {
      ObjectUtils.disposeObject(this.bmpOK);
    }
    this.bmpOK = null;
    if (this.bmpRecommond) {
      ObjectUtils.disposeObject(this.bmpRecommond);
    }
    this.bmpRecommond = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(QuestCateTitleView, "quest.QuestCateTitleView", {
  implements: [Disposeable],
  fields(this: QuestCateTitleView) {
    this._type ??= 0;
    this._isExpanded ??= false;
    this.rLum = 0.2225;
    this.gLum = 0.7169;
    this.bLum = 0.0606;
    this.bwMatrix ??= null;
    this.cmf ??= null;
    this.bg ??= null;
    this.titleImg ??= null;
    this.bmpNEW ??= null;
    this.bmpOK ??= null;
    this.bmpRecommond ??= null;
    this.bwMatrix = [this.rLum, this.gLum, this.bLum, 0, 0, this.rLum, this.gLum, this.bLum, 0, 0, this.rLum, this.gLum, this.bLum, 0, 0, 0, 0, 0, 1, 0];
  },
  describe: "a:width:Number:readonly;a:height:Number:readonly;a:taskStyle:int:writeonly;a:enable:Boolean:writeonly;a:isExpanded:Boolean:readwrite",
});
