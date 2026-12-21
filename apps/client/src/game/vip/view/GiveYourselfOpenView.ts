// Gerado de `vip/view/GiveYourselfOpenView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $statics, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BossBoxManager } from "../../ddt/manager/BossBoxManager";
import { AwardsView } from "../../ddt/view/bossbox/AwardsView";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { VipController } from "../VipController";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShopManager } from "../../ddt/manager/ShopManager";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleLeftRightImage } from "../../com/pickgliss/ui/image/ScaleLeftRightImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { AwardsViewII } from "../../ddt/view/bossbox/AwardsViewII";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { VipInfoTipBox } from "../../ddt/view/bossbox/VipInfoTipBox";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";

export class GiveYourselfOpenView extends Sprite {
  declare VIP_LEVEL1: string;
  declare VIP_LEVEL2: string;
  declare VIP_LEVEL3: string;
  declare VIP_LEVEL4: string;
  declare VIP_LEVEL5: string;
  declare VIP_LEVEL6: string;
  declare VIP_LEVEL7: string;
  declare VIP_LEVEL8: string;
  declare VIP_LEVEL9: string;
  declare _vipChestsArr: any[];
  declare _BG: Scale9CornerImage;
  declare _buttomBG: ScaleBitmapImage;
  declare _nameImg: Bitmap;
  declare _VIPDaysImg: Bitmap;
  declare _ownedMoneyImg: Bitmap;
  declare _moneyIconImg: Bitmap;
  declare _offerImage: Bitmap;
  declare _yearDiscountImg: Bitmap;
  declare _showPayMoneyBG: ScaleLeftRightImage;
  declare _openVipBtn: BaseButton;
  declare _renewalVipBtn: BaseButton;
  declare _rewardBtn: BaseButton;
  declare _rewardEffet: IEffect;
  declare _secondBtnGroup: SelectedButtonGroup;
  declare _oneBtn: SelectedCheckButton;
  declare _twoBtn: SelectedCheckButton;
  declare _threeBtn: SelectedCheckButton;
  declare _forthBtn: SelectedCheckButton;
  declare _otherBtn: SelectedCheckButton;
  declare _otherInput: TextInput;
  declare _money: FilterFrameText;
  declare _monthNum: FilterFrameText;
  declare _showPayMoney: FilterFrameText;
  declare _yearDiscountTxt: FilterFrameText;
  declare _isSelf: boolean;
  declare awards: AwardsViewII;
  declare alertFrame: BaseAlerFrame;
  declare _vipInfoTipBox: VipInfoTipBox;
  declare _confirmFrame$GiveYourselfOpenView: BaseAlerFrame;
  declare _moneyConfirm$GiveYourselfOpenView: BaseAlerFrame;
  declare days: number;
  declare payNum: number;
  declare time: string;

  declare static ONE_MONTH_PAY: number;
  declare static ONE_YEAR_PAY: number;
  static millisecondsPerDay: number = 1000 * 60 * 60 * 24;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  _init(): void {
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._isSelf = true;
    this.addImg();
    this.addSecondLevelBtn();
    this.addTextAndBtn();
    this.upPayMoneyText();
    this.showOpenOrRenewal();
    this.rewardBtnCanUse();
  }

  addImg(): void {
    this._BG = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.BG");
    this._buttomBG = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.buttomBG");
    this._nameImg = ComponentFactory.Instance.creatBitmap("asset.vip.name");
    this._yearDiscountImg = ComponentFactory.Instance.creatBitmap("asset.vip.yearDiscountBitmap");
    this._VIPDaysImg = ComponentFactory.Instance.creatBitmap("asset.vip.VIPDays");
    this._ownedMoneyImg = ComponentFactory.Instance.creatBitmap("asset.vip.ownedMoney");
    this._moneyIconImg = ComponentFactory.Instance.creatBitmap("asset.vip.moneyIcon");
    this._showPayMoneyBG = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.showMoney");
    this.addChild(this._BG);
    this.addChild(this._buttomBG);
    this.addChild(this._nameImg);
    this.addChild(this._yearDiscountImg);
    this.addChild(this._VIPDaysImg);
    this.addChild(this._ownedMoneyImg);
    this.addChild(this._moneyIconImg);
    this.addChild(this._showPayMoneyBG);
    this._nameImg.visible = false;
  }

