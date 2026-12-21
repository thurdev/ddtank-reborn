// Gerado de `cityWide/CityWideManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { CityWideEvent } from "./CityWideEvent";
import { setInterval } from "@ddt/flash/utils/functions";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { FrameShowAction } from "../ddt/action/FrameShowAction";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { IMEvent } from "../im/IMEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { ChatManager } from "../ddt/manager/ChatManager";
import type { CityWideFrame } from "./CityWideFrame";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import type { Event } from "@ddt/flash/events/Event";

export class CityWideManager {
  declare _cityWideView: CityWideFrame;
  declare _playerInfo: PlayerInfo;
  declare _canOpenCityWide: boolean;
  declare TIMES: number;

  static _instance: CityWideManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): CityWideManager {
    if (CityWideManager._instance == null) {
      CityWideManager._instance = new CityWideManager();
    }
    return CityWideManager._instance;
  }

  init(): void {
    PlayerManager.Instance.addEventListener(CityWideEvent.ONS_PLAYERINFO, $m(this, "_updateCityWide"));
  }

  _updateCityWide(param1: CityWideEvent): void {
    if (this._canOpenCityWide) {
      this._playerInfo = param1.playerInfo;
      this.showView(this._playerInfo);
      this._canOpenCityWide = false;
      setInterval($m(this, "changeBoolean"), this.TIMES);
    }
  }

  toSendOpenCityWide(): void {
    SocketManager.Instance.out.sendOns();
  }

  changeBoolean(): void {
    this._canOpenCityWide = true;
  }

  showView(param1: PlayerInfo): void {
    this._cityWideView = ComponentFactory.Instance.creatComponentByStylename("CityWideFrame");
    this._cityWideView.playerInfo = param1;
    this._cityWideView.addEventListener("submit", $m(this, "_submitExit"));
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new FrameShowAction(this._cityWideView));
    }
    else {
      this._cityWideView.show();
    }
  }

  _submitExit(param1: Event): void {
    var _loc3_: BaseAlerFrame = null;
    this._cityWideView = null;
    var _loc2_: number = 0;
    if (PlayerManager.Instance.Self.IsVIP) {
      _loc2_ = PlayerManager.Instance.Self.VIPLevel + 2;
    }
    if (PlayerManager.Instance.friendList.length >= 200 + _loc2_ * 50) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMController.addFriend", 200 + _loc2_ * 50), "", "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_close"));
      return;
    }
    SocketManager.Instance.out.sendAddFriend(this._playerInfo.NickName, 0, false, true);
    PlayerManager.Instance.addEventListener(IMEvent.ADDNEW_FRIEND, $m(this, "_addAlert"));
  }

  _close(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    if (_loc2_) {
      _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_close"));
      _loc2_.dispose();
      _loc2_ = null;
    }
  }

  _addAlert(param1: IMEvent): void {
    PlayerManager.Instance.removeEventListener(IMEvent.ADDNEW_FRIEND, $m(this, "_addAlert"));
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation(""), LanguageMgr.GetTranslation("tank.view.bagII.baglocked.complete"), LanguageMgr.GetTranslation("tank.view.scenechatII.PrivateChatIIView.privatename"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.info.enableHtml = true;
    var _loc3_: string = LanguageMgr.GetTranslation("cityWideFrame.ONSAlertInfo", this._playerInfo.NickName);
    _loc2_.info.data = _loc3_;
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
  }

  _responseII(param1: FrameEvent): void {
    var _loc2_: number = param1.responseCode;
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    ObjectUtils.disposeObject(param1.currentTarget);
    switch (_loc2_) {
      case FrameEvent.CANCEL_CLICK:
        ChatManager.Instance.privateChatTo(this._playerInfo.NickName, this._playerInfo.ID);
        ChatManager.Instance.setFocus();
    }
  }

}
$class(CityWideManager, "cityWide.CityWideManager", {
  fields(this: CityWideManager) {
    this._cityWideView ??= null;
    this._playerInfo ??= null;
    this._canOpenCityWide = true;
    this.TIMES = 300000;
  },
});
