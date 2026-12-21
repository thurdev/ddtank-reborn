// Gerado de `church/view/weddingRoomList/WeddingRoomListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { WeddingRoomListItemView } from "./WeddingRoomListItemView";
import type { ChurchRoomListController } from "../../controller/ChurchRoomListController";
import type { ChurchRoomListModel } from "../../model/ChurchRoomListModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { WeddingRoomEnterConfirmView } from "./frame/WeddingRoomEnterConfirmView";
import type { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";

export class WeddingRoomListView extends Sprite {
  declare _controller: ChurchRoomListController;
  declare _model: ChurchRoomListModel;
  declare _bgJoinListAsset: Bitmap;
  declare _btnPageFirstAsset: BaseButton;
  declare _btnPageBackAsset: BaseButton;
  declare _btnPageNextAsset: BaseButton;
  declare _btnPageLastAsset: BaseButton;
  declare _pageInfoText: FilterFrameText;
  declare _pageCount: number;
  declare _pageIndex: number;
  declare _pageSize: number;
  declare _weddingRoomListBox: VBox;
  declare _enterConfirmView: WeddingRoomEnterConfirmView;

  constructor(param1: ChurchRoomListController, param2: ChurchRoomListModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
    this.updateList();
  }

  setView(): void {
    this._bgJoinListAsset = ComponentFactory.Instance.creatBitmap("asset.church.main.bgJoinListAsset");
    this.addChild(this._bgJoinListAsset);
    this._weddingRoomListBox = ComponentFactory.Instance.creat("asset.church.main.WeddingRoomListBoxAsset");
    this.addChild(this._weddingRoomListBox);
    this._btnPageFirstAsset = ComponentFactory.Instance.creat("church.main.btnPageFirstAsset");
    this.addChild(this._btnPageFirstAsset);
    this._btnPageBackAsset = ComponentFactory.Instance.creat("church.main.btnPageBackAsset");
    this.addChild(this._btnPageBackAsset);
    this._btnPageNextAsset = ComponentFactory.Instance.creat("church.main.btnPageNextAsset");
    this.addChild(this._btnPageNextAsset);
    this._btnPageLastAsset = ComponentFactory.Instance.creat("church.main.btnPageLastAsset");
    this.addChild(this._btnPageLastAsset);
    this._pageInfoText = ComponentFactory.Instance.creat("church.main.lblPageInfo");
    this.addChild(this._pageInfoText);
  }

  removeView(): void {
    if (this._bgJoinListAsset) {
      if (this._bgJoinListAsset.parent) {
        this._bgJoinListAsset.parent.removeChild(this._bgJoinListAsset);
      }
      this._bgJoinListAsset.bitmapData.dispose();
      this._bgJoinListAsset.bitmapData = null;
    }
    this._bgJoinListAsset = null;
    if (this._btnPageFirstAsset) {
      if (this._btnPageFirstAsset.parent) {
        this._btnPageFirstAsset.parent.removeChild(this._btnPageFirstAsset);
      }
      this._btnPageFirstAsset.dispose();
    }
    this._btnPageFirstAsset = null;
    if (this._btnPageBackAsset) {
      if (this._btnPageBackAsset.parent) {
        this._btnPageBackAsset.parent.removeChild(this._btnPageBackAsset);
      }
      this._btnPageBackAsset.dispose();
    }
    this._btnPageBackAsset = null;
    if (this._btnPageNextAsset) {
      if (this._btnPageNextAsset.parent) {
        this._btnPageNextAsset.parent.removeChild(this._btnPageNextAsset);
      }
      this._btnPageNextAsset.dispose();
    }
    this._btnPageNextAsset = null;
    if (this._btnPageLastAsset) {
      if (this._btnPageLastAsset.parent) {
        this._btnPageLastAsset.parent.removeChild(this._btnPageLastAsset);
      }
      this._btnPageLastAsset.dispose();
    }
    this._btnPageLastAsset = null;
    if (this._enterConfirmView) {
      if (this._enterConfirmView.parent) {
        this._enterConfirmView.parent.removeChild(this._enterConfirmView);
      }
      this._enterConfirmView.dispose();
    }
    this._enterConfirmView = null;
    if (this._pageInfoText) {
      ObjectUtils.disposeObject(this._pageInfoText);
    }
    this._pageInfoText = null;
    if (this._weddingRoomListBox) {
      ObjectUtils.disposeObject(this._weddingRoomListBox);
    }
    this._weddingRoomListBox = null;
  }

  setEvent(): void {
    this._model.roomList.addEventListener(DictionaryEvent.ADD, $m(this, "updateList"));
    this._model.roomList.addEventListener(DictionaryEvent.REMOVE, $m(this, "updateList"));
    this._model.roomList.addEventListener(DictionaryEvent.UPDATE, $m(this, "updateList"));
    this._btnPageFirstAsset.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageBackAsset.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageNextAsset.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageLastAsset.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
  }

  removeEvent(): void {
    this._btnPageFirstAsset.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageBackAsset.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageNextAsset.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._btnPageLastAsset.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
  }

  getPageList(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.target) {
      case this._btnPageFirstAsset:
        this.pageIndex = 1;
        break;
      case this._btnPageBackAsset:
        this.pageIndex = this.pageIndex - 1 > 0 ? int(int(this.pageIndex - 1)) : int(int(1));
        break;
      case this._btnPageNextAsset:
        this.pageIndex = this.pageIndex + 1 <= this.pageCount ? int(int(this.pageIndex + 1)) : int(int(this.pageCount));
        break;
      case this._btnPageLastAsset:
        this.pageIndex = this.pageCount;
    }
  }

  updateList(param1: DictionaryEvent = null): void {
    var _loc3_: ChurchRoomInfo = null;
    var _loc4_: WeddingRoomListItemView = null;
    this._weddingRoomListBox.disposeAllChildren();
    this._btnPageFirstAsset.enable = this._btnPageBackAsset.enable = this.pageCount > 0 && this.pageIndex > 1;
    this._btnPageNextAsset.enable = this._btnPageLastAsset.enable = this.pageCount > 0 && this.pageIndex < this.pageCount;
    this.updatePageText();
    if (!this.currentDataList || this.currentDataList.length <= 0) {
      return;
    }
    var _loc2_: any[] = this.currentDataList.slice(this._pageIndex * this._pageSize - this._pageSize, this._pageIndex * this._pageSize <= this.currentDataList.length ? this._pageIndex * this._pageSize : this.currentDataList.length);
    for (_loc3_ of $each(_loc2_)) {
      _loc4_ = ComponentFactory.Instance.creatCustomObject("church.view.WeddingRoomListItemView");
      _loc4_.churchRoomInfo = _loc3_;
      this._weddingRoomListBox.addChild(_loc4_);
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    }
  }

  updatePageText(): void {
    this._pageInfoText.text = this._pageIndex + "/" + this._pageCount;
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: WeddingRoomListItemView = $as(param1.currentTarget, WeddingRoomListItemView);
    this._enterConfirmView = ComponentFactory.Instance.creat("church.main.weddingRoomList.WeddingRoomEnterConfirmView");
    this._enterConfirmView.controller = this._controller;
    this._enterConfirmView.churchRoomInfo = _loc2_.churchRoomInfo;
    this._enterConfirmView.show();
  }

  get currentDataList(): any[] {
    var _loc1_: any[] = null;
    if (this._model && this._model.roomList) {
      _loc1_ = this._model.roomList.list;
      _loc1_.sortOn("id", Array.NUMERIC);
      return _loc1_;
    }
    return null;
  }

  get pageIndex(): number {
    return this._pageIndex;
  }

  set pageIndex(param1: number) {
    param1 |= 0;
    this._pageIndex = param1;
    this.updateList();
  }

  get pageCount(): number {
    this._pageCount = int(this.currentDataList.length / this._pageSize);
    if (this.currentDataList.length % this._pageSize > 0) {
      this._pageCount += 1;
    }
    this._pageCount = this._pageCount == 0 ? int(int(1)) : int(int(this._pageCount));
    return this._pageCount;
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomListView, "church.view.weddingRoomList.WeddingRoomListView", {
  implements: [Disposeable],
  fields(this: WeddingRoomListView) {
    this._controller ??= null;
    this._model ??= null;
    this._bgJoinListAsset ??= null;
    this._btnPageFirstAsset ??= null;
    this._btnPageBackAsset ??= null;
    this._btnPageNextAsset ??= null;
    this._btnPageLastAsset ??= null;
    this._pageInfoText ??= null;
    this._pageCount ??= 0;
    this._pageIndex = 1;
    this._pageSize = 8;
    this._weddingRoomListBox ??= null;
    this._enterConfirmView ??= null;
  },
  describe: "a:currentDataList:Array:readonly;a:pageIndex:int:readwrite;a:pageCount:int:readonly",
});
