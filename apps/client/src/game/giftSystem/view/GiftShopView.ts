// Gerado de `giftSystem/view/GiftShopView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { TurnPage } from "../element/TurnPage";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GiftController } from "../GiftController";
import { AlphaShinerAnimation } from "../../com/pickgliss/effect/AlphaShinerAnimation";
import { EffectColorType } from "../../com/pickgliss/effect/EffectColorType";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { GiftEvent } from "../GiftEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopType } from "../../ddt/data/ShopType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GiftGoodsListView } from "./GiftGoodsListView";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";

export class GiftShopView extends Sprite {
  declare _title: Bitmap;
  declare _BG1: Scale9CornerImage;
  declare _BG2: Scale9CornerImage;
  declare _BG3: Scale9CornerImage;
  declare _btnGroup: SelectedButtonGroup;
  declare _hotGoodsBtn: SelectedButton;
  declare _flowerBtn: SelectedButton;
  declare _dessertBtn: SelectedButton;
  declare _toyBtn: SelectedButton;
  declare _rareBtn: SelectedButton;
  declare _festivalBtn: SelectedButton;
  declare _weddingBtn: SelectedButton;
  declare _prompt: FilterFrameText;
  declare _turnPage: TurnPage;
  declare _goodsList: GiftGoodsListView;
  declare _thisShine: IEffect;
  declare container: Sprite;
  declare time: Timer;

