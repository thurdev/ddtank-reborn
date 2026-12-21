// Gerado de `farm/viewx/helper/HelperBeginFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class HelperBeginFrame extends BaseAlerFrame {
  declare _explainText: FilterFrameText;
  declare _explainText2: FilterFrameText;
  declare _explainText3: FilterFrameText;
  declare _bgTitle: DisplayObject;
  declare modelType: number;
  declare _seedID: number;
  declare _seedTime: number;
  declare _needCount: number;
  declare _haveCount: number;
  declare _getCount: number;
  declare _needMoney: number;
  declare _moneyType: number;
  declare _moneyTypeText: string;
  declare _ifNeed: boolean;
  declare _isDDTMoney: boolean;
  declare _showPayMoneyBG: Image;
  declare _money: number;
  declare _outFun: Function;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.escEnable = true;
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farm.beginFrame.title");
    _loc1_.bottomGap = 37;
    _loc1_.buttonGape = 90;
    _loc1_.customPos = ComponentFactory.Instance.creat("farm.confirmHelperBeginAlertBtnPos");
    this.info = _loc1_;
    this.height = 250;
    this._needCount = 0;
    this._ifNeed = false;
    this.intView();
    this.intEvent();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    if (this.modelType == 2 || this.modelType == 3) {
      if (this._needCount > 0) {
        this._explainText.text = LanguageMgr.GetTranslation("ddt.farm.beginFrame.expText1", this._needCount, this._needMoney);
        this._explainText.text += this._moneyTypeText;
        this._explainText3.x = 57;
        this._explainText3.y = 75;
        this._explainText2.x = 105;
        this._explainText2.y = 50;
        PositionUtils.setPos(this._explainText, "farm.helperBeginExplainPos2");
        this._submitButton.y = 102;
        this._cancelButton.y = 102;
        this.addToContent(this._explainText2);
      }
      else {
        this._explainText3.x = 57;
        this._explainText3.y = 75;
        this._submitButton.y = 102;
        this._cancelButton.y = 102;
      }
      return;
    }
    if (this._needCount > 0) {
      this._explainText.text = LanguageMgr.GetTranslation("ddt.farm.beginFrame.expText1", this._needCount, this._needMoney);
      this._explainText.text += this._moneyTypeText;
      this._explainText2.x = 106;
      this._explainText2.y = 50;
      this._explainText3.x = 55;
      this._explainText3.y = 75;
      PositionUtils.setPos(this._explainText, "farm.helperBeginExplainPos2");
      this._submitButton.y = 102;
      this._cancelButton.y = 102;
      this.addToContent(this._explainText2);
    }
    else {
      this._submitButton.y = 102;
      this._cancelButton.y = 102;
    }
  }

  intView(): void {
    this._bgTitle = ComponentFactory.Instance.creat("assets.farm.titleSmall");
    PositionUtils.setPos(this._bgTitle, "farm.HelperBeginTitlePos");
    this.addChild(this._bgTitle);
    this._explainText = ComponentFactory.Instance.creatComponentByStylename("assets.farm.beginFrame.explainText");
    this._explainText.text = LanguageMgr.GetTranslation("ddt.farm.beginFrame.expText");
    PositionUtils.setPos(this._explainText, "farm.helperBeginExplainPos1");
    this.addToContent(this._explainText);
    this._explainText2 = ComponentFactory.Instance.creatComponentByStylename("assets.farm.beginFrame.explainText2");
    this._explainText2.text = LanguageMgr.GetTranslation("ddt.farm.beginFrame.expText2");
    this._explainText3 = ComponentFactory.Instance.creatComponentByStylename("assets.farm.beginFrame.explainText3");
    this._explainText3.text = LanguageMgr.GetTranslation("ddt.farm.beginFrame.expText3");
    this.addToContent(this._explainText3);
  }

  intEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  __framePesponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.submit();
        break;
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
        this.dispose();
        break;
      case FrameEvent.CANCEL_CLICK:
        this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
        this.dispose();
    }
  }

  submit(): void {
    var _loc1_: number = 0;
    if (this.modelType == 1 || this.modelType == 0) {
      _loc1_ = int(PlayerManager.Instance.Self.Money);
      if (_loc1_ - this._needMoney < 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.madelLack"));
        this.dispose();
        return;
      }
    }
    else if (this._isBand) {
      _loc1_ = int(PlayerManager.Instance.Self.Gift);
      if (_loc1_ - this._needMoney < 0) {
        this._isBand = false;
      }
    }
    else if (this.modelType == 2 || this.modelType == 4) {
      if (this.checkMoney(false, this._needMoney)) {
        return;
      }
      this._isBand = false;
    }
    var _loc2_: any[] = new Array();
    _loc2_.push(true);
    _loc2_.push(this._seedID);
    _loc2_.push(this._seedTime);
    _loc2_.push(this._haveCount);
    _loc2_.push(this._getCount);
    _loc2_.push(this._moneyType);
    _loc2_.push(this._needMoney);
    _loc2_.push(this._isBand);
    SocketManager.Instance.out.sendBeginHelper(_loc2_);
    this.dispose();
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    this._outFun = param3;
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __poorManResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  removeEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
  }

  removeView(): void {
    if (this._explainText) {
      ObjectUtils.disposeObject(this._explainText);
    }
    this._explainText = null;
  }

  get seedID(): number {
    return this._seedID;
  }

  set seedID(param1: number) {
    param1 |= 0;
    this._seedID = param1;
  }

  get seedTime(): number {
    return this._seedTime;
  }

  set seedTime(param1: number) {
    param1 |= 0;
    this._seedTime = param1;
  }

  get needCount(): number {
    return this._needCount;
  }

  set needCount(param1: number) {
    param1 |= 0;
    var _loc4_: number = 0;
    this._needCount = param1;
    var _loc2_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_].TemplateID;
      if (this._seedID == _loc4_) {
        this._needMoney = this._needCount * _loc2_[_loc3_].AValue1;
        this._moneyType = _loc2_[_loc3_].APrice1;
        if (this._needCount * _loc2_[_loc3_].getItemPrice(1).giftValue > 0) {
          this._isDDTMoney = true;
          this._moneyTypeText = LanguageMgr.GetTranslation("ddtMoney");
        }
        if (this._needCount * _loc2_[_loc3_].getItemPrice(1).moneyValue > 0) {
          this._isDDTMoney = false;
          this._moneyTypeText = LanguageMgr.GetTranslation("money");
        }
      }
      _loc3_++;
    }
  }

  get haveCount(): number {
    return this._haveCount;
  }

  set haveCount(param1: number) {
    param1 |= 0;
    this._haveCount = param1;
  }

  get getCount(): number {
    return this._getCount;
  }

  set getCount(param1: number) {
    param1 |= 0;
    this._getCount = param1;
  }

  dispose(): void {
    this.removeView();
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(HelperBeginFrame, "farm.viewx.helper.HelperBeginFrame", {
  fields(this: HelperBeginFrame) {
    this._explainText ??= null;
    this._explainText2 ??= null;
    this._explainText3 ??= null;
    this._bgTitle ??= null;
    this.modelType ??= 0;
    this._seedID ??= 0;
    this._seedTime ??= 0;
    this._needCount ??= 0;
    this._haveCount ??= 0;
    this._getCount ??= 0;
    this._needMoney ??= 0;
    this._moneyType ??= 0;
    this._moneyTypeText ??= null;
    this._ifNeed ??= false;
    this._isDDTMoney = false;
    this._showPayMoneyBG ??= null;
    this._money ??= 0;
    this._outFun ??= null;
  },
  describe: "v:modelType:int;a:seedID:int:readwrite;a:seedTime:int:readwrite;a:needCount:int:readwrite;a:haveCount:int:readwrite;a:getCount:int:readwrite",
});
