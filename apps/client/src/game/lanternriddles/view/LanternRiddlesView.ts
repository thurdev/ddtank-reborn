// Gerado de `lanternriddles/view/LanternRiddlesView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { QuestionView } from "./QuestionView";
import { LanternRankItem } from "./LanternRankItem";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanternRiddlesManager } from "../LanternRiddlesManager";
import { LanternInfo } from "../data/LanternInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LanternAwardInfo } from "../data/LanternAwardInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { LanternAlertView } from "./LanternAlertView";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LanternEvent } from "../event/LanternEvent";

export class LanternRiddlesView extends Frame {
  declare _bg: Bitmap;
  declare _questionView: QuestionView;
  declare _doubleBtn: BaseButton;
  declare _hitBtn: BaseButton;
  declare _freeDouble: FilterFrameText;
  declare _freeHit: FilterFrameText;
  declare _careInfo: FilterFrameText;
  declare _questionNum: FilterFrameText;
  declare _myRank: FilterFrameText;
  declare _myInteger: FilterFrameText;
  declare _rankVec: LanternRankItem[];
  declare _offY: number;
  declare _doubleFreeCount: number;
  declare _hitFreeCount: number;
  declare _doublePrice: number;
  declare _hitPrice: number;
  declare _hitFlag: boolean;
  declare _alertAsk: LanternAlertView;

