// Gerado de `labyrinth/view/LabyrinthShopFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { LabyrinthShopItem } from "./LabyrinthShopItem";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class LabyrinthShopFrame extends BaseAlerFrame {
  declare _goodItems: LabyrinthShopItem[];
  declare _goodItemContainerAll: Sprite;
  declare _rightItemLightMc: MovieClip;
  declare _goodItemContainerBg: Image;
  declare _firstPage: BaseButton;
  declare _prePageBtn: BaseButton;
  declare _nextPageBtn: BaseButton;
  declare _endPageBtn: BaseButton;
  declare _currentPageTxt: FilterFrameText;
  declare _currentPageInput: Bitmap;
  declare _navigationBarContainer: Sprite;
  declare _coinNumBG: Bitmap;
  declare _coinText: FilterFrameText;
  declare _coinNumText: FilterFrameText;
  declare _lable: FilterFrameText;
  declare _bg: Bitmap;

  static readonly SHOP_ITEM_NUM: number = 8;
  static CURRENT_MONEY_TYPE: number = 1;
  static CURRENT_PAGE: number = 1;

  constructor() {
    super();
  }

  init(): void {
    var _loc2_: string = null;
    var _loc6_: number = 0;
    var _loc1_: string = null;
    _loc2_ = null;
    var _loc3_: string = null;
    var _loc4_: string = null;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    super.init();
    this._bg = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.shopBG");
    this.addToContent(this._bg);
    _loc1_ = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthShopFrame.title");
    _loc2_ = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthShopFrame.text2");
    _loc3_ = LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthShopFrame.text1");
    _loc4_ = PlayerManager.Instance.Self.hardCurrency.toString();
    var _loc5_: AlertInfo = new AlertInfo(_loc1_, "", LanguageMgr.GetTranslation("tank.calendar.Activity.BackButtonText"), false);
    this.info = _loc5_;
    this._goodItems = [];
    this._rightItemLightMc = ComponentFactory.Instance.creatCustomObject("labyrinth.LabyrinthShopFrame.RightItemLightMc");
    this._goodItemContainerAll = ComponentFactory.Instance.creatCustomObject("labyrinth.LabyrinthShopFrame.GoodItemContainerAll");
    this._goodItemContainerBg = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthShopFrame.GoodItemContainerBg");
    this._navigationBarContainer = ComponentFactory.Instance.creatCustomObject("labyrinth.LabyrinthShopFrame.navigationBarContainer");
    this._currentPageInput = UICreatShortcut.creatAndAdd("ddt.labyrinth.fenyeBG", this._navigationBarContainer);
    this._prePageBtn = UICreatShortcut.creatAndAdd("shop.BtnPrePage", this._navigationBarContainer);
    this._nextPageBtn = UICreatShortcut.creatAndAdd("shop.BtnNextPage", this._navigationBarContainer);
    this._currentPageTxt = UICreatShortcut.creatAndAdd("shop.CurrentPage", this._navigationBarContainer);
    this._coinNumBG = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.jinbiBG");
    this._coinText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthShopFrame.coinText");
    this._coinText.text = _loc3_;
    this._coinNumText = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthShopFrame.coinNumText");
    this._coinNumText.text = _loc4_;
    this._lable = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthShopFrame.lable");
    this._lable.text = _loc2_;
    this.addToContent(this._goodItemContainerBg);
    this.addToContent(this._goodItemContainerAll);
    this.addToContent(this._navigationBarContainer);
    this.addToContent(this._coinNumBG);
    this.addToContent(this._coinText);
    this.addToContent(this._coinNumText);
    this.addToContent(this._lable);
    _loc6_ = 0;
    while (_loc6_ < LabyrinthShopFrame.SHOP_ITEM_NUM) {
      this._goodItems[_loc6_] = ComponentFactory.Instance.creatCustomObject("labyrinth.view.labyrinthShopItem");
      _loc7_ = this._goodItems[_loc6_].width;
      _loc8_ = this._goodItems[_loc6_].height;
      _loc7_ *= int(_loc6_ % 2);
      _loc8_ *= int(_loc6_ / 2);
      if ((_loc6_ + 1) % 2 == 0) {
        this._goodItems[_loc6_].x = _loc7_ - 5;
      }
      else {
        this._goodItems[_loc6_].x = _loc7_;
      }
      this._goodItems[_loc6_].y = _loc8_ + _loc6_ / 2 * 2;
      this._goodItemContainerAll.addChild(this._goodItems[_loc6_]);
      this._goodItems[_loc6_].setItemLight(this._rightItemLightMc);
      _loc6_++;
    }
    this.loadList();
    this.initEvent();
  }

  initEvent(): void {
    this._prePageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onUpdate"));
  }

  removeEvent(): void {
    this._prePageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._nextPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onUpdate"));
  }

  __onUpdate(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("hardCurrency") == true) {
      this._coinNumText.text = PlayerManager.Instance.Self.hardCurrency.toString();
    }
  }

  clearitems(): void {
    var _loc1_: number = 0;
    while (_loc1_ < LabyrinthShopFrame.SHOP_ITEM_NUM) {
      this._goodItems[_loc1_].shopItemInfo = null;
      _loc1_++;
    }
  }

  loadList(): void {
    this.setList(ShopManager.Instance.getValidSortedGoodsByType(this.getType(), LabyrinthShopFrame.CURRENT_PAGE));
  }

  setList(param1: ShopItemInfo[]): void {
    this.clearitems();
    var _loc2_: number = 0;
    while (_loc2_ < LabyrinthShopFrame.SHOP_ITEM_NUM) {
      this._goodItems[_loc2_].selected = false;
      if (!param1) {
        break;
      }
      if (_loc2_ < param1.length && param1[_loc2_]) {
        this._goodItems[_loc2_].shopItemInfo = param1[_loc2_];
      }
      _loc2_++;
    }
    this._currentPageTxt.text = LabyrinthShopFrame.CURRENT_PAGE + "/" + ShopManager.Instance.getResultPages(this.getType());
  }

  __pageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (ShopManager.Instance.getResultPages(this.getType()) == 0) {
      return;
    }
    switch (param1.currentTarget) {
      case this._firstPage:
        if (LabyrinthShopFrame.CURRENT_PAGE != 1) {
          LabyrinthShopFrame.CURRENT_PAGE = 1;
        }
        break;
      case this._prePageBtn:
        if (LabyrinthShopFrame.CURRENT_PAGE == 1) {
          LabyrinthShopFrame.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType()) + 1;
        }
        --LabyrinthShopFrame.CURRENT_PAGE;
        break;
      case this._nextPageBtn:
        if (LabyrinthShopFrame.CURRENT_PAGE == ShopManager.Instance.getResultPages(this.getType())) {
          LabyrinthShopFrame.CURRENT_PAGE = 0;
        }
        ++LabyrinthShopFrame.CURRENT_PAGE;
        break;
      case this._endPageBtn:
        if (LabyrinthShopFrame.CURRENT_PAGE != ShopManager.Instance.getResultPages(this.getType())) {
          LabyrinthShopFrame.CURRENT_PAGE = ShopManager.Instance.getResultPages(this.getType());
        }
    }
    this.loadList();
  }

  getType(): number {
    return 94;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  disposeItems(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._goodItems.length) {
      ObjectUtils.disposeObject(this._goodItems[_loc1_]);
      this._goodItems[_loc1_] = null;
      _loc1_++;
    }
    this._goodItems = null;
  }

  dispose(): void {
    this.removeEvent();
    this.disposeItems();
    ObjectUtils.disposeObject(this._goodItemContainerAll);
    this._goodItemContainerAll = null;
    ObjectUtils.disposeObject(this._rightItemLightMc);
    this._rightItemLightMc = null;
    ObjectUtils.disposeObject(this._goodItemContainerBg);
    this._goodItemContainerBg = null;
    ObjectUtils.disposeObject(this._firstPage);
    this._firstPage = null;
    ObjectUtils.disposeObject(this._prePageBtn);
    this._prePageBtn = null;
    ObjectUtils.disposeObject(this._nextPageBtn);
    this._nextPageBtn = null;
    ObjectUtils.disposeObject(this._endPageBtn);
    this._endPageBtn = null;
    ObjectUtils.disposeObject(this._currentPageTxt);
    this._currentPageTxt = null;
    ObjectUtils.disposeObject(this._currentPageInput);
    this._currentPageInput = null;
    ObjectUtils.disposeObject(this._navigationBarContainer);
    this._navigationBarContainer = null;
    ObjectUtils.disposeObject(this._coinNumBG);
    this._coinNumBG = null;
    ObjectUtils.disposeObject(this._coinText);
    this._coinText = null;
    ObjectUtils.disposeObject(this._coinNumText);
    this._coinNumText = null;
    ObjectUtils.disposeObject(this._lable);
    this._lable = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LabyrinthShopFrame, "labyrinth.view.LabyrinthShopFrame", {
  fields(this: LabyrinthShopFrame) {
    this._goodItems ??= null;
    this._goodItemContainerAll ??= null;
    this._rightItemLightMc ??= null;
    this._goodItemContainerBg ??= null;
    this._firstPage ??= null;
    this._prePageBtn ??= null;
    this._nextPageBtn ??= null;
    this._endPageBtn ??= null;
    this._currentPageTxt ??= null;
    this._currentPageInput ??= null;
    this._navigationBarContainer ??= null;
    this._coinNumBG ??= null;
    this._coinText ??= null;
    this._coinNumText ??= null;
    this._lable ??= null;
    this._bg ??= null;
  },
});
