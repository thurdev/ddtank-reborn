// Gerado de `consortion/view/selfConsortia/ConsortionUpGradeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionModel } from "../../ConsortionModel";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { EquipType } from "../../../ddt/data/EquipType";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { UpGradeLackRichesFrame } from "./UpGradeLackRichesFrame";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";

export class ConsortionUpGradeFrame extends Frame {
  declare _level: SelectedButton;
  declare _store: SelectedButton;
  declare _shop: SelectedButton;
  declare _bank: SelectedButton;
  declare _skill: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _wordAndbmp1: MutipleImage;
  declare _wordAndBmp2: MutipleImage;
  declare _levelNum: FilterFrameText;
  declare _storeNum: FilterFrameText;
  declare _shopNum: FilterFrameText;
  declare _bankNum: FilterFrameText;
  declare _skillNum: FilterFrameText;
  declare _tiptitle: FilterFrameText;
  declare _explain: FilterFrameText;
  declare _next: FilterFrameText;
  declare _require: FilterFrameText;
  declare _consume: FilterFrameText;
  declare _ok: TextButton;
  declare _cancel: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.titleText");
    this._level = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.level");
    this._store = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.store");
    this._shop = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.shop");
    this._bank = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.bank");
    this._skill = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.skill");
    this._btnGroup = new SelectedButtonGroup();
    this._wordAndbmp1 = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.bmp1");
    this._wordAndBmp2 = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.bmp2");
    this._levelNum = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.levelNum");
    this._storeNum = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.storeNum");
    this._shopNum = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.shopNum");
    this._bankNum = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.bankNum");
    this._skillNum = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.skillNum");
    this._tiptitle = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.title");
    this._explain = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.explain");
    this._next = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.next");
    this._require = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.require");
    this._consume = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.consume");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeFrame.cancel");
    this.addToContent(this._level);
    this.addToContent(this._store);
    this.addToContent(this._shop);
    this.addToContent(this._bank);
    this.addToContent(this._skill);
    this.addToContent(this._wordAndbmp1);
    this.addToContent(this._wordAndBmp2);
    this.addToContent(this._levelNum);
    this.addToContent(this._storeNum);
    this.addToContent(this._shopNum);
    this.addToContent(this._bankNum);
    this.addToContent(this._skillNum);
    this.addToContent(this._tiptitle);
    this.addToContent(this._explain);
    this.addToContent(this._next);
    this.addToContent(this._require);
    this.addToContent(this._consume);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._btnGroup.addSelectItem(this._level);
    this._btnGroup.addSelectItem(this._store);
    this._btnGroup.addSelectItem(this._shop);
    this._btnGroup.addSelectItem(this._bank);
    this._btnGroup.addSelectItem(this._skill);
    this._btnGroup.selectIndex = 0;
    this._ok.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.okLabel");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this.setLeveText();
    this.showView(this._btnGroup.selectIndex);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    PlayerManager.Instance.Self.consortiaInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_consortiaInfoChange"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    PlayerManager.Instance.Self.consortiaInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_consortiaInfoChange"));
  }

  _consortiaInfoChange(param1: PlayerPropertyEvent): void {
    this.setLeveText();
  }

  setLeveText(): void {
    this._levelNum.text = String(PlayerManager.Instance.Self.consortiaInfo.Level);
    this._storeNum.text = String(PlayerManager.Instance.Self.consortiaInfo.SmithLevel);
    this._shopNum.text = String(PlayerManager.Instance.Self.consortiaInfo.ShopLevel);
    this._bankNum.text = String(PlayerManager.Instance.Self.consortiaInfo.StoreLevel);
    this._skillNum.text = String(PlayerManager.Instance.Self.consortiaInfo.BufferLevel);
    this.showView(this._btnGroup.selectIndex);
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __btnChangeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.showView(this._btnGroup.selectIndex);
  }

  showView(param1: number): void {
    param1 |= 0;
    var _loc2_: string[] = [];
    switch (param1) {
      case 0:
        this._tiptitle.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.titleTxt");
        _loc2_ = ConsortionModelControl.Instance.model.getLevelString(ConsortionModel.LEVEL, PlayerManager.Instance.Self.consortiaInfo.Level);
        if (PlayerManager.Instance.Self.consortiaInfo.Level >= ConsortionModel.CONSORTION_MAX_LEVEL) {
          this._ok.enable = false;
        }
        else {
          this._ok.enable = true;
        }
        break;
      case 1:
        this._tiptitle.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.storeUpgrade");
        _loc2_ = ConsortionModelControl.Instance.model.getLevelString(ConsortionModel.STORE, PlayerManager.Instance.Self.consortiaInfo.SmithLevel);
        if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel >= ConsortionModel.STORE_MAX_LEVEL) {
          this._ok.enable = false;
        }
        else {
          this._ok.enable = true;
        }
        break;
      case 2:
        this._tiptitle.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaShopUpgrade");
        _loc2_ = ConsortionModelControl.Instance.model.getLevelString(ConsortionModel.SHOP, PlayerManager.Instance.Self.consortiaInfo.ShopLevel);
        if (PlayerManager.Instance.Self.consortiaInfo.ShopLevel >= ConsortionModel.SHOP_MAX_LEVEL) {
          this._ok.enable = false;
        }
        else {
          this._ok.enable = true;
        }
        break;
      case 3:
        this._tiptitle.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaSmithUpgrade");
        _loc2_ = ConsortionModelControl.Instance.model.getLevelString(ConsortionModel.BANK, PlayerManager.Instance.Self.consortiaInfo.StoreLevel);
        if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel >= ConsortionModel.BANK_MAX_LEVEL) {
          this._ok.enable = false;
        }
        else {
          this._ok.enable = true;
        }
        break;
      case 4:
        this._tiptitle.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaSkillUpgrade");
        _loc2_ = ConsortionModelControl.Instance.model.getLevelString(ConsortionModel.SKILL, PlayerManager.Instance.Self.consortiaInfo.BufferLevel);
        if (PlayerManager.Instance.Self.consortiaInfo.BufferLevel >= ConsortionModel.SKILL_MAX_LEVEL) {
          this._ok.enable = false;
        }
        else {
          this._ok.enable = true;
        }
    }
    this._explain.text = _loc2_[0];
    this._next.text = _loc2_[1];
    this._require.text = _loc2_[2];
    this._consume.htmlText = _loc2_[3];
  }

  __okHandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (!ConsortionModelControl.Instance.model.checkConsortiaRichesForUpGrade(this._btnGroup.selectIndex)) {
      this.openRichesTip();
      return;
    }
    if (this.checkGoldOrLevel()) {
      switch (this._btnGroup.selectIndex) {
        case 0:
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.sure"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
          break;
        case 2:
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.CONSORTIASHOPGRADE"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
          break;
        case 3:
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.CONSORTIASTOREGRADE"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
          break;
        case 1:
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.CONSORTIASMITHGRADE"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
          break;
        case 4:
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.CONSORTIASKILLGRADE"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
      }
    }
  }

  __confirmResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    ObjectUtils.disposeObject(_loc2_);
    if (_loc2_ && _loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendUpGradeData();
    }
  }

  sendUpGradeData(): void {
    switch (this._btnGroup.selectIndex) {
      case 0:
        SocketManager.Instance.out.sendConsortiaLevelUp(1);
        break;
      case 2:
        SocketManager.Instance.out.sendConsortiaLevelUp(3);
        break;
      case 3:
        SocketManager.Instance.out.sendConsortiaLevelUp(2);
        break;
      case 1:
        SocketManager.Instance.out.sendConsortiaLevelUp(4);
        break;
      case 4:
        SocketManager.Instance.out.sendConsortiaLevelUp(5);
    }
  }

  openRichesTip(): void {
    SoundManager.instance.play("047");
    var _loc1_: UpGradeLackRichesFrame = ComponentFactory.Instance.creatComponentByStylename("upGradeLackRichesFrame");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  checkGoldOrLevel(): boolean {
    var _loc1_: BaseAlerFrame = null;
    switch (this._btnGroup.selectIndex) {
      case 0:
        if (PlayerManager.Instance.Self.consortiaInfo.Level >= ConsortionModel.CONSORTION_MAX_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaLevel"));
          return false;
        }
        break;
      case 2:
        if (PlayerManager.Instance.Self.consortiaInfo.ShopLevel >= ConsortionModel.SHOP_MAX_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.consortiaShopLevel"));
          return false;
        }
        if ((PlayerManager.Instance.Self.consortiaInfo.ShopLevel + 1) * 2 > PlayerManager.Instance.Self.consortiaInfo.Level && PlayerManager.Instance.Self.consortiaInfo.Level != 10) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.pleaseUpgrade"));
          return false;
        }
        break;
      case 3:
        if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel >= ConsortionModel.BANK_MAX_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.smith"));
          return false;
        }
        if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel >= PlayerManager.Instance.Self.consortiaInfo.Level && PlayerManager.Instance.Self.consortiaInfo.Level != 10) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.pleaseUpgrade"));
          return false;
        }
        break;
      case 1:
        if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel >= ConsortionModel.STORE_MAX_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.store"));
          return false;
        }
        if (PlayerManager.Instance.Self.consortiaInfo.SmithLevel >= PlayerManager.Instance.Self.consortiaInfo.Level && PlayerManager.Instance.Self.consortiaInfo.Level != 10) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.pleaseUpgrade"));
          return false;
        }
        break;
      case 4:
        if (PlayerManager.Instance.Self.consortiaInfo.BufferLevel >= ConsortionModel.SKILL_MAX_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.skill"));
        }
        else if (PlayerManager.Instance.Self.consortiaInfo.BufferLevel >= PlayerManager.Instance.Self.consortiaInfo.Level && PlayerManager.Instance.Self.consortiaInfo.Level != 10) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaUpgrade.pleaseUpgrade"));
          return false;
        }
    }
    if (this._btnGroup.selectIndex == 0 && PlayerManager.Instance.Self.Gold < ConsortionModelControl.Instance.model.getLevelData(PlayerManager.Instance.Self.consortiaInfo.Level + 1).NeedGold) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return false;
      }
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
      return false;
    }
    return true;
  }

  __quickBuyResponse(param1: FrameEvent): void {
    var _loc3_: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
    _loc2_.dispose();
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc3_.itemID = EquipType.GOLD_BOX;
      _loc3_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._level = null;
    this._store = null;
    this._shop = null;
    this._bank = null;
    this._skill = null;
    this._wordAndbmp1 = null;
    this._wordAndBmp2 = null;
    this._levelNum = null;
    this._storeNum = null;
    this._shopNum = null;
    this._bankNum = null;
    this._skillNum = null;
    this._tiptitle = null;
    this._explain = null;
    this._next = null;
    this._require = null;
    this._consume = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionUpGradeFrame, "consortion.view.selfConsortia.ConsortionUpGradeFrame", {
  fields(this: ConsortionUpGradeFrame) {
    this._level ??= null;
    this._store ??= null;
    this._shop ??= null;
    this._bank ??= null;
    this._skill ??= null;
    this._btnGroup ??= null;
    this._wordAndbmp1 ??= null;
    this._wordAndBmp2 ??= null;
    this._levelNum ??= null;
    this._storeNum ??= null;
    this._shopNum ??= null;
    this._bankNum ??= null;
    this._skillNum ??= null;
    this._tiptitle ??= null;
    this._explain ??= null;
    this._next ??= null;
    this._require ??= null;
    this._consume ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
