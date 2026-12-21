// Gerado de `cityWide/CityWideFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../vip/VipController";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { CharactoryFactory } from "../ddt/view/character/CharactoryFactory";
import { RoomCharacter } from "../ddt/view/character/RoomCharacter";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { ICharacter } from "../ddt/view/character/ICharacter";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";

export class CityWideFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _vipName: GradientText;
  declare _nickNameText: FilterFrameText;
  declare _vipNamePoint: Point;
  declare _playerView: ICharacter;
  declare _cityWideBg: Bitmap;
  declare _cityWideTextBg: Bitmap;
  declare _addFriend: BaseButton;
  declare _addFriendEff: Bitmap;
  declare _addFriendSpeed: number;
  declare _playerViewPoint: Point;
  declare _playerInfo: PlayerInfo;

  constructor() {
    super();
  }

  set playerInfo(param1: PlayerInfo) {
    this._playerInfo = param1;
  }

  setView(): void {
    this._addFriendSpeed = -1;
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("cityWideFrame.ONSTitle"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._vipNamePoint = ComponentFactory.Instance.creatCustomObject("VipNamePoint");
    if (this._playerInfo.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(138, this._playerInfo.typeVIP);
      this._vipName.textSize = 18;
      this._vipName.x = this._vipNamePoint.x;
      this._vipName.y = this._vipNamePoint.y;
      this._vipName.text = $as(this._playerInfo.NickName, "String");
      this.addToContent(this._vipName);
      DisplayUtils.removeDisplay(this._nickNameText);
    }
    else {
      this._nickNameText = ComponentFactory.Instance.creatComponentByStylename("cityWide.CityWideFrame.nickNameText");
      this._nickNameText.text = $as(this._playerInfo.NickName, "String");
      this.addChild(this._nickNameText);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._cityWideBg = ComponentFactory.Instance.creatBitmap("cityWide.cityWideBg");
    this.addToContent(this._cityWideBg);
    this._playerView = CharactoryFactory.createCharacter(this._playerInfo, "room");
    (this._playerView as RoomCharacter).showGun = false;
    this._playerView.show();
    this._playerView.setShowLight(true);
    this._playerViewPoint = ComponentFactory.Instance.creatCustomObject("playerViewPoint");
    this._playerView.x = this._playerViewPoint.x;
    this._playerView.y = this._playerViewPoint.y;
    this._playerView.scaleX = -1;
    this.addToContent($as(this._playerView, DisplayObject));
    this._cityWideTextBg = ComponentFactory.Instance.creatBitmap("cityWide.cityWideTextBg");
    this.addToContent(this._cityWideTextBg);
    this._addFriend = ComponentFactory.Instance.creatComponentByStylename("cityWide.CityWideFrame.addFriendBt");
    this.addToContent(this._addFriend);
    this._addFriendEff = ComponentFactory.Instance.creatBitmap("cityWide.addFriendBtEff");
    this.addToContent(this._addFriendEff);
  }

  show(): void {
    this.setView();
    this.setEvent();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  setList(param1: any[]): void {
  }

  _thisInFrame(param1: Event): void {
    if (this._addFriendEff.alpha >= 1) {
      this._addFriendSpeed = -1;
      this._addFriendEff.alpha = 0.9;
    }
    else if (this._addFriendEff.alpha <= 0) {
      this._addFriendSpeed = 1;
      this._addFriendEff.alpha = 0.1;
    }
    else {
      this._addFriendEff.alpha += this._addFriendSpeed * 0.1;
    }
  }

  _clickaddFriend(param1: MouseEvent): void {
    this.dispose();
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event("submit"));
  }

  removeView(): void {
    this._alertInfo = null;
    this._vipNamePoint = null;
    this._playerInfo = null;
    if (this._nickNameText) {
      ObjectUtils.disposeObject(this._nickNameText);
    }
    this._nickNameText = null;
    if (this._playerView) {
      ObjectUtils.disposeObject(this._playerView);
    }
    this._playerView = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._cityWideBg) {
      ObjectUtils.disposeObject(this._cityWideBg);
    }
    this._cityWideBg = null;
    if (this._cityWideTextBg) {
      ObjectUtils.disposeObject(this._cityWideTextBg);
    }
    this._cityWideTextBg = null;
    if (this._addFriend) {
      ObjectUtils.disposeObject(this._addFriend);
    }
    this._addFriend = null;
    if (this._addFriendEff) {
      ObjectUtils.disposeObject(this._addFriendEff);
    }
    this._addFriendEff = null;
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
    this._addFriend.addEventListener(MouseEvent.CLICK, $m(this, "_clickaddFriend"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "_thisInFrame"));
    this._addFriend.removeEventListener(MouseEvent.CLICK, $m(this, "_clickaddFriend"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("close"));
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("submit"));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
    super.dispose();
  }

}
$class(CityWideFrame, "cityWide.CityWideFrame", {
  fields(this: CityWideFrame) {
    this._alertInfo ??= null;
    this._vipName ??= null;
    this._nickNameText ??= null;
    this._vipNamePoint ??= null;
    this._playerView ??= null;
    this._cityWideBg ??= null;
    this._cityWideTextBg ??= null;
    this._addFriend ??= null;
    this._addFriendEff ??= null;
    this._addFriendSpeed ??= 0;
    this._playerViewPoint ??= null;
    this._playerInfo ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:writeonly",
});
