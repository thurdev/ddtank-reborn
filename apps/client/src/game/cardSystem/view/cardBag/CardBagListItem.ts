// Gerado de `cardSystem/view/cardBag/CardBagListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { CardBagCell } from "../../elements/CardBagCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { CardInfo } from "../../data/CardInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { CardCell } from "../../elements/CardCell";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CardBagListItem extends Sprite {
  declare _dataVec: any[];
  declare _cellVec: CardCell[];
  declare _container: HBox;

  static readonly CELL_NUM: number = 4;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  get cellVec(): CardCell[] {
    return this._cellVec;
  }

  initEvent(): void {
  }

  initView(): void {
    var _loc2_: CardBagCell = null;
    this._dataVec = new Array();
    this._cellVec = $vector(CardBagListItem.CELL_NUM, null);
    this._container = ComponentFactory.Instance.creatComponentByStylename("cardBagListItem.container");
    var _loc1_: number = 0;
    while (_loc1_ < CardBagListItem.CELL_NUM) {
      _loc2_ = new CardBagCell(ComponentFactory.Instance.creatBitmap("asset.cardBag.cardBG"));
      _loc2_.setContentSize(71, 96);
      _loc2_.canShine = true;
      _loc2_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc2_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      DoubleClickManager.Instance.enableDoubleClick(_loc2_);
      this._container.addChild(_loc2_);
      this._cellVec[_loc1_] = _loc2_;
      _loc1_++;
    }
    this.addChild(this._container);
  }

  __overHandler(param1: MouseEvent): void {
    var _loc2_: CardBagCell = $as(param1.currentTarget, CardBagCell);
    if (_loc2_.cardInfo) {
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    var _loc3_: ItemTemplateInfo = null;
    param1.stopImmediatePropagation();
    var _loc2_: CardBagCell = $as(param1.currentTarget, CardBagCell);
    if (_loc2_) {
      _loc3_ = $as(_loc2_.info, ItemTemplateInfo);
    }
    if (_loc3_ == null) {
      return;
    }
    if (!_loc2_.locked) {
      SoundManager.instance.play("008");
      _loc2_.dragStart();
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    var _loc3_: number = 0;
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: CardBagCell = $as(param1.currentTarget, CardBagCell);
    if (_loc2_.cardInfo) {
      if (_loc2_ && !_loc2_.locked) {
        if (_loc2_.cardInfo.templateInfo.Property8 == "1") {
          SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, 0);
          return;
        }
        _loc3_ = 1;
        while (_loc3_ < 5) {
          if (_loc3_ < 3) {
            if (PlayerManager.Instance.Self.cardEquipDic.get(_loc3_) == null || PlayerManager.Instance.Self.cardEquipDic.get(_loc3_).Count < 0) {
              SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, _loc3_);
              return;
            }
          }
          else {
            if (_loc3_ == 3 && PlayerManager.Instance.Self.cardEquipDic.get(3) && PlayerManager.Instance.Self.cardEquipDic.get(3).Count < 0) {
              SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, 3);
              return;
            }
            if (_loc3_ == 4 && PlayerManager.Instance.Self.cardEquipDic.get(4) && PlayerManager.Instance.Self.cardEquipDic.get(4).Count < 0) {
              SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, 4);
              return;
            }
          }
          if (_loc3_ == 4) {
            SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, 1);
          }
          _loc3_++;
        }
      }
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._dataVec;
  }

  setCellValue(param1: any): void {
    this._dataVec = param1;
    this.upView();
  }

  get height(): number {
    return this._container.height;
  }

  upView(): void {
    var _loc1_: number = 0;
    while (_loc1_ < CardBagListItem.CELL_NUM) {
      this._cellVec[_loc1_].place = int(this._dataVec[0] * 4 + _loc1_ + 1);
      if (this._dataVec[_loc1_ + 1]) {
        this._cellVec[_loc1_].cardInfo = $as(this._dataVec[_loc1_ + 1], CardInfo);
      }
      else {
        this._cellVec[_loc1_].cardInfo = null;
      }
      _loc1_++;
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  removeEvent(): void {
  }

  dispose(): void {
    this._dataVec = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._cellVec.length) {
      this._cellVec[_loc1_].removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      this._cellVec[_loc1_].removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      this._cellVec[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      DoubleClickManager.Instance.disableDoubleClick(this._cellVec[_loc1_]);
      this._cellVec[_loc1_].dispose();
      this._cellVec[_loc1_] = null;
      _loc1_++;
    }
    this._cellVec = null;
    DoubleClickManager.Instance.clearTarget();
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(CardBagListItem, "cardSystem.view.cardBag.CardBagListItem", {
  implements: [Disposeable, IListCell],
  fields(this: CardBagListItem) {
    this._dataVec ??= null;
    this._cellVec ??= null;
    this._container ??= null;
  },
  describe: "a:cellVec:__AS3__.vec::Vector.<cardSystem.elements::CardCell>:readonly;a:height:Number:readonly",
});
