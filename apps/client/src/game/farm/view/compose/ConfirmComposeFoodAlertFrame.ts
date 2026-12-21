// Gerado de `farm/view/compose/ConfirmComposeFoodAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { ShopItemCell } from "../../../shop/view/ShopItemCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { FarmComposeHouseController } from "../../control/FarmComposeHouseController";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { SelectComposeItemEvent } from "./event/SelectComposeItemEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FoodComposeListTemplateInfo } from "./vo/FoodComposeListTemplateInfo";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class ConfirmComposeFoodAlertFrame extends Frame {
  declare _bg3: Scale9CornerImage;
  declare _promptTxt: FilterFrameText;
  declare _showTxtBG: Image;
  declare _preBtn: BaseButton;
  declare _nextBtn: BaseButton;
  declare _hBox: HBox;
  declare _cells: ShopItemCell[];
  declare _cellInfos: any[];
  declare _currentPage: number;
  declare _totlePage: number;
  declare _currentImg: Bitmap;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.initData();
  }

  initView(): void {
    var _loc4_: ShopItemCell = null;
    var _loc2_: BaseButton = null;
    var _loc3_: Sprite = null;
    _loc4_ = null;
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("farm.confirmComposeFoodAlertFrame.bg3");
    this.addToContent(this._bg3);
    this._showTxtBG = ComponentFactory.Instance.creatComponentByStylename("farm.confirmComposeFoodAlertFrame.showTxtBG");
    this.addToContent(this._showTxtBG);
    this._promptTxt = ComponentFactory.Instance.creat("farm.confirmComposeFoodAlertFrame.promptTxt");
    this._promptTxt.text = LanguageMgr.GetTranslation("ddt.farms.confirmComposeFoodAlertFrame.promptText");
    this.addToContent(this._promptTxt);
    this.escEnable = true;
    this._preBtn = ComponentFactory.Instance.creat("farm.confirmComposeFoodAlertFrame.btnPrePage1");
    this.addToContent(this._preBtn);
    this._nextBtn = ComponentFactory.Instance.creat("farm.confirmComposeFoodAlertFrame.btnNextPage1");
    this.addToContent(this._nextBtn);
    this._cells = [];
    this._hBox = ComponentFactory.Instance.creat("farm.confirmComposeFoodAlertFrame.cropBox");
    this.addToContent(this._hBox);
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("farmHouse.btnSelectHouseCompose3");
      _loc3_ = new Sprite();
      _loc3_.graphics.beginFill(16777215, 0);
      _loc3_.graphics.drawRect(0, 0, 50, 50);
      _loc3_.graphics.endFill();
      _loc4_ = new ShopItemCell(_loc3_);
      _loc4_.cellSize = 50;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__selectValue"));
      _loc2_.mouseChildren = true;
      _loc2_.addChild(_loc4_);
      PositionUtils.setPos(_loc4_, "farm.confirmComposeFoodAlertFrame.cellPos");
      this._hBox.addChild(_loc2_);
      this._cells.push(_loc4_);
      _loc1_++;
    }
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
  }

  __onPageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._preBtn:
        this._currentPage = this._currentPage - 1 < 0 ? int(int(0)) : int(int(this._currentPage - 1));
        break;
      case this._nextBtn:
        this._currentPage = this._currentPage + 1 > this._totlePage ? int(int(this._totlePage)) : int(int(this._currentPage + 1));
    }
    this.upCells(this._currentPage);
  }

  initData(): void {
    var _loc1_: FoodComposeListTemplateInfo[] = null;
    var _loc2_: number = 0;
    var _loc3_: ItemTemplateInfo = null;
    this._cellInfos = [];
    for (_loc1_ of $each(FarmComposeHouseController.instance().composeHouseModel.foodComposeList)) {
      _loc2_ = _loc1_[0].FoodID;
      _loc3_ = ItemManager.Instance.getTemplateById(_loc2_);
      this._cellInfos.push(_loc3_);
    }
    this._totlePage = this._cellInfos.length % 3 == 0 ? int(int(this._cellInfos.length / 3 - 1)) : int(int(this._cellInfos.length / 3));
    this.upCells(0);
  }

  upCells(param1: number = 0): void {
    param1 |= 0;
    this._currentPage = param1;
    var _loc2_: number = param1 * 3;
    var _loc3_: number = 0;
    while (_loc3_ < this._cells.length) {
      if (this._cellInfos[_loc3_ + _loc2_]) {
        this._cells[_loc3_].info = this._cellInfos[_loc3_ + _loc2_];
      }
      _loc3_++;
    }
  }

  __selectValue(param1: MouseEvent): void {
    var _loc3_: ItemTemplateInfo = null;
    var _loc5_: any = null;
    SoundManager.instance.play("008");
    var _loc2_: BaseButton = $as(param1.currentTarget, BaseButton);
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.numChildren) {
      _loc5_ = _loc2_.getChildAt(_loc4_);
      if ($is(_loc5_, ShopItemCell)) {
        _loc3_ = _loc5_.info;
        break;
      }
      _loc4_++;
    }
    if (_loc3_) {
      this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.SELECT_FOOD, _loc3_));
    }
  }

  __framePesponse(param1: FrameEvent): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
  }

  dispose(): void {
    var _loc1_: number = 0;
    var _loc2_: any = null;
    this.removeEvent();
    if (this._hBox) {
      _loc1_ = 0;
      while (_loc1_ < this._hBox.numChildren) {
        _loc2_ = this._hBox.getChildAt(_loc1_);
        if ($is(_loc2_, BaseButton)) {
          _loc2_.removeEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
        }
        _loc1_++;
      }
      this._hBox.disposeAllChildren();
      this._hBox.dispose();
      this._hBox = null;
    }
    if (this._promptTxt) {
      ObjectUtils.disposeObject(this._promptTxt);
    }
    this._promptTxt = null;
    if (this._bg3) {
      ObjectUtils.disposeObject(this._bg3);
    }
    this._bg3 = null;
    if (this._showTxtBG) {
      ObjectUtils.disposeObject(this._showTxtBG);
    }
    this._showTxtBG = null;
    super.dispose();
  }

}
$class(ConfirmComposeFoodAlertFrame, "farm.view.compose.ConfirmComposeFoodAlertFrame", {
  fields(this: ConfirmComposeFoodAlertFrame) {
    this._bg3 ??= null;
    this._promptTxt ??= null;
    this._showTxtBG ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._hBox ??= null;
    this._cells ??= null;
    this._cellInfos ??= null;
    this._currentPage ??= 0;
    this._totlePage ??= 0;
    this._currentImg ??= null;
  },
});
