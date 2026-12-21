// Gerado de `civil/view/CivilLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CivilEvent } from "../CivilEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { IMController } from "../../im/IMController";
import { ChurchManager } from "../../ddt/manager/ChurchManager";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { VipController } from "../../vip/VipController";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerState } from "../../ddt/data/player/PlayerState";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ICharacter } from "../../ddt/view/character/ICharacter";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { CivilPlayerInfo } from "../../ddt/data/player/CivilPlayerInfo";
import type { CivilController } from "../CivilController";
import type { CivilModel } from "../CivilModel";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class CivilLeftView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _bgII: Bitmap;
  declare _playerName: Bitmap;
  declare _guildName: Bitmap;
  declare _player: ICharacter;
  declare _sexBg: ScaleFrameImage;
  declare _courtshipBtn: SimpleBitmapButton;
  declare _talkBtn: SimpleBitmapButton;
  declare _equipBtn: SimpleBitmapButton;
  declare _addBtn: SimpleBitmapButton;
  declare _playerNameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _guildNameTxt: FilterFrameText;
  declare _reputeTxt: FilterFrameText;
  declare _offerTxt: FilterFrameText;
  declare _marriedTxt: FilterFrameText;
  declare _introductionTxt: TextArea;
  declare _selfInfo: SelfInfo;
  declare _info: CivilPlayerInfo;
  declare _controller: CivilController;
  declare _levelIcon: LevelIcon;
  declare _model: CivilModel;

  constructor(param1: CivilController, param2: CivilModel) {
    var $pre__controller: CivilController = null;
    $pre__controller = param1;
    var $pre__model: CivilModel = null;
    $pre__model = param2;
    super(...$pre(new.target, { "_controller": $pre__controller, "_model": $pre__model }, []) as []);
    $init(this);
    this.init();
    this.initContent();
    this.initEvent();
  }

  dispose(): void {
    this.removeEvent();
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
      this._addBtn = null;
    }
    if (this._courtshipBtn) {
      this._courtshipBtn.dispose();
    }
    this._courtshipBtn = null;
    if (this._equipBtn) {
      this._equipBtn.dispose();
    }
    this._equipBtn = null;
    if (this._player) {
      this._player.dispose();
    }
    this._player = null;
    if (this._levelIcon) {
      this._levelIcon.dispose();
    }
    this._levelIcon = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._bgII) {
      ObjectUtils.disposeObject(this._bgII);
      this._bgII = null;
    }
    if (this._sexBg) {
      ObjectUtils.disposeObject(this._sexBg);
      this._sexBg = null;
    }
    if (this._playerName) {
      ObjectUtils.disposeObject(this._playerName);
      this._playerName = null;
    }
    if (this._guildName) {
      ObjectUtils.disposeObject(this._guildName);
      this._guildName = null;
    }
    if (this._introductionTxt) {
      ObjectUtils.disposeObject(this._introductionTxt);
      this._introductionTxt = null;
    }
    if (this._talkBtn) {
      ObjectUtils.disposeObject(this._talkBtn);
      this._talkBtn = null;
    }
    if (this._playerNameTxt) {
      ObjectUtils.disposeObject(this._playerNameTxt);
      this._playerNameTxt = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._guildNameTxt) {
      ObjectUtils.disposeObject(this._guildNameTxt);
      this._guildNameTxt = null;
    }
    if (this._reputeTxt) {
      ObjectUtils.disposeObject(this._reputeTxt);
      this._reputeTxt = null;
    }
    if (this._offerTxt) {
      ObjectUtils.disposeObject(this._offerTxt);
      this._offerTxt = null;
    }
    if (this._marriedTxt) {
      ObjectUtils.disposeObject(this._marriedTxt);
      this._marriedTxt = null;
    }
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.civil.LeftViewBg");
    this.addChild(this._bg);
    this._bgII = ComponentFactory.Instance.creatBitmap("asset.civil.leftViewBgIIAsset");
    this.addChild(this._bgII);
    this._sexBg = ComponentFactory.Instance.creat("civil.sexBg");
    this.addChild(this._sexBg);
    this._sexBg.visible = false;
    this._playerName = ComponentFactory.Instance.creatBitmap("asset.civil.nameTitle");
    this.addChild(this._playerName);
    this._guildName = ComponentFactory.Instance.creatBitmap("asset.civil.guildTitle");
    this.addChild(this._guildName);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("civil.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._introductionTxt = ComponentFactory.Instance.creatComponentByStylename("civil.IntroductionText");
    this.addChild(this._introductionTxt);
  }

  initContent(): void {
    this._courtshipBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.courtshipBtn");
    this._talkBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.talkBtn");
    this._equipBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.equipBtn");
    this._addBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.addBtn");
    this._playerNameTxt = ComponentFactory.Instance.creatComponentByStylename("civil.PlayerName");
    this._guildNameTxt = ComponentFactory.Instance.creatComponentByStylename("civil.guildName");
    this._reputeTxt = ComponentFactory.Instance.creatComponentByStylename("civil.repute");
    this._offerTxt = ComponentFactory.Instance.creatComponentByStylename("civil.offer");
    this._marriedTxt = ComponentFactory.Instance.creatComponentByStylename("civil.married");
    this.addChild(this._courtshipBtn);
    this.addChild(this._talkBtn);
    this.addChild(this._equipBtn);
    this.addChild(this._addBtn);
    this.addChild(this._playerNameTxt);
    this.addChild(this._guildNameTxt);
    this.addChild(this._reputeTxt);
    this.addChild(this._offerTxt);
    this.addChild(this._marriedTxt);
  }

  initEvent(): void {
    this._courtshipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._talkBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._equipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._addBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._model.addEventListener(CivilEvent.SELECTED_CHANGE, $m(this, "__updateView"));
  }

  removeEvent(): void {
    this._courtshipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._talkBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._equipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._addBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onButtonClick"));
    this._model.removeEventListener(CivilEvent.SELECTED_CHANGE, $m(this, "__updateView"));
  }

  __onButtonClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: CivilPlayerInfo = this._controller.currentcivilInfo;
    if (_loc2_ && _loc2_.info) {
      switch (param1.currentTarget) {
        case this._talkBtn:
          ChatManager.Instance.privateChatTo(_loc2_.info.NickName, _loc2_.info.ID);
          break;
        case this._equipBtn:
          if (_loc2_.IsPublishEquip) {
            PlayerInfoViewControl.viewByID(_loc2_.info.ID, PlayerManager.Instance.Self.ZoneID);
          }
          else if (_loc2_.MarryInfoID == PlayerManager.Instance.Self.MarryInfoID && PlayerManager.Instance.Self.IsPublishEquit) {
            PlayerInfoViewControl.viewByID(_loc2_.info.ID, PlayerManager.Instance.Self.ZoneID);
          }
          break;
        case this._addBtn:
          IMController.Instance.addFriend(_loc2_.info.NickName);
          break;
        case this._courtshipBtn:
          ChurchManager.instance.sendValidateMarry(_loc2_.info);
      }
    }
  }

  __updateView(param1: CivilEvent): void {
    if (this._model.currentcivilItemInfo) {
      if (!this._sexBg.visible) {
        this._sexBg.visible = true;
      }
      this._sexBg.setFrame(!!this._model.sex ? int(int(1)) : int(int(2)));
      this.updatePlayerView();
    }
    else {
      this._levelIcon.visible = false;
      this._equipBtn.enable = false;
      this._talkBtn.enable = false;
      this._courtshipBtn.enable = false;
      this._addBtn.enable = false;
      this._sexBg.visible = false;
      this._playerNameTxt.text = "";
      if (this._vipName) {
        this._vipName.text = "";
        DisplayUtils.removeDisplay(this._vipName);
      }
      this._guildNameTxt.text = "";
      this._reputeTxt.text = "";
      this._offerTxt.text = "";
      this._marriedTxt.text = "";
      this._introductionTxt.text = "";
    }
    this.refreshCharater();
  }

  updatePlayerView(): void {
    var _loc1_: CivilPlayerInfo = this._model.currentcivilItemInfo;
    var _loc2_: PlayerInfo = _loc1_.info;
    this._playerNameTxt.text = _loc2_.NickName;
    if (_loc2_.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(192, _loc2_.typeVIP);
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
    this._guildNameTxt.text = !!Boolean(_loc2_.ConsortiaName) ? "<" + _loc2_.ConsortiaName + ">" : "";
    this._reputeTxt.text = String(_loc2_.Repute);
    this._offerTxt.text = String(_loc2_.Offer);
    this._marriedTxt.text = !!_loc2_.IsMarried ? LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.married") : LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.marry");
    this._levelIcon.setInfo(_loc2_.Grade, _loc2_.Repute, _loc2_.WinCount, _loc2_.TotalCount, _loc2_.FightPower, _loc2_.Offer, true, false);
    this._levelIcon.visible = true;
    if (this._model.currentcivilItemInfo.MarryInfoID == PlayerManager.Instance.Self.MarryInfoID && PlayerManager.Instance.Self.Introduction != null) {
      this._introductionTxt.text = PlayerManager.Instance.Self.Introduction;
      this._equipBtn.enable = PlayerManager.Instance.Self.IsPublishEquit;
    }
    else {
      this._introductionTxt.text = _loc1_.Introduction;
    }
    if (this._model.currentcivilItemInfo.MarryInfoID == PlayerManager.Instance.Self.MarryInfoID || this._model.currentcivilItemInfo.info.playerState.StateID == PlayerState.OFFLINE) {
      this._talkBtn.enable = false;
    }
    else {
      this._talkBtn.enable = true;
    }
    if (_loc1_.info.ID == PlayerManager.Instance.Self.ID) {
      this._addBtn.enable = false;
      this._equipBtn.enable = this._model.currentcivilItemInfo.IsPublishEquip;
    }
    else {
      this._addBtn.enable = true;
      this._equipBtn.enable = this._model.currentcivilItemInfo.IsPublishEquip;
    }
    this._courtshipBtn.enable = this.getCourtshipBtnEnable();
  }

  getCourtshipBtnEnable(): boolean {
    if (PlayerManager.Instance.Self.Sex == this._model.currentcivilItemInfo.info.Sex || PlayerManager.Instance.Self.IsMarried || this._model.currentcivilItemInfo.info.IsMarried || this._model.currentcivilItemInfo.info.playerState.StateID == PlayerState.OFFLINE) {
      return false;
    }
    return true;
  }

  refreshCharater(): void {
    var _loc1_: ICharacter = null;
    this._info = this._controller.currentcivilInfo;
    if (this._info != null) {
      _loc1_ = this._player;
      this._player = $as(CharactoryFactory.createCharacter(this._info.info, "room"), RoomCharacter);
      this._player.show(true, -1);
      this._player.setShowLight(true);
      PositionUtils.setPos(this._player, "civil.playerPos");
      this.addChild($as(this._player, DisplayObject));
      if (_loc1_) {
        _loc1_.dispose();
      }
    }
    else if (this._player) {
      this._player.dispose();
      this._player = null;
    }
  }

}
$class(CivilLeftView, "civil.view.CivilLeftView", {
  implements: [Disposeable],
  fields(this: CivilLeftView) {
    this._bg ??= null;
    this._bgII ??= null;
    this._playerName ??= null;
    this._guildName ??= null;
    this._player ??= null;
    this._sexBg ??= null;
    this._courtshipBtn ??= null;
    this._talkBtn ??= null;
    this._equipBtn ??= null;
    this._addBtn ??= null;
    this._playerNameTxt ??= null;
    this._vipName ??= null;
    this._guildNameTxt ??= null;
    this._reputeTxt ??= null;
    this._offerTxt ??= null;
    this._marriedTxt ??= null;
    this._introductionTxt ??= null;
    this._selfInfo ??= null;
    this._info ??= null;
    this._controller ??= null;
    this._levelIcon ??= null;
    this._model ??= null;
  },
});
