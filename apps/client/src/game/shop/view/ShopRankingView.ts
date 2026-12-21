// Gerado de `shop/view/ShopRankingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ShopRankingCellItem } from "./ShopRankingCellItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopGiftsManager } from "../manager/ShopGiftsManager";
import { ShopBuyManager } from "../manager/ShopBuyManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopType } from "../../ddt/data/ShopType";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TweenProxy } from "../../com/greensock/TweenProxy";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { TweenLite } from "../../com/greensock/TweenLite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import type { ShopController } from "../ShopController";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class ShopRankingView extends Sprite {
  declare _controller: ShopController;
  declare _shopSearchBg: Bitmap;
  declare _rankingBackBg: ScaleBitmapImage;
  declare _rankingFrontBg: ScaleBitmapImage;
  declare _shopSearchBtn: BaseButton;
  declare _shopSearchText: FilterFrameText;
  declare _rankinGroup: SelectedButtonGroup;
  declare _praiseRankingBtn: SelectedButton;
  declare _popularityRankingBtn: SelectedButton;
  declare _vBox: VBox;
  declare _rankingItems: ShopRankingCellItem[];
  declare _rankingLightMc: MovieClip;
  declare _currentShopSearchText: string;
  declare _currentList: ShopItemInfo[];

  constructor() {
    super();
    $init(this);
  }

  setup(param1: ShopController): void {
    this._controller = param1;
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._shopSearchBg = ComponentFactory.Instance.creatBitmap("asset.shop.ShopSearchBg");
    this.addChild(this._shopSearchBg);
    this._rankingBackBg = ComponentFactory.Instance.creatComponentByStylename("shop.RankingBackBg");
    this.addChild(this._rankingBackBg);
    this._rankingFrontBg = ComponentFactory.Instance.creatComponentByStylename("shop.RankingFrontBg");
    this.addChild(this._rankingFrontBg);
    this._shopSearchBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ShopSearchBtn");
    this.addChild(this._shopSearchBtn);
    this._shopSearchText = ComponentFactory.Instance.creatComponentByStylename("shop.ShopSearchText");
    this._shopSearchText.text = LanguageMgr.GetTranslation("shop.view.ShopRankingView.shopSearchText");
    this.addChild(this._shopSearchText);
    this._rankinGroup = new SelectedButtonGroup();
    this._popularityRankingBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PopularityRankingBtn");
    this.addChild(this._popularityRankingBtn);
    this._rankinGroup.addSelectItem(this._popularityRankingBtn);
    this._praiseRankingBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PraiseRankingBtn");
    this.addChild(this._praiseRankingBtn);
    this._rankinGroup.addSelectItem(this._praiseRankingBtn);
    this._praiseRankingBtn.visible = false;
    this._rankinGroup.selectIndex = 0;
    this._rankingItems = [];
    this._vBox = new VBox();
    this._vBox.x = 11;
    this._vBox.y = 98;
    this._vBox.spacing = 2;
    this.addChild(this._vBox);
    this._rankingLightMc = ComponentFactory.Instance.creatCustomObject("shop.RankingLightMc");
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._rankingItems[_loc1_] = ComponentFactory.Instance.creatCustomObject("shop.ShopRankingCellItem");
      this._rankingItems[_loc1_].itemCellBtn.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._rankingItems[_loc1_].itemCellBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rankingItemsMouseOver"));
      this._rankingItems[_loc1_].itemCellBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rankingItemsMouseOut"));
      this._rankingItems[_loc1_].itemBg.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rankingItemsMouseOver"));
      this._rankingItems[_loc1_].itemBg.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rankingItemsMouseOut"));
      this._rankingItems[_loc1_].payPaneGivingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPaneGivingBtnClick"));
      this._rankingItems[_loc1_].payPaneBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPaneBuyBtnClick"));
      this._vBox.addChild(this._rankingItems[_loc1_]);
      _loc1_++;
    }
    this.loadList();
  }

  addEvent(): void {
    this._shopSearchText.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__shopSearchTextFousIn"));
    this._shopSearchText.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__shopSearchTextFousOut"));
    this._shopSearchText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__shopSearchTextKeyDown"));
    this._shopSearchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__shopSearchBtnClick"));
    this._popularityRankingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rankingBtnClick"));
    this._praiseRankingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rankingBtnClick"));
  }

  removeEvent(): void {
    this._shopSearchText.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__shopSearchTextFousIn"));
    this._shopSearchText.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__shopSearchTextFousOut"));
    this._shopSearchText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__shopSearchTextKeyDown"));
    this._shopSearchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__shopSearchBtnClick"));
    this._popularityRankingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rankingBtnClick"));
    this._praiseRankingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rankingBtnClick"));
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._rankingItems[_loc1_].itemCellBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._rankingItems[_loc1_].itemCellBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rankingItemsMouseOver"));
      this._rankingItems[_loc1_].itemCellBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rankingItemsMouseOut"));
      this._rankingItems[_loc1_].itemBg.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rankingItemsMouseOver"));
      this._rankingItems[_loc1_].itemBg.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rankingItemsMouseOut"));
      this._rankingItems[_loc1_].payPaneGivingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPaneGivingBtnClick"));
      this._rankingItems[_loc1_].payPaneBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPaneBuyBtnClick"));
      _loc1_++;
    }
  }

  __payPaneGivingBtnClick(param1: Event): void {
    var _loc3_: ISelectable = null;
    param1.stopImmediatePropagation();
    var _loc2_: ShopRankingCellItem = $as(param1.currentTarget.parent, ShopRankingCellItem);
    if (_loc2_.shopItemInfo && _loc2_.shopItemInfo.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return;
    }
    if (_loc2_.shopItemInfo != null) {
      SoundManager.instance.play("008");
      ShopGiftsManager.Instance.buy(_loc2_.shopItemInfo.GoodsID);
      for (_loc3_ of $each(this._rankingItems)) {
        _loc3_.selected = false;
      }
      _loc2_.selected = true;
    }
  }

  __payPaneBuyBtnClick(param1: Event): void {
    var _loc3_: ISelectable = null;
    param1.stopImmediatePropagation();
    var _loc2_: ShopRankingCellItem = $as(param1.currentTarget.parent, ShopRankingCellItem);
    if (_loc2_.shopItemInfo && _loc2_.shopItemInfo.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return;
    }
    if (_loc2_.shopItemInfo != null) {
      SoundManager.instance.play("008");
      ShopBuyManager.Instance.buy(_loc2_.shopItemInfo.GoodsID);
      for (_loc3_ of $each(this._rankingItems)) {
        _loc3_.selected = false;
      }
      _loc2_.selected = true;
    }
  }

  __shopSearchTextKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      this.__shopSearchBtnClick();
    }
  }

  __rankingBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.loadList();
  }

  __shopSearchTextFousIn(param1: FocusEvent): void {
    if (this._shopSearchText.text == LanguageMgr.GetTranslation("shop.view.ShopRankingView.shopSearchText")) {
      this._shopSearchText.text = "";
    }
  }

  __shopSearchTextFousOut(param1: FocusEvent): void {
    if (this._shopSearchText.text.length == 0) {
      this._shopSearchText.text = LanguageMgr.GetTranslation("shop.view.ShopRankingView.shopSearchText");
    }
  }

  __shopSearchBtnClick(param1: MouseEvent = null): void {
    var _loc2_: ShopItemInfo[] = null;
    var _loc3_: any[] = null;
    SoundManager.instance.play("008");
    if (this._shopSearchText.text == LanguageMgr.GetTranslation("shop.view.ShopRankingView.shopSearchText") || this._shopSearchText.text.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.ShopRankingView.PleaseEnterTheKeywords"));
      return;
    }
    if (this._currentShopSearchText != this._shopSearchText.text) {
      this._currentShopSearchText = this._shopSearchText.text;
      _loc3_ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 63, 64, 65, 66, 67, 68, 69, 70];
      _loc2_ = ShopManager.Instance.getDesignatedAllShopItem(_loc3_);
      _loc2_ = ShopManager.Instance.fuzzySearch(_loc2_, this._currentShopSearchText);
      this._currentList = _loc2_;
    }
    else {
      _loc2_ = this._currentList;
    }
    if (_loc2_.length > 0) {
      this._controller.rightView.searchList(_loc2_);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.ShopRankingView.NoSearchResults"));
    }
  }

  loadList(): void {
    this.setList(ShopManager.Instance.getValidSortedGoodsByType(this.getType(), 1, 5));
  }

  getType(): number {
    var _loc1_: any[] = [ShopType.M_POPULARITY_RANKING, ShopType.F_POPULARITY_RANKING];
    var _loc2_: any[] = [ShopType.M_PRAISE_RANKING, ShopType.F_PRAISE_RANKING];
    var _loc3_: any[] = this._rankinGroup.selectIndex == 0 ? _loc1_ : _loc2_;
    var _loc4_: number = this._controller.rightView.genderGroup.selectIndex;
    return int(_loc3_[_loc4_]);
  }

  setList(param1: ShopItemInfo[]): void {
    this.clearitems();
    var _loc2_: number = 0;
    while (_loc2_ < 5) {
      if (_loc2_ < param1.length && param1[_loc2_]) {
        this._rankingItems[_loc2_].shopItemInfo = param1[_loc2_];
      }
      _loc2_++;
    }
  }

  clearitems(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._rankingItems[_loc1_].shopItemInfo = null;
      _loc1_++;
    }
  }

  __itemClick(param1: MouseEvent): void {
    var _loc3_: ISelectable = null;
    var _loc4_: ISelectable = null;
    var _loc5_: boolean = false;
    var _loc6_: boolean = false;
    var _loc7_: number = 0;
    var _loc8_: ShopCarItemInfo = null;
    var _loc2_: ShopRankingCellItem = $as(param1.currentTarget.parent, ShopRankingCellItem);
    if (!_loc2_.shopItemInfo) {
      return;
    }
    SoundManager.instance.play("008");
    if (_loc2_.shopItemInfo.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return;
    }
    if (this._controller.model.isOverCount(_loc2_.shopItemInfo)) {
      for (_loc3_ of $each(this._rankingItems)) {
        _loc3_.selected = _loc3_ == _loc2_;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.GoodsNumberLimit"));
      return;
    }
    if (_loc2_.shopItemInfo && _loc2_.shopItemInfo.TemplateInfo) {
      for (_loc4_ of $each(this._rankingItems)) {
        _loc4_.selected = _loc4_ == _loc2_;
      }
      if (EquipType.dressAble(_loc2_.shopItemInfo.TemplateInfo)) {
        _loc7_ = _loc2_.shopItemInfo.TemplateInfo.NeedSex != 2 ? int(int(0)) : int(int(1));
        if (_loc2_.shopItemInfo.TemplateInfo.NeedSex != 0 && this._controller.rightView.genderGroup.selectIndex != _loc7_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.changeColor.sexAlert"));
          return;
        }
        this._controller.addTempEquip(_loc2_.shopItemInfo);
      }
      else {
        _loc8_ = new ShopCarItemInfo(_loc2_.shopItemInfo.GoodsID, _loc2_.shopItemInfo.TemplateID);
        ObjectUtils.copyProperties(_loc8_, _loc2_.shopItemInfo);
        _loc5_ = this._controller.addToCar(_loc8_);
      }
      _loc6_ = this._controller.leftView.getColorEditorVisble();
      if (_loc5_ && !_loc6_) {
        this.addCartEffects(_loc2_.itemCell);
      }
    }
  }

  addCartEffects(param1: DisplayObject): void {
    var _loc4_: TweenProxy = null;
    var _loc5_: TimelineLite = null;
    var _loc6_: TweenLite = null;
    var _loc7_: TweenLite = null;
    if (!param1) {
      return;
    }
    var _loc2_: BitmapData = new BitmapData(param1.width, param1.height, true, 0);
    _loc2_.draw(param1);
    var _loc3_: Bitmap = new Bitmap(_loc2_, "auto", true);
    this.parent.addChild(_loc3_);
    _loc4_ = TweenProxy.create(_loc3_);
    _loc4_.registrationX = _loc4_.width / 2;
    _loc4_.registrationY = _loc4_.height / 2;
    var _loc8_: Point = DisplayUtils.localizePoint(this.parent, param1);
    _loc4_.x = _loc8_.x + _loc4_.width / 2;
    _loc4_.y = _loc8_.y + _loc4_.height / 2;
    _loc5_ = new TimelineLite();
    _loc5_.vars.onComplete = $m(this, "twComplete");
    _loc5_.vars.onCompleteParams = [_loc5_, _loc4_, _loc3_];
    _loc6_ = new TweenLite(_loc4_, 0.3, { "x": 220, "y": 430 });
    _loc7_ = new TweenLite(_loc4_, 0.3, { "scaleX": 0.1, "scaleY": 0.1 });
    _loc5_.append(_loc6_);
    _loc5_.append(_loc7_, -0.2);
  }

  twComplete(param1: TimelineLite, param2: TweenProxy, param3: Bitmap): void {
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
  }

  __rankingItemsMouseOver(param1: MouseEvent): void {
    var _loc2_: ShopRankingCellItem = $as(param1.currentTarget.parent, ShopRankingCellItem);
    _loc2_.setItemLight(this._rankingLightMc);
    _loc2_.mouseOver();
  }

  __rankingItemsMouseOut(param1: MouseEvent): void {
    var _loc2_: ShopRankingCellItem = $as(param1.currentTarget.parent, ShopRankingCellItem);
    _loc2_.mouseOut();
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._rankingLightMc);
    this._rankingLightMc = null;
    ObjectUtils.disposeObject(this._shopSearchBg);
    this._shopSearchBg = null;
    ObjectUtils.disposeObject(this._rankingBackBg);
    this._rankingBackBg = null;
    ObjectUtils.disposeObject(this._rankingFrontBg);
    this._rankingFrontBg = null;
    ObjectUtils.disposeObject(this._rankingBackBg);
    this._rankingBackBg = null;
    ObjectUtils.disposeObject(this._shopSearchBtn);
    this._shopSearchBtn = null;
    ObjectUtils.disposeObject(this._shopSearchText);
    this._shopSearchText = null;
    ObjectUtils.disposeObject(this._rankinGroup);
    this._rankinGroup = null;
    ObjectUtils.disposeObject(this._popularityRankingBtn);
    this._popularityRankingBtn = null;
    ObjectUtils.disposeObject(this._praiseRankingBtn);
    this._praiseRankingBtn = null;
    ObjectUtils.disposeObject(this._vBox);
    this._vBox = null;
  }

}
$class(ShopRankingView, "shop.view.ShopRankingView", {
  implements: [Disposeable],
  fields(this: ShopRankingView) {
    this._controller ??= null;
    this._shopSearchBg ??= null;
    this._rankingBackBg ??= null;
    this._rankingFrontBg ??= null;
    this._shopSearchBtn ??= null;
    this._shopSearchText ??= null;
    this._rankinGroup ??= null;
    this._praiseRankingBtn ??= null;
    this._popularityRankingBtn ??= null;
    this._vBox ??= null;
    this._rankingItems ??= null;
    this._rankingLightMc ??= null;
    this._currentShopSearchText ??= null;
    this._currentList ??= null;
  },
});
