// Gerado de `cardSystem/view/cardCollect/CardSelectItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CardEvent } from "../../CardEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SetsInfo } from "../../data/SetsInfo";

export class CardSelectItem extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _bgImg: Bitmap;
  declare _id: string;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this._bgImg = ComponentFactory.Instance.creat("asset.chat.FriendListItemBg2");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("cardSystem.CardNameTxt");
    this.addChild(this._nameTxt);
    this.addChildAt(this._bgImg, 0);
    this._bgImg.alpha = 0;
    this._bgImg.width = 100;
    this._bgImg.y = -2;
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
    var _loc2_: any = new Object();
    _loc2_.id = this._id;
    var _loc3_: CardEvent = new CardEvent(CardEvent.SELECT_CARDS, _loc2_);
    this.dispatchEvent(_loc3_);
  }

  set info(param1: SetsInfo) {
    this._nameTxt.text = param1.name;
    this._id = param1.ID;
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
$class(CardSelectItem, "cardSystem.view.cardCollect.CardSelectItem", {
  implements: [Disposeable],
  fields(this: CardSelectItem) {
    this._nameTxt ??= null;
    this._bgImg ??= null;
    this._id ??= null;
  },
  describe: "a:info:cardSystem.data::SetsInfo:writeonly",
});
