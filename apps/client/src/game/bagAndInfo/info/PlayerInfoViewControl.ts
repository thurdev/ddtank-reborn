// Gerado de `bagAndInfo/info/PlayerInfoViewControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { BagAndInfoManager } from "../BagAndInfoManager";
import { BagAndGiftFrame } from "../BagAndGiftFrame";
import type { PlayerInfoFrame } from "./PlayerInfoFrame";

export class PlayerInfoViewControl {
  static _view: PlayerInfoFrame = null;
  static _tempInfo: PlayerInfo = null;
  static isOpenFromBag: boolean = false;
  static currentPlayer: PlayerInfo = null;

  constructor() {
    $init(this);
  }

  static view(param1: PlayerInfo, param2: boolean = true): void {
    if (param1) {
      if (param1.Style != null) {
        if (PlayerInfoViewControl._view == null) {
          PlayerInfoViewControl._view = ComponentFactory.Instance.creatComponentByStylename("bag.personelInfoViewFrame");
        }
        PlayerInfoViewControl._view.info = param1;
        PlayerInfoViewControl._view.show();
        PlayerInfoViewControl._view.setAchivEnable(param2);
        PlayerInfoViewControl._view.addEventListener(FrameEvent.RESPONSE, $m(PlayerInfoViewControl, "__responseHandler"));
      }
      else {
        param1.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(PlayerInfoViewControl, "__infoChange"));
      }
      SocketManager.Instance.out.sendItemEquip(param1.ID);
    }
  }

  static __infoChange(param1: PlayerPropertyEvent): void {
    if ((param1.currentTarget as PlayerInfo).Style) {
      (param1.target as PlayerInfo).removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(PlayerInfoViewControl, "__infoChange"));
      if (PlayerInfoViewControl._view == null) {
        PlayerInfoViewControl._view = ComponentFactory.Instance.creatComponentByStylename("bag.personelInfoViewFrame");
      }
      PlayerInfoViewControl._view.info = (param1.target as PlayerInfo);
      PlayerInfoViewControl._view.show();
      PlayerInfoViewControl._view.addEventListener(FrameEvent.RESPONSE, $m(PlayerInfoViewControl, "__responseHandler"));
    }
  }

  static viewByID(param1: number, param2: number = -1, param3: boolean = true): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PlayerInfo = PlayerManager.Instance.findPlayer(param1, param2);
    PlayerInfoViewControl.view(_loc4_, param3);
  }

  static viewByNickName(param1: string, param2: number = -1, param3: boolean = true): void {
    param2 |= 0;
    PlayerInfoViewControl._tempInfo = new PlayerInfo();
    PlayerInfoViewControl._tempInfo = PlayerManager.Instance.findPlayerByNickName(PlayerInfoViewControl._tempInfo, param1);
    if (PlayerInfoViewControl._tempInfo.ID) {
      PlayerInfoViewControl.view(PlayerInfoViewControl._tempInfo, param3);
    }
    else {
      SocketManager.Instance.out.sendItemEquip(PlayerInfoViewControl._tempInfo.NickName, true);
      PlayerInfoViewControl._tempInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(PlayerInfoViewControl, "__IDChange"));
    }
  }

  static __IDChange(param1: PlayerPropertyEvent): void {
    PlayerInfoViewControl._tempInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(PlayerInfoViewControl, "__IDChange"));
    PlayerInfoViewControl.view(PlayerInfoViewControl._tempInfo);
  }

  static __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        PlayerInfoViewControl._view.dispose();
        PlayerInfoViewControl.clearView();
        if (PlayerInfoViewControl.isOpenFromBag && StateManager.currentStateType != StateType.FIGHTING) {
          BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW);
        }
        PlayerInfoViewControl.isOpenFromBag = false;
    }
  }

  static closeView(): void {
    if (PlayerInfoViewControl._view && PlayerInfoViewControl._view.parent) {
      PlayerInfoViewControl._view.removeEventListener(FrameEvent.RESPONSE, $m(PlayerInfoViewControl, "__responseHandler"));
      PlayerInfoViewControl._view.dispose();
    }
    PlayerInfoViewControl._view = null;
  }

  static clearView(): void {
    if (PlayerInfoViewControl._view) {
      PlayerInfoViewControl._view.removeEventListener(FrameEvent.RESPONSE, $m(PlayerInfoViewControl, "__responseHandler"));
    }
    PlayerInfoViewControl._view = null;
  }

}
$class(PlayerInfoViewControl, "bagAndInfo.info.PlayerInfoViewControl");
