// Gerado de `church/view/weddingRoom/frame/WeddingRoomGuestListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { WeddingRoomGuestListItemView } from "./WeddingRoomGuestListItemView";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ListItemEvent } from "../../../../com/pickgliss/events/ListItemEvent";
import { PlayerInfo } from "../../../../ddt/data/player/PlayerInfo";
import { PlayerVO } from "../../../vo/PlayerVO";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../../../road7th/data/DictionaryEvent";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ChurchRoomController } from "../../../controller/ChurchRoomController";
import type { ChurchRoomModel } from "../../../model/ChurchRoomModel";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ListPanel } from "../../../../com/pickgliss/ui/controls/ListPanel";
import type { DictionaryData } from "../../../../road7th/data/DictionaryData";

export class WeddingRoomGuestListView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _controller: ChurchRoomController;
  declare _model: ChurchRoomModel;
  declare _btnGuestListClose: BaseButton;
  declare _guestListBox: Bitmap;
  declare _listPanel: ListPanel;
  declare _data: DictionaryData;
  declare _currentItem: WeddingRoomGuestListItemView;

  constructor(param1: ChurchRoomController, param2: ChurchRoomModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    this._data = this._model.getPlayers();
    this.setView();
    this.setEvent();
    this.getGuestList();
    this.addSelfItem();
  }

  setView(): void {
    this._bg = ComponentFactory.Instance.creat("church.weddingRoom.guestListBg");
    this.addChild(this._bg);
    this._guestListBox = ComponentFactory.Instance.creat("asset.church.room.guestListBoxAsset");
    this.addChild(this._guestListBox);
    this._btnGuestListClose = ComponentFactory.Instance.creat("church.room.guestListCloseAsset");
    this.addChild(this._btnGuestListClose);
    this._listPanel = ComponentFactory.Instance.creatComponentByStylename("church.room.listGuestListAsset");
    this.addChild(this._listPanel);
    this._listPanel.list.updateListView();
    this._listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "itemClick"));
  }

  getGuestList(): void {
    var _loc2_: PlayerInfo = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._data.length) {
      _loc2_ = ($as(this._data.list[_loc1_], PlayerVO)).playerInfo;
      this._listPanel.vectorListModel.insertElementAt(_loc2_, this.getInsertIndex(_loc2_));
      this.upSelfItem();
      _loc1_++;
    }
  }

  itemClick(param1: ListItemEvent): void {
    if (!this._currentItem) {
      this._currentItem = $as(param1.cell, WeddingRoomGuestListItemView);
      this._currentItem.setListCellStatus(this._listPanel.list, true, param1.index);
    }
    if (this._currentItem != $as(param1.cell, WeddingRoomGuestListItemView)) {
      this._currentItem.setListCellStatus(this._listPanel.list, false, param1.index);
      this._currentItem = $as(param1.cell, WeddingRoomGuestListItemView);
      this._currentItem.setListCellStatus(this._listPanel.list, true, param1.index);
    }
  }

  setEvent(): void {
    this._btnGuestListClose.addEventListener(MouseEvent.CLICK, $m(this, "closeView"));
    this._data.addEventListener(DictionaryEvent.ADD, $m(this, "addGuest"));
    this._data.addEventListener(DictionaryEvent.REMOVE, $m(this, "removeGuest"));
  }

  addGuest(param1: DictionaryEvent): void {
    var _loc2_: PlayerInfo = ($as(param1.data, PlayerVO)).playerInfo;
    this._listPanel.vectorListModel.insertElementAt(_loc2_, this.getInsertIndex(_loc2_));
    this._listPanel.list.updateListView();
    this.upSelfItem();
  }

  getInsertIndex(param1: PlayerInfo): number {
    var _loc2_: number = 0;
    var _loc3_: any[] = this._listPanel.vectorListModel.elements;
    if (_loc3_.length == 0) {
      return 0;
    }
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      if (param1.Grade > ($as(_loc3_[_loc4_], PlayerInfo)).Grade) {
        return _loc2_;
      }
      if (param1.Grade <= ($as(_loc3_[_loc4_], PlayerInfo)).Grade) {
        _loc2_ = _loc4_ + 1;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  removeGuest(param1: DictionaryEvent): void {
    var _loc2_: PlayerInfo = ($as(param1.data, PlayerVO)).playerInfo;
    if (_loc2_) {
      this._listPanel.vectorListModel.remove(_loc2_);
    }
    this._listPanel.list.updateListView();
  }

  addSelfItem(): void {
    this._listPanel.vectorListModel.insertElementAt(PlayerManager.Instance.Self, 0);
  }

  upSelfItem(): void {
    var _loc1_: PlayerInfo = this._data.get(PlayerManager.Instance.Self.ID);
    var _loc2_: number = this._listPanel.vectorListModel.indexOf(_loc1_);
    if (_loc2_ == -1 || _loc2_ == 0) {
      return;
    }
    this._listPanel.vectorListModel.removeAt(_loc2_);
    this._listPanel.vectorListModel.insertElementAt(_loc1_, 0);
  }

  closeView(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
  }

  removeView(): void {
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.dispose();
    }
    this._bg = null;
    if (this._btnGuestListClose) {
      if (this._btnGuestListClose.parent) {
        this._btnGuestListClose.parent.removeChild(this._btnGuestListClose);
      }
      this._btnGuestListClose.dispose();
    }
    this._btnGuestListClose = null;
    if (this._guestListBox) {
      if (this._guestListBox.parent) {
        this._guestListBox.parent.removeChild(this._guestListBox);
      }
      this._guestListBox.bitmapData.dispose();
      this._guestListBox.bitmapData = null;
    }
    this._guestListBox = null;
    if (this._listPanel) {
      if (this._listPanel.parent) {
        this._listPanel.parent.removeChild(this._listPanel);
      }
      this._listPanel.dispose();
    }
    this._listPanel = null;
    if (this._currentItem) {
      if (this._currentItem.parent) {
        this._currentItem.parent.removeChild(this._currentItem);
      }
      this._currentItem.dispose();
    }
    this._currentItem = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  removeEvent(): void {
    if (this._btnGuestListClose) {
      this._btnGuestListClose.removeEventListener(MouseEvent.CLICK, $m(this, "closeView"));
    }
    this._data.removeEventListener(DictionaryEvent.ADD, $m(this, "addGuest"));
    this._data.removeEventListener(DictionaryEvent.REMOVE, $m(this, "removeGuest"));
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomGuestListView, "church.view.weddingRoom.frame.WeddingRoomGuestListView", {
  implements: [Disposeable],
  fields(this: WeddingRoomGuestListView) {
    this._bg ??= null;
    this._controller ??= null;
    this._model ??= null;
    this._btnGuestListClose ??= null;
    this._guestListBox ??= null;
    this._listPanel ??= null;
    this._data ??= null;
    this._currentItem ??= null;
  },
});
