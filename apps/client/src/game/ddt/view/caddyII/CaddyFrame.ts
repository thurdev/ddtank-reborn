// Gerado de `ddt/view/caddyII/CaddyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { RightView } from "./RightView";
import { CaddyBagView } from "./CaddyBagView";
import { MoveSprite } from "./MoveSprite";
import { CaddyModel } from "./CaddyModel";
import { CardViewII } from "./card/CardViewII";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../manager/SocketManager";
import { CrazyTankSocketEvent } from "../../events/CrazyTankSocketEvent";
import { ChatManager } from "../../manager/ChatManager";
import { EquipType } from "../../data/EquipType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { RouletteManager } from "../../manager/RouletteManager";
import { SoundManager } from "../../manager/SoundManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { CaddyAwardModel } from "./CaddyAwardModel";
import type { CaddyUpdate } from "./reader/CaddyUpdate";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { CaddyEvent } from "./CaddyEvent";

export class CaddyFrame extends Frame {
  declare _view: RightView;
  declare _bag: CaddyBagView;
  declare _reader: CaddyUpdate;
  declare _moveSprite: MoveSprite;
  declare _closeAble: boolean;
  declare _itemInfo: ItemTemplateInfo;
  declare _type: number;
  declare _caddyAwardCount: number;
  declare _closed: boolean;
  declare _selectInfo: InventoryItemInfo;

  static readonly VerticalOffset: number = -50;

  constructor(param1: number, param2: ItemTemplateInfo = null) {
    param1 |= 0;
    super();
    this._itemInfo = param2;
    this._type = param1;
    this.initView(param1);
    this.initEvents();
  }

  setBeadType(param1: number): void {
    param1 |= 0;
    CaddyModel.instance.beadType = param1;
  }

  setOfferType(param1: number): void {
    param1 |= 0;
    CaddyModel.instance.offerType = param1;
  }

  setCardType(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    CardViewII.instance.setCard(param1, param2);
  }

  initView(param1: number): void {
    param1 |= 0;
    CaddyModel.instance.setup(param1);
    this._view = CaddyModel.instance.rightView;
    this._view.item = this._itemInfo;
    this.addToContent(this._view);
    this._bag = ComponentFactory.Instance.creatCustomObject("caddy.CaddyBagView");
    this.addToContent(this._bag);
    if (this._type == CaddyModel.BEAD_TYPE || this._type == CaddyModel.MYSTICAL_CARDBOX || this._type == CaddyModel.CADDY_TYPE || this._type == CaddyModel.OFFER_PACKET || this._type == CaddyModel.MY_CARDBOX || this._type == CaddyModel.CARD_CARTON) {
      this._reader = CaddyModel.instance.readView;
      this.addToContent($as(this._reader, DisplayObject));
    }
    this._moveSprite = ComponentFactory.Instance.creatCustomObject("caddy.MoveSprite", [this._itemInfo]);
    this.addToContent(this._moveSprite);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._view.addEventListener(RightView.START_TURN, $m(this, "_startTurn"));
    this._view.addEventListener(RightView.START_MOVE_AFTER_TURN, $m(this, "_turnComplete"));
    this._bag.addEventListener(CaddyBagView.NULL_CELL_POINT, $m(this, "_getCellPoint"));
    this._bag.addEventListener(CaddyBagView.GET_GOODSINFO, $m(this, "_getGoodsInfo"));
    this._moveSprite.addEventListener(MoveSprite.QUEST_CELL_POINT, $m(this, "_questCellPoint"));
    this._moveSprite.addEventListener(MoveSprite.MOVE_COMPLETE, $m(this, "_moveComplete"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOTTERY_OPNE, $m(this, "__lotteryOpen"));
    ChatManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_BEAD, $m(this, "__buyBeads"));
  }

  __lotteryOpen(param1: CrazyTankSocketEvent): void {
    if (this._itemInfo && this._itemInfo.TemplateID == EquipType.CADDY) {
      this._caddyAwardCount = param1.pkg.readInt();
    }
  }

  __buyBeads(param1: Event): void {
    var _loc2_: number = 0;
    if (EquipType.isBeadFromSmeltByID(CaddyModel.instance.beadType)) {
      ObjectUtils.disposeObject(this);
      _loc2_ = this.getOpenBeadType(CaddyModel.instance.beadType);
      if (_loc2_ >= 0) {
        RouletteManager.instance.useBead(_loc2_);
      }
    }
  }

