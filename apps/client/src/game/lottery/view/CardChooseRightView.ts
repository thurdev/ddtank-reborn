// Gerado de `lottery/view/CardChooseRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ChoosedCardCell } from "../cell/ChoosedCardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LotteryEvent } from "../events/LotteryEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LotteryModel } from "../data/LotteryModel";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CardChooseRightView extends Sprite {
  declare _selectedContainer: SimpleTileList;
  declare _btnReset: BaseButton;
  declare _btnSure: BaseButton;
  declare _selectedCount: number;
  declare _enable: boolean;

  static readonly SELECTED_LIMIT: number = 5;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  set enable(param1: boolean) {
    this._enable = param1;
  }

  get enable(): boolean {
    return this._enable;
  }

  get selectedCount(): number {
    return this._selectedCount;
  }

  initView(): void {
    var _loc1_: ChoosedCardCell = null;
    this._selectedContainer = ComponentFactory.Instance.creatComponentByStylename("lottery.cardChoose.selectedContainer", [3]);
    this.addChild(this._selectedContainer);
    while (this._selectedContainer.numChildren < CardChooseRightView.SELECTED_LIMIT) {
      _loc1_ = new ChoosedCardCell();
      _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__choosedClick"));
      this._selectedContainer.addChild(_loc1_);
    }
    this._btnReset = ComponentFactory.Instance.creatComponentByStylename("lottery.cardChoose.btnReset");
    this.addChild(this._btnReset);
    this._btnSure = ComponentFactory.Instance.creatComponentByStylename("lottery.cardChoose.btnSure");
    this.addChild(this._btnSure);
    this._btnSure.enable = false;
    this._btnReset.enable = false;
    this._enable = true;
  }

  addEvent(): void {
    this._btnReset.addEventListener(MouseEvent.CLICK, $m(this, "__resetClick"));
    this._btnSure.addEventListener(MouseEvent.CLICK, $m(this, "__sureClick"));
  }

  removeEvent(): void {
    this._btnReset.removeEventListener(MouseEvent.CLICK, $m(this, "__resetClick"));
    this._btnSure.removeEventListener(MouseEvent.CLICK, $m(this, "__sureClick"));
    var _loc1_: number = 0;
    while (_loc1_ < this._selectedContainer.numChildren) {
      this._selectedContainer.getChildAt(_loc1_).removeEventListener(MouseEvent.CLICK, $m(this, "__choosedClick"));
      _loc1_++;
    }
  }

  get isSelectFull(): boolean {
    return this._selectedCount >= CardChooseRightView.SELECTED_LIMIT;
  }

  __resetClick(param1: MouseEvent): void {
    var _loc3_: ChoosedCardCell = null;
    if (!this._enable) {
      return;
    }
    SoundManager.instance.play("008");
    var _loc2_: number = 0;
    while (_loc2_ < CardChooseRightView.SELECTED_LIMIT) {
      _loc3_ = $as(this._selectedContainer.getChildAt(_loc2_), ChoosedCardCell);
      _loc3_.hide();
      _loc2_++;
    }
    this._selectedCount = 0;
    this._btnSure.enable = false;
    this._btnReset.enable = false;
    this.dispatchEvent(new LotteryEvent(LotteryEvent.CARD_CANCEL_ALL));
  }

  __sureClick(param1: MouseEvent): void {
    if (!this._enable) {
      return;
    }
    SoundManager.instance.play("008");
    if (this._selectedCount < CardChooseRightView.SELECTED_LIMIT) {
      return;
    }
    if (PlayerManager.Instance.Self.Money >= LotteryModel.cardLotteryMoney) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      this.cardLottery();
    }
    else {
      LeavePageManager.showFillFrame();
    }
  }

  setLastEmptyCardId(param1: number): void {
    param1 |= 0;
    ++this._selectedCount;
    (this.getEmptyCardCell() as ChoosedCardCell).show(param1);
    this._btnSure.enable = this._selectedCount >= CardChooseRightView.SELECTED_LIMIT ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._btnReset.enable = true;
  }

  getEmptyCardCell(): DisplayObject {
    var _loc1_: number = 0;
    while (_loc1_ < this._selectedContainer.numChildren) {
      if ((this._selectedContainer.getChildAt(_loc1_) as ChoosedCardCell).isEmptyCard) {
        return this._selectedContainer.getChildAt(_loc1_);
      }
      _loc1_++;
    }
    return this._selectedContainer.getChildAt(this._selectedCount - 1);
  }

  cardLottery(): void {
    var _loc3_: ChoosedCardCell = null;
    if (this._selectedCount < CardChooseRightView.SELECTED_LIMIT) {
      return;
    }
    var _loc1_: any[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < CardChooseRightView.SELECTED_LIMIT) {
      _loc3_ = $as(this._selectedContainer.getChildAt(_loc2_), ChoosedCardCell);
      if (_loc3_.cardId < 1) {
        return;
      }
      _loc1_.push(_loc3_.cardId);
      _loc2_++;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.lottery.cardLottery.wagerSuccess"));
    SocketManager.Instance.out.sendCardLotteryIds(_loc1_);
    StateManager.setState(StateType.LOTTERY_HALL);
  }

  __choosedClick(param1: MouseEvent): void {
    if (!this._enable) {
      return;
    }
    if ((param1.currentTarget as ChoosedCardCell).isEmptyCard) {
      return;
    }
    SoundManager.instance.play("008");
    --this._selectedCount;
    (param1.currentTarget as ChoosedCardCell).hide();
    this._btnSure.enable = false;
    this._btnReset.enable = this._selectedCount > 0;
    this.dispatchEvent(new LotteryEvent(LotteryEvent.CARD_CANCEL, (param1.currentTarget as ChoosedCardCell).cardId));
  }

  dispose(): void {
    this.removeEvent();
    if (this._selectedContainer) {
      ObjectUtils.disposeAllChildren(this._selectedContainer);
    }
    this._selectedContainer = null;
    if (this._btnReset) {
      ObjectUtils.disposeObject(this._btnReset);
    }
    this._btnReset = null;
    if (this._btnSure) {
      ObjectUtils.disposeObject(this._btnSure);
    }
    this._btnSure = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardChooseRightView, "lottery.view.CardChooseRightView", {
  implements: [Disposeable],
  fields(this: CardChooseRightView) {
    this._selectedContainer ??= null;
    this._btnReset ??= null;
    this._btnSure ??= null;
    this._selectedCount ??= 0;
    this._enable ??= false;
  },
  describe: "a:enable:Boolean:readwrite;a:selectedCount:int:readonly;a:isSelectFull:Boolean:readonly",
});
