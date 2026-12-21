// Gerado de `roomList/MapItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { MapSmallIcon } from "../ddt/loader/MapSmallIcon";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class MapItemView extends Sprite {
  declare _bg: Bitmap;
  declare _mapIcon: MapSmallIcon;
  declare _bgII: Bitmap;
  declare _mapID: number;
  declare _cellWidth: number;
  declare _cellheight: number;

  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var $pre__mapID: number = 0;
    $pre__mapID = param1;
    var $pre__cellWidth: number = 0;
    $pre__cellWidth = param2;
    var $pre__cellheight: number = 0;
    $pre__cellheight = param3;
    super(...$pre(new.target, { "_mapID": $pre__mapID, "_cellWidth": $pre__cellWidth, "_cellheight": $pre__cellheight }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this._mapIcon = new MapSmallIcon(this._mapID);
    this._mapIcon.addEventListener(Event.COMPLETE, $m(this, "__mapIconLoadComplete"));
    this._mapIcon.startLoad();
    this._bgII = ComponentFactory.Instance.creat("asset.roomList.white");
    this._bgII.width = this._cellWidth;
    this._bgII.height = this._cellheight;
    this._bgII.alpha = 0;
    this.addChild(this._bgII);
  }

  __mapIconLoadComplete(param1: Event): void {
    this._mapIcon.removeEventListener(Event.COMPLETE, $m(this, "__mapIconLoadComplete"));
    this._bg = this._mapIcon.icon;
    if (this._bg) {
      this._bg.x = this._cellWidth / 2 - this._bg.width / 2 + 5;
      this.addChild(this._bg);
    }
  }

  get id(): number {
    return this._mapID;
  }

  dispose(): void {
    if (this._mapIcon) {
      this._mapIcon.removeEventListener(Event.COMPLETE, $m(this, "__mapIconLoadComplete"));
      this._mapIcon.dispose();
      this._mapIcon = null;
    }
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg = null;
    }
    if (this._bgII && this._bgII.bitmapData) {
      this._bgII.bitmapData.dispose();
      this._bgII = null;
    }
  }

}
$class(MapItemView, "roomList.MapItemView", {
  implements: [Disposeable],
  fields(this: MapItemView) {
    this._bg ??= null;
    this._mapIcon ??= null;
    this._bgII ??= null;
    this._mapID ??= 0;
    this._cellWidth ??= 0;
    this._cellheight ??= 0;
  },
  describe: "a:id:int:readonly",
});
