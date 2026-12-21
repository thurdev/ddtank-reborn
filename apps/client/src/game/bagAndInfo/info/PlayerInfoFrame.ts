// Gerado de `bagAndInfo/info/PlayerInfoFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { GiftInfoView } from "../../giftSystem/view/GiftInfoView";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BagAndGiftFrame } from "../BagAndGiftFrame";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { GiftController } from "../../giftSystem/GiftController";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerInfoViewControl } from "./PlayerInfoViewControl";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { PlayerInfoView } from "./PlayerInfoView";
import type { TexpInfoView } from "../../texpSystem/view/TexpInfoView";
import type { CardEquipView } from "../../cardSystem/view/cardEquip/CardEquipView";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";

export class PlayerInfoFrame extends Frame {
  declare _BG: Scale9CornerImage;
  declare _view: PlayerInfoView;
  declare _texpView: TexpInfoView;
  declare _giftView: GiftInfoView;
  declare _cardEquip: CardEquipView;
  declare _info: PlayerInfo;
  declare _btnGroup: SelectedButtonGroup;
  declare _infoBtn: SelectedButton;
  declare _texpBtn: SelectedButton;
  declare _giftBtn: SelectedButton;
  declare _cardBtn: SelectedButton;
  declare _openTexp: boolean;
  declare _openGift: boolean;
  declare _openCard: boolean;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.enterEnable = true;
    this._BG = ComponentFactory.Instance.creatComponentByStylename("PlayerInfoFrame.bg");
    this._infoBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.infoBtn");
    this._texpBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.texpBtn");
    this._giftBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.giftBtn");
    this._cardBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndGiftFrame.cardBtn");
    PositionUtils.setPos(this._infoBtn, "PlayerInfoFrame.infoBtnPos");
    PositionUtils.setPos(this._texpBtn, "PlayerInfoFrame.texpBtnPos");
    PositionUtils.setPos(this._giftBtn, "PlayerInfoFrame.giftBtnPos");
    PositionUtils.setPos(this._cardBtn, "PlayerInfoFrame.cardBtnPos");
    this.addToContent(this._BG);
    this.addToContent(this._infoBtn);
    this.addToContent(this._giftBtn);
    this.addToContent(this._cardBtn);
    this.addToContent(this._texpBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._infoBtn);
    this._btnGroup.addSelectItem(this._giftBtn);
    this._btnGroup.addSelectItem(this._cardBtn);
    this._btnGroup.addSelectItem(this._texpBtn);
    this._btnGroup.selectIndex = 0;
  }

  initEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._infoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._giftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._cardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._texpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
  }

  __soundPlayer(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __changeHandler(param1: Event): void {
    switch (this._btnGroup.selectIndex) {
      case BagAndGiftFrame.BAGANDINFO:
        this.showInfoFrame();
        break;
      case BagAndGiftFrame.GIFTVIEW:
        if (!this._openGift) {
          if (this._info.ID != PlayerManager.Instance.Self.ID) {
            SocketManager.Instance.out.sendPlayerGift(this._info.ID);
          }
          this._openGift = true;
        }
        this.showGiftFrame();
        break;
      case BagAndGiftFrame.CARDVIEW:
        if (!this._openCard) {
          SocketManager.Instance.out.getPlayerCardInfo(this._info.ID);
          this._openCard = true;
        }
        this.showCardEquip();
        break;
      case BagAndGiftFrame.TEXPVIEW:
        this.showTexpFrame();
    }
  }

  setVisible(param1: number): void {
    param1 |= 0;
    this._view.visible = param1 == BagAndGiftFrame.BAGANDINFO || param1 == BagAndGiftFrame.CARDVIEW;
    if (this._texpView) {
      this._texpView.visible = param1 == BagAndGiftFrame.TEXPVIEW;
    }
    if (this._giftView) {
      this._giftView.visible = param1 == BagAndGiftFrame.GIFTVIEW;
    }
    if (this._view.visible) {
      this._view.switchShowII(param1 == BagAndGiftFrame.CARDVIEW);
    }
  }

  showCardEquip(): void {
    if (this._view == null) {
      this._view = ComponentFactory.Instance.creatCustomObject("bag.PersonalInfoView");
      this._view.showSelfOperation = false;
      this.addToContent(this._view);
    }
    if (this._info) {
      this._view.info = this._info;
    }
    this.setVisible(BagAndGiftFrame.CARDVIEW);
  }

  showInfoFrame(): void {
    if (this._view == null) {
      this._view = ComponentFactory.Instance.creatCustomObject("bag.PersonalInfoView");
      this._view.showSelfOperation = false;
      this.addToContent(this._view);
    }
    if (this._info) {
      this._view.info = this._info;
    }
    this.setVisible(BagAndGiftFrame.BAGANDINFO);
  }

  showTexpFrame(): void {
    try {
      if (this._texpView == null) {
        this._texpView = ComponentFactory.Instance.creatCustomObject("texpSystem.texpInfoView.main");
        this.addToContent(this._texpView);
      }
      if (this._info) {
        this._texpView.info = this._info;
      }
      this.setVisible(BagAndGiftFrame.TEXPVIEW);
      return;
    } catch (e: any) {
      UIModuleLoader.Instance.addUIModlue(UIModuleTypes.TEXP_SYSTEM);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createTexp"));
      return;
    }
  }

  __createTexp(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TEXP_SYSTEM) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createTexp"));
      this.showTexpFrame();
    }
  }

  showGiftFrame(): void {
    try {
      if (this._giftView == null) {
        this._giftView = new GiftInfoView();
        PositionUtils.setPos(this._giftView, "PlayerInfoFrame.giftViewPos");
        this.addToContent(this._giftView);
      }
      GiftController.Instance.canActive = false;
      if (this._info) {
        this._giftView.info = this._info;
      }
      this.setVisible(BagAndGiftFrame.GIFTVIEW);
      return;
    } catch (e: any) {
      UIModuleLoader.Instance.addUIModlue(UIModuleTypes.GIFT_SYSTEM);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createGift"));
      return;
    }
  }

  __createGift(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.GIFT_SYSTEM) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createGift"));
      this.showGiftFrame();
    }
  }

  removeEvent(): void {
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._infoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._texpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._giftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
    this._cardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlayer"));
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._btnGroup.selectIndex = 0;
    this.__changeHandler(null);
  }

  set info(param1: PlayerInfo) {
    this._info = param1;
    if (this._view) {
      this._view.info = this._info;
    }
    if (this._texpView) {
      this._texpView.info = this._info;
    }
    if (this._giftView) {
      this._giftView.info = this._info;
    }
    if (this._info.Grade < 16 || StateManager.currentStateType == StateType.FIGHTING && this._info.ZoneID != 0 && this._info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      this._giftBtn.enable = false;
    }
    else {
      this._giftBtn.enable = true;
    }
    if (this._info.Grade < 20 || StateManager.currentStateType == StateType.FIGHTING && this._info.ZoneID != 0 && this._info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      this._cardBtn.enable = false;
    }
    else {
      this._cardBtn.enable = true;
    }
    if (this._info.Grade < 10 || StateManager.currentStateType == StateType.FIGHTING && this._info.ZoneID != 0 && this._info.ZoneID != PlayerManager.Instance.Self.ZoneID) {
      this._texpBtn.enable = false;
    }
    else {
      this._texpBtn.enable = true;
    }
  }

  setAchivEnable(param1: boolean): void {
    this._view.setAchvEnable(param1);
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._infoBtn) {
      ObjectUtils.disposeObject(this._infoBtn);
    }
    this._infoBtn = null;
    if (this._texpBtn) {
      ObjectUtils.disposeObject(this._texpBtn);
    }
    this._texpBtn = null;
    if (this._giftBtn) {
      ObjectUtils.disposeObject(this._giftBtn);
    }
    this._giftBtn = null;
    if (this._cardBtn) {
      ObjectUtils.disposeObject(this._cardBtn);
    }
    this._cardBtn = null;
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
    }
    this._btnGroup = null;
    if (this._view) {
      this._view.dispose();
    }
    this._view = null;
    if (this._texpView) {
      this._texpView.dispose();
    }
    this._texpView = null;
    if (this._giftView) {
      this._giftView.dispose();
    }
    this._giftView = null;
    PlayerInfoViewControl.clearView();
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerInfoFrame, "bagAndInfo.info.PlayerInfoFrame", {
  fields(this: PlayerInfoFrame) {
    this._BG ??= null;
    this._view ??= null;
    this._texpView ??= null;
    this._giftView ??= null;
    this._cardEquip ??= null;
    this._info ??= null;
    this._btnGroup ??= null;
    this._infoBtn ??= null;
    this._texpBtn ??= null;
    this._giftBtn ??= null;
    this._cardBtn ??= null;
    this._openTexp ??= false;
    this._openGift ??= false;
    this._openCard ??= false;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
