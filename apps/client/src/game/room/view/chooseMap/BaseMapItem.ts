// Gerado de `room/view/chooseMap/BaseMapItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { PathManager } from "../../../ddt/manager/PathManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DungeonInfo } from "../../../ddt/data/map/DungeonInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MapManager } from "../../../ddt/manager/MapManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";

export class BaseMapItem extends Sprite {
  declare _mapId: number;
  declare _selected: boolean;
  declare _bg: Bitmap;
  declare _mapIconContaioner: Sprite;
  declare _selectedBg: Bitmap;
  declare _loader: DisplayLoader;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  get height(): number {
    return Math.max(this._bg.height, this._selectedBg.height);
  }

  get width(): number {
    return Math.max(this._bg.width, this._selectedBg.width);
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.mapItemBgAsset");
    this.addChild(this._bg);
    this._mapIconContaioner = new Sprite();
    this.addChild(this._mapIconContaioner);
    this._selectedBg = ComponentFactory.Instance.creatBitmap("asset.room.mapItemSelectedAsset");
    this.addChild(this._selectedBg);
    this._selectedBg.visible = false;
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  updateMapIcon(): void {
    if (this._loader != null) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    }
    this._loader = LoaderManager.Instance.creatLoader(this.solvePath(), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  solvePath(): string {
    return PathManager.SITE_MAIN + "image/map/" + this._mapId.toString() + "/samll_map_s.jpg";
  }

  __onComplete(param1: LoaderEvent): void {
    var _loc2_: Bitmap = null;
    ObjectUtils.disposeAllChildren(this._mapIconContaioner);
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    this._loader = null;
    if ((param1.loader as BaseLoader).isSuccess) {
      _loc2_ = (param1.loader.content as Bitmap);
      _loc2_.width = this._bg.width;
      _loc2_.height = this._bg.height;
      this._mapIconContaioner.addChild(_loc2_);
    }
  }

  updateSelectState(): void {
    this._selectedBg.visible = this._selected;
  }

  __onClick(param1: MouseEvent): void {
    var _loc2_: DungeonInfo = null;
    if (this._mapId > -1) {
      SoundManager.instance.play("045");
      _loc2_ = $as(MapManager.getDungeonInfo(this._mapId), DungeonInfo);
      if (_loc2_ && _loc2_.LevelLimits > PlayerManager.Instance.Self.Grade) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomMapSetPanelDuplicate.clew", _loc2_.LevelLimits));
        return;
      }
      this.selected = true;
    }
  }

  dispose(): void {
    this.removeEvents();
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    ObjectUtils.disposeAllChildren(this._mapIconContaioner);
    this.removeChild(this._mapIconContaioner);
    this._mapIconContaioner = null;
    if (this._selectedBg) {
      if (this._selectedBg.parent != null) {
        this._selectedBg.parent.removeChild(this._selectedBg);
      }
      this._selectedBg.bitmapData.dispose();
    }
    this._selectedBg = null;
    if (this._loader != null) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    }
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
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
    this.updateSelectState();
    if (this._selected) {
      this.dispatchEvent(new Event(Event.SELECT));
    }
  }

  get mapId(): number {
    return this._mapId;
  }

  set mapId(param1: number) {
    param1 |= 0;
    this._mapId = param1;
    this.updateMapIcon();
    this.buttonMode = this.mapId != 10000;
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(BaseMapItem, "room.view.chooseMap.BaseMapItem", {
  implements: [Disposeable],
  fields(this: BaseMapItem) {
    this._mapId = -1;
    this._selected ??= false;
    this._bg ??= null;
    this._mapIconContaioner ??= null;
    this._selectedBg ??= null;
    this._loader ??= null;
  },
  describe: "a:height:Number:readonly;a:width:Number:readonly;a:selected:Boolean:readwrite;a:mapId:int:readwrite",
});
