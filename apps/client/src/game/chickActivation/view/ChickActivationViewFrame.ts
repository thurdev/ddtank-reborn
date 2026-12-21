// Gerado de `chickActivation/view/ChickActivationViewFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChickActivationEvent } from "../event/ChickActivationEvent";
import { ChickActivationManager } from "../ChickActivationManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ChickActivationInfo } from "../data/ChickActivationInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ShopPlayerCell } from "../../shop/view/ShopPlayerCell";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { DropGoodsManager } from "../../ddt/manager/DropGoodsManager";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedTextButton } from "../../com/pickgliss/ui/controls/SelectedTextButton";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { ChickActivationCoinsView } from "./ChickActivationCoinsView";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ChickActivationLevelPacks } from "./ChickActivationLevelPacks";
import type { ChickActivationItems } from "./ChickActivationItems";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { ChickActivationModel } from "../model/ChickActivationModel";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class ChickActivationViewFrame extends Frame {
  declare _mainBg: Bitmap;
  declare _mainTitle: Bitmap;
  declare _helpTitle: Bitmap;
  declare _helpPanel: ScrollPanel;
  declare _helpTxt: FilterFrameText;
  declare _remainingTimeTxt: FilterFrameText;
  declare _group: SelectedButtonGroup;
  declare _selectBtn1: SelectedTextButton;
  declare _selectBtn2: SelectedTextButton;
  declare _groupTwo: SelectedButtonGroup;
  declare _selectEveryDay: SelectedButton;
  declare _selectWeekly: SelectedButton;
  declare _selectAfterThreeDays: SelectedButton;
  declare _selectLevelPacks: SelectedButton;
  declare _promptMovies: any[];
  declare _priceBitmap: Bitmap;
  declare _priceView: ChickActivationCoinsView;
  declare _moneyIcon: Bitmap;
  declare _lineBitmap1: Bitmap;
  declare _inputBg: Bitmap;
  declare _inputTxt: FilterFrameText;
  declare _activationBtn: BaseButton;
  declare _lineBitmap2: Bitmap;
  declare _receiveBtn: BaseButton;
  declare _levelPacks: ChickActivationLevelPacks;
  declare _ativationItems: ChickActivationItems;
  declare _clickRate: number;
  declare CHICKACTIVATION_CARDID: number;
  declare buyItemInfo: ShopItemInfo;

  constructor() {
    super();
    this.initView();
    this.updateView();
    this.tabHandler();
    this.initEvent();
  }

  initView(): void {
    var _loc2_: MovieClip = null;
    this._mainBg = ComponentFactory.Instance.creatBitmap("assets.chickActivation.mainBg");
    this.addToContent(this._mainBg);
    this._mainTitle = ComponentFactory.Instance.creatBitmap("assets.chickActivation.mainTitle");
    this.addToContent(this._mainTitle);
    this._helpTitle = ComponentFactory.Instance.creatBitmap("assets.chickActivation.helpTitle");
    this.addToContent(this._helpTitle);
    this._helpPanel = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.helpScroll");
    this.addToContent(this._helpPanel);
    this._helpTxt = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.helpTxt");
    this._helpTxt.text = LanguageMgr.GetTranslation("tank.chickActivationFrame.helpTxtMsg");
    this._helpPanel.setView(this._helpTxt);
    this._helpPanel.invalidateViewport();
    this._remainingTimeTxt = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.remainingTimeTxt");
    this._remainingTimeTxt.htmlText = LanguageMgr.GetTranslation("tank.chickActivationFrame.remainingTimeTxtMsg", 0);
    this.addToContent(this._remainingTimeTxt);
    this._selectBtn1 = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectBtn1");
    this._selectBtn1.text = LanguageMgr.GetTranslation("tank.chickActivationFrame.selectBtn1Txt");
    this.addToContent(this._selectBtn1);
    this._selectBtn2 = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectBtn2");
    this._selectBtn2.text = LanguageMgr.GetTranslation("tank.chickActivationFrame.selectBtn2Txt");
    this.addToContent(this._selectBtn2);
    this._group = new SelectedButtonGroup();
    this._group.addSelectItem(this._selectBtn1);
    this._group.addSelectItem(this._selectBtn2);
    this._group.selectIndex = 0;
    this._selectEveryDay = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectEveryDay");
    this.addToContent(this._selectEveryDay);
    this._selectWeekly = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectWeekly");
    this.addToContent(this._selectWeekly);
    this._selectAfterThreeDays = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectAfterThreeDays");
    this.addToContent(this._selectAfterThreeDays);
    this._selectLevelPacks = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.selectLevelPacks");
    this.addToContent(this._selectLevelPacks);
    this._groupTwo = new SelectedButtonGroup();
    this._groupTwo.addSelectItem(this._selectEveryDay);
    this._groupTwo.addSelectItem(this._selectWeekly);
    this._groupTwo.addSelectItem(this._selectAfterThreeDays);
    this._groupTwo.addSelectItem(this._selectLevelPacks);
    this._groupTwo.selectIndex = 0;
    this._promptMovies = [];
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      _loc2_ = ClassUtils.CreatInstance("assets.chickActivation.promptMovie");
      PositionUtils.setPos(_loc2_, "chickActivation.promptMoviePos" + _loc1_);
      _loc2_.mouseChildren = false;
      _loc2_.mouseEnabled = false;
      _loc2_.visible = false;
      this.addToContent(_loc2_);
      this._promptMovies.push(_loc2_);
      _loc1_++;
    }
    this._priceBitmap = ComponentFactory.Instance.creatBitmap("assets.chickActivation.priceBitmap");
    this.addToContent(this._priceBitmap);
    this._priceView = ComponentFactory.Instance.creatCustomObject("chickActivation.ChickActivationCoinsView");
    this._priceView.count = 0;
    this.addToContent(this._priceView);
    this._moneyIcon = ComponentFactory.Instance.creatBitmap("assets.chickActivation.moneyIcon");
    this.addToContent(this._moneyIcon);
    this._lineBitmap1 = ComponentFactory.Instance.creatBitmap("assets.chickActivation.lineBitmap");
    PositionUtils.setPos(this._lineBitmap1, "chickActivation.lineBitmapPos1");
    this.addToContent(this._lineBitmap1);
    this._inputBg = ComponentFactory.Instance.creatBitmap("assets.chickActivation.inputBg");
    this.addToContent(this._inputBg);
    this._inputTxt = ComponentFactory.Instance.creatComponentByStylename("chickActivation.inputTxt");
    this._inputTxt.text = LanguageMgr.GetTranslation("tank.chickActivation.inputTxtMsg");
    this.addToContent(this._inputTxt);
    this._activationBtn = ComponentFactory.Instance.creatComponentByStylename("chickActivation.activationBtn");
    this.addToContent(this._activationBtn);
    this._lineBitmap2 = ComponentFactory.Instance.creatBitmap("assets.chickActivation.lineBitmap");
    PositionUtils.setPos(this._lineBitmap2, "chickActivation.lineBitmapPos2");
    this.addToContent(this._lineBitmap2);
    this._receiveBtn = ComponentFactory.Instance.creatComponentByStylename("chickActivation.receiveBtn");
    this.addToContent(this._receiveBtn);
    this._ativationItems = ComponentFactory.Instance.creatCustomObject("chickActivation.ativationItems");
    this.addToContent(this._ativationItems);
    this._levelPacks = ComponentFactory.Instance.creatCustomObject("chickActivation.ChickActivationLevelPacks");
    this._levelPacks.visible = false;
    this.addToContent(this._levelPacks);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._group.addEventListener(Event.CHANGE, $m(this, "__selectBtnHandler"));
    this._groupTwo.addEventListener(Event.CHANGE, $m(this, "__selectBtnTwoHandler"));
    this._inputTxt.addEventListener(MouseEvent.CLICK, $m(this, "__inputTxtHandler"));
    this._activationBtn.addEventListener(MouseEvent.CLICK, $m(this, "__activationBtnHandler"));
    this._receiveBtn.addEventListener(MouseEvent.CLICK, $m(this, "__receiveBtnHandler"));
    this._levelPacks.addEventListener(ChickActivationEvent.CLICK_LEVELPACKS, $m(this, "__clickLevelPacksHandler"));
    ChickActivationManager.instance.model.addEventListener(ChickActivationEvent.UPDATE_DATA, $m(this, "__updateDataHandler"));
    ChickActivationManager.instance.model.addEventListener(ChickActivationEvent.GET_REWARD, $m(this, "__getRewardHandler"));
  }

  __updateDataHandler(param1: ChickActivationEvent): void {
    this.updateView();
  }

  updateView(): void {
    var _loc1_: ChickActivationModel = ChickActivationManager.instance.model;
    var _loc2_: number = ChickActivationManager.instance.model.getRemainingDay();
    if (PlayerManager.Instance.Self.Grade > 10 && _loc1_.keyOpenedType != 1 || _loc1_.keyOpenedType == 1 && _loc2_ <= 0) {
      this._selectBtn1.enable = false;
      this._group.selectIndex = 1;
    }
    this._remainingTimeTxt.htmlText = LanguageMgr.GetTranslation("tank.chickActivationFrame.remainingTimeTxtMsg", _loc2_);
    this.updateShine();
    this.updateGetBtn();
    this._levelPacks.update();
    this.showBottomActivationButton();
  }

  updateShine(): void {
    var _loc3_: number = 0;
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: boolean = false;
    var _loc8_: boolean = false;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: boolean = false;
    var _loc15_: number = 0;
    var _loc1_: any[] = ChickActivationManager.instance.model.gainArr;
    var _loc2_: number = ChickActivationManager.instance.model.getRemainingDay();
    if (ChickActivationManager.instance.model.isKeyOpened > 0 && ChickActivationManager.instance.model.keyOpenedType == this._group.selectIndex + 1 && _loc2_ > 0) {
      if (_loc1_ && _loc1_.length > 0) {
        _loc5_ = int(TimeManager.Instance.Now().day);
        if (_loc5_ == 0) {
          _loc5_ = 7;
        }
        _loc3_ = _loc5_ - 1;
        _loc6_ = int(_loc1_[_loc3_]);
        if (_loc6_ <= 0) {
          _loc7_ = true;
        }
        (this._promptMovies[0] as MovieClip).visible = _loc7_;
        (this._promptMovies[1] as MovieClip).visible = _loc1_[10] <= 0;
        if (_loc5_ == 5) {
          _loc3_ = 7;
        }
        else if (_loc5_ == 6) {
          _loc3_ = 8;
        }
        else if (_loc5_ == 7) {
          _loc3_ = 9;
        }
        if (_loc3_ > 6) {
          _loc9_ = int(_loc1_[_loc3_]);
          if (_loc9_ <= 0) {
            _loc8_ = true;
          }
        }
        (this._promptMovies[2] as MovieClip).visible = _loc8_;
        if (this._group.selectIndex == 0) {
          _loc10_ = -1;
          _loc11_ = PlayerManager.Instance.Self.Grade;
          _loc12_ = 0;
          while (_loc12_ < this._levelPacks.packsLevelArr.length) {
            if (this._levelPacks.packsLevelArr[_loc12_].level <= _loc11_) {
              _loc10_ = _loc12_;
            }
            _loc12_++;
          }
          if (_loc10_ == -1) {
            (this._promptMovies[3] as MovieClip).visible = false;
          }
          _loc13_ = 0;
          while (_loc13_ <= _loc10_) {
            _loc14_ = ChickActivationManager.instance.model.getGainLevel(_loc13_ + 1);
            if (!_loc14_) {
              _loc4_ = true;
              break;
            }
            _loc13_++;
          }
          (this._promptMovies[3] as MovieClip).visible = _loc4_;
        }
        else {
          (this._promptMovies[3] as MovieClip).visible = false;
        }
      }
    }
    else {
      _loc15_ = 0;
      while (_loc15_ < this._promptMovies.length) {
        (this._promptMovies[_loc15_] as MovieClip).visible = false;
        _loc15_++;
      }
    }
  }

  updateGetBtn(): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc1_: number = ChickActivationManager.instance.model.getRemainingDay();
    if (ChickActivationManager.instance.model.isKeyOpened > 0 && ChickActivationManager.instance.model.keyOpenedType == this._group.selectIndex + 1 && _loc1_ > 0) {
      _loc2_ = ChickActivationManager.instance.model.gainArr;
      _loc3_ = this.getNowGainArrIndex();
      if (_loc2_.hasOwnProperty(_loc3_)) {
        _loc4_ = int(_loc2_[_loc3_]);
        if (_loc4_ > 0) {
          this._receiveBtn.enable = false;
        }
        else {
          this._receiveBtn.enable = true;
        }
      }
      else {
        this._receiveBtn.enable = false;
      }
    }
    else {
      this._receiveBtn.enable = false;
    }
  }

  getNowGainArrIndex(): number {
    var _loc1_: number = int(TimeManager.Instance.Now().day);
    var _loc2_: number = -1;
    if (_loc1_ == 0) {
      _loc1_ = 7;
    }
    if (this._groupTwo.selectIndex == 0) {
      _loc2_ = _loc1_ - 1;
    }
    else if (this._groupTwo.selectIndex == 2) {
      if (_loc1_ == 5) {
        _loc2_ = 7;
      }
      else if (_loc1_ == 6) {
        _loc2_ = 8;
      }
      else if (_loc1_ == 7) {
        _loc2_ = 9;
      }
    }
    else if (this._groupTwo.selectIndex == 1) {
      _loc2_ = 10;
    }
    return _loc2_;
  }

  __getRewardHandler(param1: ChickActivationEvent): void {
    var _loc2_: number = $as(param1.resultData, "int");
    if (_loc2_ == 11) {
      return;
    }
    var _loc3_: string = "" + (ChickActivationManager.instance.model.keyOpenedType - 1);
    var _loc4_: number = ChickActivationManager.instance.model.keyOpenedType;
    if (_loc2_ < 7) {
      _loc3_ += ",0,1";
    }
    else if (_loc2_ < 10) {
      _loc3_ += ",2,5";
    }
    else if (_loc2_ < 11) {
      _loc3_ += ",1";
    }
    var _loc5_: number = int(ChickActivationManager.instance.model.qualityDic.get(_loc3_));
    var _loc6_: any[] = ChickActivationManager.instance.model.itemInfoList[_loc5_];
    if (_loc6_) {
      this.playDropGoodsMovie(_loc6_);
    }
  }

  __selectBtnHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this._groupTwo.selectIndex = 0;
    this.tabHandler();
    this.updateShine();
    this.showBottomActivationButton();
  }

  __selectBtnTwoHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.tabHandler();
  }

  tabHandler(): void {
    this._ativationItems.visible = false;
    this._levelPacks.visible = false;
    this.showBottomPriceAndButton(true);
    this.updateGetBtn();
    this._selectLevelPacks.visible = this._group.selectIndex == 0;
    var _loc1_: number = this._groupTwo.selectIndex;
    if (_loc1_ == 0) {
      this.findDataUpdateActivationItems();
      this.updatePriceView();
      this._ativationItems.visible = true;
    }
    else if (_loc1_ == 1) {
      this.findDataUpdateActivationItems();
      this.updatePriceView();
      this._ativationItems.visible = true;
    }
    else if (_loc1_ == 2) {
      this.findDataUpdateActivationItems();
      this.updatePriceView();
      this._ativationItems.visible = true;
    }
    else if (_loc1_ == 3) {
      this._levelPacks.update();
      this._levelPacks.visible = true;
      this.updatePriceView();
    }
  }

  updatePriceView(): void {
    var _loc1_: number = 0;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: ChickActivationInfo = null;
    var _loc2_: number = ChickActivationManager.instance.model.findQualityValue(this.getQualityKey());
    if (ChickActivationManager.instance.model.itemInfoList.hasOwnProperty(_loc2_)) {
      _loc3_ = ChickActivationManager.instance.model.itemInfoList[_loc2_];
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length) {
        _loc5_ = (_loc3_[_loc4_] as ChickActivationInfo);
        _loc1_ += _loc5_.Probability;
        _loc4_++;
      }
    }
    if (this._priceView) {
      this._priceView.count = _loc1_;
    }
  }

  findDataUpdateActivationItems(): void {
    var _loc4_: any[] = null;
    var _loc1_: any[] = ChickActivationManager.instance.model.itemInfoList;
    var _loc2_: Dictionary = ChickActivationManager.instance.model.qualityDic;
    var _loc3_: number = ChickActivationManager.instance.model.findQualityValue(this.getQualityKey());
    if (_loc1_.hasOwnProperty(_loc3_)) {
      _loc4_ = _loc1_[_loc3_];
      this._ativationItems.update(_loc4_);
    }
    else {
      this._ativationItems.update(null);
    }
  }

  showBottomPriceAndButton(param1: boolean): void {
    this._priceBitmap.visible = param1;
    this._moneyIcon.visible = param1;
    this._lineBitmap1.visible = param1;
    this._priceView.visible = param1;
    this._lineBitmap2.visible = param1;
    this._receiveBtn.visible = param1;
  }

  showBottomActivationButton(): void {
    var _loc1_: boolean = false;
    var _loc2_: ChickActivationModel = ChickActivationManager.instance.model;
    var _loc3_: number = ChickActivationManager.instance.model.getRemainingDay();
    if (this._group.selectIndex == 0) {
      if (_loc2_.keyOpenedType == 0 && PlayerManager.Instance.Self.Grade <= 10 || _loc2_.keyOpenedType == 1 && _loc3_ <= 0) {
        _loc1_ = true;
      }
      else {
        _loc1_ = false;
      }
    }
    else if (this._group.selectIndex == 1) {
      if (_loc2_.keyOpenedType == 0 && PlayerManager.Instance.Self.Grade > 10 || _loc2_.keyOpenedType == 2 && _loc3_ <= 0) {
        _loc1_ = true;
      }
      else {
        _loc1_ = false;
      }
    }
    this._inputBg.visible = _loc1_;
    this._inputTxt.visible = _loc1_;
    this._activationBtn.visible = _loc1_;
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __inputTxtHandler(param1: MouseEvent): void {
    if (this._inputTxt.text == LanguageMgr.GetTranslation("tank.chickActivation.inputTxtMsg")) {
      this._inputTxt.text = "";
    }
  }

  __activationBtnHandler(param1: MouseEvent): void {
    var _loc2_: string = this._inputTxt.text;
    if (this._inputTxt.text == "" || this._inputTxt.text == LanguageMgr.GetTranslation("tank.chickActivation.inputTxtMsg")) {
      this.showBuyFrame();
      return;
    }
    if (this._inputTxt.text.length != 14) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.chickActivation.inputTxtMsg2"));
      return;
    }
    if (this.clickRateGo()) {
      return;
    }
    SocketManager.Instance.out.sendChickActivationOpenKey(_loc2_);
  }

  showBuyFrame(): void {
    var _loc1_: string = null;
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: AlertInfo = null;
    var _loc4_: FilterFrameText = null;
    var _loc5_: ShopPlayerCell = null;
    this.buyItemInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(this.CHICKACTIVATION_CARDID);
    if (this.buyItemInfo) {
      _loc1_ = this.buyItemInfo.getItemPrice(1).toString();
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.buyChickActivationFrame");
      _loc2_.titleText = LanguageMgr.GetTranslation("tips");
      _loc3_ = new AlertInfo(LanguageMgr.GetTranslation("cancel"), LanguageMgr.GetTranslation("ok"));
      _loc2_.info = _loc3_;
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.contentTxt");
      _loc4_.text = LanguageMgr.GetTranslation("tank.chickActivation.inputTxtMsg3", _loc1_);
      _loc2_.addToContent(_loc4_);
      _loc5_ = $as(CellFactory.instance.createShopCartItemCell(), ShopPlayerCell);
      _loc5_.info = this.buyItemInfo.TemplateInfo;
      PositionUtils.setPos(_loc5_, "chickActivationFrame.ShopPlayerCellPos");
      _loc2_.addToContent(_loc5_);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__buyFrameResponse"));
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __buyFrameResponse(param1: FrameEvent): void {
    var _loc2_: number = 0;
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__buyFrameResponse"));
    ObjectUtils.disposeAllChildren($as(param1.currentTarget, DisplayObjectContainer));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      _loc2_ = this.buyItemInfo.getItemPrice(1).moneyValue;
      if (PlayerManager.Instance.Self.Money < _loc2_) {
        LeavePageManager.showFillFrame();
        return;
      }
      SocketManager.Instance.out.sendBuyGoods([this.buyItemInfo.GoodsID], [1], [""], [0], [Boolean(0)], [""], 1, null, [false]);
    }
  }

  clickRateGo(): boolean {
    var _loc1_: number = new Date().time;
    if (_loc1_ - this._clickRate > 1000) {
      this._clickRate = _loc1_;
      return false;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.chickActivation.clickRateMsg"));
    return true;
  }

  __receiveBtnHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.clickRateGo()) {
      return;
    }
    if (ChickActivationManager.instance.model.isKeyOpened == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.chickActivation.receiveBtnMsg"));
      return;
    }
    var _loc2_: number = this.getNowGainArrIndex() + 1;
    SocketManager.Instance.out.sendChickActivationGetAward(_loc2_, 0);
  }

  playDropGoodsMovie(param1: any[]): void {
    var _loc6_: InventoryItemInfo = null;
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("chickActivation.dropGoodsBeginPos");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("chickActivation.dropGoodsEndPos");
    var _loc4_: any[] = [];
    var _loc5_: number = 0;
    while (_loc5_ < this._ativationItems.arrData.length) {
      _loc6_ = ChickActivationManager.instance.model.getInventoryItemInfo(this._ativationItems.arrData[_loc5_]);
      if (_loc6_) {
        _loc4_.push(_loc6_);
      }
      _loc5_++;
    }
    DropGoodsManager.play(_loc4_, _loc2_, _loc3_, true);
  }

  getQualityKey(): string {
    var _loc4_: number = 0;
    var _loc1_: number = this._group.selectIndex;
    var _loc2_: number = this._groupTwo.selectIndex;
    var _loc3_: string = _loc1_ + "," + _loc2_;
    if (_loc2_ == 0) {
      _loc4_ = 1;
      _loc3_ += "," + _loc4_;
    }
    else if (_loc2_ == 2) {
      _loc4_ = 5;
      _loc3_ += "," + _loc4_;
    }
    return _loc3_;
  }

  __clickLevelPacksHandler(param1: ChickActivationEvent): void {
    var _loc4_: number = 0;
    //var _loc5_:int = 0;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.clickRateGo()) {
      return;
    }
    var _loc2_: number = int(param1.resultData);
    var _loc3_: any[] = ServerConfigManager.instance.chickenActiveKeyLvAwardNeedPrestige;
    if (_loc3_ && _loc3_.length > 0) {
      _loc4_ = int(_loc3_[_loc2_ - 1]);
      //_loc5_ = BattleGroudManager.Instance.orderdata.totalPrestige;
      //if(_loc5_ < _loc4_)
      //{
      //   MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.chickActivation.totalPrestigeMsg",_loc4_));
      //   return;
      //}
    }
    SocketManager.Instance.out.sendChickActivationGetAward(12, _loc2_);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._group.removeEventListener(Event.CHANGE, $m(this, "__selectBtnHandler"));
    this._groupTwo.removeEventListener(Event.CHANGE, $m(this, "__selectBtnTwoHandler"));
    this._inputTxt.removeEventListener(MouseEvent.CLICK, $m(this, "__inputTxtHandler"));
    this._activationBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__activationBtnHandler"));
    this._receiveBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__receiveBtnHandler"));
    this._levelPacks.removeEventListener(ChickActivationEvent.CLICK_LEVELPACKS, $m(this, "__clickLevelPacksHandler"));
    ChickActivationManager.instance.model.removeEventListener(ChickActivationEvent.UPDATE_DATA, $m(this, "__updateDataHandler"));
    ChickActivationManager.instance.model.removeEventListener(ChickActivationEvent.GET_REWARD, $m(this, "__getRewardHandler"));
  }

  dispose(): void {
    var _loc1_: number = 0;
    super.dispose();
    this.removeEvent();
    ObjectUtils.disposeObject(this._mainBg);
    this._mainBg = null;
    ObjectUtils.disposeObject(this._mainTitle);
    this._mainTitle = null;
    ObjectUtils.disposeObject(this._helpTitle);
    this._helpTitle = null;
    ObjectUtils.disposeObject(this._helpPanel);
    this._helpPanel = null;
    ObjectUtils.disposeObject(this._helpTxt);
    this._helpTxt = null;
    ObjectUtils.disposeObject(this._remainingTimeTxt);
    this._remainingTimeTxt = null;
    ObjectUtils.disposeObject(this._group);
    this._group = null;
    ObjectUtils.disposeObject(this._selectBtn1);
    this._selectBtn1 = null;
    ObjectUtils.disposeObject(this._selectBtn2);
    this._selectBtn2 = null;
    ObjectUtils.disposeObject(this._groupTwo);
    this._groupTwo = null;
    ObjectUtils.disposeObject(this._selectEveryDay);
    this._selectEveryDay = null;
    ObjectUtils.disposeObject(this._selectWeekly);
    this._selectWeekly = null;
    ObjectUtils.disposeObject(this._selectAfterThreeDays);
    this._selectAfterThreeDays = null;
    ObjectUtils.disposeObject(this._selectLevelPacks);
    this._selectLevelPacks = null;
    ObjectUtils.disposeObject(this._priceBitmap);
    this._priceBitmap = null;
    ObjectUtils.disposeObject(this._moneyIcon);
    this._moneyIcon = null;
    ObjectUtils.disposeObject(this._lineBitmap1);
    this._lineBitmap1 = null;
    ObjectUtils.disposeObject(this._inputBg);
    this._inputBg = null;
    ObjectUtils.disposeObject(this._inputTxt);
    this._inputTxt = null;
    ObjectUtils.disposeObject(this._activationBtn);
    this._activationBtn = null;
    ObjectUtils.disposeObject(this._lineBitmap2);
    this._lineBitmap2 = null;
    ObjectUtils.disposeObject(this._receiveBtn);
    this._receiveBtn = null;
    ObjectUtils.disposeObject(this._priceView);
    this._priceView = null;
    ObjectUtils.disposeObject(this._levelPacks);
    this._levelPacks = null;
    if (this._promptMovies) {
      _loc1_ = 0;
      while (_loc1_ < this._promptMovies.length) {
        this._promptMovies[_loc1_].stop();
        ObjectUtils.disposeObject(this._promptMovies[_loc1_]);
        _loc1_++;
      }
      this._promptMovies = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChickActivationViewFrame, "chickActivation.view.ChickActivationViewFrame", {
  fields(this: ChickActivationViewFrame) {
    this._mainBg ??= null;
    this._mainTitle ??= null;
    this._helpTitle ??= null;
    this._helpPanel ??= null;
    this._helpTxt ??= null;
    this._remainingTimeTxt ??= null;
    this._group ??= null;
    this._selectBtn1 ??= null;
    this._selectBtn2 ??= null;
    this._groupTwo ??= null;
    this._selectEveryDay ??= null;
    this._selectWeekly ??= null;
    this._selectAfterThreeDays ??= null;
    this._selectLevelPacks ??= null;
    this._promptMovies ??= null;
    this._priceBitmap ??= null;
    this._priceView ??= null;
    this._moneyIcon ??= null;
    this._lineBitmap1 ??= null;
    this._inputBg ??= null;
    this._inputTxt ??= null;
    this._activationBtn ??= null;
    this._lineBitmap2 ??= null;
    this._receiveBtn ??= null;
    this._levelPacks ??= null;
    this._ativationItems ??= null;
    this._clickRate = 0;
    this.CHICKACTIVATION_CARDID = 201316;
    this.buyItemInfo ??= null;
  },
});
