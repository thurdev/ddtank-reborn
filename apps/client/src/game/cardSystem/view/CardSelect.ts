// Gerado de `cardSystem/view/CardSelect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { ChatBasePanel } from "../../ddt/view/chat/ChatBasePanel";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { CardSelectItem } from "./cardCollect/CardSelectItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CardControl } from "../CardControl";
import { CardEvent } from "../CardEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { SetsInfo } from "../data/SetsInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { CardInfo } from "../data/CardInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class CardSelect extends ChatBasePanel {
  declare _list: VBox;
  declare _bg: ScaleBitmapImage;
  declare _panel: ScrollPanel;
  declare _itemList: CardSelectItem[];
  declare _cardIdVec: number[];

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._itemList = [];
    this._bg = ComponentFactory.Instance.creatComponentByStylename("chat.CardListBg");
    this._list = new VBox();
    this._panel = ComponentFactory.Instance.creatComponentByStylename("CardBagView.cardselect");
    this._panel.setView(this._list);
    this.addChild(this._bg);
    this.addChild(this._panel);
    this.setList();
  }

  setList(): void {
    var _loc3_: CardSelectItem = null;
    var _loc1_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = new CardSelectItem();
      _loc3_.info = _loc1_[_loc2_];
      _loc3_.addEventListener(CardEvent.SELECT_CARDS, $m(this, "__itemClick"));
      this._itemList.push(_loc3_);
      this._list.addChild(_loc3_);
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  __itemClick(param1: CardEvent): void {
    var _loc4_: SetsInfo = null;
    SoundManager.instance.play("008");
    var _loc2_: number = int(param1.data.id);
    var _loc3_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    for (_loc4_ of $each(_loc3_)) {
      if (int(_loc4_.ID) == _loc2_) {
        this._cardIdVec = _loc4_.cardIdVec;
        break;
      }
    }
    if (this._cardIdVec != null) {
      this.moveAllCard();
    }
  }

  moveAllCard(): void {
    var _loc5_: DictionaryData = null;
    var _loc6_: CardInfo = null;
    var _loc7_: CardInfo = null;
    var _loc8_: number = 0;
    var _loc9_: CardInfo = null;
    var _loc1_: CardInfo[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < this._cardIdVec.length) {
      _loc5_ = PlayerManager.Instance.Self.cardBagDic;
      _loc6_ = null;
      for (_loc7_ of $each(_loc5_)) {
        if (_loc7_.TemplateID == this._cardIdVec[_loc2_]) {
          _loc6_ = _loc7_;
          break;
        }
      }
      if (_loc6_ != null) {
        if (_loc6_.templateInfo.Property8 == "1") {
          _loc1_.unshift(_loc6_);
        }
        else {
          _loc1_.push(_loc6_);
        }
      }
      _loc2_++;
    }
    if (_loc1_.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.noHaveCard"));
      return;
    }
    if (_loc1_[0].templateInfo.Property8 != "1") {
      _loc1_.unshift(_loc1_[0]);
    }
    var _loc3_: any[] = this.sortPlaceSelf();
    var _loc4_: CardInfo[] = this.findCardsOutSelf(_loc1_);
    _loc2_ = 0;
    while (_loc2_ < 5 && _loc2_ < _loc1_.length && _loc4_.length > 0) {
      _loc8_ = int(_loc3_[_loc2_]);
      if (this.findCardInSelf(_loc8_, _loc1_)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.HaveCard"));
      }
      else {
        _loc9_ = _loc4_.shift();
        SocketManager.Instance.out.sendMoveCards(_loc9_.Place, _loc8_);
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.card.HaveCard"));
      }
      _loc2_++;
    }
  }

  sortPlaceSelf(): any[] {
    var _loc3_: CardInfo = null;
    var _loc1_: any[] = new Array();
    var _loc2_: any[] = new Array();
    if (PlayerManager.Instance.Self.cardEquipDic.length == 0) {
      return [0, 1, 2];
    }
    for (_loc3_ of $each(PlayerManager.Instance.Self.cardEquipDic)) {
      if (_loc3_.Count < 0 || _loc3_.templateInfo.Property8 == "1") {
        _loc1_.push(_loc3_.Place);
      }
      else {
        _loc2_.push(_loc3_.Place);
      }
    }
    return _loc1_.concat(_loc2_);
  }

  findCardInSelf(param1: number, param2: CardInfo[]): boolean {
    param1 |= 0;
    var _loc3_: CardInfo = null;
    var _loc4_: CardInfo = null;
    for (_loc3_ of $each(PlayerManager.Instance.Self.cardEquipDic)) {
      if (_loc3_.Count > -1 && _loc3_.Place == param1) {
        for (_loc4_ of $each(param2)) {
          if (_loc3_.TemplateID == _loc4_.TemplateID) {
            return true;
          }
        }
      }
    }
    return false;
  }

  findCardsOutSelf(param1: CardInfo[]): CardInfo[] {
    var _loc3_: CardInfo = null;
    var _loc2_: CardInfo[] = [];
    for (_loc3_ of $each(param1)) {
      if (!this.findInfoBytemplateID(_loc3_.TemplateID, PlayerManager.Instance.Self.cardEquipDic)) {
        _loc2_.push(_loc3_);
      }
    }
    return _loc2_;
  }

  findInfoBytemplateID(param1: number, param2: any): boolean {
    param1 |= 0;
    var _loc3_: CardInfo = null;
    for (_loc3_ of $each(param2)) {
      if (_loc3_.Count > -1 && _loc3_.TemplateID == param1) {
        return true;
      }
    }
    return false;
  }

  __hideThis(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.target, DisplayObject);
    if (DisplayUtils.isTargetOrContain(_loc2_, this._panel.vScrollbar)) {
      return;
    }
    SoundManager.instance.play("008");
    this.setVisible = false;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    while (_loc1_ < this._itemList.length) {
      this._itemList[_loc1_].removeEventListener(CardEvent.SELECT_CARDS, $m(this, "__itemClick"));
      ObjectUtils.disposeObject(this._itemList[_loc1_]);
      this._itemList[_loc1_] = null;
      _loc1_++;
    }
    this._itemList = null;
  }

}
$class(CardSelect, "cardSystem.view.CardSelect", {
  implements: [Disposeable],
  fields(this: CardSelect) {
    this._list ??= null;
    this._bg ??= null;
    this._panel ??= null;
    this._itemList ??= null;
    this._cardIdVec ??= null;
  },
});
