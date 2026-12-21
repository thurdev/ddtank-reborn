// Gerado de `church/view/ChurchMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { WeddingRoomListView } from "./weddingRoomList/WeddingRoomListView";
import { WeddingRoomListNavView } from "./weddingRoomList/WeddingRoomListNavView";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ChurchRoomListController } from "../controller/ChurchRoomListController";
import type { ChurchRoomListModel } from "../model/ChurchRoomListModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class ChurchMainView extends Sprite {
  declare _controller: ChurchRoomListController;
  declare _model: ChurchRoomListModel;
  declare _titleMainAsset: Bitmap;
  declare _picPreviewAsset: Bitmap;
  declare _chatFrame: Sprite;
  declare _weddingRoomListView: WeddingRoomListView;
  declare _weddingRoomListNavView: WeddingRoomListNavView;
  declare _currentState: string;
  declare _cell: BagCell;

  static readonly NAV_PANEL: string = "btn panel";
  static readonly ROOM_LIST: string = "room list";

  constructor(param1: ChurchRoomListController, param2: ChurchRoomListModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._weddingRoomListNavView = new WeddingRoomListNavView(this._controller, this._model);
    this._weddingRoomListView = new WeddingRoomListView(this._controller, this._model);
    this._titleMainAsset = ComponentFactory.Instance.creatBitmap("asset.church.main.titleMainAsset");
    this.addChild(this._titleMainAsset);
    this._picPreviewAsset = ComponentFactory.Instance.creatBitmap("asset.church.main.picPreviewAsset");
    this.addChild(this._picPreviewAsset);
    this._cell = $as(CellFactory.instance.createPersonalInfoCell(-1, ItemManager.Instance.getTemplateById(9022), true), BagCell);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("church.view.WeddingRoomListItemView.cellPos");
    this._cell.x = _loc1_.x;
    this._cell.y = _loc1_.y;
    this._cell.setContentSize(60, 60);
    this.addChild(this._cell);
    this.updateViewState();
    ChatManager.Instance.state = ChatManager.CHAT_WEDDINGLIST_STATE;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
    ChatManager.Instance.setFocus();
  }

  changeState(param1: string): void {
    if (this._currentState == param1) {
      return;
    }
    this._currentState = param1;
    this.updateViewState();
  }

  updateViewState(): void {
    switch (this._currentState) {
      case ChurchMainView.NAV_PANEL:
        this.addChild(this._weddingRoomListNavView);
        MainToolBar.Instance.backFunction = null;
        if (this._weddingRoomListView.parent) {
          this.removeChild(this._weddingRoomListView);
          this._weddingRoomListView.updateList();
        }
        break;
      case ChurchMainView.ROOM_LIST:
        SocketManager.Instance.out.sendMarryRoomLogin();
        this.addChild(this._weddingRoomListView);
        this._weddingRoomListView.updateList();
        MainToolBar.Instance.backFunction = $m(this, "returnClick");
        if (this._weddingRoomListNavView.parent) {
          this.removeChild(this._weddingRoomListNavView);
        }
    }
  }

  returnClick(): void {
    this.changeState(ChurchMainView.NAV_PANEL);
  }

  show(): void {
    this._controller.addChild(this);
  }

  dispose(): void {
    this._controller = null;
    this._model = null;
    if (this._titleMainAsset) {
      if (this._titleMainAsset.bitmapData) {
        this._titleMainAsset.bitmapData.dispose();
      }
      this._titleMainAsset.bitmapData = null;
    }
    this._titleMainAsset = null;
    if (this._picPreviewAsset) {
      if (this._picPreviewAsset.bitmapData) {
        this._picPreviewAsset.bitmapData.dispose();
      }
      this._picPreviewAsset.bitmapData = null;
    }
    this._picPreviewAsset = null;
    if (this._chatFrame) {
      ObjectUtils.disposeObject(this._chatFrame);
    }
    this._chatFrame = null;
    if (this._weddingRoomListView) {
      ObjectUtils.disposeObject(this._weddingRoomListView);
    }
    this._weddingRoomListView = null;
    if (this._weddingRoomListNavView) {
      ObjectUtils.disposeObject(this._weddingRoomListNavView);
    }
    this._weddingRoomListNavView = null;
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
  }

}
$class(ChurchMainView, "church.view.ChurchMainView", {
  implements: [Disposeable],
  fields(this: ChurchMainView) {
    this._controller ??= null;
    this._model ??= null;
    this._titleMainAsset ??= null;
    this._picPreviewAsset ??= null;
    this._chatFrame ??= null;
    this._weddingRoomListView ??= null;
    this._weddingRoomListNavView ??= null;
    this._currentState = "btn panel";
    this._cell ??= null;
  },
});
