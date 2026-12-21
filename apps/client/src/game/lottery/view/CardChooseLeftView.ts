// Gerado de `lottery/view/CardChooseLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SmallCardCell } from "../cell/SmallCardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LotteryEvent } from "../events/LotteryEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CardChooseLeftView extends Sprite {
  declare _cardContainer: SimpleTileList;

  static readonly CARD_LIMIT: number = 24;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc2_: SmallCardCell = null;
    this._cardContainer = ComponentFactory.Instance.creatComponentByStylename("lottery.cardChoose.allCardCcontainer", [4]);
    this.addChild(this._cardContainer);
    var _loc1_: number = 0;
    while (_loc1_ < CardChooseLeftView.CARD_LIMIT) {
      _loc2_ = new SmallCardCell();
      _loc2_.cardId = _loc1_ + 1;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__onCardCellClick"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__cardCellMouseOver"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__cardCellMouseOut"));
      this._cardContainer.addChild(_loc2_);
      _loc1_++;
    }
  }

  addEvent(): void {
  }

  removeEvent(): void {
    var _loc2_: DisplayObject = null;
    var _loc1_: number = 0;
    while (_loc1_ < CardChooseLeftView.CARD_LIMIT) {
      _loc2_ = this._cardContainer.getChildAt(_loc1_);
      _loc2_.removeEventListener(MouseEvent.CLICK, $m(this, "__onCardCellClick"));
      _loc2_.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__cardCellMouseOver"));
      _loc2_.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__cardCellMouseOut"));
      _loc1_++;
    }
  }

  resetAllCard(): void {
    var _loc2_: SmallCardCell = null;
    var _loc1_: number = 0;
    while (_loc1_ < CardChooseLeftView.CARD_LIMIT) {
      _loc2_ = $as(this._cardContainer.getChildAt(_loc1_), SmallCardCell);
      _loc2_.enable = true;
      _loc1_++;
    }
  }

  resetCardById(param1: number): void {
    param1 |= 0;
    (this._cardContainer.getChildAt(param1 - 1) as SmallCardCell).enable = true;
  }

  __cardCellMouseOver(param1: MouseEvent): void {
    (param1.currentTarget as SmallCardCell).selected = true;
  }

  __cardCellMouseOut(param1: MouseEvent): void {
    (param1.currentTarget as SmallCardCell).selected = false;
  }

  __onCardCellClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: SmallCardCell = (param1.currentTarget as SmallCardCell);
    this.dispatchEvent(new LotteryEvent(LotteryEvent.CARD_SELECT, _loc2_));
  }

  dispose(): void {
    this.removeEvent();
    if (this._cardContainer) {
      ObjectUtils.disposeObject(this._cardContainer);
    }
    this._cardContainer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardChooseLeftView, "lottery.view.CardChooseLeftView", {
  implements: [Disposeable],
  fields(this: CardChooseLeftView) {
    this._cardContainer ??= null;
  },
});
