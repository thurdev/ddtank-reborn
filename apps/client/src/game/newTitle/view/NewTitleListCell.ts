// Gerado de `newTitle/view/NewTitleListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class NewTitleListCell extends Sprite {
  declare _index: number;
  declare _info: any;
  declare _titleBg: ScaleFrameImage;
  declare _titleName: FilterFrameText;
  declare _shine: Bitmap;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
  }

  initView(): void {
    this._titleBg = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleNameBg");
    this.addChild(this._titleBg);
    this._titleName = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleNameItemText");
    this.addChild(this._titleName);
    this._shine = ComponentFactory.Instance.creat("asset.newTitle.shine");
    this.addChild(this._shine);
    this._shine.visible = false;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._titleBg);
    this._titleBg = null;
    ObjectUtils.disposeObject(this._titleName);
    this._titleName = null;
    ObjectUtils.disposeObject(this._shine);
    this._shine = null;
  }

  removeEvent(): void {
  }

  setListCellStatus(list: List, isSelected: boolean, index: number): void {
    index |= 0;
    this._index = index;
    this._titleBg.setFrame(index % 2 + 1);
    this._shine.visible = isSelected;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(value: any): void {
    this._info = value;
    this._titleName.text = String(this._info);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(NewTitleListCell, "newTitle.view.NewTitleListCell", {
  implements: [Disposeable, IListCell],
  fields(this: NewTitleListCell) {
    this._index ??= 0;
    this._info ??= undefined;
    this._titleBg ??= null;
    this._titleName ??= null;
    this._shine ??= null;
  },
});
