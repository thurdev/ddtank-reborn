// Gerado de `church/view/churchFire/ChurchFireCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class ChurchFireCell extends BaseCell {
  declare _fireIcon: Bitmap;
  declare _fireTemplateID: number;
  declare _shopItemInfo: ShopItemInfo;
  declare _fireItemBox: Bitmap;
  declare _fireItemBoxAc: Bitmap;
  declare _fireIconRectangle: Rectangle;
  declare _fireItemGlod: FilterFrameText;

  static readonly CONTENT_SIZE: number = 48;

  constructor(param1: DisplayObject, param2: ShopItemInfo, param3: number) {
    param3 |= 0;
    super(param1, param2.TemplateInfo, true, true);
    this._shopItemInfo = param2;
    this._fireTemplateID = param3;
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.buttonMode = true;
    this._fireIconRectangle = ComponentFactory.Instance.creatCustomObject("asset.church.room.fireIconRectangle");
    this._fireItemBox = ComponentFactory.Instance.creatBitmap("asset.church.room.fireItemBoxAsset");
    this.addChild(this._fireItemBox);
    this._fireItemGlod = ComponentFactory.Instance.creat("church.room.fireItemGlodAsset");
    this._fireItemGlod.text = String(this._shopItemInfo.getItemPrice(1).goldValue) + "G";
    this.addChild(this._fireItemGlod);
    this._fireItemBoxAc = ComponentFactory.Instance.creatBitmap("asset.church.room.fireItemBoxAcAsset");
    this._fireItemBoxAc.visible = false;
    this.addChild(this._fireItemBoxAc);
  }

  createChildren(): void {
    var _loc1_: Point = null;
    this.addChildAt(this._bg, 0);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("church.ChurchFireCell.bgPos");
    this._bg.x = _loc1_.x;
    this._bg.y = _loc1_.y;
    this._contentWidth = this._bg.width = ChurchFireCell.CONTENT_SIZE;
    this._contentHeight = this._bg.height = ChurchFireCell.CONTENT_SIZE;
  }

  get fireTemplateID(): number {
    return this._fireTemplateID;
  }

  set fireTemplateID(param1: number) {
    param1 |= 0;
    this._fireTemplateID = param1;
    this._shopItemInfo = ShopManager.Instance.getGoldShopItemByTemplateID(this._fireTemplateID);
  }

  setEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "onMouseOut"));
  }

  onMouseOver(param1: MouseEvent): void {
    super.onMouseOver(param1);
    this._fireItemBoxAc.visible = true;
  }

  onMouseOut(param1: MouseEvent): void {
    super.onMouseOut(param1);
    this._fireItemBoxAc.visible = false;
  }

}
$class(ChurchFireCell, "church.view.churchFire.ChurchFireCell", {
  implements: [Disposeable],
  fields(this: ChurchFireCell) {
    this._fireIcon ??= null;
    this._fireTemplateID ??= 0;
    this._shopItemInfo ??= null;
    this._fireItemBox ??= null;
    this._fireItemBoxAc ??= null;
    this._fireIconRectangle ??= null;
    this._fireItemGlod ??= null;
  },
  describe: "a:fireTemplateID:int:readwrite",
});
