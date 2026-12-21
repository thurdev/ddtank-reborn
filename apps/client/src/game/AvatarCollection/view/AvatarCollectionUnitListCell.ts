// Gerado de `AvatarCollection/view/AvatarCollectionUnitListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AvatarCollectionUnitListCell extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _nameTxt: FilterFrameText;
  declare _data: AvatarCollectionUnitVo;
  declare _canActivityIcon: Bitmap;

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.buttonMode = true;
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("avatarColl.unitListCell.bg");
    this._bg.setFrame(1);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.unitListCell.nameTxt");
    this._nameTxt.setFrame(1);
    this._canActivityIcon = ComponentFactory.Instance.creatBitmap("asset.avatarColl.unitCell.canActivityIcon");
    this._canActivityIcon.visible = false;
    this.addChild(this._bg);
    this.addChild(this._nameTxt);
    this.addChild(this._canActivityIcon);
  }

  updateViewData(): void {
    var _loc1_: number = this._data.totalItemList.length;
    var _loc2_: number = this._data.totalActivityItemCount;
    this._nameTxt.text = this._data.name + "（" + _loc2_ + "/" + _loc1_ + "）";
    if (this._data.canActivityCount > 0) {
      this._canActivityIcon.visible = true;
    }
    else {
      this._canActivityIcon.visible = false;
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this._bg.setFrame(!!param2 ? int(2) : int(1));
    this._nameTxt.setFrame(!!param2 ? int(2) : int(1));
  }

  getCellValue(): any {
    return this._data;
  }

  setCellValue(param1: any): void {
    this._data = $as(param1, AvatarCollectionUnitVo);
    this.updateViewData();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._nameTxt = null;
    this._canActivityIcon = null;
    this._data = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionUnitListCell, "AvatarCollection.view.AvatarCollectionUnitListCell", {
  implements: [Disposeable, IListCell],
  fields(this: AvatarCollectionUnitListCell) {
    this._bg ??= null;
    this._nameTxt ??= null;
    this._data ??= null;
    this._canActivityIcon ??= null;
  },
});
