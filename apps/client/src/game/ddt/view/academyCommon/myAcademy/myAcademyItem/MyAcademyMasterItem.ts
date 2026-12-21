// Gerado de `ddt/view/academyCommon/myAcademy/myAcademyItem/MyAcademyMasterItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../../common/LevelIcon";
import { SexIcon } from "../../../common/SexIcon";
import { PlayerInfo } from "../../../../data/player/PlayerInfo";
import { ComponentFactory } from "../../../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../../utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../../manager/PlayerManager";
import { IMEvent } from "../../../../../im/IMEvent";
import { MailManager } from "../../../../../email/manager/MailManager";
import { IMController } from "../../../../../im/IMController";
import { BaseAlerFrame } from "../../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../../../manager/SoundManager";
import { AlertInfo } from "../../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../manager/LanguageMgr";
import { AlertManager } from "../../../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../../com/pickgliss/events/FrameEvent";
import { EquipType } from "../../../../data/EquipType";
import { SocketManager } from "../../../../manager/SocketManager";
import { PlayerTipManager } from "../../../../manager/PlayerTipManager";
import { Point } from "@ddt/flash/geom/Point";
import { PlayerState } from "../../../../data/player/PlayerState";
import { TimeManager } from "../../../../manager/TimeManager";
import { ObjectUtils } from "../../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../../../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { QuickBuyFrame } from "../../../../command/QuickBuyFrame";

