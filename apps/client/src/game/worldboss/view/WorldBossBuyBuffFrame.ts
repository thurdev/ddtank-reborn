// Gerado de `worldboss/view/WorldBossBuyBuffFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $statics } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BuffCartItem } from "./BuffCartItem";
import { WorldBossManager } from "../WorldBossManager";
import { WorldBossBuffInfo } from "../model/WorldBossBuffInfo";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class WorldBossBuyBuffFrame extends Sprite {
  declare _notAgainBtn: SelectedCheckButton;
  declare _selectedArr: any[];
  declare _cartList: VBox;
  declare _cartScroll: ScrollPanel;
  declare _frame: Frame;
  declare _innerBg: Image;
  declare _moneyTip: FilterFrameText;
  declare _moneyBg: Image;
  declare _money: FilterFrameText;
  declare _bottomBg: Image;

  static IsAutoShow: boolean = true;
  declare static _autoBuyBuffItem: DictionaryData;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  drawFrame(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("worldBoss.BuyBuffFrame");
    this._frame.titleText = LanguageMgr.GetTranslation("worldboss.buyBuff.FrameTitle");
    this.addChild(this._frame);
  }

  drawItemCountField(): void {
    this._notAgainBtn = ComponentFactory.Instance.creatComponentByStylename("worldbossnotAgainBtn");
    this._notAgainBtn.text = LanguageMgr.GetTranslation("worldboss.buyBuff.NotAgain");
    this._notAgainBtn.selected = !WorldBossBuyBuffFrame.IsAutoShow;
    this._bottomBg = ComponentFactory.Instance.creatComponentByStylename("worldBoss.BuyBuffFrame.bottomBg");
    //this._moneyBg = ComponentFactory.Instance.creatComponentByStylename("ddtshop.TicketTextBg");
    this._moneyBg = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewBottomItemBgMoney");
    PositionUtils.setPos(this._moneyBg, "worldboss.buyBuffFrame.moneyBg");
    //this._money = ComponentFactory.Instance.creatComponentByStylename("ddtshop.PlayerMoney");
    this._money = ComponentFactory.Instance.creatComponentByStylename("shop.PlayerMoney");
    PositionUtils.setPos(this._money, "worldboss.buyBuffFrame.money");
    this._money.text = PlayerManager.Instance.Self.Money.toString();
    this._moneyTip = ComponentFactory.Instance.creatComponentByStylename("worldBoss.BuyBUffFrame.moneyTip");
    this._moneyTip.text = LanguageMgr.GetTranslation("worldboss.buyBuff.moneyTip");
    this._frame.addToContent(this._notAgainBtn);
    this._frame.addToContent(this._bottomBg);
    this._frame.addToContent(this._moneyBg);
    this._frame.addToContent(this._money);
    this._frame.addToContent(this._moneyTip);
  }

  drawPayListField(): void {
    this._innerBg = ComponentFactory.Instance.creatComponentByStylename("worldBoss.BuyBuffFrameBg");
    this._frame.addToContent(this._innerBg);
  }

  init(): void {
    this._cartList = new VBox();
    this.drawFrame();
    this._cartScroll = ComponentFactory.Instance.creatComponentByStylename("worldBoss.BuffItemList");
    this._cartScroll.setView(this._cartList);
    this._cartScroll.vScrollProxy = ScrollPanel.ON;
    this._cartList.spacing = 5;
    this._cartList.strictSize = 80;
    this._cartList.isReverAdd = true;
    this.drawPayListField();
    this._frame.addToContent(this._cartScroll);
    this.drawItemCountField();
    this.setList();
  }

  setList(): void {
    var _loc3_: BuffCartItem = null;
    var _loc1_: any[] = WorldBossManager.Instance.bossInfo.buffArray;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = new BuffCartItem();
      _loc3_.buffItemInfo = $as(_loc1_[_loc2_], WorldBossBuffInfo);
      this._cartList.addChild(_loc3_);
      this._selectedArr.push(_loc3_);
      _loc3_.selected(WorldBossBuyBuffFrame._autoBuyBuffItem.hasKey(_loc3_.buffID));
      _loc3_.addEventListener(Event.SELECT, $m(this, "__itemSelected"));
      _loc2_++;
    }
    this._cartScroll.invalidateViewport();
    this.updatePrice();
  }

  addEvent(): void {
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._notAgainBtn.addEventListener(Event.SELECT, $m(this, "__againChange"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WORLDBOSS_BUYBUFF, $m(this, "__getBuff"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPropertyChanged"));
  }

  __onPropertyChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.MONEY)) {
      this._money.text = PlayerManager.Instance.Self.Money.toString();
    }
  }

  removeEvent(): void {
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._notAgainBtn.removeEventListener(Event.SELECT, $m(this, "__againChange"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WORLDBOSS_BUYBUFF, $m(this, "__getBuff"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPropertyChanged"));
  }

  __itemSelected(param1: Event = null): void {
    this.updatePrice();
    var _loc2_: BuffCartItem = $as(param1.currentTarget, BuffCartItem);
    if (_loc2_.IsSelected) {
      WorldBossBuyBuffFrame._autoBuyBuffItem.add(_loc2_.buffID, _loc2_.buffID);
    }
    else {
      WorldBossBuyBuffFrame._autoBuyBuffItem.remove(_loc2_.buffID);
    }
  }

  updatePrice(): void {
    var _loc2_: BuffCartItem = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(this._selectedArr)) {
      if (_loc2_.IsSelected) {
        _loc1_ += _loc2_.price;
      }
    }
  }

  __againChange(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._notAgainBtn.selected) {
      WorldBossBuyBuffFrame.IsAutoShow = false;
    }
    else {
      WorldBossBuyBuffFrame.IsAutoShow = true;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("worldboss.buyBuff.setShowSucess"));
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  __getBuff(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: BuffCartItem = null;
    var _loc2_: PackageIn = param1.pkg;
    if (_loc2_.readBoolean()) {
      _loc3_ = _loc2_.readInt();
      if (_loc3_ > 1) {
        this.dispose();
      }
      _loc4_ = 0;
      while (_loc4_ < _loc3_) {
        _loc5_ = _loc2_.readInt();
        for (_loc6_ of $each(this._selectedArr)) {
          if (_loc5_ == _loc6_.buffID) {
            WorldBossManager.Instance.bossInfo.myPlayerVO.buffID = _loc5_;
            _loc6_.changeStatusBuy();
          }
        }
        _loc4_++;
      }
      this.updatePrice();
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this._frame);
    ObjectUtils.disposeAllChildren(this);
    this._bottomBg = null;
    this._moneyTip = null;
    this._moneyBg = null;
    this._money = null;
    this._selectedArr = null;
    this._cartList = null;
    this._cartScroll = null;
    this._innerBg = null;
    this._frame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossBuyBuffFrame, "worldboss.view.WorldBossBuyBuffFrame", {
  implements: [Disposeable],
  fields(this: WorldBossBuyBuffFrame) {
    this._notAgainBtn ??= null;
    this._selectedArr ??= null;
    this._cartList ??= null;
    this._cartScroll ??= null;
    this._frame ??= null;
    this._innerBg ??= null;
    this._moneyTip ??= null;
    this._moneyBg ??= null;
    this._money ??= null;
    this._bottomBg ??= null;
    this._selectedArr = new Array();
  },
});
$statics(WorldBossBuyBuffFrame, ["_autoBuyBuffItem"], () => {
  WorldBossBuyBuffFrame._autoBuyBuffItem = new DictionaryData();
});
