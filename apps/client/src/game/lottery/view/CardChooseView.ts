// Gerado de `lottery/view/CardChooseView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { CardChooseLeftView } from "./CardChooseLeftView";
import { CardChooseRightView } from "./CardChooseRightView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LotteryEvent } from "../events/LotteryEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SmallCardCell } from "../cell/SmallCardCell";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { TweenProxy } from "../../com/greensock/TweenProxy";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { TweenLite } from "../../com/greensock/TweenLite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class CardChooseView extends Sprite {
  declare _selectedCount: number;
  declare _bg: Bitmap;
  declare _leftView: CardChooseLeftView;
  declare _rightView: CardChooseRightView;
  declare _isEffectComplete: boolean;

  static readonly LOTTERY_MONEY: number = 2000;
  static readonly CARD_LIMIT: number = 24;
  static readonly SELECTED_LIMIT: number = 5;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.lottery.cardChooseViewbg");
    this.addChild(this._bg);
    this._leftView = new CardChooseLeftView();
    this.addChild(this._leftView);
    this._rightView = new CardChooseRightView();
    this.addChild(this._rightView);
  }

  addEvent(): void {
    this._leftView.addEventListener(LotteryEvent.CARD_SELECT, $m(this, "__cardSelect"));
    this._rightView.addEventListener(LotteryEvent.CARD_CANCEL, $m(this, "__cardCancel"));
    this._rightView.addEventListener(LotteryEvent.CARD_CANCEL_ALL, $m(this, "__cardCancelAll"));
  }

  __cardSelect(param1: LotteryEvent): void {
    if (!this._isEffectComplete) {
      return;
    }
    if (this._rightView.isSelectFull) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.lottery.cardLottery.chosenLimit", CardChooseView.SELECTED_LIMIT));
      return;
    }
    var _loc2_: SmallCardCell = (param1.paras[0] as SmallCardCell);
    if (_loc2_.enable == false) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.lottery.cardLottery.haveChosen"));
      return;
    }
    var _loc3_: DisplayObject = this._rightView.getEmptyCardCell();
    var _loc4_: Point = DisplayUtils.localizePoint(this.parent, _loc3_);
    _loc4_.offset(50, 40);
    ++this._selectedCount;
    this.addCardEffects(_loc2_, _loc4_);
    _loc2_.enable = false;
    this._rightView.enable = false;
  }

  __cardCancel(param1: LotteryEvent): void {
    this._leftView.resetCardById(param1.paras[0]);
  }

  __cardCancelAll(param1: LotteryEvent): void {
    this._leftView.resetAllCard();
  }

  addCardEffects(param1: SmallCardCell, param2: Point): void {
    var _loc5_: TweenProxy = null;
    var _loc6_: TimelineLite = null;
    var _loc7_: TweenLite = null;
    var _loc8_: TweenLite = null;
    var _loc9_: TweenLite = null;
    if (!param1) {
      return;
    }
    var _loc3_: BitmapData = new BitmapData(param1.width, param1.height, true, 0);
    _loc3_.draw(param1.asDisplayObject());
    var _loc4_: Bitmap = new Bitmap(_loc3_, "auto", true);
    this.parent.addChild(_loc4_);
    _loc5_ = TweenProxy.create(_loc4_);
    _loc5_.registrationX = _loc5_.width / 2;
    _loc5_.registrationY = _loc5_.height / 2;
    var _loc10_: Point = DisplayUtils.localizePoint(this.parent, param1);
    _loc5_.x = _loc10_.x + _loc5_.width / 2;
    _loc5_.y = _loc10_.y + _loc5_.height / 2;
    _loc6_ = new TimelineLite();
    _loc6_.vars.onComplete = $m(this, "twComplete");
    _loc6_.vars.onCompleteParams = [_loc6_, _loc5_, _loc4_, param1.cardId];
    _loc7_ = new TweenLite(_loc5_, 0.3, { "scaleX": 1.8, "scaleY": 1.8 });
    _loc8_ = new TweenLite(_loc5_, 0.3, { "x": param2.x, "y": param2.y });
    _loc9_ = new TweenLite(_loc5_, 0.3, { "scaleX": 0.1, "scaleY": 0.1 });
    _loc6_.append(_loc7_, 0.2);
    _loc6_.append(_loc8_);
    _loc6_.append(_loc9_, -0.2);
    this._isEffectComplete = false;
  }

  twComplete(param1: TimelineLite, param2: TweenProxy, param3: Bitmap, param4: number): void {
    param4 |= 0;
    if (param1) {
      param1.kill();
    }
    if (param2) {
      param2.destroy();
    }
    if (param3.parent) {
      param3.parent.removeChild(param3);
      param3.bitmapData.dispose();
    }
    param2 = null;
    param3 = null;
    param1 = null;
    this._rightView.setLastEmptyCardId(param4);
    this._rightView.enable = true;
    this._isEffectComplete = true;
  }

  removeEvent(): void {
    this._leftView.removeEventListener(LotteryEvent.CARD_SELECT, $m(this, "__cardSelect"));
    this._rightView.removeEventListener(LotteryEvent.CARD_CANCEL, $m(this, "__cardCancel"));
    this._rightView.removeEventListener(LotteryEvent.CARD_CANCEL_ALL, $m(this, "__cardCancelAll"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._leftView) {
      ObjectUtils.disposeObject(this._leftView);
    }
    this._leftView = null;
    if (this._rightView) {
      ObjectUtils.disposeObject(this._rightView);
    }
    this._rightView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardChooseView, "lottery.view.CardChooseView", {
  implements: [Disposeable],
  fields(this: CardChooseView) {
    this._selectedCount ??= 0;
    this._bg ??= null;
    this._leftView ??= null;
    this._rightView ??= null;
    this._isEffectComplete = true;
  },
});
