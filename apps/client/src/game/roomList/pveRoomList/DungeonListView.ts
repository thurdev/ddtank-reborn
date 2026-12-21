// Gerado de `roomList/pveRoomList/DungeonListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DungeonListBGView } from "./DungeonListBGView";
import { RoomListPlayerListView } from "../pvpRoomList/RoomListPlayerListView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LookupEnumerate } from "../LookupEnumerate";
import { MovingNotificationManager } from "../movingNotification/MovingNotificationManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ChatManager } from "../../ddt/manager/ChatManager";
import type { DungeonListModel } from "./DungeonListModel";
import type { DungeonListController } from "./DungeonListController";
import type { Point } from "@ddt/flash/geom/Point";

export class DungeonListView extends Sprite {
  declare _dungeonListBGView: DungeonListBGView;
  declare _chatView: Sprite;
  declare _playerList: RoomListPlayerListView;
  declare _model: DungeonListModel;
  declare _controlle: DungeonListController;

  constructor(param1: DungeonListController, param2: DungeonListModel) {
    var $pre__controlle: DungeonListController = null;
    $pre__controlle = param1;
    var $pre__model: DungeonListModel = null;
    $pre__model = param2;
    super(...$pre(new.target, { "_controlle": $pre__controlle, "_model": $pre__model }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this._dungeonListBGView = new DungeonListBGView(this._controlle, this._model);
    this.addChild(this._dungeonListBGView);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("dungeonList.playerListPos");
    this._playerList = new RoomListPlayerListView(this._model.getPlayerList());
    this._playerList.type = LookupEnumerate.DUNGEON_LIST;
    this._playerList.x = _loc1_.x;
    this._playerList.y = _loc1_.y;
    this.addChild(this._playerList);
    MovingNotificationManager.Instance.showIn(this);
    PositionUtils.setPos(MovingNotificationManager.Instance.view, "roomList.MovingNotificationDungeonPos");
    ChatManager.Instance.state = ChatManager.CHAT_DUNGEONLIST_STATE;
    this._chatView = ChatManager.Instance.view;
    this.addChild(this._chatView);
  }

  dispose(): void {
    MovingNotificationManager.Instance.hide();
    if (this._dungeonListBGView && this._dungeonListBGView.parent) {
      this._dungeonListBGView.parent.removeChild(this._dungeonListBGView);
      this._dungeonListBGView.dispose();
      this._dungeonListBGView = null;
    }
    if (this._playerList && this._playerList.parent) {
      this._playerList.parent.removeChild(this._playerList);
      this._playerList.dispose();
      this._playerList = null;
    }
    this._model = null;
    this._controlle = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DungeonListView, "roomList.pveRoomList.DungeonListView", {
  implements: [Disposeable],
  fields(this: DungeonListView) {
    this._dungeonListBGView ??= null;
    this._chatView ??= null;
    this._playerList ??= null;
    this._model ??= null;
    this._controlle ??= null;
  },
});
