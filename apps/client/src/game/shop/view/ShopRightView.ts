// Gerado de `shop/view/ShopRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ShopGoodItem } from "./ShopGoodItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { Step } from "../../trainer/data/Step";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ArrowType } from "../../trainer/data/ArrowType";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopType } from "../../ddt/data/ShopType";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TweenProxy } from "../../com/greensock/TweenProxy";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { TweenLite } from "../../com/greensock/TweenLite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { ShopController } from "../ShopController";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedIconButton } from "../../com/pickgliss/ui/controls/SelectedIconButton";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class ShopRightView extends Sprite {
  declare _bg: Bitmap;
  declare _bg1: Bitmap;
  declare _controller: ShopController;
  declare _currentPageTxt: FilterFrameText;
  declare _femaleBtn: SelectedButton;
  declare _genderContainer: HBox;
  declare _genderGroup: SelectedButtonGroup;
  declare _goodItemContainerAll: Sprite;
  declare _goodItemGroup: SelectedButtonGroup;
  declare _goodItems: ShopGoodItem[];
  declare _maleBtn: SelectedButton;
  declare _firstPage: BaseButton;
  declare _prePageBtn: BaseButton;
  declare _nextPageBtn: BaseButton;
  declare _endPageBtn: BaseButton;
  declare _subBtns: SelectedIconButton[];
  declare _subBtnsContainers: HBox[];
  declare _subBtnsGroups: SelectedButtonGroup[];
  declare _topBtns: SelectedButton[];
  declare _topBtnsContainer: HBox;
  declare _topBtnsGroup: SelectedButtonGroup;
  declare _shopExchangeBox: Sprite;
  declare _shopExchangeBoxBg: Bitmap;
  declare _shopExchangeGroup: SelectedButtonGroup;
  declare _shopExchangeMedalBtn: SelectedCheckButton;
  declare _shopExchangeGiftBtn: SelectedCheckButton;
  declare _shopSearchBox: Sprite;
  declare _shopSearchEndBtnBg: Bitmap;
  declare _shopSearchColseBtn: BaseButton;
  declare _rightItemLightMc: MovieClip;
  declare _tempTopType: number;
  declare _tempCurrentPage: number;
  declare _tempSubBtnHBox: HBox;
  declare _isSearch: boolean;
  declare _searchShopItemList: ShopItemInfo[];
  declare _searchItemTotalPage: number;
  declare _giftShine: MovieClip;
  declare _giftTip: MovieClip;

  static readonly SUB_GIFT: number = 0;
  static readonly SUB_MEDAL: number = 1;
  static readonly SUB_RECOMMEND: number = 0;
  static readonly TOP_RECOMMEND: number = 0;
  static readonly TOP_WEAPON: number = 1;
  static readonly TOP_CLOTH: number = 2;
  static readonly TOP_BEAUTYUP: number = 3;
  static readonly TOP_PROP: number = 4;
  static readonly TOP_GIFT: number = 5;
  static readonly TOP_MEDAL: number = 6;
  static readonly TOP_FREE: number = 7;
  static readonly SHOP_ITEM_NUM: number = 8;
  static CURRENT_GENDER: number = -1;
  static CURRENT_PAGE: number = 1;
  static SUB_TYPE: number = 2;
  static TOP_TYPE: number = 0;
  static EXCHANGE_TYPE: number = -1;

  constructor() {
    super();
    $init(this);
  }

  get genderGroup(): SelectedButtonGroup {
    return this._genderGroup;
  }

  setup(param1: ShopController): void {
    this._controller = param1;
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("asset.shop.RightViewBg");
    this.addChild(this._bg);
    this._bg1 = ComponentFactory.Instance.creat("asset.shop.RightViewBg1");
    this._bg1.x = 196;
    this._bg1.y = 490;
    this.addChild(this._bg1);
    this.initBtns();
    this.initEvent();
    if (ShopRightView.CURRENT_GENDER < 0) {
      this.setCurrentSex(!!PlayerManager.Instance.Self.Sex ? int(int(1)) : int(int(2)));
    }
  }

  initBtns(): void {
    var _loc2_: number = 0;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc1_: number = 0;
    _loc2_ = 0;
    this._topBtns = [];
    this._topBtnsGroup = new SelectedButtonGroup();
    this._subBtns = [];
    this._subBtnsContainers = [];
    this._subBtnsGroups = [];
    this._genderGroup = new SelectedButtonGroup();
    this._goodItems = [];
    this._goodItemGroup = new SelectedButtonGroup();
    this._firstPage = ComponentFactory.Instance.creat("shop.BtnFirstPage");
    this._prePageBtn = ComponentFactory.Instance.creat("shop.BtnPrePage");
    this._nextPageBtn = ComponentFactory.Instance.creat("shop.BtnNextPage");
    this._endPageBtn = ComponentFactory.Instance.creat("shop.BtnEndPage");
    this._currentPageTxt = ComponentFactory.Instance.creatComponentByStylename("shop.CurrentPage");
    this._topBtnsContainer = ComponentFactory.Instance.creat("shop.TopBtnContainer");
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnRecommend"));
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnEquipment"));
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnBeautyup"));
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnProp"));
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnExchange"));
    this._topBtns.push(ComponentFactory.Instance.creat("shop.TopBtnFree"));
    this._genderContainer = ComponentFactory.Instance.creat("shop.GenderBtnContainer");
    this._maleBtn = ComponentFactory.Instance.creat("shop.GenderBtnMale");
    this._femaleBtn = ComponentFactory.Instance.creat("shop.GenderBtnFemale");
    this._rightItemLightMc = ComponentFactory.Instance.creatCustomObject("shop.RightItemLightMc");
    this._goodItemContainerAll = new Sprite();
    this._goodItemContainerAll.x = 23;
    this._goodItemContainerAll.y = 104;
    _loc2_ = 0;
    while (_loc2_ < ShopRightView.SHOP_ITEM_NUM) {
      this._goodItems[_loc2_] = ComponentFactory.Instance.creatCustomObject("shop.GoodItem");
      _loc4_ = this._goodItems[_loc2_].width;
      _loc5_ = this._goodItems[_loc2_].height;
      _loc4_ *= int(_loc2_ % 2);
      _loc5_ *= int(_loc2_ / 2);
      this._goodItems[_loc2_].x = _loc4_;
      this._goodItems[_loc2_].y = _loc5_;
      this._goodItemContainerAll.addChild(this._goodItems[_loc2_]);
      this._goodItems[_loc2_].setItemLight(this._rightItemLightMc);
      this._goodItems[_loc2_].addEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
      this._goodItems[_loc2_].addEventListener(ItemEvent.ITEM_SELECT, $m(this, "__itemSelect"));
      _loc2_++;
    }
    this._femaleBtn.displacement = false;
    this._maleBtn.displacement = false;
    this._genderContainer.addChild(this._maleBtn);
    this._genderContainer.addChild(this._femaleBtn);
    this._genderGroup.addSelectItem(this._maleBtn);
    this._genderGroup.addSelectItem(this._femaleBtn);
    _loc2_ = 0;
    while (_loc2_ < this._topBtns.length) {
      this._topBtns[_loc2_].addEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
      this._topBtnsContainer.addChild(this._topBtns[_loc2_]);
      this._topBtnsGroup.addSelectItem(this._topBtns[_loc2_]);
      if (_loc2_ == 0) {
        this._topBtnsGroup.selectIndex = _loc2_;
      }
      this._subBtnsGroups[_loc2_] = new SelectedButtonGroup();
      _loc2_++;
    }
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerRecommnend"));
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerEquipment"));
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerBeautyup"));
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerProp"));
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerExchange"));
    this._subBtnsContainers.push(ComponentFactory.Instance.creat("shop.SubBtnContainerProp"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnHotSaleIcon"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnRecommend"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnDiscount"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalWeapon"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnCloth"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnHat"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGlasses"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnRing"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnHair"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnEye"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnFace"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnSuit"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnWing"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnFunc"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnSpecial"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalAll"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalWeapon"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalCloth"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalBeautyup"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnGiftMedalProp"));
    this._subBtns.push(ComponentFactory.Instance.creat("shop.SubBtnFreeNyc"));
    var _loc3_: any[] = [3, 8, 13, 15, 20, 21];
    _loc1_ = 0;
    _loc2_ = 0;
    while (_loc2_ < this._subBtns.length) {
      if (_loc2_ == _loc3_[_loc1_]) {
        _loc1_++;
      }
      if (this._subBtnsContainers[_loc1_] == null) {
        _loc1_++;
      }
      this._subBtns[_loc2_].addEventListener(MouseEvent.CLICK, $m(this, "__subBtnClick"));
      this._subBtnsContainers[_loc1_].addChild(this._subBtns[_loc2_]);
      this._subBtnsGroups[_loc1_].addSelectItem(this._subBtns[_loc2_]);
      if (_loc2_ == 0) {
        this._subBtnsGroups[_loc1_].selectIndex = _loc2_;
      }
      _loc2_++;
    }
    this.addChild(this._firstPage);
    this.addChild(this._prePageBtn);
    this.addChild(this._nextPageBtn);
    this.addChild(this._endPageBtn);
    this.addChild(this._currentPageTxt);
    this.addChild(this._topBtnsContainer);
    this.addChild(this._genderContainer);
    this.addChild(this._goodItemContainerAll);
    _loc2_ = 0;
    while (_loc2_ < this._subBtnsContainers.length) {
      if (this._subBtnsContainers[_loc2_]) {
        this.addChild(this._subBtnsContainers[_loc2_]);
        this._subBtnsContainers[_loc2_].visible = false;
        if (_loc2_ == 0) {
          this._subBtnsContainers[_loc2_].visible = true;
        }
      }
      _loc2_++;
    }
    this._shopExchangeBox = new Sprite();
    this._shopExchangeBox.x = 424;
    this._shopExchangeBox.y = 44;
    this._shopExchangeBoxBg = ComponentFactory.Instance.creatBitmap("asset.shop.ShopExchangeBoxBg");
    this._shopExchangeBox.addChild(this._shopExchangeBoxBg);
    this._shopExchangeGroup = new SelectedButtonGroup();
    this._shopExchangeGiftBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ShopExchangeGiftBtn");
    this._shopExchangeGroup.addSelectItem(this._shopExchangeGiftBtn);
    this._shopExchangeBox.addChild(this._shopExchangeGiftBtn);
    this._shopExchangeMedalBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ShopExchangeMedalBtn");
    this._shopExchangeGroup.addSelectItem(this._shopExchangeMedalBtn);
    this._shopExchangeBox.addChild(this._shopExchangeMedalBtn);
    this._shopExchangeGroup.selectIndex = 0;
    this.addChild(this._shopExchangeBox);
    this._shopExchangeBox.visible = false;
    this._shopSearchBox = new Sprite();
    this._shopSearchBox.x = 22;
    this._shopSearchBox.y = 52;
    this._shopSearchEndBtnBg = ComponentFactory.Instance.creatBitmap("asset.shop.ShopSearchEndBtn");
    this._shopSearchBox.addChild(this._shopSearchEndBtnBg);
    this._shopSearchColseBtn = ComponentFactory.Instance.creatComponentByStylename("shop.ShopSearchColseBtn");
    this._shopSearchColseBtn.x = 430;
    this._shopSearchColseBtn.y = -10;
    this._shopSearchBox.addChild(this._shopSearchColseBtn);
    this.addChild(this._shopSearchBox);
    this._shopSearchBox.visible = false;
  }

  initEvent(): void {
    this._maleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__genderClick"));
    this._femaleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__genderClick"));
    this._firstPage.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._endPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._shopExchangeGiftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__shopExchangeBtnClick"));
    this._shopExchangeMedalBtn.addEventListener(MouseEvent.CLICK, $m(this, "__shopExchangeBtnClick"));
    this._shopSearchColseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__shopSearchColseBtnClick"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__userGuide"));
  }

  __userGuide(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__userGuide"));
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_SHOP) && PlayerManager.Instance.Self.Grade >= 9) {
      NewHandContainer.Instance.showArrow(ArrowType.SHOP_GIFT, 150, "trainer.shopGiftArrowPos", "asset.trainer.txtShopGift", "trainer.shopGiftTipPos");
    }
  }

  __shopSearchColseBtnClick(param1: MouseEvent): void {
    this._isSearch = false;
    this._shopSearchBox.visible = false;
    ShopRightView.TOP_TYPE = this._tempTopType;
    this._tempTopType = -1;
    this._topBtnsGroup.selectIndex = ShopRightView.TOP_TYPE;
    if (!this._tempSubBtnHBox) {
      this._tempSubBtnHBox = this._subBtnsContainers[0];
    }
    this._tempSubBtnHBox.visible = true;
    ShopRightView.CURRENT_PAGE = this._tempCurrentPage;
    this._tempCurrentPage = -1;
    if (ShopRightView.TOP_TYPE == 4) {
      this._shopExchangeBox.visible = true;
    }
    this.loadList();
    SoundManager.instance.play("008");
  }

  loadList(): void {
    if (this._isSearch) {
      return;
    }
    this.setList(ShopManager.Instance.getValidSortedGoodsByType(this.getType(), ShopRightView.CURRENT_PAGE));
  }

  getType(): number {
    var _loc1_: any[] = ShopRightView.CURRENT_GENDER == 1 ? ShopType.MALE_TYPE : ShopType.FEMALE_TYPE;
    var _loc2_: any = _loc1_[ShopRightView.TOP_TYPE];
    if ($is(_loc2_, "Array") && ShopRightView.SUB_TYPE > -1) {
      if (ShopRightView.EXCHANGE_TYPE < 0) {
        _loc2_ = _loc2_[ShopRightView.SUB_TYPE];
      }
      else {
        _loc2_ = _loc2_[ShopRightView.EXCHANGE_TYPE][ShopRightView.SUB_TYPE];
      }
    }
    return int(_loc2_);
  }

  setCurrentSex(param1: number): void {
    param1 |= 0;
    ShopRightView.CURRENT_GENDER = param1;
    this._genderGroup.selectIndex = ShopRightView.CURRENT_GENDER - 1;
  }

  setList(param1: ShopItemInfo[]): void {
    this.clearitems();
    var _loc2_: number = 0;
    while (_loc2_ < ShopRightView.SHOP_ITEM_NUM) {
      this._goodItems[_loc2_].selected = false;
      if (_loc2_ < param1.length && param1[_loc2_]) {
        this._goodItems[_loc2_].shopItemInfo = param1[_loc2_];
      }
      _loc2_++;
    }
    this._currentPageTxt.text = ShopRightView.CURRENT_PAGE + "/" + ShopManager.Instance.getResultPages(this.getType());
  }

  searchList(param1: ShopItemInfo[]): void {
    var _loc3_: HBox = null;
    if (this._searchShopItemList == param1 && this._isSearch) {
      return;
    }
    this._searchShopItemList = param1;
    if (!this._isSearch) {
      this._tempTopType = ShopRightView.TOP_TYPE;
      this._tempCurrentPage = ShopRightView.CURRENT_PAGE;
    }
    this._isSearch = true;
    ShopRightView.TOP_TYPE = -1;
    this._topBtnsGroup.selectIndex = -1;
    ShopRightView.CURRENT_PAGE = 1;
    var _loc2_: number = 0;
    while (_loc2_ < this._subBtnsContainers.length) {
      _loc3_ = $as(this._subBtnsContainers[_loc2_], HBox);
      if (_loc3_) {
        _loc3_.visible = false;
      }
      _loc2_++;
    }
    this._shopExchangeBox.visible = false;
    this._shopSearchBox.visible = true;
    this.runSearch();
  }

  runSearch(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this.clearitems();
    this._searchItemTotalPage = int(Math.ceil(this._searchShopItemList.length / 8));
    if (ShopRightView.CURRENT_PAGE > 0 && ShopRightView.CURRENT_PAGE <= this._searchItemTotalPage) {
      _loc1_ = 8 * (ShopRightView.CURRENT_PAGE - 1);
      _loc2_ = int(Math.min(this._searchShopItemList.length - _loc1_, 8));
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        this._goodItems[_loc3_].selected = false;
        if (this._searchShopItemList[_loc3_ + _loc1_]) {
          this._goodItems[_loc3_].shopItemInfo = this._searchShopItemList[_loc3_ + _loc1_];
        }
        _loc3_++;
      }
    }
    this._currentPageTxt.text = ShopRightView.CURRENT_PAGE + "/" + this._searchItemTotalPage;
  }

  __genderClick(param1: MouseEvent): void {
    var _loc2_: number = $as(param1.currentTarget, SelectedButton) == this._maleBtn ? int(int(1)) : int(int(2));
    if (ShopRightView.CURRENT_GENDER == _loc2_) {
      return;
    }
    this.setCurrentSex(_loc2_);
    if (!this._isSearch) {
      ShopRightView.CURRENT_PAGE = 1;
    }
    this._controller.setFittingModel(ShopRightView.CURRENT_GENDER == 1);
    SoundManager.instance.play("008");
  }

  __itemSelect(param1: ItemEvent): void {
    var _loc3_: ISelectable = null;
    param1.stopImmediatePropagation();
    var _loc2_: ShopGoodItem = $as(param1.currentTarget, ShopGoodItem);
    for (_loc3_ of $each(this._goodItems)) {
      _loc3_.selected = false;
    }
    _loc2_.selected = true;
  }

  __itemClick(param1: ItemEvent): void {
    var _loc3_: ISelectable = null;
    var _loc4_: ISelectable = null;
    var _loc5_: boolean = false;
    var _loc6_: boolean = false;
    var _loc7_: number = 0;
    var _loc8_: ShopCarItemInfo = null;
    var _loc2_: ShopGoodItem = $as(param1.currentTarget, ShopGoodItem);
    if (this._controller.model.isOverCount(_loc2_.shopItemInfo)) {
      for (_loc3_ of $each(this._goodItems)) {
        _loc3_.selected = _loc3_ == _loc2_;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.GoodsNumberLimit"));
      return;
    }
    if (_loc2_.shopItemInfo && _loc2_.shopItemInfo.TemplateInfo) {
      for (_loc4_ of $each(this._goodItems)) {
        _loc4_.selected = _loc4_ == _loc2_;
      }
      if (EquipType.dressAble(_loc2_.shopItemInfo.TemplateInfo)) {
        _loc7_ = _loc2_.shopItemInfo.TemplateInfo.NeedSex != 2 ? int(int(0)) : int(int(1));
        if (_loc2_.shopItemInfo.TemplateInfo.NeedSex != 0 && this._genderGroup.selectIndex != _loc7_) {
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
      this.itemClick(_loc2_);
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

  itemClick(param1: ShopGoodItem): void {
    if (param1.shopItemInfo.TemplateInfo != null) {
      if (ShopRightView.CURRENT_GENDER != param1.shopItemInfo.TemplateInfo.NeedSex && param1.shopItemInfo.TemplateInfo.NeedSex != 0) {
        this.setCurrentSex(param1.shopItemInfo.TemplateInfo.NeedSex);
        this._controller.setFittingModel(ShopRightView.CURRENT_GENDER == 1);
      }
    }
  }

  __pageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._isSearch) {
      if (ShopManager.Instance.getResultPages(this.getType()) == 0) {
        return;
      }
      switch (param1.currentTarget) {
        case this._firstPage:
          if (ShopRightView.CURRENT_PAGE != 1) {
            ShopRightView.CURRENT_PAGE = 1;
          }
          break;
        case this._prePageBtn:
          if (ShopRightView.CURRENT_PAGE == 1) {
            ShopRightView.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType()) + 1;
          }
          --ShopRightView.CURRENT_PAGE;
          break;
        case this._nextPageBtn:
          if (ShopRightView.CURRENT_PAGE == ShopManager.Instance.getResultPages(this.getType())) {
            ShopRightView.CURRENT_PAGE = 0;
          }
          ++ShopRightView.CURRENT_PAGE;
          break;
        case this._endPageBtn:
          if (ShopRightView.CURRENT_PAGE != ShopManager.Instance.getResultPages(this.getType())) {
            ShopRightView.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType());
          }
      }
      this.loadList();
    }
    else {
      switch (param1.currentTarget) {
        case this._firstPage:
          if (ShopRightView.CURRENT_PAGE != 1) {
            ShopRightView.CURRENT_PAGE = 1;
          }
          break;
        case this._prePageBtn:
          if (ShopRightView.CURRENT_PAGE == 1) {
            ShopRightView.CURRENT_PAGE = this._searchItemTotalPage + 1;
          }
          --ShopRightView.CURRENT_PAGE;
          break;
        case this._nextPageBtn:
          if (ShopRightView.CURRENT_PAGE == this._searchItemTotalPage) {
            ShopRightView.CURRENT_PAGE = 0;
          }
          ++ShopRightView.CURRENT_PAGE;
          break;
        case this._endPageBtn:
          if (ShopRightView.CURRENT_PAGE != this._searchItemTotalPage) {
            ShopRightView.CURRENT_PAGE = this._searchItemTotalPage;
          }
      }
      this.runSearch();
    }
  }

  __subBtnClick(param1: MouseEvent): void {
    var _loc2_: number = this._subBtnsContainers[ShopRightView.TOP_TYPE].getChildIndex($as(param1.currentTarget, SelectedButton));
    if (_loc2_ != ShopRightView.SUB_TYPE) {
      ShopRightView.SUB_TYPE = _loc2_;
      ShopRightView.CURRENT_PAGE = 1;
      this.loadList();
      SoundManager.instance.play("008");
    }
  }

  __topBtnClick(param1: MouseEvent): void {
    var _loc2_: number = this._topBtns.indexOf($as(param1.currentTarget, SelectedButton));
    this._isSearch = false;
    this._shopSearchBox.visible = false;
    this._tempTopType = -1;
    this._tempCurrentPage = -1;
    if (_loc2_ != ShopRightView.TOP_TYPE) {
      ShopRightView.TOP_TYPE = _loc2_;
      ShopRightView.SUB_TYPE = 0;
      ShopRightView.CURRENT_PAGE = 1;
      this.showSubBtns(_loc2_);
      if (ShopRightView.TOP_TYPE == 4) {
        ShopRightView.EXCHANGE_TYPE = 0;
        this._shopExchangeGroup.selectIndex = 0;
        this._shopExchangeBox.visible = true;
        if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_SHOP) && PlayerManager.Instance.Self.Grade >= 9) {
          NewHandContainer.Instance.clearArrowByID(ArrowType.SHOP_GIFT);
          this._giftShine = ComponentFactory.Instance.creatCustomObject("trainer.shineGift");
          LayerManager.Instance.addToLayer(this._giftShine, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.NONE_BLOCKGOUND);
          this._giftTip = ClassUtils.CreatInstance("asset.trainer.txtGiftTip");
          PositionUtils.setPos(this._giftTip, "trainer.giftTip");
          LayerManager.Instance.addToLayer(this._giftTip, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.NONE_BLOCKGOUND);
          SocketManager.Instance.out.syncWeakStep(Step.GUIDE_SHOP);
        }
      }
      else {
        ShopRightView.EXCHANGE_TYPE = -1;
        this._shopExchangeBox.visible = false;
        this.disposeUserGuide();
      }
      this.loadList();
      SoundManager.instance.play("008");
    }
  }

  disposeUserGuide(): void {
    ObjectUtils.disposeObject(this._giftShine);
    ObjectUtils.disposeObject(this._giftTip);
    this._giftShine = null;
    this._giftTip = null;
  }

  clearitems(): void {
    var _loc1_: number = 0;
    while (_loc1_ < ShopRightView.SHOP_ITEM_NUM) {
      this._goodItems[_loc1_].shopItemInfo = null;
      _loc1_++;
    }
  }

  removeEvent(): void {
    this._maleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__genderClick"));
    this._femaleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__genderClick"));
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    var _loc1_: number = 0;
    while (_loc1_ < ShopRightView.SHOP_ITEM_NUM) {
      this._goodItems[_loc1_].removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "__itemClick"));
      this._goodItems[_loc1_].removeEventListener(ItemEvent.ITEM_SELECT, $m(this, "__itemSelect"));
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < this._topBtns.length) {
      this._topBtns[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__topBtnClick"));
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < this._subBtns.length) {
      this._subBtns[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__subBtnClick"));
      _loc1_++;
    }
    this._shopExchangeGiftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__shopExchangeBtnClick"));
    this._shopExchangeMedalBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__shopExchangeBtnClick"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__userGuide"));
    this._shopSearchColseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__shopSearchColseBtnClick"));
  }

  __shopExchangeBtnClick(param1: MouseEvent): void {
    if (ShopRightView.EXCHANGE_TYPE == this._shopExchangeGroup.selectIndex) {
      return;
    }
    SoundManager.instance.play("008");
    this.disposeUserGuide();
    ShopRightView.EXCHANGE_TYPE = this._shopExchangeGroup.selectIndex;
    ShopRightView.CURRENT_PAGE = 1;
    this.loadList();
  }

  showSubBtns(param1: number): void {
    param1 |= 0;
    var _loc3_: HBox = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._subBtnsContainers.length) {
      _loc3_ = $as(this._subBtnsContainers[_loc2_], HBox);
      if (_loc3_) {
        _loc3_.visible = false;
      }
      _loc2_++;
    }
    if (this._subBtnsContainers[param1]) {
      this._subBtnsContainers[param1].visible = true;
      this._tempSubBtnHBox = this._subBtnsContainers[param1];
      this._subBtnsGroups[param1].selectIndex = 0;
    }
  }

  gotoPage(param1: number = -1, param2: number = -1, param3: number = 1, param4: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc6_: HBox = null;
    if (param1 != -1) {
      ShopRightView.TOP_TYPE = param1;
    }
    if (param2 != -1) {
      ShopRightView.SUB_TYPE = param2;
    }
    ShopRightView.CURRENT_PAGE = param3;
    ShopRightView.CURRENT_GENDER = param4;
    this._topBtnsGroup.selectIndex = ShopRightView.TOP_TYPE;
    this._subBtnsGroups[ShopRightView.TOP_TYPE].selectIndex = ShopRightView.SUB_TYPE;
    this._genderGroup.selectIndex = ShopRightView.CURRENT_GENDER - 1;
    this.setCurrentSex(ShopRightView.CURRENT_GENDER);
    this._currentPageTxt.text = ShopRightView.CURRENT_PAGE + "/" + this._searchItemTotalPage;
    this._shopExchangeBox.visible = ShopRightView.TOP_TYPE == 4;
    if (ShopRightView.EXCHANGE_TYPE > 0) {
      this._shopExchangeGroup.selectIndex = ShopRightView.EXCHANGE_TYPE;
    }
    var _loc5_: number = 0;
    while (_loc5_ < this._subBtnsContainers.length) {
      _loc6_ = $as(this._subBtnsContainers[_loc5_], HBox);
      if (_loc6_) {
        _loc6_.visible = false;
      }
      _loc5_++;
    }
    if (this._subBtnsContainers[ShopRightView.TOP_TYPE]) {
      this._subBtnsContainers[ShopRightView.TOP_TYPE].visible = true;
      this._tempSubBtnHBox = this._subBtnsContainers[ShopRightView.TOP_TYPE];
    }
    this.loadList();
  }

  dispose(): void {
    if (this._tempCurrentPage > -1) {
      ShopRightView.CURRENT_PAGE = this._tempCurrentPage;
    }
    if (this._tempTopType > -1) {
      ShopRightView.TOP_TYPE = this._tempTopType;
    }
    this.removeEvent();
    this.disposeUserGuide();
    ObjectUtils.disposeAllChildren(this);
    if (this._currentPageTxt) {
      this._currentPageTxt.dispose();
    }
    this._currentPageTxt = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._goodItems.length) {
      ObjectUtils.disposeObject(this._goodItems[_loc1_]);
      this._goodItems[_loc1_] = null;
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < this._topBtns.length) {
      this._topBtns[_loc1_] = null;
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < this._subBtns.length) {
      this._subBtns[_loc1_] = null;
      _loc1_++;
    }
    _loc1_ = 0;
    while (_loc1_ < this._subBtnsGroups.length) {
      this._subBtnsGroups[_loc1_] = null;
      this._subBtnsContainers[_loc1_] = null;
      _loc1_++;
    }
    this._bg = null;
    this._bg1 = null;
    this._controller = null;
    this._femaleBtn = null;
    this._genderGroup = null;
    this._goodItemGroup = null;
    this._maleBtn = null;
    this._nextPageBtn = null;
    this._prePageBtn = null;
    this._topBtnsGroup = null;
    this._goodItems = null;
    this._genderContainer = null;
    this._goodItemContainerAll = null;
    this._topBtns = null;
    this._topBtnsContainer = null;
    this._subBtns = null;
    this._subBtnsGroups = null;
    this._subBtnsContainers = null;
    this._rightItemLightMc = null;
    this._tempSubBtnHBox = null;
    ObjectUtils.disposeObject(this._rightItemLightMc);
    this._rightItemLightMc = null;
    ObjectUtils.disposeObject(this._shopExchangeMedalBtn);
    this._shopExchangeMedalBtn = null;
    ObjectUtils.disposeObject(this._shopExchangeGiftBtn);
    this._shopExchangeGiftBtn = null;
    ObjectUtils.disposeObject(this._shopExchangeBoxBg);
    this._shopExchangeBoxBg = null;
    ObjectUtils.disposeObject(this._shopExchangeBox);
    this._shopExchangeBox = null;
    ObjectUtils.disposeObject(this._shopSearchEndBtnBg);
    this._shopSearchEndBtnBg = null;
    ObjectUtils.disposeObject(this._shopSearchColseBtn);
    this._shopSearchColseBtn = null;
    ObjectUtils.disposeObject(this._shopSearchBox);
    this._shopSearchBox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShopRightView, "shop.view.ShopRightView", {
  implements: [Disposeable],
  fields(this: ShopRightView) {
    this._bg ??= null;
    this._bg1 ??= null;
    this._controller ??= null;
    this._currentPageTxt ??= null;
    this._femaleBtn ??= null;
    this._genderContainer ??= null;
    this._genderGroup ??= null;
    this._goodItemContainerAll ??= null;
    this._goodItemGroup ??= null;
    this._goodItems ??= null;
    this._maleBtn ??= null;
    this._firstPage ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._endPageBtn ??= null;
    this._subBtns ??= null;
    this._subBtnsContainers ??= null;
    this._subBtnsGroups ??= null;
    this._topBtns ??= null;
    this._topBtnsContainer ??= null;
    this._topBtnsGroup ??= null;
    this._shopExchangeBox ??= null;
    this._shopExchangeBoxBg ??= null;
    this._shopExchangeGroup ??= null;
    this._shopExchangeMedalBtn ??= null;
    this._shopExchangeGiftBtn ??= null;
    this._shopSearchBox ??= null;
    this._shopSearchEndBtnBg ??= null;
    this._shopSearchColseBtn ??= null;
    this._rightItemLightMc ??= null;
    this._tempTopType = -1;
    this._tempCurrentPage = -1;
    this._tempSubBtnHBox ??= null;
    this._isSearch ??= false;
    this._searchShopItemList ??= null;
    this._searchItemTotalPage ??= 0;
    this._giftShine ??= null;
    this._giftTip ??= null;
  },
  describe: "a:genderGroup:com.pickgliss.ui.controls::SelectedButtonGroup:readonly",
});
