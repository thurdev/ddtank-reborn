// Gerado de `farm/viewx/helper/HelperFerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SelectComposeItemEvent } from "../../view/compose/event/SelectComposeItemEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class HelperFerItem extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _bgImg: Bitmap;
  declare _id: number;
  declare _info: ShopItemInfo;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this._bgImg = ComponentFactory.Instance.creat("asset.farmHouse.selectComposeitemBg");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("core.comboxListCellTxt3");
    this._nameTxt.height = 20;
    this.addChild(this._nameTxt);
    this.addChildAt(this._bgImg, 0);
    this._bgImg.alpha = 0;
    this._bgImg.width = 100;
    this._bgImg.y = -2;
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__mouseOut"));
  }

  __mouseOver(param1: MouseEvent): void {
    this._bgImg.alpha = 1;
  }

  __mouseOut(param1: MouseEvent): void {
    this._bgImg.alpha = 0;
  }

  __click(param1: MouseEvent): void {
    var _loc2_: any = new Object();
    _loc2_.id = this._id;
    var _loc3_: SelectComposeItemEvent = new SelectComposeItemEvent(SelectComposeItemEvent.SELECT_FERTILIZER, _loc2_);
    this.dispatchEvent(_loc3_);
  }

  set info(param1: ShopItemInfo) {
    this._nameTxt.text = param1.TemplateInfo.Name;
    this._id = param1.TemplateInfo.TemplateID;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bgImg);
    this._bgImg = null;
    if (this._nameTxt && this._nameTxt.parent) {
      this._nameTxt.parent.removeChild(this._nameTxt);
      this._nameTxt = null;
    }
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

}
$class(HelperFerItem, "farm.viewx.helper.HelperFerItem", {
  implements: [Disposeable],
  fields(this: HelperFerItem) {
    this._nameTxt ??= null;
    this._bgImg ??= null;
    this._id ??= 0;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.goods::ShopItemInfo:writeonly",
});
