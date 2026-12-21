// Gerado de `email/view/DiamondBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EmaillBagCell } from "./EmaillBagCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { EmailInfo } from "../data/EmailInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { DragEffect } from "../../bagAndInfo/cell/DragEffect";

export class DiamondBase extends Sprite {
  declare _info: EmailInfo;
  declare diamondBg: Bitmap;
  declare chargedImg: Bitmap;
  declare centerMC: ScaleFrameImage;
  declare countTxt: FilterFrameText;
  declare _index: number;
  declare _cell: EmaillBagCell;

  static CELL_HEIGHT: number = 45;
  static CELL_WIDTH: number = 45;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._cell = new EmaillBagCell();
    this._cell.width = DiamondBase.CELL_WIDTH;
    this._cell.height = DiamondBase.CELL_HEIGHT;
    var cellPos: Point = ComponentFactory.Instance.creatCustomObject("email.cellPos");
    this._cell.x = cellPos.x;
    this._cell.y = cellPos.y;
    this._cell.allowDrag = false;
    this.addChild(this._cell);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.diamondBg = ComponentFactory.Instance.creatBitmap("asset.email.DiamondBg");
    this.addChildAt(this.diamondBg, 0);
    this.centerMC = ComponentFactory.Instance.creat("email.centerMC");
    this.addChild(this.centerMC);
    this.centerMC.setFrame(1);
    this.centerMC.visible = false;
    this.chargedImg = ComponentFactory.Instance.creatBitmap("asset.email.chargedImg");
    this.addChild(this.chargedImg);
    this.chargedImg.visible = false;
    this.countTxt = ComponentFactory.Instance.creat("email.diamondTxt");
    this.addChild(this.countTxt);
  }

  get index(): number {
    return this._index;
  }

  set index(value: number) {
    value |= 0;
    if (this._index == value) {
      return;
    }
    this._index = value;
  }

  get info(): EmailInfo {
    return this._info;
  }

  set info(value: EmailInfo) {
    this._info = value;
    if (this._info) {
      this.update();
    }
    else {
      this.mouseEnabled = false;
      this.mouseChildren = false;
      this.centerMC.visible = false;
      this.chargedImg.visible = false;
      this.countTxt.text = "";
      this._cell.visible = false;
    }
  }

  forSendedCell(): void {
    this.centerMC.setFrame(5);
    this.diamondBg.visible = false;
    this.chargedImg.visible = false;
    this.countTxt.visible = false;
  }

  dragDrop(effect: DragEffect): void {
    this._cell.dragDrop(effect);
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  update(): void {
  }

  dispose(): void {
    this.removeEvent();
    if (this.diamondBg) {
      ObjectUtils.disposeObject(this.diamondBg);
    }
    this.diamondBg = null;
    if (this.chargedImg) {
      ObjectUtils.disposeObject(this.chargedImg);
    }
    this.chargedImg = null;
    if (this.centerMC) {
      ObjectUtils.disposeObject(this.centerMC);
    }
    this.centerMC = null;
    if (this.countTxt) {
      ObjectUtils.disposeObject(this.countTxt);
    }
    this.countTxt = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DiamondBase, "email.view.DiamondBase", {
  implements: [Disposeable],
  fields(this: DiamondBase) {
    this._info ??= null;
    this.diamondBg ??= null;
    this.chargedImg ??= null;
    this.centerMC ??= null;
    this.countTxt ??= null;
    this._index ??= 0;
    this._cell ??= null;
  },
  describe: "v:diamondBg:flash.display::Bitmap;v:chargedImg:flash.display::Bitmap;v:centerMC:com.pickgliss.ui.image::ScaleFrameImage;v:countTxt:com.pickgliss.ui.text::FilterFrameText;v:_cell:email.view::EmaillBagCell;a:index:int:readwrite;a:info:email.data::EmailInfo:readwrite",
});
