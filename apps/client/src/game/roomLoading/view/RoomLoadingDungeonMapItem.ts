// Gerado de `roomLoading/view/RoomLoadingDungeonMapItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PathManager } from "../../ddt/manager/PathManager";
import { GameManager } from "../../game/GameManager";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";
import type { Event } from "@ddt/flash/events/Event";

export class RoomLoadingDungeonMapItem extends Sprite {
  declare _mapFrame: Bitmap;
  declare _mapLoader: DisplayLoader;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._mapFrame = ComponentFactory.Instance.creatBitmap("asset.roomLoading.DungeonMapFrame");
    this._mapLoader = LoaderManager.Instance.creatLoader(this.solveMapPath(), BaseLoader.BITMAP_LOADER);
    this._mapLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    LoaderManager.Instance.startLoad(this._mapLoader);
  }

  __onLoadComplete(param1: Event): void {
    if (this._mapLoader.isSuccess) {
      this._mapLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
      this.addChild(PositionUtils.setPos((this._mapLoader.content as Bitmap), "asset.roomLoading.DungeonMapLoaderPos"));
      this.addChild(this._mapFrame);
    }
  }

  solveMapPath(): string {
    var _loc1_: string = PathManager.SITE_MAIN + "image/map/";
    if (GameManager.Instance.Current.gameMode == 8) {
      return _loc1_ + "1133/show.jpg";
    }
    if (RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
      return _loc1_ + "214/show1.png";
    }
    var _loc2_: string = GameManager.Instance.Current.missionInfo.pic;
    var _loc3_: string = RoomManager.Instance.current.pic;
    if (RoomManager.Instance.current.isOpenBoss) {
      if (_loc3_ == null || _loc3_ == "") {
        _loc1_ += RoomManager.Instance.current.mapId + "/show1.jpg";
      }
      else {
        _loc1_ += RoomManager.Instance.current.mapId + "/" + _loc3_;
      }
    }
    else if (_loc2_ == null || _loc2_ == "") {
      _loc1_ += RoomManager.Instance.current.mapId + "/show1.jpg";
    }
    else {
      _loc1_ += RoomManager.Instance.current.mapId + "/" + _loc2_;
    }
    return _loc1_;
  }

  dispose(): void {
    this._mapLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    ObjectUtils.disposeAllChildren(this);
    this._mapFrame = null;
    this._mapLoader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingDungeonMapItem, "roomLoading.view.RoomLoadingDungeonMapItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingDungeonMapItem) {
    this._mapFrame ??= null;
    this._mapLoader ??= null;
  },
});
