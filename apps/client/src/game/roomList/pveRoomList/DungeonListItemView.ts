// Gerado de `roomList/pveRoomList/DungeonListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MapSmallIcon } from "../../ddt/loader/MapSmallIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import type { RoomInfo } from "../../room/model/RoomInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class DungeonListItemView extends Sprite {
  declare _info: RoomInfo;
  declare _mode: ScaleFrameImage;
  declare _hardLevel: ScaleFrameImage;
  declare _itemBg: ScaleFrameImage;
  declare _lock: Bitmap;
  declare _idText: FilterFrameText;
  declare _nameText: FilterFrameText;
  declare _placeCountText: FilterFrameText;
  declare _mapIcon: MapSmallIcon;

  static readonly NAN_MAP: number = 10000;

  constructor(param1: RoomInfo = null) {
    var $pre__info: RoomInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this._itemBg = ComponentFactory.Instance.creat("roomList.DungeonList.DungeonListItem");
    this.addChild(this._itemBg);
    this._mode = ComponentFactory.Instance.creat("roomList.DungeonList.mode");
    this._mode.setFrame(1);
    this.addChild(this._mode);
    this._hardLevel = ComponentFactory.Instance.creat("roomList.DungeonList.DungeonListHardLevel");
    this.addChild(this._hardLevel);
    this._idText = ComponentFactory.Instance.creat("roomList.DungeonList.IDText");
    this.addChild(this._idText);
    this._nameText = ComponentFactory.Instance.creat("roomList.DungeonList.nameText");
    this.addChild(this._nameText);
    this._placeCountText = ComponentFactory.Instance.creat("roomList.DungeonList.placeCountText");
    this.addChild(this._placeCountText);
    this._lock = ComponentFactory.Instance.creatBitmap("asset.roomList.lock");
    this._lock.visible = false;
    this.addChild(this._lock);
    this._mapIcon = new MapSmallIcon(this._info.mapId == 0 ? int(int(DungeonListItemView.NAN_MAP)) : int(int(this._info.mapId)));
    this._mapIcon.addEventListener(Event.COMPLETE, $m(this, "__loadComlete"));
    this._mapIcon.startLoad();
    this.update();
  }

  __loadComlete(param1: Event): void {
    var _loc2_: Point = null;
    this._mapIcon.removeEventListener(Event.COMPLETE, $m(this, "__loadComlete"));
    _loc2_ = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.pveMapIconPos");
    this._mapIcon.x = _loc2_.x;
    this._mapIcon.y = _loc2_.y;
    if (this._mapIcon.width > 115) {
      this._mapIcon.width = 115;
    }
    this.addChild(this._mapIcon);
  }

  get info(): RoomInfo {
    return this._info;
  }

  set info(param1: RoomInfo) {
    this._info = param1;
    this.update();
  }

  get id(): number {
    return this._info.ID;
  }

  update(): void {
    //ConsoleLog.write("update ListItemView From ????????????");
    this._itemBg.setFrame(!!this._info.isPlaying ? int(int(2)) : int(int(1)));
    this._mode.setFrame(this._info.type - 2);
    if (this._info.mapId != 0 && this._info.mapId != DungeonListItemView.NAN_MAP) {
      this._hardLevel.setFrame(this._info.hardLevel + 2);
    }
    else {
      this._hardLevel.setFrame(1);
    }
    this._idText.text = String(this._info.ID);
    this._nameText.text = this._info.Name;
    this._placeCountText.text = String(this._info.totalPlayer) + "/" + String(this._info.placeCount);
    this._lock.visible = this._info.IsLocked;
  }

  dispose(): void {
    this._mapIcon.removeEventListener(Event.COMPLETE, $m(this, "__loadComlete"));
    this._mapIcon.dispose();
    this._mode.dispose();
    this._hardLevel.dispose();
    this._itemBg.dispose();
    this._idText.dispose();
    this._nameText.dispose();
    this._placeCountText.dispose();
    this._lock.bitmapData.dispose();
    this._lock = null;
    this._mapIcon = null;
    this._mode = null;
    this._hardLevel = null;
    this._itemBg = null;
    this._idText = null;
    this._nameText = null;
    this._placeCountText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DungeonListItemView, "roomList.pveRoomList.DungeonListItemView", {
  implements: [Disposeable],
  fields(this: DungeonListItemView) {
    this._info ??= null;
    this._mode ??= null;
    this._hardLevel ??= null;
    this._itemBg ??= null;
    this._lock ??= null;
    this._idText ??= null;
    this._nameText ??= null;
    this._placeCountText ??= null;
    this._mapIcon ??= null;
  },
  describe: "a:info:room.model::RoomInfo:readwrite;a:id:int:readonly",
});
