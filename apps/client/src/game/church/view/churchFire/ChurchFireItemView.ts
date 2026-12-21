// Gerado de `church/view/churchFire/ChurchFireItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ChurchFireItemView extends Sprite {
  declare _fireIcon: Bitmap;
  declare _fireTemplateID: number;
  declare _shopItemInfo: ShopItemInfo;
  declare _fireItemBox: Bitmap;
  declare _fireItemBoxAc: Bitmap;
  declare _fireIconRectangle: Rectangle;
  declare _fireItemGlod: FilterFrameText;

  constructor(param1: number, param2: Bitmap) {
    param1 |= 0;
    super();
    $init(this);
    this._fireIcon = param2;
    this.fireTemplateID = param1;
    this.initialize();
  }

  get fireTemplateID(): number {
    return this._fireTemplateID;
  }

  set fireTemplateID(param1: number) {
    param1 |= 0;
    this._fireTemplateID = param1;
    this._shopItemInfo = ShopManager.Instance.getGoldShopItemByTemplateID(this._fireTemplateID);
  }

  get fireIcon(): Bitmap {
    return this._fireIcon;
  }

  set fireIcon(param1: Bitmap) {
    this._fireIcon = param1;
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
    if (this._fireIcon) {
      this._fireIcon.smoothing = true;
      this._fireIcon.x = this._fireIconRectangle.x;
      this._fireIcon.y = this._fireIconRectangle.y;
      this._fireIcon.width = this._fireIconRectangle.width;
      this._fireIcon.height = this._fireIconRectangle.height;
      this.addChild(this._fireIcon);
    }
    this._fireItemGlod = ComponentFactory.Instance.creat("church.room.fireItemGlodAsset");
    this._fireItemGlod.text = String(this._shopItemInfo.getItemPrice(1).goldValue) + "G";
    this.addChild(this._fireItemGlod);
    this._fireItemBoxAc = ComponentFactory.Instance.creatBitmap("asset.church.room.fireItemBoxAcAsset");
    this._fireItemBoxAc.visible = false;
    this.addChild(this._fireItemBoxAc);
  }

  removeView(): void {
    this._shopItemInfo = null;
    this._fireIcon = null;
    ObjectUtils.disposeObject(this._fireItemBox);
    this._fireItemBox = null;
    ObjectUtils.disposeObject(this._fireItemBoxAc);
    this._fireItemBoxAc = null;
    this._fireIconRectangle = null;
    ObjectUtils.disposeObject(this._fireItemGlod);
    this._fireItemGlod = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "onMouseOut"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "onMouseOut"));
  }

  onMouseOver(param1: MouseEvent): void {
    this._fireItemBoxAc.visible = true;
  }

  onMouseOut(param1: MouseEvent): void {
    this._fireItemBoxAc.visible = false;
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(ChurchFireItemView, "church.view.churchFire.ChurchFireItemView", {
  implements: [Disposeable],
  fields(this: ChurchFireItemView) {
    this._fireIcon ??= null;
    this._fireTemplateID ??= 0;
    this._shopItemInfo ??= null;
    this._fireItemBox ??= null;
    this._fireItemBoxAc ??= null;
    this._fireIconRectangle ??= null;
    this._fireItemGlod ??= null;
  },
  describe: "a:fireTemplateID:int:readwrite;a:fireIcon:flash.display::Bitmap:readwrite",
});
