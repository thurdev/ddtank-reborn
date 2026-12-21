// Gerado de `academy/view/AcademyPlayerPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { Point } from "@ddt/flash/geom/Point";
import { AcademyEvent } from "../AcademyEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ChurchManager } from "../../ddt/manager/ChurchManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { IMController } from "../../im/IMController";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { AcademyFrameManager } from "../../ddt/manager/AcademyFrameManager";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { Event } from "@ddt/flash/events/Event";
import { PlayerState } from "../../ddt/data/player/PlayerState";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import type { AcademyPlayerInfo } from "../../ddt/data/player/AcademyPlayerInfo";
import type { AcademyController } from "../AcademyController";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";

export class AcademyPlayerPanel extends Sprite {
  declare _academyTitle: Bitmap;
  declare _leftBg: Scale9CornerImage;
  declare _textLableBg: ScaleFrameImage;
  declare _bg: Bitmap;
  declare _online: Bitmap;
  declare _courtshipBtn: SimpleBitmapButton;
  declare _talkBtn: SimpleBitmapButton;
  declare _equipBtn: SimpleBitmapButton;
  declare _addBtn: SimpleBitmapButton;
  declare _requestMasterBtn: SimpleBitmapButton;
  declare _requestApprenticeBtn: SimpleBitmapButton;
  declare _playerNameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _guildNameTxt: FilterFrameText;
  declare _graduatesCountTxt: FilterFrameText;
  declare _honourOfMasterTxt: FilterFrameText;
  declare _fightPowerTxt: FilterFrameText;
  declare _winProbabilityTxt: FilterFrameText;
  declare _introductionTxt: TextArea;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _info: AcademyPlayerInfo;
  declare _controller: AcademyController;
  declare _player: RoomCharacter;
  declare _characteContainer: Sprite;
  declare _lightMaster: IEffect;
  declare _lightApprentice: IEffect;