  addSecondLevelBtn(): void {
    this._secondBtnGroup = new SelectedButtonGroup(false);
    this._oneBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.one");
    this.addChild(this._oneBtn);
    this._secondBtnGroup.addSelectItem(this._oneBtn);
    this._twoBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.two");
    this.addChild(this._twoBtn);
    this._secondBtnGroup.addSelectItem(this._twoBtn);
    this._threeBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.three");
    this.addChild(this._threeBtn);
    this._secondBtnGroup.addSelectItem(this._threeBtn);
    this._forthBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.four");
    this.addChild(this._forthBtn);
    this._secondBtnGroup.addSelectItem(this._forthBtn);
    this._otherBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.other");
    this._otherBtn.text = LanguageMgr.GetTranslation("ddt.vip.vipView.other");
    this.addChild(this._otherBtn);
    this._secondBtnGroup.addSelectItem(this._otherBtn);
    this._secondBtnGroup.selectIndex = 1;
    this._oneBtn.text = LanguageMgr.GetTranslation("ddt.vip.vipView.oneMonth");
    this._twoBtn.text = LanguageMgr.GetTranslation("ddt.vip.vipView.threeMonth");
    this._threeBtn.text = LanguageMgr.GetTranslation("ddt.vip.vipView.sixMonth");
    this._forthBtn.text = LanguageMgr.GetTranslation("ddt.vip.vipView.oneYear");
  }

