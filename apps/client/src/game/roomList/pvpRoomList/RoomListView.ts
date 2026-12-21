// Gerado de `roomList/pvpRoomList/RoomListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomListBGView } from "./RoomListBGView";
import { RoomListPlayerListView } from "./RoomListPlayerListView";
import { MovingNotificationManager } from "../movingNotification/MovingNotificationManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { RoomListModel } from "./RoomListModel";
import type { RoomListController } from "./RoomListController";
import type { Point } from "@ddt/flash/geom/Point";

export class RoomListView extends Sprite {
  declare _roomListBg: RoomListBGView;
  declare _playerList: RoomListPlayerListView;
  declare _chatView: Sprite;
  declare _model: RoomListModel;
  declare _controller: RoomListController;

  constructor(param1: RoomListController, param2: RoomListModel) {
    var _loc3_: Point = null;
    var $pre__model: RoomListModel = null;
    $pre__model = param2;
    var $pre__controller: RoomListController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_model": $pre__model, "_controller": $pre__controller }, []) as []);
    $init(this);
    this._roomListBg = new RoomListBGView(this._controller, this._model);
    this.addChild(this._roomListBg);
    MovingNotificationManager.Instance.showIn(this);
    PositionUtils.setPos(MovingNotificationManager.Instance.view, "roomList.MovingNotificationRoomPos");
    ChatManager.Instance.state = ChatManager.CHAT_ROOMLIST_STATE;
    this._chatView = ChatManager.Instance.view;
    this.addChild(this._chatView);
    this._playerList = new RoomListPlayerListView(this._model.getPlayerList());
    _loc3_ = ComponentFactory.Instance.creatCustomObject("roomList.playerListPos");
    this._playerList.x = _loc3_.x;
    this._playerList.y = _loc3_.y;
    this.addChild(this._playerList);
  }

  dispose(): void {
    if (this._roomListBg && this._roomListBg.parent) {
      this._roomListBg.parent.removeChild(this._roomListBg);
      this._roomListBg.dispose();
      this._roomListBg = null;
    }
    MovingNotificationManager.Instance.hide();
    if (this._chatView && this._chatView.parent) {
      this._chatView.parent.removeChild(this._chatView);
    }
    if (this._playerList && this._playerList.parent) {
      this._playerList.parent.removeChild(this._playerList);
      this._playerList.dispose();
      this._playerList = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListView, "roomList.pvpRoomList.RoomListView", {
  implements: [Disposeable],
  fields(this: RoomListView) {
    this._roomListBg ??= null;
    this._playerList ??= null;
    this._chatView ??= null;
    this._model ??= null;
    this._controller ??= null;
  },
});