  constructor(param1: AcademyController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    this._academyTitle = ComponentFactory.Instance.creatBitmap("asset.academy.academyTitleAsset");
    this.addChild(this._academyTitle);
    this._leftBg = ComponentFactory.Instance.creatComponentByStylename("asset.AcademyPlayerPanel.leftBg");
    this.addChild(this._leftBg);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.academy.leftViewBgIIAsset");
    this.addChild(this._bg);
    this._textLableBg = ComponentFactory.Instance.creat("academy.AcademyPlayerPanel.textLableBg");
    this._textLableBg.setFrame(1);
    this.addChild(this._textLableBg);
    this._talkBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.talkBtn");
    this.addChild(this._talkBtn);
    this._equipBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.equipBtn");
    this.addChild(this._equipBtn);
    this._addBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.addBtn");
    this.addChild(this._addBtn);
    this._requestMasterBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.requestMasterBtn");
    this.addChild(this._requestMasterBtn);
    this._requestApprenticeBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.requestApprenticeBtn");
    this.addChild(this._requestApprenticeBtn);
    this._playerNameTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.PlayerNameII");
    this._guildNameTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.guildName");
    this.addChild(this._guildNameTxt);
    this._graduatesCountTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.repute");
    this.addChild(this._graduatesCountTxt);
    this._winProbabilityTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.winProbabilityTxt");
    this.addChild(this._winProbabilityTxt);
    this._fightPowerTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.fightPowerTxt");
    this.addChild(this._fightPowerTxt);
    this._honourOfMasterTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.honourOfMasterTxt");
    this.addChild(this._honourOfMasterTxt);
    this._courtshipBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.courtshipBtn");
    if (PathManager.solveChurchEnable()) {
      this.addChild(this._courtshipBtn);
    }
    else {
      this._equipBtn.y = this._courtshipBtn.y;
      this._addBtn.x = this._equipBtn.x;
    }
    this._online = ComponentFactory.Instance.creatBitmap("asset.academy.online");
    this._introductionTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyPlayerPanel.IntroductionText");
    this.addChild(this._introductionTxt);
    this._characteContainer = new Sprite();
    this.addChild(this._characteContainer);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("academy.AcademyPlayerPanel.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_BIG);
    this.addChild(this._levelIcon);
    this._lightMaster = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._requestMasterBtn, "asset.academy.requestMasterBtnMovieImage", "asset.academy.requestLight", new Point(0, 0), new Point(-32, -32));
    this._lightMaster.play();
    this._lightApprentice = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._requestApprenticeBtn, "asset.academy.requestApprenticeBtnMovieImage", "asset.academy.requestLight", new Point(0, 0), new Point(-32, -32));
    this._lightApprentice.play();
    this.update();
  }

  initEvent(): void {
    this._controller.addEventListener(AcademyEvent.ACADEMY_PLAYER_CHANGE, $m(this, "__playerChange"));
    this._courtshipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._talkBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._equipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._addBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._requestMasterBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._requestApprenticeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
  }

  removeEvent(): void {
    this._controller.removeEventListener(AcademyEvent.ACADEMY_PLAYER_CHANGE, $m(this, "__playerChange"));
    this._courtshipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._talkBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._equipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._addBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._requestMasterBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    this._requestApprenticeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
  }

  __onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._courtshipBtn:
        ChurchManager.instance.sendValidateMarry(this._info.info);
        break;
      case this._talkBtn:
        ChatManager.Instance.privateChatTo(this._info.info.NickName);
        break;
      case this._equipBtn:
        PlayerInfoViewControl.viewByID(this._info.info.ID, PlayerManager.Instance.Self.ZoneID);
        break;
      case this._addBtn:
        IMController.Instance.addFriend(this._info.info.NickName);
        break;
      case this._requestMasterBtn:
        if (AcademyManager.Instance.compareState(this._info.info, PlayerManager.Instance.Self)) {
          AcademyFrameManager.Instance.showAcademyRequestMasterFrame(this._info.info);
        }
        break;
      case this._requestApprenticeBtn:
        if (PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.APPRENTICE_STATE && AcademyManager.Instance.compareState(this._info.info, PlayerManager.Instance.Self)) {
          AcademyFrameManager.Instance.showAcademyRequestApprenticeFrame(this._info.info);
        }
    }
  }

  __playerChange(param1: AcademyEvent): void {
    this._info = this._controller.model.info;
    this.update();
  }

  createCharacter(): void {
    if (this._player) {
      this._player.dispose();
      this._player = null;
    }
    this._player = $as(CharactoryFactory.createCharacter(this._info.info, "room"), RoomCharacter);
    this._player.addEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    this._player.show(true, -1);
  }

  update(): void {
    var _loc1_: PlayerInfo = null;
    var _loc2_: number = NaN;
    if (this._controller.model.state) {
      this._requestApprenticeBtn.visible = true;
      this._requestMasterBtn.visible = false;
      this._lightMaster.stop();
      this._lightApprentice.play();
    }
    else {
      this._requestApprenticeBtn.visible = false;
      this._requestMasterBtn.visible = true;
      this._lightApprentice.stop();
      this._lightMaster.play();
    }
    if (this._info) {
      this._courtshipBtn.enable = this._talkBtn.enable = this._equipBtn.enable = this._addBtn.enable = this._requestMasterBtn.enable = this._requestApprenticeBtn.enable = this._characteContainer.visible = true;
      if (this._levelIcon) {
        this._levelIcon.visible = true;
      }
      if (this._vipIcon) {
        this._vipIcon.visible = true;
      }
      if (this._marriedIcon) {
        this._marriedIcon.visible = true;
      }
      this._courtshipBtn.enable = this.getCourtshipBtnEnable();
      _loc1_ = this._info.info;
      this._playerNameTxt.text = _loc1_.NickName;
      this._guildNameTxt.text = !!Boolean(_loc1_.ConsortiaName) ? _loc1_.ConsortiaName : "";
      this._graduatesCountTxt.text = String(_loc1_.graduatesCount);
      _loc2_ = _loc1_.TotalCount > 0 ? Number(Number(_loc1_.WinCount / _loc1_.TotalCount * 100)) : Number(Number(0));
      this._winProbabilityTxt.text = String(_loc2_.toFixed(2)) + "%";
      this._fightPowerTxt.text = String(_loc1_.FightPower);
      this._honourOfMasterTxt.text = _loc1_.honourOfMaster;
      this._introductionTxt.text = this._info.Introduction;
      this._online.visible = _loc1_.playerState.StateID == PlayerState.ONLINE ? Boolean(Boolean(true)) : Boolean(Boolean(false));
      this._equipBtn.enable = this._info.IsPublishEquip;
      if (_loc1_.playerState.StateID == PlayerState.ONLINE) {
        this._talkBtn.enable = true;
      }
      else {
        this._talkBtn.enable = false;
      }
      if (_loc1_.IsVIP) {
        ObjectUtils.disposeObject(this._vipName);
        this._vipName = VipController.instance.getVipNameTxt(157, _loc1_.typeVIP);
        this._vipName.textSize = 16;
        this._vipName.x = this._playerNameTxt.x;
        this._vipName.y = this._playerNameTxt.y;
        this._vipName.text = this._playerNameTxt.text;
        this.addChild(this._vipName);
        DisplayUtils.removeDisplay(this._playerNameTxt);
      }
      else {
        this.addChild(this._playerNameTxt);
        DisplayUtils.removeDisplay(this._vipName);
      }
      this.createCharacter();
      this.updateIcon();
      this.updateTextPos();
      return;
    }
    this._lightMaster.stop();
    this._lightApprentice.stop();
    this._courtshipBtn.enable = this._talkBtn.enable = this._equipBtn.enable = this._addBtn.enable = this._requestMasterBtn.enable = this._requestApprenticeBtn.enable = this._online.visible = this._characteContainer.visible = false;
    this._playerNameTxt.text = "";
    this._guildNameTxt.text = "";
    this._graduatesCountTxt.text = "";
    this._winProbabilityTxt.text = "";
    this._fightPowerTxt.text = "";
    this._honourOfMasterTxt.text = "";
    this._introductionTxt.text = "";
    if (this._vipName) {
      this._vipName.visible = false;
    }
    if (this._levelIcon) {
      this._levelIcon.visible = false;
    }
    if (this._vipIcon) {
      this._vipIcon.visible = false;
    }
    if (this._marriedIcon) {
      this._marriedIcon.visible = false;
    }
  }

  updateTextPos(): void {
    if (PlayerManager.Instance.Self.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
      this._textLableBg.setFrame(2);
      this._fightPowerTxt.visible = true;
      this._winProbabilityTxt.visible = true;
      this._guildNameTxt.visible = true;
      this._graduatesCountTxt.visible = false;
      this._honourOfMasterTxt.visible = false;
      PositionUtils.setPos(this._fightPowerTxt, "academy.view.AcademyView.text1pos");
      PositionUtils.setPos(this._winProbabilityTxt, "academy.view.AcademyView.text2pos");
      PositionUtils.setPos(this._guildNameTxt, "academy.view.AcademyView.text3pos");
    }
    else {
      this._textLableBg.setFrame(1);
      this._fightPowerTxt.visible = true;
      this._winProbabilityTxt.visible = true;
      this._guildNameTxt.visible = true;
      this._graduatesCountTxt.visible = true;
      this._honourOfMasterTxt.visible = true;
      PositionUtils.setPos(this._fightPowerTxt, "academy.view.AcademyView.text4pos");
      PositionUtils.setPos(this._winProbabilityTxt, "academy.view.AcademyView.text5pos");
      PositionUtils.setPos(this._guildNameTxt, "academy.view.AcademyView.text6pos");
    }
  }

  getCourtshipBtnEnable(): boolean {
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
    if (this._info && this._info.info && (_loc1_.SpouseID <= 0 && this._info.info.SpouseID <= 0 && this._info.info.Sex != _loc1_.Sex) && this._info.info.playerState.StateID == PlayerState.ONLINE) {
      return true;
    }
    return false;
  }

  updateIcon(): void {
    var _loc1_: PlayerInfo = this._info.info;
    this._levelIcon.setInfo(_loc1_.Grade, _loc1_.Repute, _loc1_.WinCount, _loc1_.TotalCount, _loc1_.FightPower, _loc1_.Offer, true, false);
    this._levelIcon.visible = true;
    if (this._vipIcon == null && _loc1_.IsVIP) {
      this._vipIcon = ComponentFactory.Instance.creatCustomObject("academy.playerPanel.VipIcon");
      this.addChild(this._vipIcon);
      this._vipIcon.setInfo(_loc1_);
    }
    else if (this._vipIcon && !_loc1_.IsVIP) {
      this._vipIcon.dispose();
      this._vipIcon = null;
    }
    if (_loc1_.SpouseID > 0) {
      if (this._marriedIcon == null) {
        this._marriedIcon = ComponentFactory.Instance.creatCustomObject("academy.playerPanel.MarriedIcon");
      }
      this._marriedIcon.tipData = { "nickName": _loc1_.SpouseName, "gender": _loc1_.Sex };
      this.addChild(this._marriedIcon);
    }
    else if (this._marriedIcon) {
      this._marriedIcon.dispose();
      this._marriedIcon = null;
    }
    if (this._vipIcon) {
      if (this._marriedIcon) {
        this._marriedIcon.y = this._vipIcon.y + this._vipIcon.height + 3;
      }
    }
    else if (this._marriedIcon) {
      this._marriedIcon.y = this._levelIcon.y + 38;
    }
  }

  __characterComplete(param1: Event): void {
    this._player.removeEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    PositionUtils.setPos(this._player, "academy.view.AcademyPlayerPanel.playerPos");
    this._characteContainer.addChild($as(this._player, DisplayObject));
  }

  dispose(): void {
    this.removeEvent();
    if (this._lightMaster) {
      EffectManager.Instance.removeEffect(this._lightMaster);
      this._lightMaster = null;
    }
    if (this._lightApprentice) {
      EffectManager.Instance.removeEffect(this._lightApprentice);
      this._lightApprentice = null;
    }
    if (this._player) {
      this._player.dispose();
      this._player = null;
    }
    if (this._leftBg) {
      ObjectUtils.disposeObject(this._leftBg);
      this._leftBg = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._online) {
      ObjectUtils.disposeObject(this._online);
      this._online = null;
    }
    if (this._academyTitle && this._academyTitle.bitmapData) {
      this._academyTitle.bitmapData.dispose();
      this._academyTitle = null;
    }
    if (this._textLableBg) {
      ObjectUtils.disposeObject(this._textLableBg);
      this._textLableBg = null;
    }
    if (this._courtshipBtn) {
      ObjectUtils.disposeObject(this._courtshipBtn);
      this._courtshipBtn = null;
    }
    if (this._talkBtn) {
      ObjectUtils.disposeObject(this._talkBtn);
      this._talkBtn = null;
    }
    if (this._equipBtn) {
      ObjectUtils.disposeObject(this._equipBtn);
      this._equipBtn = null;
    }
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
      this._addBtn = null;
    }
    if (this._requestMasterBtn) {
      ObjectUtils.disposeObject(this._requestMasterBtn);
      this._requestMasterBtn = null;
    }
    if (this._requestApprenticeBtn) {
      ObjectUtils.disposeObject(this._requestApprenticeBtn);
      this._requestApprenticeBtn = null;
    }
    if (this._playerNameTxt) {
      ObjectUtils.disposeObject(this._playerNameTxt);
      this._playerNameTxt = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = null;
    }
    if (this._guildNameTxt) {
      ObjectUtils.disposeObject(this._guildNameTxt);
      this._guildNameTxt = null;
    }
    if (this._graduatesCountTxt) {
      ObjectUtils.disposeObject(this._graduatesCountTxt);
      this._graduatesCountTxt = null;
    }
    if (this._honourOfMasterTxt) {
      ObjectUtils.disposeObject(this._honourOfMasterTxt);
      this._honourOfMasterTxt = null;
    }
    if (this._fightPowerTxt) {
      ObjectUtils.disposeObject(this._fightPowerTxt);
      this._fightPowerTxt = null;
    }
    if (this._winProbabilityTxt) {
      ObjectUtils.disposeObject(this._winProbabilityTxt);
      this._winProbabilityTxt = null;
    }
    if (this._introductionTxt) {
      ObjectUtils.disposeObject(this._introductionTxt);
      this._introductionTxt = null;
    }
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._vipIcon) {
      this._vipIcon.dispose();
      this._vipIcon = null;
    }
    if (this._marriedIcon) {
      this._marriedIcon.dispose();
      this._marriedIcon = null;
    }
    if (this._player) {
      this._player.dispose();
      this._player = null;
    }
    if (this._characteContainer && this._characteContainer.parent) {
      this._characteContainer.parent.removeChild(this._characteContainer);
      this._characteContainer = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AcademyPlayerPanel, "academy.view.AcademyPlayerPanel", {
  implements: [Disposeable],
  fields(this: AcademyPlayerPanel) {
    this._academyTitle ??= null;
    this._leftBg ??= null;
    this._textLableBg ??= null;
    this._bg ??= null;
    this._online ??= null;
    this._courtshipBtn ??= null;
    this._talkBtn ??= null;
    this._equipBtn ??= null;
    this._addBtn ??= null;
    this._requestMasterBtn ??= null;
    this._requestApprenticeBtn ??= null;
    this._playerNameTxt ??= null;
    this._vipName ??= null;
    this._guildNameTxt ??= null;
    this._graduatesCountTxt ??= null;
    this._honourOfMasterTxt ??= null;
    this._fightPowerTxt ??= null;
    this._winProbabilityTxt ??= null;
    this._introductionTxt ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._info ??= null;
    this._controller ??= null;
    this._player ??= null;
    this._characteContainer ??= null;
    this._lightMaster ??= null;
    this._lightApprentice ??= null;
  },
});
