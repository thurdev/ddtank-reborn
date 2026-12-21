// Gerado de `roomList/pvpRoomList/RoomListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { RoomInfo } from "../../room/model/RoomInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RoomListItemView extends Sprite {
  declare _info: RoomInfo;
  declare _mode: ScaleFrameImage;
  declare _itemBg: ScaleFrameImage;
  declare _NAN: Bitmap;
  declare _lock: Bitmap;
  declare _idText: FilterFrameText;
  declare _nameText: FilterFrameText;
  declare _placeCountText: FilterFrameText;

  constructor(param1: RoomInfo) {
    var $pre__info: RoomInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this._itemBg = ComponentFactory.Instance.creat("roomList.pvpRoomList.roomListItem");
    this.addChild(this._itemBg);
    this._mode = ComponentFactory.Instance.creat("roomList.pvpRoomList.mode");
    this._mode.setFrame(1);
    this.addChild(this._mode);
    this._NAN = ComponentFactory.Instance.creatBitmap("asset.roomList.NAN");
    this.addChild(this._NAN);
    this._idText = ComponentFactory.Instance.creat("roomList.pvpRoomList.IDText");
    this.addChild(this._idText);
    this._nameText = ComponentFactory.Instance.creat("roomList.pvpRoomList.nameText");
    this.addChild(this._nameText);
    this._placeCountText = ComponentFactory.Instance.creat("roomList.pvpRoomList.placeCountText");
    this.addChild(this._placeCountText);
    this._lock = ComponentFactory.Instance.creatBitmap("asset.roomList.lock");
    this.addChild(this._lock);
    this.upadte();
  }

  upadte(): void {
    if (this._info.isPlaying) {
      this._itemBg.setFrame(2);
    }
    else {
      this._itemBg.setFrame(1);
    }
    this._mode.setFrame(this._info.type + 1);
    this._nameText.text = this._info.Name;
    this._idText.text = String(this._info.ID);
    this._lock.visible = this._info.IsLocked;
    this._placeCountText.text = String(this._info.totalPlayer) + "/" + String(this._info.placeCount);
  }

  get info(): RoomInfo {
    return this._info;
  }

  get id(): number {
    return this._info.ID;
  }

  dispose(): void {
    this._itemBg.dispose();
    this._mode.dispose();
    this._idText.dispose();
    this._nameText.dispose();
    this._placeCountText.dispose();
    this._NAN = null;
    this._lock = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListItemView, "roomList.pvpRoomList.RoomListItemView", {
  implements: [Disposeable],
  fields(this: RoomListItemView) {
    this._info ??= null;
    this._mode ??= null;
    this._itemBg ??= null;
    this._NAN ??= null;
    this._lock ??= null;
    this._idText ??= null;
    this._nameText ??= null;
    this._placeCountText ??= null;
  },
  describe: "a:info:room.model::RoomInfo:readonly;a:id:int:readonly",
});
