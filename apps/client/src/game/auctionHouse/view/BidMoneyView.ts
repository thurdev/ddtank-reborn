// Gerado de `auctionHouse/view/BidMoneyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class BidMoneyView extends Sprite {
  declare MONEY_KEY_UP: string;
  declare _money: FilterFrameText;
  declare _canMoney: boolean;
  declare _canGold: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  get money(): FilterFrameText {
    return this._money;
  }

  initView(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.auctionHouse.Browse.BidBG");
    this.addChild(_loc1_);
    var _loc2_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.BidInputIcon");
    this.addChild(_loc2_);
    this._money = ComponentFactory.Instance.creat("auctionHouse.BidMoney");
    this._money.restrict = "0-9";
    this.addChild(this._money);
  }

  addEvent(): void {
    this._money.addEventListener(Event.CHANGE, $m(this, "__change"));
    this._money.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__inputTextM"));
    this._money.addEventListener(KeyboardEvent.KEY_UP, $m(this, "_moneyUp"));
  }

  get canMoney(): boolean {
    return this._canMoney;
  }

  get canGold(): boolean {
    return this._canGold;
  }

  removeEvent(): void {
    this._money.removeEventListener(Event.CHANGE, $m(this, "__change"));
    this._money.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__inputTextM"));
    this._money.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "_moneyUp"));
  }

  canMoneyBid(param1: number): void {
    param1 |= 0;
    this._money.mouseEnabled = true;
    this._canMoney = true;
    this._canGold = false;
    this._money.text = param1.toString();
    this._money.setFocus();
    this._money.setSelection(param1.toString().length, param1.toString().length);
  }

  canGoldBid(param1: number): void {
    param1 |= 0;
    this._money.text = "";
    if (this._money.stage) {
      this._money.stage.focus = null;
    }
    this._money.mouseEnabled = false;
    this._canGold = true;
    this._canMoney = false;
  }

  cannotBid(): void {
    this._money.mouseEnabled = false;
    this._money.text = "";
    if (this._money.stage) {
      this._money.stage.focus = null;
    }
    this._canGold = false;
    this._canMoney = false;
  }

  getData(): number {
    var _loc1_: number = NaN;
    if (!this._canGold) {
      if (this._canMoney) {
        _loc1_ = Number(this._money.text);
      }
    }
    return _loc1_;
  }

  _moneyUp(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this._money.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "_moneyUp"));
      this.dispatchEvent(new Event(this.MONEY_KEY_UP));
    }
  }

  __change(param1: Event): void {
  }

  __inputTextM(param1: TextEvent): void {
    if (Number(this._money.text) + Number(param1.text) > PlayerManager.Instance.Self.Money || Number(this._money.text) + Number(param1.text) == 0) {
      return;
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._money) {
      ObjectUtils.disposeObject(this._money);
    }
    this._money = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BidMoneyView, "auctionHouse.view.BidMoneyView", {
  implements: [Disposeable],
  fields(this: BidMoneyView) {
    this.MONEY_KEY_UP = "money_key_up";
    this._money ??= null;
    this._canMoney ??= false;
    this._canGold ??= false;
  },
  describe: "c:MONEY_KEY_UP:String;a:money:com.pickgliss.ui.text::FilterFrameText:readonly",
});
