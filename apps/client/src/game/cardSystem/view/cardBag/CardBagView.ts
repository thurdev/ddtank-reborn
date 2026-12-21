// Gerado de `cardSystem/view/cardBag/CardBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { CardControl } from "../../CardControl";
import { DragManager } from "../../../ddt/manager/DragManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { CardInfo } from "../../data/CardInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { OutMainListPanel } from "../../../com/pickgliss/ui/controls/OutMainListPanel";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { SetsInfo } from "../../data/SetsInfo";

export class CardBagView extends Sprite {
  declare _sortBtn: BaseButton;
  declare _collectBtn: BaseButton;
  declare _BG: Bitmap;
  declare _title: Bitmap;
  declare _bagList: OutMainListPanel;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.cardBag.BG");
    this._title = ComponentFactory.Instance.creatBitmap("asset.cardBag.word");
    this._sortBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagView.sortbtn");
    this._collectBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagView.collectBtn");
    this._bagList = ComponentFactory.Instance.creatComponentByStylename("cardSyste.cardBagList");
    this.addChild(this._BG);
    this.addChild(this._title);
    this.addChild(this._sortBtn);
    this.addChild(this._collectBtn);
    this.addChild(this._bagList);
    this._bagList.vectorListModel.appendAll(CardControl.Instance.model.getBagListData());
    DragManager.ListenWheelEvent($m(this._bagList, "onMouseWheel"));
    DragManager.changeCardState($m(CardControl.Instance, "setSignLockedCardNone"));
  }

  initEvent(): void {
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.addEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
    this._collectBtn.addEventListener(MouseEvent.CLICK, $m(this, "__collectHandler"));
    this._sortBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
    PlayerManager.Instance.Self.cardBagDic.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
    this._collectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__collectHandler"));
    this._sortBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __collectHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    CardControl.Instance.showCollectView();
  }

  __upData(param1: DictionaryEvent): void {
    var _loc5_: any[] = null;
    var _loc6_: any[] = null;
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    var _loc3_: number = _loc2_.Place % 4 == 0 ? int(int(_loc2_.Place / 4 - 2)) : int(int(_loc2_.Place / 4 - 1));
    var _loc4_: number = _loc2_.Place % 4 == 0 ? int(int(4)) : int(int(_loc2_.Place % 4));
    if (this._bagList.vectorListModel.elements[_loc3_] == null) {
      _loc5_ = new Array();
      _loc5_[0] = _loc3_ + 1;
      _loc5_[_loc4_] = _loc2_;
      this._bagList.vectorListModel.append(_loc5_);
    }
    else {
      _loc6_ = $as(this._bagList.vectorListModel.elements[_loc3_], "Array");
      _loc6_[_loc4_] = _loc2_;
      this._bagList.vectorListModel.replaceAt(_loc3_, _loc6_);
    }
  }

  __remove(param1: DictionaryEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    var _loc3_: number = _loc2_.Place % 4 == 0 ? int(int(_loc2_.Place / 4 - 2)) : int(int(_loc2_.Place / 4 - 1));
    var _loc4_: number = _loc2_.Place % 4 == 0 ? int(int(4)) : int(int(_loc2_.Place % 4));
    var _loc5_: any[] = $as(this._bagList.vectorListModel.elements[_loc3_], "Array");
    _loc5_[_loc4_] = null;
    this._bagList.vectorListModel.replaceAt(_loc3_, _loc5_);
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc5_: number[] = null;
    var _loc6_: number = 0;
    var _loc7_: DictionaryData = null;
    var _loc8_: CardInfo = null;
    SoundManager.instance.play("008");
    var _loc2_: number[] = [];
    var _loc3_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      _loc5_ = _loc3_[_loc4_].cardIdVec;
      _loc6_ = 0;
      while (_loc6_ < _loc5_.length) {
        _loc7_ = PlayerManager.Instance.Self.cardBagDic;
        for (_loc8_ of $each(_loc7_)) {
          if (_loc8_.TemplateID == _loc5_[_loc6_]) {
            _loc2_.push(_loc8_.Place);
            break;
          }
        }
        _loc6_++;
      }
      _loc4_++;
    }
    SocketManager.Instance.out.sendSortCards(_loc2_);
  }

  dispose(): void {
    this.removeEvent();
    DragManager.removeListenWheelEvent();
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._sortBtn) {
      ObjectUtils.disposeObject(this._sortBtn);
    }
    this._sortBtn = null;
    if (this._collectBtn) {
      ObjectUtils.disposeObject(this._collectBtn);
    }
    this._collectBtn = null;
    if (this._bagList) {
      this._bagList.dispose();
    }
    this._bagList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardBagView, "cardSystem.view.cardBag.CardBagView", {
  implements: [Disposeable],
  fields(this: CardBagView) {
    this._sortBtn ??= null;
    this._collectBtn ??= null;
    this._BG ??= null;
    this._title ??= null;
    this._bagList ??= null;
  },
});
