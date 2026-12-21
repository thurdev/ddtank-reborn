// Gerado de `farm/view/compose/item/ComposeSelectItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SelectComposeItemEvent } from "../event/SelectComposeItemEvent";
import { ItemManager } from "../../../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FoodComposeListTemplateInfo } from "../vo/FoodComposeListTemplateInfo";
import type { ItemTemplateInfo } from "../../../../ddt/data/goods/ItemTemplateInfo";

export class ComposeSelectItem extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _bgImg: Bitmap;
  declare _id: number;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this._bgImg = ComponentFactory.Instance.creat("asset.farmHouse.selectComposeitemBg");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("farmHouse.text.composeSelect");
    this.addChild(this._nameTxt);
    this.addChildAt(this._bgImg, 0);
    this._bgImg.alpha = 0;
    this._bgImg.width = 80;
    this._bgImg.y = -2;
    this._bgImg.x = -2;
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOver(param1: MouseEvent): void {
    this._bgImg.alpha = 1;
  }

  __mouseOut(param1: MouseEvent): void {
    this._bgImg.alpha = 0;
  }

  __click(param1: MouseEvent): void {
    this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.ITEM_CLICK, this._id));
  }

  set info(param1: FoodComposeListTemplateInfo) {
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1.FoodID);
    if (_loc2_) {
      this._nameTxt.text = _loc2_.Name;
      this._id = param1.FoodID;
    }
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
$class(ComposeSelectItem, "farm.view.compose.item.ComposeSelectItem", {
  implements: [Disposeable],
  fields(this: ComposeSelectItem) {
    this._nameTxt ??= null;
    this._bgImg ??= null;
    this._id ??= 0;
  },
  describe: "a:info:farm.view.compose.vo::FoodComposeListTemplateInfo:writeonly",
});