  addTextAndBtn(): void {
    this._money = ComponentFactory.Instance.creat("GiveYourselfOpenView.money");
    this._otherInput = ComponentFactory.Instance.creat("GiveYourselfOpenView.otherText");
    this._monthNum = ComponentFactory.Instance.creat("GiveYourselfOpenView.monthNum");
    this._showPayMoney = ComponentFactory.Instance.creat("GiveYourselfOpenView.showPayMoneyTxt");
    this._yearDiscountTxt = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.yearDiscountTxt");
    this._openVipBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.openVipBtn");
    this._renewalVipBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.renewalVipBtn");
    this._rewardBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.rewardBtn");
    this._offerImage = ComponentFactory.Instance.creatBitmap("asset.vip.Offer");
    this._rewardEffet = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._rewardBtn);
    this._yearDiscountTxt.text = LanguageMgr.GetTranslation("ddt.vip.vipView.yearDiscountText");
    this.addChild(this._otherInput);
    this.addChild(this._money);
    this.addChild(this._monthNum);
    this.addChild(this._openVipBtn);
    this.addChild(this._renewalVipBtn);
    this.addChild(this._rewardBtn);
    this.addChild(this._yearDiscountTxt);
    this._showPayMoneyBG.addChild(this._showPayMoney);
    this._money.text = PlayerManager.Instance.Self.Money + LanguageMgr.GetTranslation("money");
    this._otherInput.textField.restrict = "0-9";
    this._otherInput.maxChars = 2;
    this._monthNum.text = LanguageMgr.GetTranslation("ddt.vip.vipView.months");
    this._monthNum.visible = false;
    this._otherInput.visible = false;
  }

  showOpenOrRenewal(): void {
    if (this._isSelf) {
      if (PlayerManager.Instance.Self.VIPExp <= 0 && !PlayerManager.Instance.Self.IsVIP) {
        this._openVipBtn.visible = true;
        this._renewalVipBtn.visible = false;
      }
      else {
        this._openVipBtn.visible = false;
        this._renewalVipBtn.visible = true;
      }
    }
    else {
      this._openVipBtn.visible = true;
      this._renewalVipBtn.visible = false;
      this._openVipBtn.x = 148;
    }
  }

  rewardBtnCanUse(): void {
    if (PlayerManager.Instance.Self.IsVIP) {
      if (PlayerManager.Instance.Self.canTakeVipReward) {
        this._rewardEffet.play();
      }
      else {
        this._rewardEffet.stop();
      }
    }
    else {
      this._rewardEffet.stop();
    }
  }

  initEvent(): void {
    this._secondBtnGroup.addEventListener(Event.CHANGE, $m(this, "__upPayNum"));
    this._otherBtn.addEventListener(MouseEvent.CLICK, $m(this, "__focusOtherInput"));
    this._otherInput.addEventListener(MouseEvent.CLICK, $m(this, "__selectOtherBtn"));
    this._otherInput.addEventListener(Event.CHANGE, $m(this, "__confirmInput"));
    this._openVipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openVip"));
    this._renewalVipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openVip"));
    this._rewardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__reward"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  removeEvent$GiveYourselfOpenView(): void {
    this._secondBtnGroup.removeEventListener(Event.CHANGE, $m(this, "__upPayNum"));
    this._otherBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__focusOtherInput"));
    this._otherInput.removeEventListener(MouseEvent.CLICK, $m(this, "__selectOtherBtn"));
    this._otherInput.removeEventListener(Event.CHANGE, $m(this, "__confirmInput"));
    this._openVipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openVip"));
    this._renewalVipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openVip"));
    this._rewardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__reward"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  __reward(param1: MouseEvent): void {
    var _loc2_: number = 0;
    var _loc3_: Date = null;
    var _loc4_: Date = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.canTakeVipReward || PlayerManager.Instance.Self.IsVIP == false) {
      this._vipInfoTipBox = ComponentFactory.Instance.creat("vip.VipInfoTipFrame");
      this._vipInfoTipBox.escEnable = true;
      this._vipInfoTipBox.vipAwardGoodsList = this.getVIPInfoTip(BossBoxManager.instance.inventoryItemList);
      this._vipInfoTipBox.addEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__ShowAwards"));
      this._vipInfoTipBox.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseVipInfoTipHandler"));
      LayerManager.Instance.addToLayer(this._vipInfoTipBox, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    else {
      _loc2_ = 0;
      _loc3_ = $as(PlayerManager.Instance.Self.systemDate, Date);
      if (_loc3_.day == 0) {
        _loc2_ = 1;
      }
      else {
        _loc2_ = int(8 - _loc3_.day);
      }
      _loc4_ = new Date(_loc3_.getTime() + _loc2_ * GiveYourselfOpenView.millisecondsPerDay);
      this.alertFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.vip.vipView.cueDateScript", _loc4_.month + 1, _loc4_.date), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this.alertFrame.moveEnable = false;
      this.alertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertHandler"));
    }
  }

  __alertHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.alertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertHandler"));
    if (this.alertFrame && this.alertFrame.parent) {
      this.alertFrame.parent.removeChild(this.alertFrame);
    }
    if (this.alertFrame) {
      this.alertFrame.dispose();
    }
    this.alertFrame = null;
  }

  __responseVipInfoTipHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._vipInfoTipBox.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this._vipInfoTipBox.dispose();
        this._vipInfoTipBox = null;
        break;
      case FrameEvent.ENTER_CLICK:
        this.showAwards(this._vipInfoTipBox.selectCellInfo);
        this._vipInfoTipBox.dispose();
        this._vipInfoTipBox = null;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.awards.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.awards.dispose();
        this.awards = null;
    }
  }

  showAwards(param1: ItemTemplateInfo): void {
    this.awards = ComponentFactory.Instance.creat("vip.awardFrame");
    this.awards.escEnable = true;
    this.awards.boxType = 2;
    this.awards.vipAwardGoodsList = this._getStrArr(BossBoxManager.instance.inventoryItemList);
    this.awards.addEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__sendReward"));
    this.awards.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    LayerManager.Instance.addToLayer(this.awards, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __ShowAwards(param1: Event): void {
    this.awards = ComponentFactory.Instance.creat("vip.awardFrame");
    this.awards.escEnable = true;
    this.awards.boxType = 2;
    this.awards.vipAwardGoodsList = this._getStrArr(BossBoxManager.instance.inventoryItemList);
    this.awards.addEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__sendReward"));
    this.awards.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    LayerManager.Instance.addToLayer(this.awards, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __sendReward(param1: Event): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendDailyAward(3);
    this.awards.removeEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__sendReward"));
    this.awards.dispose();
    PlayerManager.Instance.Self.canTakeVipReward = false;
    this.rewardBtnCanUse();
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Money")) {
      this._money.text = PlayerManager.Instance.Self.Money + LanguageMgr.GetTranslation("money");
    }
    if (param1.changedProperties.get("isVip") || param1.changedProperties.get("canTakeVipReward")) {
      this.showOpenOrRenewal();
      this.rewardBtnCanUse();
    }
  }

  __upPayNum(param1: Event): void {
    SoundManager.instance.play("008");
    this.upPayMoneyText();
    if (this._secondBtnGroup.selectIndex == 3) {
      this.addChild(this._offerImage);
    }
    else {
      DisplayUtils.removeDisplay(this._offerImage);
    }
    if (this._secondBtnGroup.selectIndex == 4) {
      this._otherInput.visible = true;
      this._monthNum.visible = true;
    }
    else {
      this._otherInput.visible = false;
      this._monthNum.visible = false;
    }
    this._otherInput.text = "";
  }

  __confirmInput(param1: Event): void {
    if (parseInt(this._otherInput.text) > 24) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.checkOtherInput24"));
      this._otherInput.text = "";
    }
    if (this._otherInput.text == "0") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.checkOtherInput0"));
      this._otherInput.text = "";
    }
    this.upPayMoneyText();
  }

  __openVip(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < this.payNum) {
      this._moneyConfirm$GiveYourselfOpenView = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this._moneyConfirm$GiveYourselfOpenView.moveEnable = false;
      this._moneyConfirm$GiveYourselfOpenView.addEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler$GiveYourselfOpenView"));
      return;
    }
    if (this._otherBtn.selected && this._otherInput.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.vip.vipView.checkOtherInput"));
      return;
    }
    var _loc2_: string = LanguageMgr.GetTranslation("ddt.vip.vipView.confirmforSelf", this.time, this.payNum);
    this._confirmFrame$GiveYourselfOpenView = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("ddt.vip.vipFrame.ConfirmTitle"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.BLCAK_BLOCKGOUND);
    this._confirmFrame$GiveYourselfOpenView.moveEnable = false;
    this._confirmFrame$GiveYourselfOpenView.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirm$GiveYourselfOpenView"));
  }

  __moneyConfirmHandler$GiveYourselfOpenView(param1: FrameEvent): void {
    this._moneyConfirm$GiveYourselfOpenView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__moneyConfirmHandler$GiveYourselfOpenView"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        LeavePageManager.leaveToFillPath();
    }
    this._moneyConfirm$GiveYourselfOpenView.dispose();
    if (this._moneyConfirm$GiveYourselfOpenView.parent) {
      this._moneyConfirm$GiveYourselfOpenView.parent.removeChild(this._moneyConfirm$GiveYourselfOpenView);
    }
    this._moneyConfirm$GiveYourselfOpenView = null;
  }

  __confirm$GiveYourselfOpenView(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._confirmFrame$GiveYourselfOpenView.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirm$GiveYourselfOpenView"));
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.sendVip();
        this._otherInput.text = "";
        this.upPayMoneyText();
    }
    this._confirmFrame$GiveYourselfOpenView.dispose();
    if (this._confirmFrame$GiveYourselfOpenView.parent) {
      this._confirmFrame$GiveYourselfOpenView.parent.removeChild(this._confirmFrame$GiveYourselfOpenView);
    }
  }

  sendVip(): void {
    this.days = 0;
    switch (this._secondBtnGroup.selectIndex) {
      case 0:
        this.days = 31;
        break;
      case 1:
        this.days = 31 * 3;
        break;
      case 2:
        this.days = 31 * 6;
        break;
      case 3:
        this.days = 365;
        break;
      case 4:
        this.days = int(parseInt(this._otherInput.text) * 31);
    }
    this.send();
  }

  send(): void {
    VipController.instance.sendOpenVip(PlayerManager.Instance.Self.NickName, this.days);
  }

  __focusOtherInput(param1: MouseEvent): void {
    StageReferance.stage.focus = this._otherInput.textField;
  }

  __selectOtherBtn(param1: MouseEvent): void {
    this._secondBtnGroup.selectIndex = 4;
  }

  __payBtnClickHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this._secondBtnGroup.selectIndex = 0;
    this.upPayMoneyText();
    this._otherInput.text = "";
  }

  upPayMoneyText(): void {
    this.payNum = 0;
    this.time = "";
    switch (this._secondBtnGroup.selectIndex) {
      case 0:
        this.payNum = GiveYourselfOpenView.ONE_MONTH_PAY;
        this.time = "1 mes";
        break;
      case 1:
        this.payNum = GiveYourselfOpenView.ONE_MONTH_PAY * 3;
        this.time = "3 mes";
        break;
      case 2:
        this.payNum = GiveYourselfOpenView.ONE_MONTH_PAY * 6;
        this.time = "6 mes";
        break;
      case 3:
        this.payNum = GiveYourselfOpenView.ONE_YEAR_PAY;
        this.time = "1 Año";
        break;
      case 4:
        this.payNum = int(GiveYourselfOpenView.ONE_MONTH_PAY * parseInt(this._otherInput.text));
        this.time = this._otherInput.text + " mes";
    }
    this._showPayMoney.htmlText = LanguageMgr.GetTranslation("ddt.vip.vipView.payMoneyShow", this.payNum);
  }

  _getStrArr(param1: DictionaryData): any[] {
    return param1.get(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel - 1]);
  }

  getVIPInfoTip(param1: DictionaryData): any[] {
    var _loc2_: any[] = null;
    return PlayerManager.Instance.Self.VIPLevel == 9 ? [ItemManager.Instance.getTemplateById(int(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel - 1])), ItemManager.Instance.getTemplateById(int(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel - 2]))] : [ItemManager.Instance.getTemplateById(int(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel - 1])), ItemManager.Instance.getTemplateById(int(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel]))];
  }

  dispose(): void {
    this.removeEvent$GiveYourselfOpenView();
    EffectManager.Instance.removeEffect(this._rewardEffet);
    if (this._secondBtnGroup) {
      this._secondBtnGroup.dispose();
    }
    this._secondBtnGroup = null;
    if (this._oneBtn) {
      ObjectUtils.disposeObject(this._oneBtn);
    }
    this._oneBtn = null;
    if (this._twoBtn) {
      ObjectUtils.disposeObject(this._twoBtn);
    }
    this._twoBtn = null;
    if (this._threeBtn) {
      ObjectUtils.disposeObject(this._threeBtn);
    }
    this._threeBtn = null;
    if (this._otherBtn) {
      ObjectUtils.disposeObject(this._otherBtn);
    }
    this._otherBtn = null;
    if (this._otherInput) {
      ObjectUtils.disposeObject(this._otherInput);
    }
    this._otherInput = null;
    if (this._openVipBtn) {
      ObjectUtils.disposeObject(this._openVipBtn);
    }
    this._openVipBtn = null;
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._buttomBG) {
      ObjectUtils.disposeObject(this._buttomBG);
    }
    this._buttomBG = null;
    if (this._nameImg) {
      ObjectUtils.disposeObject(this._nameImg);
    }
    this._nameImg = null;
    if (this._VIPDaysImg) {
      ObjectUtils.disposeObject(this._VIPDaysImg);
    }
    this._VIPDaysImg = null;
    if (this._ownedMoneyImg) {
      ObjectUtils.disposeObject(this._ownedMoneyImg);
    }
    this._ownedMoneyImg = null;
    if (this._moneyIconImg) {
      ObjectUtils.disposeObject(this._moneyIconImg);
    }
    this._moneyIconImg = null;
    if (this._money) {
      ObjectUtils.disposeObject(this._money);
    }
    this._money = null;
    if (this._monthNum) {
      ObjectUtils.disposeObject(this._monthNum);
    }
    this._monthNum = null;
    if (this._showPayMoneyBG) {
      ObjectUtils.disposeObject(this._showPayMoneyBG);
    }
    this._showPayMoneyBG = null;
    if (this._showPayMoney) {
      ObjectUtils.disposeObject(this._showPayMoney);
    }
    this._showPayMoney = null;
    if (this._confirmFrame$GiveYourselfOpenView) {
      this._confirmFrame$GiveYourselfOpenView.dispose();
    }
    this._confirmFrame$GiveYourselfOpenView = null;
    if (this._moneyConfirm$GiveYourselfOpenView) {
      this._moneyConfirm$GiveYourselfOpenView.dispose();
    }
    this._moneyConfirm$GiveYourselfOpenView = null;
    if (this._renewalVipBtn) {
      ObjectUtils.disposeObject(this._renewalVipBtn);
    }
    this._renewalVipBtn = null;
    if (this._rewardBtn) {
      ObjectUtils.disposeObject(this._rewardBtn);
    }
    this._rewardBtn = null;
    if (this.alertFrame) {
      this.alertFrame.dispose();
    }
    this.alertFrame = null;
    ObjectUtils.disposeObject(this._yearDiscountImg);
    this._yearDiscountImg = null;
    ObjectUtils.disposeObject(this._yearDiscountTxt);
    this._yearDiscountTxt = null;
    ObjectUtils.disposeObject(this._offerImage);
    this._offerImage = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiveYourselfOpenView, "vip.view.GiveYourselfOpenView", {
  implements: [Disposeable],
  fields(this: GiveYourselfOpenView) {
    this.VIP_LEVEL1 = "112112";
    this.VIP_LEVEL2 = "112113";
    this.VIP_LEVEL3 = "112114";
    this.VIP_LEVEL4 = "112115";
    this.VIP_LEVEL5 = "112116";
    this.VIP_LEVEL6 = "112117";
    this.VIP_LEVEL7 = "112118";
    this.VIP_LEVEL8 = "112119";
    this.VIP_LEVEL9 = "112120";
    this._vipChestsArr ??= null;
    this._BG ??= null;
    this._buttomBG ??= null;
    this._nameImg ??= null;
    this._VIPDaysImg ??= null;
    this._ownedMoneyImg ??= null;
    this._moneyIconImg ??= null;
    this._offerImage ??= null;
    this._yearDiscountImg ??= null;
    this._showPayMoneyBG ??= null;
    this._openVipBtn ??= null;
    this._renewalVipBtn ??= null;
    this._rewardBtn ??= null;
    this._rewardEffet ??= null;
    this._secondBtnGroup ??= null;
    this._oneBtn ??= null;
    this._twoBtn ??= null;
    this._threeBtn ??= null;
    this._forthBtn ??= null;
    this._otherBtn ??= null;
    this._otherInput ??= null;
    this._money ??= null;
    this._monthNum ??= null;
    this._showPayMoney ??= null;
    this._yearDiscountTxt ??= null;
    this._isSelf ??= false;
    this.awards ??= null;
    this.alertFrame ??= null;
    this._vipInfoTipBox ??= null;
    this._confirmFrame$GiveYourselfOpenView ??= null;
    this._moneyConfirm$GiveYourselfOpenView ??= null;
    this.days = 0;
    this.payNum = 0;
    this.time = "";
    this._vipChestsArr = [this.VIP_LEVEL1, this.VIP_LEVEL2, this.VIP_LEVEL3, this.VIP_LEVEL4, this.VIP_LEVEL5, this.VIP_LEVEL6, this.VIP_LEVEL7, this.VIP_LEVEL8, this.VIP_LEVEL9];
  },
});
$statics(GiveYourselfOpenView, ["ONE_MONTH_PAY","ONE_YEAR_PAY"], () => {
  GiveYourselfOpenView.ONE_MONTH_PAY = ShopManager.Instance.getMoneyShopItemByTemplateID(11992).getItemPrice(1).moneyValue;
  GiveYourselfOpenView.ONE_YEAR_PAY = ShopManager.Instance.getMoneyShopItemByTemplateID(11992).getItemPrice(3).moneyValue;
});