  static readonly HOT_GOODS: number = 0;
  static readonly FLOWER: number = 1;
  static readonly DESSERT: number = 2;
  static readonly TOY: number = 3;
  static readonly RARE: number = 4;
  static readonly FESTIVAL: number = 5;
  static readonly WEDDING: number = 6;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.container = new Sprite();
    this._BG1 = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.BG1");
    this._BG2 = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.BG2");
    this._BG3 = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.BG3");
    this._title = ComponentFactory.Instance.creatBitmap("asset.giftShop.title");
    this._hotGoodsBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.hotGoods");
    this._flowerBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.flower");
    this._dessertBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.dessert");
    this._toyBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.toy");
    this._rareBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.rare");
    this._festivalBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.festival");
    this._weddingBtn = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.wedding");
    this._prompt = ComponentFactory.Instance.creatComponentByStylename("GiftShopView.prompt");
    this._turnPage = ComponentFactory.Instance.creatCustomObject("turnPage");
    this._goodsList = ComponentFactory.Instance.creatCustomObject("giftGoodListView");
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._hotGoodsBtn);
    this._btnGroup.addSelectItem(this._flowerBtn);
    this._btnGroup.addSelectItem(this._dessertBtn);
    this._btnGroup.addSelectItem(this._toyBtn);
    this._btnGroup.addSelectItem(this._rareBtn);
    this._btnGroup.addSelectItem(this._festivalBtn);
    this._btnGroup.addSelectItem(this._weddingBtn);
    if (GiftController.Instance.inChurch) {
      this._btnGroup.selectIndex = 6;
    }
    else {
      this._btnGroup.selectIndex = 0;
    }
    this.addChild(this.container);
    this.container.addChild(this._BG1);
    this.addChild(this._BG2);
    this.container.addChild(this._title);
    this.addChild(this._hotGoodsBtn);
    this.addChild(this._flowerBtn);
    this.addChild(this._dessertBtn);
    this.addChild(this._toyBtn);
    this.addChild(this._rareBtn);
    this.addChild(this._festivalBtn);
    this.addChild(this._weddingBtn);
    this.addChild(this._BG3);
    this.addChild(this._prompt);
    this.addChild(this._turnPage);
    this.addChild(this._goodsList);
    var _loc1_: any = new Object();
    $dset(_loc1_, AlphaShinerAnimation.BLUR_WIDTH, 12);
    $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
    this._thisShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this.container, _loc1_);
    this._thisShine.stop();
    this._prompt.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftShopView.chooseGiftForFriend");
    this.__changeHandler(null);
  }

  initEvent(): void {
    this._hotGoodsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._flowerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._dessertBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._toyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._rareBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._festivalBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._weddingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._turnPage.addEventListener(TurnPage.CURRENTPAGE_CHANGE, $m(this, "__upView"));
    GiftController.Instance.addEventListener(GiftEvent.REBACK_GIFT, $m(this, "__showLight"));
  }

  __showLight(param1: GiftEvent): void {
    this._thisShine.play();
    this.time = new Timer(4500, 1);
    this.time.start();
    this.time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timeOver"));
  }

  __timeOver(param1: TimerEvent): void {
    this.time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timeOver"));
    this._thisShine.stop();
  }

  __changeHandler(param1: Event): void {
    this._turnPage.current = 1;
    this._turnPage.total = ShopManager.Instance.getResultPages(this.getType(), 6);
    this.__upView(null);
  }

  __upView(param1: Event): void {
    this._goodsList.setList(ShopManager.Instance.getValidSortedGoodsByType(this.getType(), this._turnPage.current, 6));
  }

  removeEvent(): void {
    this._hotGoodsBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._flowerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._dessertBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._toyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._rareBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._festivalBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._weddingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._turnPage.removeEventListener(TurnPage.CURRENTPAGE_CHANGE, $m(this, "__upView"));
    GiftController.Instance.removeEventListener(GiftEvent.REBACK_GIFT, $m(this, "__showLight"));
    if (this.time) {
      this.time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timeOver"));
    }
  }

  getType(): number {
    switch (this._btnGroup.selectIndex) {
      case GiftShopView.HOT_GOODS:
        return ShopType.HOT_GOODS;
      case GiftShopView.FLOWER:
        return ShopType.FLOWER;
      case GiftShopView.DESSERT:
        return ShopType.DESSERT;
      case GiftShopView.TOY:
        return ShopType.TOYS;
      case GiftShopView.RARE:
        return ShopType.RARE;
      case GiftShopView.FESTIVAL:
        return ShopType.FESTIVAL;
      case GiftShopView.WEDDING:
        return ShopType.WEDDING;
      default:
        return -1;
    }
  }

  dispose(): void {
    this.removeEvent();
    this.time = null;
    if (this.container) {
      ObjectUtils.disposeObject(this.container);
    }
    this.container = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._BG1) {
      ObjectUtils.disposeObject(this._BG1);
    }
    this._BG1 = null;
    if (this._BG2) {
      ObjectUtils.disposeObject(this._BG2);
    }
    this._BG2 = null;
    if (this._BG3) {
      ObjectUtils.disposeObject(this._BG3);
    }
    this._BG3 = null;
    if (this._hotGoodsBtn) {
      ObjectUtils.disposeObject(this._hotGoodsBtn);
    }
    this._hotGoodsBtn = null;
    if (this._flowerBtn) {
      ObjectUtils.disposeObject(this._flowerBtn);
    }
    this._flowerBtn = null;
    if (this._dessertBtn) {
      ObjectUtils.disposeObject(this._dessertBtn);
    }
    this._dessertBtn = null;
    if (this._toyBtn) {
      ObjectUtils.disposeObject(this._toyBtn);
    }
    this._toyBtn = null;
    if (this._rareBtn) {
      ObjectUtils.disposeObject(this._rareBtn);
    }
    this._rareBtn = null;
    if (this._festivalBtn) {
      ObjectUtils.disposeObject(this._festivalBtn);
    }
    this._festivalBtn = null;
    if (this._weddingBtn) {
      ObjectUtils.disposeObject(this._weddingBtn);
    }
    this._weddingBtn = null;
    if (this._prompt) {
      ObjectUtils.disposeObject(this._prompt);
    }
    this._prompt = null;
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
    }
    this._btnGroup = null;
    if (this._thisShine) {
      EffectManager.Instance.removeEffect(this._thisShine);
    }
    this._thisShine = null;
    if (this._goodsList) {
      ObjectUtils.disposeObject(this._goodsList);
    }
    this._goodsList = null;
    if (this._turnPage) {
      ObjectUtils.disposeObject(this._turnPage);
    }
    this._turnPage = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __soundPlay(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

}
$class(GiftShopView, "giftSystem.view.GiftShopView", {
  implements: [Disposeable],
  fields(this: GiftShopView) {
    this._title ??= null;
    this._BG1 ??= null;
    this._BG2 ??= null;
    this._BG3 ??= null;
    this._btnGroup ??= null;
    this._hotGoodsBtn ??= null;
    this._flowerBtn ??= null;
    this._dessertBtn ??= null;
    this._toyBtn ??= null;
    this._rareBtn ??= null;
    this._festivalBtn ??= null;
    this._weddingBtn ??= null;
    this._prompt ??= null;
    this._turnPage ??= null;
    this._goodsList ??= null;
    this._thisShine ??= null;
    this.container ??= null;
    this.time ??= null;
  },
});