  getOpenBeadType(param1: number): number {
    param1 |= 0;
    if (EquipType.isAttackBeadFromSmeltByID(param1)) {
      return CaddyModel.Bead_Attack;
    }
    if (EquipType.isDefenceBeadFromSmeltByID(param1)) {
      return CaddyModel.Bead_Defense;
    }
    if (EquipType.isAttributeBeadFromSmeltByID(param1)) {
      return CaddyModel.Bead_Attribute;
    }
    return -1;
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._view.removeEventListener(RightView.START_TURN, $m(this, "_startTurn"));
    this._view.removeEventListener(RightView.START_MOVE_AFTER_TURN, $m(this, "_turnComplete"));
    this._bag.removeEventListener(CaddyBagView.NULL_CELL_POINT, $m(this, "_getCellPoint"));
    this._bag.removeEventListener(CaddyBagView.GET_GOODSINFO, $m(this, "_getGoodsInfo"));
    this._moveSprite.removeEventListener(MoveSprite.QUEST_CELL_POINT, $m(this, "_questCellPoint"));
    this._moveSprite.removeEventListener(MoveSprite.MOVE_COMPLETE, $m(this, "_moveComplete"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LOTTERY_OPNE, $m(this, "__lotteryOpen"));
    ChatManager.Instance.removeEventListener(CrazyTankSocketEvent.BUY_BEAD, $m(this, "__buyBeads"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (!this._view.openBtnEnable) {
      MessageTipManager.getInstance().show(CaddyModel.instance.dontClose);
      return;
    }
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      if (this._bag.checkCell()) {
        this._showCloseAlert();
      }
      else {
        ObjectUtils.disposeObject(this);
      }
    }
  }

  _responseII(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.caddy.sellAllNode") + this._bag.getSellAllPriceString(), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
        ObjectUtils.disposeObject(param1.currentTarget);
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        ObjectUtils.disposeObject(param1.currentTarget);
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        ObjectUtils.disposeObject(param1.currentTarget);
        ObjectUtils.disposeObject(this);
    }
  }

  _responseI(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SocketManager.Instance.out.sendSellAll();
    }
    else {
      this._showCloseAlert();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  _showCloseAlert(): void {
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.caddy.closeNode"), LanguageMgr.GetTranslation("tank.view.caddy.putInBag"), LanguageMgr.GetTranslation("tank.view.caddy.sellAll"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
  }

  _questCellPoint(param1: Event): void {
    this._bag.findCell();
  }

  _turnComplete(param1: Event): void {
    if (this._selectInfo.TemplateID == EquipType.BADLUCK_STONE) {
      this._startMove(null);
    }
    else {
      this._moveComplete(null);
    }
  }

  _moveComplete(param1: Event): void {
    if (this._closed) {
      return;
    }
    this._bag.addCell();
    this._view.again();
    this._reader.update();
    this._bag.sellBtn.enable = true;
    this.closeAble = true;
    if (this._itemInfo && this._itemInfo.TemplateID == EquipType.CADDY) {
      if (this._caddyAwardCount == CaddyAwardModel.getInstance().silverAwardCount || this._caddyAwardCount % 10 == CaddyAwardModel.getInstance().silverAwardCount) {
        if (this._caddyAwardCount % 100 != 96) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.daddy.SilverAward"));
        }
      }
      else if (this._caddyAwardCount == CaddyAwardModel.getInstance().goldAwardCount || this._caddyAwardCount % 10 == CaddyAwardModel.getInstance().goldAwardCount) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.daddy.GoldAward"));
      }
    }
  }

  _startTurn(param1: CaddyEvent): void {
    this._moveSprite.setInfo(param1.info);
    this._bag.sellBtn.enable = false;
    this.closeAble = false;
  }

  turnComplete(param1: Event): void {
    this._moveSprite;
  }

  _startMove(param1: Event): void {
    this._moveSprite.startMove();
  }

  _getCellPoint(param1: CaddyEvent): void {
    this._moveSprite.setMovePoint(param1.point);
  }

  _getGoodsInfo(param1: CaddyEvent): void {
    this._selectInfo = param1.info;
    if (!this._closed) {
      this._view.setSelectGoodsInfo(param1.info);
    }
  }

  show(): void {
    if (this._type == CaddyModel.BEAD_TYPE || this._type == CaddyModel.MYSTICAL_CARDBOX || this._type == CaddyModel.MY_CARDBOX || this._type == CaddyModel.CARD_CARTON) {
      this._view.setType(CaddyModel.instance.beadType);
    }
    this.titleText = CaddyModel.instance.CaddyFrameTitle;
    this.escEnable = true;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.y += CaddyFrame.VerticalOffset;
  }

  set closeAble(param1: boolean) {
    this._closeAble = param1;
  }

  get closeAble(): boolean {
    return this._closeAble;
  }

  dispose(): void {
    this.removeEvents();
    SocketManager.Instance.out.sendFinishRoulette();
    this._closed = true;
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    if (this._bag) {
      ObjectUtils.disposeObject(this._bag);
    }
    this._bag = null;
    if (this._moveSprite) {
      ObjectUtils.disposeObject(this._moveSprite);
    }
    this._moveSprite = null;
    if (this._reader) {
      ObjectUtils.disposeObject(this._reader);
    }
    this._reader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(CaddyFrame, "ddt.view.caddyII.CaddyFrame", {
  fields(this: CaddyFrame) {
    this._view ??= null;
    this._bag ??= null;
    this._reader ??= null;
    this._moveSprite ??= null;
    this._closeAble = true;
    this._itemInfo ??= null;
    this._type ??= 0;
    this._caddyAwardCount = 0;
    this._closed = false;
    this._selectInfo ??= null;
  },
  describe: "a:closeAble:Boolean:readwrite",
});
