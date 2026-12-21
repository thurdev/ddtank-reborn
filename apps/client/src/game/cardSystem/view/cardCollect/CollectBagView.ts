// Gerado de `cardSystem/view/cardCollect/CollectBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { CollectBagItem } from "./CollectBagItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { CardControl } from "../../CardControl";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { CollectTurnPage } from "./CollectTurnPage";
import type { SetsInfo } from "../../data/SetsInfo";

export class CollectBagView extends Sprite {
  declare _container: VBox;
  declare _collectItemVector: CollectBagItem[];
  declare _turnPage: CollectTurnPage;
  declare _currentCollectItem: CollectBagItem;

  static readonly SELECT: string = "selected";

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  get currentItemSetsInfo(): SetsInfo {
    return this._currentCollectItem.setsInfo;
  }

  initView(): void {
    this._container = ComponentFactory.Instance.creatComponentByStylename("CollectBagView.container");
    this._turnPage = ComponentFactory.Instance.creatCustomObject("CollectTurnPage");
    this.addChild(this._container);
    this.addChild(this._turnPage);
    this._collectItemVector = $vector(3, null);
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      this._collectItemVector[_loc1_] = new CollectBagItem();
      this._container.addChild(this._collectItemVector[_loc1_]);
      _loc1_++;
    }
    this._turnPage.addEventListener(Event.CHANGE, $m(this, "__turnPage"));
    this._turnPage.maxPage = int(Math.ceil(CardControl.Instance.model.setsSortRuleVector.length / 3));
    this._turnPage.page = 1;
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: CollectBagItem = $as(param1.currentTarget, CollectBagItem);
    this.seleted(_loc2_);
  }

  seleted(param1: CollectBagItem): void {
    this._currentCollectItem = param1;
    this._currentCollectItem.seleted = true;
    var _loc2_: number = 0;
    while (_loc2_ < 3) {
      if (this._collectItemVector[_loc2_] != this._currentCollectItem) {
        this._collectItemVector[_loc2_].seleted = false;
      }
      _loc2_++;
    }
    this.dispatchEvent(new Event(CollectBagView.SELECT));
  }

  setPage(param1: number): void {
    param1 |= 0;
    var _loc4_: number = 0;
    _loc4_ = 0;
    var _loc2_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    var _loc3_: number = _loc2_.length;
    _loc4_ = 0;
    while (_loc4_ < 3) {
      if ((param1 - 1) * 3 + _loc4_ < _loc3_) {
        this._collectItemVector[_loc4_].setsInfo = _loc2_[(param1 - 1) * 3 + _loc4_];
        this._collectItemVector[_loc4_].setSetsDate(CardControl.Instance.model.getSetsCardFromCardBag(_loc2_[(param1 - 1) * 3 + _loc4_].ID));
        this._collectItemVector[_loc4_].addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        this._collectItemVector[_loc4_].addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
        this._collectItemVector[_loc4_].addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
      }
      else {
        this._collectItemVector[_loc4_].setsInfo = null;
        this._collectItemVector[_loc4_].mouseEnabled = false;
        this._collectItemVector[_loc4_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        this._collectItemVector[_loc4_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
        this._collectItemVector[_loc4_].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
      }
      _loc4_++;
    }
    this.seleted(this._collectItemVector[0]);
  }

  __overHandler(param1: MouseEvent): void {
    ($as(param1.currentTarget, CollectBagItem)).filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  __outHandler(param1: MouseEvent): void {
    ($as(param1.currentTarget, CollectBagItem)).filters = null;
  }

  removeEvent(): void {
    this._turnPage.removeEventListener(Event.CHANGE, $m(this, "__turnPage"));
  }

  __turnPage(param1: Event): void {
    this.setPage(this._turnPage.page);
  }

  dispose(): void {
    this.removeEvent();
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      if (this._collectItemVector[_loc1_]) {
        this._collectItemVector[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        this._collectItemVector[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
        this._collectItemVector[_loc1_].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
        this._collectItemVector[_loc1_].dispose();
      }
      this._collectItemVector[_loc1_] = null;
      _loc1_++;
    }
    this._currentCollectItem = null;
    if (this._turnPage) {
      this._turnPage.dispose();
    }
    this._turnPage = null;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CollectBagView, "cardSystem.view.cardCollect.CollectBagView", {
  implements: [Disposeable],
  fields(this: CollectBagView) {
    this._container ??= null;
    this._collectItemVector ??= null;
    this._turnPage ??= null;
    this._currentCollectItem ??= null;
  },
  describe: "a:currentItemSetsInfo:cardSystem.data::SetsInfo:readonly",
});
