// Gerado de `room/view/states/FreshmanRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseRoomState } from "./BaseRoomState";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StateType } from "../../../ddt/states/StateType";
import { MainToolBar } from "../../../ddt/view/MainToolBar";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { NewHandGuideManager } from "../../../trainer/controller/NewHandGuideManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { RoomRightPropView } from "../RoomRightPropView";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import type { BaseStateView } from "../../../ddt/states/BaseStateView";

export class FreshmanRoomState extends BaseRoomState {
  declare black: Sprite;

  constructor() {
    super();
  }

  getType(): string {
    return StateType.FRESHMAN_ROOM;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    MainToolBar.Instance.hide();
    LayerManager.Instance.clearnGameDynamic();
    this.black = new Sprite();
    this.black.graphics.beginFill(0, 1);
    this.black.graphics.drawRect(0, 0, 1000, 600);
    this.black.graphics.endFill();
    this.addChild(this.black);
    if ((NewHandGuideManager.Instance.mapID == 115 || NewHandGuideManager.Instance.mapID == 116) && PlayerManager.Instance.Self.getBag(BagInfo.FIGHTBAG).items.length < RoomRightPropView.UPCELLS_NUMBER) {
      SocketManager.Instance.out.sendBuyProp(1001202);
    }
    SocketManager.Instance.out.enterUserGuide(NewHandGuideManager.Instance.mapID);
    GameInSocketOut.sendGameStart();
  }

  leaving(param1: BaseStateView): void {
    if (this.black && this.black.parent) {
      this.black.parent.removeChild(this.black);
    }
    super.leaving(param1);
  }

}
$class(FreshmanRoomState, "room.view.states.FreshmanRoomState", {
  fields(this: FreshmanRoomState) {
    this.black ??= null;
  },
});
