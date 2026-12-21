// Gerado de `hotSpring/view/RoomListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { HotSpringRoomListEvent } from "../event/HotSpringRoomListEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { HotSpringRoomListModel } from "../model/HotSpringRoomListModel";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RoomListItemView extends Sprite {
  declare _roomVO: HotSpringRoomInfo;
  declare _selected: boolean;
  declare _model: HotSpringRoomListModel;
  declare _itemBG: ScaleFrameImage;
  declare _mcLock: Bitmap;
  declare _lblRoomNumber: FilterFrameText;
  declare _lblRoomName: FilterFrameText;
  declare _lblCurCount: FilterFrameText;
  declare _percentSinge: FilterFrameText;
  declare _lblMaxCount: FilterFrameText;

  constructor(param1: HotSpringRoomListModel, param2: HotSpringRoomInfo) {
    super();
    $init(this);
    this._model = param1;
    this._roomVO = param2;
    this.initialize();
  }

  initialize(): void {
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.roomItemBG");
    this.addChild(this._itemBG);
    this._mcLock = ComponentFactory.Instance.creatBitmap("asset.HotSpringMainView.roomItem.lockAsset");
    this.addChild(this._mcLock);
    this.initField();
    this.updateView();
    this.setEvent();
  }

  initField(): void {
    this._lblRoomNumber = ComponentFactory.Instance.creat("asset.HotSpringMainView.lblRoomNumber");
    this.addChild(this._lblRoomNumber);
    this._lblRoomName = ComponentFactory.Instance.creat("asset.HotSpringMainView.lblRoomName");
    this.addChild(this._lblRoomName);
    this._lblCurCount = ComponentFactory.Instance.creat("asset.HotSpringMainView.lblCurCount");
    this.addChild(this._lblCurCount);
    this._percentSinge = ComponentFactory.Instance.creat("asset.HotSpringMainView.percentSinge");
    this._percentSinge.text = "/";
    this.addChild(this._percentSinge);
    this._lblMaxCount = ComponentFactory.Instance.creat("asset.HotSpringMainView.lblMaxCount");
    this.addChild(this._lblMaxCount);
  }

  updateView(): void {
    var _loc1_: string = this._roomVO.roomNumber.toString();
    this._lblRoomNumber.text = _loc1_;
    this._lblRoomName.text = this._roomVO.roomName;
    this._lblCurCount.text = this._roomVO.curCount.toString();
    this._lblMaxCount.text = this._roomVO.maxCount.toString();
    this._mcLock.visible = this._roomVO.roomIsPassword;
    this._itemBG.setFrame(this._roomVO.roomType);
    if (this._roomVO.curCount >= this._roomVO.maxCount) {
      this._itemBG.setFrame(4);
    }
  }

  setEvent(): void {
    this._model.addEventListener(HotSpringRoomListEvent.ROOM_UPDATE, $m(this, "roomUpdate"));
  }

  roomUpdate(param1: HotSpringRoomListEvent): void {
    var _loc2_: HotSpringRoomInfo = $as(param1.data, HotSpringRoomInfo);
    if (this._roomVO.roomID == _loc2_.roomID) {
      this._roomVO = _loc2_;
      this.updateView();
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
  }

  get roomVO(): HotSpringRoomInfo {
    return this._roomVO;
  }

  dispose(): void {
    this._model.removeEventListener(HotSpringRoomListEvent.ROOM_UPDATE, $m(this, "roomUpdate"));
    this._model = null;
    this._roomVO = null;
    if (this._itemBG) {
      ObjectUtils.disposeObject(this._itemBG);
      this._itemBG = null;
    }
    ObjectUtils.disposeObject(this._mcLock);
    this._mcLock = null;
    if (this._lblRoomNumber) {
      ObjectUtils.disposeObject(this._lblRoomNumber);
      this._lblRoomNumber = null;
    }
    if (this._lblRoomName) {
      ObjectUtils.disposeObject(this._lblRoomName);
      this._lblRoomName = null;
    }
    if (this._lblCurCount) {
      ObjectUtils.disposeObject(this._lblCurCount);
      this._lblCurCount = null;
    }
    if (this._percentSinge) {
      ObjectUtils.disposeObject(this._percentSinge);
      this._percentSinge = null;
    }
    if (this._lblMaxCount) {
      ObjectUtils.disposeObject(this._lblMaxCount);
      this._lblMaxCount = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListItemView, "hotSpring.view.RoomListItemView", {
  implements: [Disposeable],
  fields(this: RoomListItemView) {
    this._roomVO ??= null;
    this._selected ??= false;
    this._model ??= null;
    this._itemBG ??= null;
    this._mcLock ??= null;
    this._lblRoomNumber ??= null;
    this._lblRoomName ??= null;
    this._lblCurCount ??= null;
    this._percentSinge ??= null;
    this._lblMaxCount ??= null;
  },
  describe: "a:selected:Boolean:readwrite;a:roomVO:ddt.data::HotSpringRoomInfo:readonly",
});
