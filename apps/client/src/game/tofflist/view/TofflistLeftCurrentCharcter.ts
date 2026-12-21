// Gerado de `tofflist/view/TofflistLeftCurrentCharcter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TofflistModel } from "../TofflistModel";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { TofflistStairMenu } from "./TofflistStairMenu";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { TofflistEvent } from "../TofflistEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { VipController } from "../../vip/VipController";
import { TofflistTwoGradeMenu } from "./TofflistTwoGradeMenu";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ICharacter } from "../../ddt/view/character/ICharacter";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";
import type { ConsortiaApplyInfo } from "../../consortion/data/ConsortiaApplyInfo";

export class TofflistLeftCurrentCharcter extends Sprite {
  declare _AchievementImg: Bitmap;
  declare _EXPImg: Bitmap;
  declare _LnTAImg: Bitmap;
  declare _NO1Mc: MovieClip;
  declare _chairmanNameTxt: FilterFrameText;
  declare _chairmanNameTxt2: FilterFrameText;
  declare _consortiaName: FilterFrameText;
  declare _exploitImg: Bitmap;
  declare _fightingImg: Bitmap;
  declare _guildImg: Bitmap;
  declare _info: PlayerInfo;
  declare _levelIcon: LevelIcon;
  declare _lookEquip_btn: BaseButton;
  declare _effortBtn: BaseButton;
  declare _applyJoinBtn: BaseButton;
  declare _nameTxt: FilterFrameText;
  declare _player: ICharacter;
  declare _rankNumber: Sprite;
  declare _text1: FilterFrameText;
  declare _textBg: ScaleBitmapImage;
  declare _textBg2: ScaleBitmapImage;
  declare _wealthImg: Bitmap;
  declare _vipName: GradientText;
  declare _chairmanVipName: GradientText;
  declare _scoreImg: Bitmap;
  declare _charmvalueImg: Bitmap;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  dispose(): void {
    if (this._player) {
      this._player.dispose();
    }
    this._player = null;
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._AchievementImg = null;
    this._EXPImg = null;
    this._LnTAImg = null;
    this._NO1Mc = null;
    this._chairmanNameTxt2 = null;
    this._exploitImg = null;
    this._fightingImg = null;
    this._guildImg = null;
    this._levelIcon = null;
    this._lookEquip_btn = null;
    this._effortBtn = null;
    this._applyJoinBtn = null;
    this._nameTxt = null;
    this._rankNumber = null;
    this._text1 = null;
    this._textBg = null;
    this._textBg2 = null;
    this._wealthImg = null;
    this._vipName = null;
    this._chairmanVipName = null;
    this._charmvalueImg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  NO1Effect(): void {
    if (TofflistModel.currentIndex == 1) {
      this._NO1Mc.visible = true;
      this._NO1Mc.gotoAndPlay(1);
    }
    else {
      this._NO1Mc.visible = false;
      this._NO1Mc.gotoAndStop(1);
    }
  }

  __lookBtnClick(param1: Event): void {
    SoundManager.instance.play("008");
    if (TofflistModel.firstMenuType == TofflistStairMenu.PERSONAL && this._info) {
      PlayerInfoViewControl.viewByID(this._info.ID);
    }
  }

  __effortBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (TofflistModel.currentPlayerInfo.ID == PlayerManager.Instance.Self.ID) {
      EffortManager.Instance.isSelf = true;
      EffortManager.Instance.switchVisible();
    }
    else {
      EffortManager.Instance.lookUpEffort(TofflistModel.currentPlayerInfo.ID);
    }
  }

  __upCurrentPlayerHandler(param1: TofflistEvent): void {
    this._info = TofflistModel.currentPlayerInfo;
    this.upView();
  }

  addEvent(): void {
    TofflistModel.addEventListener(TofflistEvent.TOFFLIST_CURRENT_PLAYER, $m(this, "__upCurrentPlayerHandler"));
    this._lookEquip_btn.addEventListener(MouseEvent.CLICK, $m(this, "__lookBtnClick"));
    this._effortBtn.addEventListener(MouseEvent.CLICK, $m(this, "__effortBtn"));
    this._applyJoinBtn.addEventListener(MouseEvent.CLICK, $m(this, "onApplyJoinClubBtnClick"));
  }

  onApplyJoinClubBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (TofflistModel.currentConsortiaInfo) {
      if (PlayerManager.Instance.Self.Grade < 7) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.playerTip.notInvite"));
        return;
      }
      if (!TofflistModel.currentConsortiaInfo.OpenApply) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.applyJoinClickHandler"));
        return;
      }
      this._applyJoinBtn.enable = false;
      SocketManager.Instance.out.sendConsortiaTryIn(TofflistModel.currentConsortiaInfo.ConsortiaID);
    }
  }

  getRank(param1: number): void {
    param1 |= 0;
    var _loc2_: Bitmap = null;
    _loc2_ = null;
    var _loc6_: Point = null;
    if (!this._rankNumber) {
      this._rankNumber = new Sprite();
    }
    while (this._rankNumber.numChildren != 0) {
      this._rankNumber.removeChildAt(0);
    }
    var _loc3_: string = param1.toString();
    var _loc4_: number = _loc3_.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc2_ = this.getRankBitmap(int(_loc3_.substr(_loc5_, 1)));
      _loc2_.x = _loc5_ * 30;
      this._rankNumber.addChild(_loc2_);
      _loc5_++;
    }
    switch (param1) {
      case 1:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankSt");
        _loc2_.x = 25;
        _loc2_.y = 8;
        this._rankNumber.addChild(_loc2_);
        break;
      case 2:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNd");
        _loc2_.x = 34;
        _loc2_.y = 8;
        this._rankNumber.addChild(_loc2_);
        break;
      case 3:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankRd");
        _loc2_.x = 30;
        _loc2_.y = 8;
        this._rankNumber.addChild(_loc2_);
        break;
      default:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankTh");
        _loc2_.x = _loc4_ * 30;
        _loc2_.y = 8;
        this._rankNumber.addChild(_loc2_);
    }
    this.addChild(this._rankNumber);
    _loc6_ = ComponentFactory.Instance.creat("tofflist.rankPos");
    this._rankNumber.x = _loc6_.x;
    this._rankNumber.y = _loc6_.y;
  }

  getRankBitmap(param1: number): Bitmap {
    param1 |= 0;
    var _loc2_: Bitmap = null;
    switch (param1) {
      case 0:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum0");
        break;
      case 1:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum1");
        break;
      case 2:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum2");
        break;
      case 3:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum3");
        break;
      case 4:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum4");
        break;
      case 5:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum5");
        break;
      case 6:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum6");
        break;
      case 7:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum7");
        break;
      case 8:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum8");
        break;
      case 9:
        _loc2_ = ComponentFactory.Instance.creatBitmap("asset.Toffilist.PlayerRankNum9");
    }
    return _loc2_;
  }

  init(): void {
    this._textBg = ComponentFactory.Instance.creatComponentByStylename("toffilist.textBg");
    this.addChild(this._textBg);
    this._textBg2 = ComponentFactory.Instance.creatComponentByStylename("toffilist.textBg2");
    this.addChild(this._textBg2);
    this._fightingImg = ComponentFactory.Instance.creat("asset.Toffilist.fightingImgAsset1_1");
    this.addChild(this._fightingImg);
    this._exploitImg = ComponentFactory.Instance.creat("asset.Toffilist.exploitImgAsset1_1");
    this.addChild(this._exploitImg);
    this._EXPImg = ComponentFactory.Instance.creat("asset.Toffilist.EXPImgAsset1_1");
    this.addChild(this._EXPImg);
    this._wealthImg = ComponentFactory.Instance.creat("asset.Toffilist.wealthImgAsset1_1");
    this.addChild(this._wealthImg);
    this._LnTAImg = ComponentFactory.Instance.creat("asset.Toffilist.LnTAImgAsset1_1");
    this.addChild(this._LnTAImg);
    this._AchievementImg = ComponentFactory.Instance.creat("asset.Toffilist.AchievementImgAsset1_1");
    this.addChild(this._AchievementImg);
    this._charmvalueImg = ComponentFactory.Instance.creat("asset.Toffilist.charmvalueImgAsset1_1");
    this.addChild(this._charmvalueImg);
    this._guildImg = ComponentFactory.Instance.creat("asset.Toffilist.guildImgAsset");
    this.addChild(this._guildImg);
    this._scoreImg = ComponentFactory.Instance.creatBitmap("asset.Toffilist.scoreAsset1");
    this.addChild(this._scoreImg);
    this._text1 = ComponentFactory.Instance.creatComponentByStylename("toffilist.text1");
    this.addChild(this._text1);
    this._consortiaName = ComponentFactory.Instance.creatComponentByStylename("toffilist.consortiaName");
    this.addChild(this._consortiaName);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("toffilist.nameTxt");
    this._chairmanNameTxt = ComponentFactory.Instance.creatComponentByStylename("toffilist.chairmanNameTxt");
    this.addChild(this._chairmanNameTxt);
    this._chairmanNameTxt2 = ComponentFactory.Instance.creatComponentByStylename("toffilist.chairmanNameTxt2");
    this._lookEquip_btn = ComponentFactory.Instance.creatComponentByStylename("toffilist.lookEquip_btn");
    this.addChild(this._lookEquip_btn);
    this._effortBtn = ComponentFactory.Instance.creatComponentByStylename("toffilist.lookEffort_btn");
    this.addChild(this._effortBtn);
    this._applyJoinBtn = ComponentFactory.Instance.creatComponentByStylename("toffilist.applyJoinClub_btn");
    this.addChild(this._applyJoinBtn);
    this._applyJoinBtn.visible = false;
    this._NO1Mc = ComponentFactory.Instance.creat("asset.NO1McAsset");
    this._NO1Mc.gotoAndStop(1);
    this._NO1Mc.visible = false;
    this._NO1Mc.y = -39;
    this.addChild(this._NO1Mc);
  }

  refreshCharater(): void {
    if (this._player) {
      this._player.dispose();
      this._player = null;
    }
    if (this._info) {
      this._player = CharactoryFactory.createCharacter(this._info, "room");
      this._player.show(false, -1);
      this._player.showGun = false;
      this._player.setShowLight(true);
      PositionUtils.setPos(this._player, "tofflist.playerPos");
      this.addChild($as(this._player, DisplayObject));
    }
  }

  removeEvent(): void {
    TofflistModel.removeEventListener(TofflistEvent.TOFFLIST_CURRENT_PLAYER, $m(this, "__upCurrentPlayerHandler"));
    this._lookEquip_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__lookBtnClick"));
    this._applyJoinBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onApplyJoinClubBtnClick"));
  }

  upLevelIcon(): void {
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._info) {
      this._levelIcon = new LevelIcon();
      this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
      this.addChild(this._levelIcon);
    }
  }

  upStyle(): void {
    this._text1.text = "";
    this._consortiaName.text = "";
    this._nameTxt.text = "";
    this._chairmanNameTxt.text = "";
    this._chairmanNameTxt2.text = "";
    DisplayUtils.removeDisplay(this._vipName);
    DisplayUtils.removeDisplay(this._chairmanVipName);
    if (!this._info) {
      if (this._rankNumber) {
        ObjectUtils.disposeObject(this._rankNumber);
        this._rankNumber = null;
      }
      if (this._levelIcon) {
        ObjectUtils.disposeObject(this._levelIcon);
        this._levelIcon = null;
      }
      return;
    }
    if (TofflistModel.firstMenuType == TofflistStairMenu.PERSONAL || TofflistModel.firstMenuType == TofflistStairMenu.CROSS_SERVER_PERSONAL) {
      this.upLevelIcon();
      this._nameTxt.text = this._info.NickName;
      this._nameTxt.x = (500 - this._nameTxt.textWidth) / 2;
      if (this._info.IsVIP) {
        if (this._vipName) {
          ObjectUtils.disposeObject(this._vipName);
        }
        this._vipName = VipController.instance.getVipNameTxt(390 - this._nameTxt.x, this._info.typeVIP);
        this._vipName.textSize = 18;
        this._vipName.x = this._nameTxt.x;
        this._vipName.y = this._nameTxt.y;
        this._vipName.text = this._nameTxt.text;
        this.addChild(this._vipName);
        DisplayUtils.removeDisplay(this._nameTxt);
        this.addChild(this._applyJoinBtn);
      }
      else {
        this.addChild(this._nameTxt);
        DisplayUtils.removeDisplay(this._vipName);
      }
      this._levelIcon.x = this._nameTxt.x - (this._levelIcon.width + 5);
      this._levelIcon.y = this._nameTxt.y - 5;
    }
    else {
      if (this._levelIcon) {
        this._levelIcon.visible = false;
      }
      this._chairmanNameTxt.text = LanguageMgr.GetTranslation("tank.tofflist.view.TofflistLeftCurrentCharcter.cdr");
      this._chairmanNameTxt2.text = this._info.NickName;
      this._chairmanNameTxt2.x = (500 - this._chairmanNameTxt2.textWidth) / 2;
      this._chairmanNameTxt.x = this._chairmanNameTxt2.x - (this._chairmanNameTxt.textWidth + 5);
      if (this._info.IsVIP) {
        if (this._chairmanVipName) {
          ObjectUtils.disposeObject(this._chairmanVipName);
        }
        this._chairmanVipName = VipController.instance.getVipNameTxt(165, this._info.typeVIP);
        this._chairmanVipName.textSize = 18;
        this._chairmanVipName.x = this._chairmanNameTxt2.x;
        this._chairmanVipName.y = this._chairmanNameTxt2.y;
        this._chairmanVipName.text = this._chairmanNameTxt2.text;
        this.addChild(this._chairmanVipName);
        DisplayUtils.removeDisplay(this._chairmanNameTxt2);
        this.addChild(this._applyJoinBtn);
      }
      else {
        this.addChild(this._chairmanNameTxt2);
        DisplayUtils.removeDisplay(this._chairmanVipName);
      }
    }
    this._text1.text = String(TofflistModel.currentText);
    this._consortiaName.text = String(TofflistModel.currentPlayerInfo.ConsortiaName);
    this.getRank(TofflistModel.currentIndex);
  }

  upView(): void {
    this._fightingImg.visible = false;
    this._AchievementImg.visible = false;
    this._LnTAImg.visible = false;
    this._wealthImg.visible = false;
    this._EXPImg.visible = false;
    this._exploitImg.visible = false;
    this._charmvalueImg.visible = false;
    this._scoreImg.visible = false;
    this.refreshCharater();
    this.upStyle();
    this.NO1Effect();
    if (this._info && TofflistModel.firstMenuType == TofflistStairMenu.PERSONAL) {
      this._lookEquip_btn.enable = true;
      this._effortBtn.enable = true;
      this._effortBtn.visible = true;
    }
    else {
      this._lookEquip_btn.enable = false;
      this._effortBtn.enable = false;
      this._effortBtn.visible = false;
    }
    this.refreshApplyJoinClubBtn();
    switch (TofflistModel.firstMenuType) {
      case TofflistStairMenu.PERSONAL:
      case TofflistStairMenu.CROSS_SERVER_PERSONAL:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._fightingImg.visible = true;
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._EXPImg.visible = true;
            break;
          case TofflistTwoGradeMenu.GESTE:
            this._exploitImg.visible = true;
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this._AchievementImg.visible = true;
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._charmvalueImg.visible = true;
            break;
          case TofflistTwoGradeMenu.MATCHES:
            this._scoreImg.visible = true;
        }
        break;
      case TofflistStairMenu.CONSORTIA:
      case TofflistStairMenu.CROSS_SERVER_CONSORTIA:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._fightingImg.visible = true;
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._wealthImg.visible = true;
            break;
          case TofflistTwoGradeMenu.ASSETS:
            this._LnTAImg.visible = true;
            break;
          case TofflistTwoGradeMenu.GESTE:
            this._exploitImg.visible = true;
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._charmvalueImg.visible = true;
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this._AchievementImg.visible = true;
        }
    }
  }

  refreshApplyJoinClubBtn(): void {
    var _loc1_: number = 0;
    if (TofflistModel.currentConsortiaInfo) {
      _loc1_ = TofflistModel.currentConsortiaInfo.ConsortiaID;
    }
    if (this._info && TofflistModel.firstMenuType == TofflistStairMenu.CONSORTIA && PlayerManager.Instance.Self.ConsortiaID == 0) {
      this._applyJoinBtn.visible = true;
    }
    else {
      this._applyJoinBtn.visible = false;
    }
    if (_loc1_ == 0 || !this.hasApplyJoinClub(_loc1_)) {
      this._applyJoinBtn.enable = true;
    }
    else {
      this._applyJoinBtn.enable = false;
    }
  }

  hasApplyJoinClub(param1: number = 0): boolean {
    param1 |= 0;
    var _loc3_: ConsortiaApplyInfo = null;
    var _loc4_: number = 0;
    var _loc2_: ConsortiaApplyInfo[] = TofflistModel.Instance.myConsortiaAuditingApplyData;
    if (_loc2_) {
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        _loc3_ = _loc2_[_loc4_];
        if (_loc3_.ConsortiaID == param1) {
          return true;
        }
        _loc4_++;
      }
    }
    return false;
  }

}
$class(TofflistLeftCurrentCharcter, "tofflist.view.TofflistLeftCurrentCharcter", {
  implements: [Disposeable],
  fields(this: TofflistLeftCurrentCharcter) {
    this._AchievementImg ??= null;
    this._EXPImg ??= null;
    this._LnTAImg ??= null;
    this._NO1Mc ??= null;
    this._chairmanNameTxt ??= null;
    this._chairmanNameTxt2 ??= null;
    this._consortiaName ??= null;
    this._exploitImg ??= null;
    this._fightingImg ??= null;
    this._guildImg ??= null;
    this._info ??= null;
    this._levelIcon ??= null;
    this._lookEquip_btn ??= null;
    this._effortBtn ??= null;
    this._applyJoinBtn ??= null;
    this._nameTxt ??= null;
    this._player ??= null;
    this._rankNumber ??= null;
    this._text1 ??= null;
    this._textBg ??= null;
    this._textBg2 ??= null;
    this._wealthImg ??= null;
    this._vipName ??= null;
    this._chairmanVipName ??= null;
    this._scoreImg ??= null;
    this._charmvalueImg ??= null;
  },
});
