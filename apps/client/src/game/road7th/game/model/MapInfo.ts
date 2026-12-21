// Gerado de `road7th/game/model/MapInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { PathManager } from "../../manager/PathManager";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class MapInfo {
  declare id: number;
  declare backData: BitmapData;
  declare npcs: any[];
  declare music: string;
  declare _deadData: BitmapData;
  declare ID: number;
  declare Name: string;
  declare isOpen: boolean;
  declare canSelect: boolean;
  declare ForegroundWidth: number;
  declare ForegroundHeight: number;
  declare ForePic: string;
  declare BackroundWidht: number;
  declare BackroundHeight: number;
  declare BackPic: string;
  declare DeadWidth: number;
  declare DeadHeight: number;
  declare DeadPic: string;
  declare Pic: string;
  declare Description: string;
  declare BackMusic: string;
  declare Weight: number;
  declare Wind: number;
  declare DragIndex: number;
  declare Type: number;
  declare _x: number;
  declare _y: number;

  static G: number = 0.98;

  constructor() {
    $init(this);
  }

  get deadData(): BitmapData {
    return this._deadData;
  }

  set deadData(value: BitmapData) {
    if (this._deadData == value) {
      return;
    }
    this._deadData = value;
    this.ForegroundWidth = this._deadData.width;
    this.ForegroundHeight = this._deadData.height;
  }

  get backPath(): string {
    return PathManager.mapback.replace("{id}", String(this.id));
  }

  get deadPath(): string {
    return PathManager.mapdead.replace("{id}", String(this.id));
  }

  dispose(): void {
  }

  get x(): number {
    return this._x;
  }

  set x(value: number) {
    value = +value;
    if (this._x == value) {
      return;
    }
    this._x = value;
  }

  get y(): number {
    return this._y;
  }

  set y(value: number) {
    value = +value;
    if (this._y == value) {
      return;
    }
    this._y = value;
  }

}
$class(MapInfo, "road7th.game.model.MapInfo", {
  implements: [Disposeable],
  fields(this: MapInfo) {
    this.id ??= 0;
    this.backData ??= null;
    this.npcs ??= null;
    this.music ??= null;
    this._deadData ??= null;
    this.ID ??= 0;
    this.Name ??= null;
    this.isOpen ??= false;
    this.canSelect ??= false;
    this.ForegroundWidth ??= NaN;
    this.ForegroundHeight ??= NaN;
    this.ForePic ??= null;
    this.BackroundWidht ??= NaN;
    this.BackroundHeight ??= NaN;
    this.BackPic ??= null;
    this.DeadWidth ??= NaN;
    this.DeadHeight ??= NaN;
    this.DeadPic ??= null;
    this.Pic ??= null;
    this.Description ??= null;
    this.BackMusic = "050";
    this.Weight ??= 0;
    this.Wind ??= NaN;
    this.DragIndex ??= 0;
    this.Type ??= 0;
    this._x ??= NaN;
    this._y ??= NaN;
  },
  describe: "v:id:int;v:backData:flash.display::BitmapData;v:npcs:Array;v:music:String;v:ID:int;v:Name:String;v:isOpen:Boolean;v:canSelect:Boolean;v:ForegroundWidth:Number;v:ForegroundHeight:Number;v:ForePic:String;v:BackroundWidht:Number;v:BackroundHeight:Number;v:BackPic:String;v:DeadWidth:Number;v:DeadHeight:Number;v:DeadPic:String;v:Pic:String;v:Description:String;v:BackMusic:String;v:Weight:int;v:Wind:Number;v:DragIndex:int;v:Type:int;a:deadData:flash.display::BitmapData:readwrite;a:backPath:String:readonly;a:deadPath:String:readonly;a:x:Number:readwrite;a:y:Number:readwrite",
});
