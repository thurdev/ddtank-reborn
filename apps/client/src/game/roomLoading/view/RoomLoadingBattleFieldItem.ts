// Gerado de `roomLoading/view/RoomLoadingBattleFieldItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { RoomManager } from "../../room/RoomManager";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PathManager } from "../../ddt/manager/PathManager";
import { GameManager } from "../../game/GameManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";

export class RoomLoadingBattleFieldItem extends Sprite {
  declare _mapId: number;
  declare _bg: Bitmap;
  declare _mapLoader: DisplayLoader;
  declare _fieldBg: Bitmap;
  declare _fieldNameLoader: DisplayLoader;
  declare _map: Bitmap;
  declare _fieldName: Bitmap;

  constructor(param1: number = -1) {
    param1 |= 0;
    var mapId: number = param1;
    super();
    $init(this);
    if (RoomManager.Instance.current.mapId > 0) {
      mapId = RoomManager.Instance.current.mapId;
    }
    this._mapId = mapId;
    try {
      this.init();
      return;
    } catch (error: any) {
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onScaleBitmapLoaded"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CORE_SCALE_BITMAP);
      return;
    }
  }

  __onScaleBitmapLoaded(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CORE_SCALE_BITMAP) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onScaleBitmapLoaded"));
      this.init();
    }
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.BattleFieldBg");
    this._fieldBg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.FieldNameBg");
    this.addChild(this._bg);
    this._mapLoader = LoaderManager.Instance.creatLoader(this.solveMapPath(1), BaseLoader.BITMAP_LOADER);
    this._mapLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    LoaderManager.Instance.startLoad(this._mapLoader);
    this._fieldNameLoader = LoaderManager.Instance.creatLoader(this.solveMapPath(2), BaseLoader.BITMAP_LOADER);
    this._fieldNameLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    LoaderManager.Instance.startLoad(this._fieldNameLoader);
  }

  __onLoadComplete(param1: LoaderEvent): void {
    if (param1.currentTarget.isSuccess) {
      if (param1.currentTarget == this._mapLoader) {
        this._map = PositionUtils.setPos((this._mapLoader.content as Bitmap), "roomLoading.BattleFieldItemMapPos");
        this._map = (this._mapLoader.content as Bitmap);
      }
      else if (param1.currentTarget == this._fieldNameLoader) {
        this._fieldName = PositionUtils.setPos((this._fieldNameLoader.content as Bitmap), "roomLoading.BattleFieldItemNamePos");
        this._fieldName = (this._fieldNameLoader.content as Bitmap);
      }
    }
    if (this._map) {
      this.addChild(this._map);
    }
    this.addChild(this._fieldBg);
    if (this._fieldName) {
      this.addChild(this._fieldName);
    }
  }

  solveMapPath(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "samll_map";
    if (param1 == 2) {
      _loc2_ = "icon";
    }
    var _loc3_: string = PathManager.SITE_MAIN + "image/map/";
    if (GameManager.Instance.Current && GameManager.Instance.Current.gameMode == 8) {
      return _loc3_ + ("1133/" + _loc2_ + ".png");
    }
    if (RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM && param1 != 2) {
      return _loc3_ + "214/samll_map.png";
    }
    return _loc3_ + (this._mapId.toString() + "/" + _loc2_ + ".png");
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._mapLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    this._fieldNameLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadComplete"));
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingBattleFieldItem, "roomLoading.view.RoomLoadingBattleFieldItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingBattleFieldItem) {
    this._mapId ??= 0;
    this._bg ??= null;
    this._mapLoader ??= null;
    this._fieldBg ??= null;
    this._fieldNameLoader ??= null;
    this._map ??= null;
    this._fieldName ??= null;
  },
});