  static RANK_NUM: number = 8;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.sendPkg();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("lanternRiddles.view.Title");
    this._bg = ComponentFactory.Instance.creat("lantern.view.bg");
    this.addToContent(this._bg);
    this._questionView = new QuestionView();
    this.addToContent(this._questionView);
    this._doubleBtn = ComponentFactory.Instance.creat("lantern.view.doubleBtn");
    this.addToContent(this._doubleBtn);
    this._freeDouble = ComponentFactory.Instance.creatComponentByStylename("lantern.view.freeDouble");
    this._doubleBtn.addChild(this._freeDouble);
    this._hitBtn = ComponentFactory.Instance.creat("lantern.view.hitBtn");
    this.addToContent(this._hitBtn);
    this._freeHit = ComponentFactory.Instance.creatComponentByStylename("lantern.view.freeHit");
    this._hitBtn.addChild(this._freeHit);
    this._careInfo = ComponentFactory.Instance.creatComponentByStylename("lantern.view.careInfo");
    this._careInfo.text = LanguageMgr.GetTranslation("lanternRiddles.view.careInfoText");
    this.addToContent(this._careInfo);
    this._questionNum = ComponentFactory.Instance.creatComponentByStylename("lantern.view.questionNum");
    this.addToContent(this._questionNum);
    this._myRank = ComponentFactory.Instance.creatComponentByStylename("lantern.view.rank");
    this.addToContent(this._myRank);
    this._myInteger = ComponentFactory.Instance.creatComponentByStylename("lantern.view.integer");
    this.addToContent(this._myInteger);
    this._rankVec = [];
    this.addRankView();
  }

  addRankView(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    _loc2_ = 0;
    while (_loc2_ < LanternRiddlesView.RANK_NUM) {
      _loc1_ = new LanternRankItem();
      _loc1_.buttonMode = true;
      PositionUtils.setPos(_loc1_, "lantern.view.rankPos");
      _loc1_.y += _loc2_ * this._offY;
      this.addToContent(_loc1_);
      this._rankVec.push(_loc1_);
      _loc2_++;
    }
  }

  initEvent(): void {
    this.addEventListener("response", $m(this, "__frameEventHandler"));
    this._doubleBtn.addEventListener("click", $m(this, "_onDoubleBtnClick"));
    this._hitBtn.addEventListener("click", $m(this, "__onHitBtnClick"));
    LanternRiddlesManager.instance.addEventListener("lanternRiddles_question", $m(this, "__onSetQuestionInfo"));
    LanternRiddlesManager.instance.addEventListener("lanternRiddles_rankinfo", $m(this, "__onSetRankInfo"));
    LanternRiddlesManager.instance.addEventListener("lanternRiddles_skill", $m(this, "__onSetBtnEnable"));
  }

  __onSetBtnEnable(param1: CrazyTankSocketEvent): void {
    var _loc3_: PackageIn = param1.pkg;
    var _loc2_: boolean = _loc3_.readBoolean();
    if (this._hitFlag) {
      this._questionView.setSelectBtnEnable(false);
      this._hitBtn.enable = !_loc2_;
    }
    else {
      this._doubleBtn.enable = !_loc2_;
    }
  }

  __onSetQuestionInfo(param1: CrazyTankSocketEvent): void {
    var _loc8_: any = null;
    var _loc5_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc3_: boolean = false;
    var _loc2_: boolean = false;
    var _loc7_: PackageIn = null;
    var _loc4_: number = (_loc7_ = param1.pkg).readInt();
    var _loc6_: number = _loc7_.readInt();
    var _loc11_: LanternInfo = null;
    if (_loc11_ == LanternRiddlesManager.instance.info[_loc6_]) {
      this._questionView.count = _loc7_.readInt();
      _loc8_ = _loc7_.readDate();
      this._doubleFreeCount = _loc7_.readInt();
      this._doublePrice = _loc7_.readInt();
      this._hitFreeCount = _loc7_.readInt();
      this._hitPrice = _loc7_.readInt();
      _loc5_ = _loc7_.readInt();
      _loc9_ = _loc7_.readInt();
      _loc10_ = _loc7_.readInt();
      _loc3_ = _loc7_.readBoolean();
      _loc2_ = _loc7_.readBoolean();
      _loc11_.QuestionIndex = _loc4_;
      _loc11_.QuestionID = _loc6_;
      _loc11_.Option = _loc10_;
      _loc11_.EndDate = _loc8_;
      this._questionView.setSelectBtnEnable(true);
      this._questionView.info = _loc11_;
      this._freeDouble.text = LanguageMgr.GetTranslation("lanternRiddles.view.freeText", this._doubleFreeCount);
      this._freeHit.text = LanguageMgr.GetTranslation("lanternRiddles.view.freeText", this._hitFreeCount);
      this._myInteger.text = _loc5_.toString();
      this._questionNum.text = LanguageMgr.GetTranslation("lanternRiddles.view.questionNumText", _loc9_);
      if (this._questionView.countDownTime > 0) {
        this._doubleBtn.enable = !_loc2_;
        this._hitBtn.enable = !_loc3_;
        if (!this._hitBtn.enable) {
          this._questionView.setSelectBtnEnable(false);
        }
      }
      else {
        this._questionView.setSelectBtnEnable(false);
        this._doubleBtn.enable = false;
        this._hitBtn.enable = false;
      }
      SocketManager.Instance.out.sendLanternRiddlesRankInfo();
      if (this._alertAsk) {
        this._alertAsk.dispose();
        this._alertAsk = null;
      }
    }
  }

  __onSetRankInfo(param1: CrazyTankSocketEvent): void {
    var _loc10_: number = 0;
    var _loc9_: any = null;
    var _loc2_: number = 0;
    var _loc7_: number = 0;
    var _loc3_: any = null;
    var _loc6_: number = 0;
    var _loc5_: PackageIn = param1.pkg;
    var _loc8_: any[] = [];
    this._myRank.text = String(_loc5_.readInt());
    var _loc4_: number = _loc5_.readInt();
    _loc10_ = 0;
    while (_loc10_ < _loc4_) {
      (_loc9_ = new LanternInfo()).Rank = _loc5_.readInt();
      _loc9_.NickName = _loc5_.readUTF();
      _loc9_.TypeVIP = _loc5_.readByte();
      _loc9_.Integer = _loc5_.readInt();
      _loc2_ = _loc5_.readInt();
      _loc7_ = 0;
      while (_loc7_ < _loc2_) {
        _loc3_ = new LanternAwardInfo();
        _loc3_.TempId = _loc5_.readInt();
        _loc3_.AwardNum = _loc5_.readInt();
        _loc3_.IsBind = _loc5_.readBoolean();
        _loc3_.ValidDate = _loc5_.readInt();
        _loc9_.AwardInfoVec.push(_loc3_);
        _loc7_++;
      }
      _loc8_.push(_loc9_);
      _loc10_++;
    }
    _loc8_.sortOn("Rank", 16);
    _loc6_ = 0;
    while (_loc6_ < _loc8_.length) {
      this._rankVec[_loc6_].info = _loc8_[_loc6_];
      _loc6_++;
    }
  }

  _onDoubleBtnClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this._hitFlag = false;
    if (this._doubleFreeCount <= 0) {
      if (!SharedManager.Instance.isBuyInteger) {
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        this._alertAsk = ComponentFactory.Instance.creatComponentByStylename("lantern.view.alertView");
        this._alertAsk.text = LanguageMgr.GetTranslation("lanternRiddles.view.buyDoubleInteger.alertInfo", this._doublePrice);
        LayerManager.Instance.addToLayer(this._alertAsk, 3, true, 1);
        this._alertAsk.addEventListener("lanternSelect", $m(this, "__onLanternAlertSelect"));
        this._alertAsk.addEventListener("response", $m(this, "__onBuyHandle"));
      }
      else if (this.payment(SharedManager.Instance.isBuyIntegerBind)) {
        SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, 1, SharedManager.Instance.isBuyIntegerBind);
      }
    }
    else if (!this._hitBtn.enable || this._questionView.info.Option != 0) {
      SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, 1);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("lanternRiddles.view.doubleClick.tipsInfo"));
    }
  }

  __onLanternAlertSelect(param1: LanternEvent): void {
    this.setBindFlag(param1.flag);
  }

  __onBuyHandle(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener("lanternSelect", $m(this, "__onLanternAlertSelect"));
    _loc2_.removeEventListener("response", $m(this, "__onBuyHandle"));
    switch (int(param1.responseCode) - 2) {
      case 0:
      case 1:
        if (this._hitFlag) {
          SharedManager.Instance.isBuyHitBind = _loc2_.isBand;
        }
        else {
          SharedManager.Instance.isBuyIntegerBind = _loc2_.isBand;
        }
        if (this.payment(_loc2_.isBand)) {
          SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, !!this._hitFlag ? 0 : 1, _loc2_.isBand);
        }
        this._hitBtn.enable = false;
        break;
      default:
        this.setBindFlag(false);
    }
    _loc2_.dispose();
    _loc2_ = null;
  }

  setBindFlag(param1: boolean): void {
    if (this._hitFlag) {
      SharedManager.Instance.isBuyHit = param1;
    }
    else {
      SharedManager.Instance.isBuyInteger = param1;
    }
  }

  payment(param1: boolean): boolean {
    var _loc2_: any = null;
    if (param1) {
      if (!this.checkMoney(true)) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("buried.alertInfo.noBindMoney"), "", LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
        _loc2_.addEventListener("response", $m(this, "onResponseHander"));
        return false;
      }
    }
    else if (!this.checkMoney(false)) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, 2);
      _loc2_.addEventListener("response", $m(this, "_response"));
      return false;
    }
    return true;
  }

  __onHitBtnClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this._hitFlag = true;
    if (this._hitFreeCount <= 0) {
      if (!SharedManager.Instance.isBuyHit) {
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        this._alertAsk = ComponentFactory.Instance.creatComponentByStylename("lantern.view.alertView");
        this._alertAsk.text = LanguageMgr.GetTranslation("lanternRiddles.view.buyHit.alertInfo", this._hitPrice);
        LayerManager.Instance.addToLayer(this._alertAsk, 3, true, 1);
        this._alertAsk.addEventListener("lanternSelect", $m(this, "__onLanternAlertSelect"));
        this._alertAsk.addEventListener("response", $m(this, "__onBuyHandle"));
      }
      else {
        if (this.payment(SharedManager.Instance.isBuyHitBind)) {
          SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, 0, SharedManager.Instance.isBuyHitBind);
        }
        this._hitBtn.enable = false;
      }
    }
    else {
      SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, 0);
      this._hitBtn.enable = false;
    }
  }

  sendPkg(): void {
    SocketManager.Instance.out.sendLanternRiddlesQuestion();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, 3, true, 2);
  }

  removeEvent(): void {
    this.removeEventListener("response", $m(this, "__frameEventHandler"));
    this._doubleBtn.removeEventListener("click", $m(this, "_onDoubleBtnClick"));
    this._hitBtn.removeEventListener("click", $m(this, "__onHitBtnClick"));
    LanternRiddlesManager.instance.removeEventListener("lanternRiddles_question", $m(this, "__onSetQuestionInfo"));
    LanternRiddlesManager.instance.removeEventListener("lanternRiddles_rankinfo", $m(this, "__onSetRankInfo"));
    LanternRiddlesManager.instance.removeEventListener("lanternRiddles_skill", $m(this, "__onSetBtnEnable"));
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        LanternRiddlesManager.instance.hide();
    }
  }

  onResponseHander(param1: FrameEvent): void {
    var _loc2_: any = null;
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener("response", $m(this, "onResponseHander"));
    if (param1.responseCode == 2 || param1.responseCode == 3) {
      if (!this.checkMoney(false)) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, 2);
        _loc2_.addEventListener("response", $m(this, "_response"));
        return;
      }
      SocketManager.Instance.out.sendLanternRiddlesUseSkill(this._questionView.info.QuestionID, this._questionView.info.QuestionIndex, !!this._hitFlag ? 0 : 1, false);
    }
    param1.currentTarget.dispose();
  }

  _response(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener("response", $m(this, "_response"));
    if (param1.responseCode == 3 || param1.responseCode == 2) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  checkMoney(param1: boolean): boolean {
    var _loc2_: number = !!this._hitFlag ? this._hitPrice : int(this._doublePrice);
    if (param1) {
      if (PlayerManager.Instance.Self.Gift < _loc2_) {
        return false;
      }
    }
    else if (PlayerManager.Instance.Self.Money < _loc2_) {
      return false;
    }
    return true;
  }

  dispose(): void {
    var _loc1_: number = 0;
    super.dispose();
    this.removeEvent();
    if (this._bg) {
      this._bg.bitmapData.dispose();
      this._bg = null;
    }
    if (this._questionView) {
      this._questionView.dispose();
      this._questionView = null;
    }
    if (this._doubleBtn) {
      this._doubleBtn.dispose();
      this._doubleBtn = null;
    }
    if (this._hitBtn) {
      this._hitBtn.dispose();
      this._hitBtn = null;
    }
    if (this._freeDouble) {
      this._freeDouble.dispose();
      this._freeDouble = null;
    }
    if (this._freeHit) {
      this._freeHit.dispose();
      this._freeHit = null;
    }
    if (this._careInfo) {
      this._careInfo.dispose();
      this._careInfo = null;
    }
    if (this._myRank) {
      this._myRank.dispose();
      this._myRank = null;
    }
    if (this._myInteger) {
      this._myInteger.dispose();
      this._myInteger = null;
    }
    if (this._rankVec) {
      _loc1_ = 0;
      while (_loc1_ < this._rankVec.length) {
        this._rankVec[_loc1_].dispose();
        this._rankVec[_loc1_] = null;
        _loc1_++;
      }
      this._rankVec.length = 0;
      this._rankVec = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LanternRiddlesView, "lanternriddles.view.LanternRiddlesView", {
  fields(this: LanternRiddlesView) {
    this._bg ??= null;
    this._questionView ??= null;
    this._doubleBtn ??= null;
    this._hitBtn ??= null;
    this._freeDouble ??= null;
    this._freeHit ??= null;
    this._careInfo ??= null;
    this._questionNum ??= null;
    this._myRank ??= null;
    this._myInteger ??= null;
    this._rankVec ??= null;
    this._offY = 40;
    this._doubleFreeCount ??= 0;
    this._hitFreeCount ??= 0;
    this._doublePrice ??= 0;
    this._hitPrice ??= 0;
    this._hitFlag ??= false;
    this._alertAsk ??= null;
  },
});