export class MyAcademyMasterItem extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _stateTxt: FilterFrameText;
  declare _removeBtn: BaseButton;
  declare _itemBG: ScaleFrameImage;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _info: PlayerInfo;
  declare _isSelect: boolean;
  declare _addFriend: BaseButton;
  declare _emailBtn: BaseButton;
  declare _removeGold: number;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
    this.initComponent();
  }

  set info(param1: PlayerInfo) {
    this._info = param1;
    this.updateComponent();
  }

  get info(): PlayerInfo {
    return this._info;
  }

  init(): void {
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.itemBG");
    this._itemBG.setFrame(1);
    this.addChild(this._itemBG);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.nameTxt");
    this.addChild(this._nameTxt);
    this._stateTxt = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.stateTxt");
    this.addChild(this._stateTxt);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("academyCommon.myAcademy.MyAcademyMasterItem.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = new SexIcon();
    PositionUtils.setPos(this._sexIcon, "academyCommon.myAcademy.MyAcademyMasterItem.sexIcon");
    this.addChild(this._sexIcon);
    this._removeBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.removeBtn");
    this.addChild(this._removeBtn);
    this._addFriend = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.addFriendBtn");
    this._addFriend.visible = false;
    this.addChild(this._addFriend);
    this._emailBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterItem.emailBtn");
    this.addChild(this._emailBtn);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
    this._itemBG.addEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    this._removeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__removeClick"));
    this._addFriend.addEventListener(MouseEvent.CLICK, $m(this, "__addFriendClick"));
    this._emailBtn.addEventListener(MouseEvent.CLICK, $m(this, "__emailBtnClick"));
    PlayerManager.Instance.addEventListener(IMEvent.ADDNEW_FRIEND, $m(this, "__addFriend"));
  }

  __addFriend(param1: IMEvent): void {
    if (this._info && ($as(param1.data, PlayerInfo)).ID == this._info.ID) {
      this._addFriend.enable = false;
    }
  }

  __emailBtnClick(param1: MouseEvent): void {
    MailManager.Instance.showWriting(this._info.NickName);
  }

  __addFriendClick(param1: MouseEvent): void {
    IMController.Instance.addFriend(this._info.NickName);
  }

  __removeClick(param1: MouseEvent): void {
    var _loc3_: BaseAlerFrame = null;
    var _loc4_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("AlertDialog.Info"));
    if (!this.getTimerOvertop()) {
      _loc2_.data = LanguageMgr.GetTranslation("ddt.view.academyCommon.myAcademy.MyAcademyApprenticeItem.remove", this._info.NickName);
      _loc3_ = AlertManager.Instance.alert("academySimpleAlert", _loc2_, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    }
    else {
      _loc2_.data = LanguageMgr.GetTranslation("ddt.view.academyCommon.myAcademy.MyAcademyApprenticeItem.removeII", this._info.NickName);
      _loc4_ = AlertManager.Instance.alert("academySimpleAlert", _loc2_, LayerManager.ALPHA_BLOCKGOUND);
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alerFrameEvent"));
    }
  }

  __alerFrameEvent(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.submit();
    }
  }

  __frameEvent(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.Gold >= 10000) {
          this.submit();
          break;
        }
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
        break;
    }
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
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc3_.itemID = EquipType.GOLD_BOX;
      _loc3_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  submit(): void {
    SocketManager.Instance.out.sendAcademyFireMaster(this._info.ID);
  }

  __onMouseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerTipManager.show(this._info, this._itemBG.localToGlobal(new Point(0, 0)).y);
  }

  initComponent(): void {
    this._removeGold = 10000;
  }

  updateComponent(): void {
    this._nameTxt.text = this._info.NickName;
    if (this._info.playerState.StateID != PlayerState.OFFLINE) {
      this._stateTxt.text = LanguageMgr.GetTranslation("tank.view.im.IMFriendList.online");
    }
    else {
      this._stateTxt.text = this._info.getLastDate().toString() + LanguageMgr.GetTranslation("hours");
    }
    this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
    this._sexIcon.setSex(this._info.Sex);
    if (IMController.Instance.isFriend(this._info.NickName)) {
      this._addFriend.enable = false;
    }
    else {
      this._addFriend.enable = true;
    }
  }

  getTimerOvertop(): boolean {
    if (this._info.playerState.StateID != PlayerState.OFFLINE) {
      return false;
    }
    var _loc1_: Date = TimeManager.Instance.Now();
    var _loc2_: Date = this._info.lastDate;
    var _loc3_: number = (_loc1_.valueOf() - _loc2_.valueOf()) / 3600000;
    return _loc3_ > 72 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  __onMouseOut(param1: MouseEvent): void {
    if (!this._isSelect) {
      this._itemBG.setFrame(1);
    }
  }

  __onMouseOver(param1: MouseEvent): void {
    if (!this._isSelect) {
      this._itemBG.setFrame(2);
    }
  }

  set isSelect(param1: boolean) {
    this._isSelect = param1;
    if (this._isSelect) {
      this._itemBG.setFrame(3);
    }
    else {
      this._itemBG.setFrame(1);
    }
  }

  get isSelect(): boolean {
    return this._isSelect;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
    if (this._itemBG) {
      this._itemBG.removeEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    }
    if (this._removeBtn) {
      this._removeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__removeClick"));
    }
    if (this._addFriend) {
      this._addFriend.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriendClick"));
    }
    if (this._emailBtn) {
      this._emailBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__emailBtnClick"));
    }
    PlayerManager.Instance.removeEventListener(IMEvent.ADDNEW_FRIEND, $m(this, "__addFriend"));
    if (this._nameTxt) {
      ObjectUtils.disposeObject(this._nameTxt);
      this._nameTxt = null;
    }
    if (this._stateTxt) {
      ObjectUtils.disposeObject(this._stateTxt);
      this._stateTxt = null;
    }
    if (this._removeBtn) {
      ObjectUtils.disposeObject(this._removeBtn);
      this._removeBtn = null;
    }
    if (this._itemBG) {
      ObjectUtils.disposeObject(this._itemBG);
      this._itemBG = null;
    }
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._sexIcon) {
      ObjectUtils.disposeObject(this._sexIcon);
      this._sexIcon = null;
    }
    if (this._addFriend) {
      ObjectUtils.disposeObject(this._addFriend);
      this._addFriend = null;
    }
    if (this._emailBtn) {
      ObjectUtils.disposeObject(this._emailBtn);
      this._emailBtn = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MyAcademyMasterItem, "ddt.view.academyCommon.myAcademy.myAcademyItem.MyAcademyMasterItem", {
  implements: [Disposeable],
  fields(this: MyAcademyMasterItem) {
    this._nameTxt ??= null;
    this._stateTxt ??= null;
    this._removeBtn ??= null;
    this._itemBG ??= null;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._info ??= null;
    this._isSelect ??= false;
    this._addFriend ??= null;
    this._emailBtn ??= null;
    this._removeGold ??= 0;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:readwrite;a:isSelect:Boolean:readwrite",
});
