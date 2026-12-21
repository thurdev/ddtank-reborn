// Gerado de `lightRoad/model/LightRoadModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { LightGiftInfo } from "../info/LightGiftInfo";

export class LightRoadModel extends EventDispatcher {
  declare isOpen: boolean;
  declare ActivityStartTime: string;
  declare ActivityEndTime: string;
  declare _thingsArray: LightGiftInfo[];
  declare _thingsXY: any[];
  declare _thingsIntType: number;
  declare _thingsType: any[];
  declare _pointGroup: any[];

  constructor() {
    super();
    $init(this);
  }

  get thingsIntType(): number {
    return this._thingsIntType;
  }

  set thingsIntType(param1: number) {
    param1 |= 0;
    this._thingsIntType = param1;
  }

  initThingsArray(): void {
    this._thingsXY = new Array();
    this._thingsArray = [];
    this._thingsXY.push([44, 114]);
    this._thingsXY.push([44, 214]);
    this._thingsXY.push([44, 314]);
    this._thingsXY.push([44, 414]);
    this._thingsXY.push([174, 158]);
    this._thingsXY.push([174, 362]);
    this._thingsXY.push([307, 160]);
    this._thingsXY.push([307, 261]);
    this._thingsXY.push([307, 369]);
    this._thingsXY.push([444, 114]);
    this._thingsXY.push([444, 213]);
    this._thingsXY.push([444, 316]);
    this._thingsXY.push([443, 413]);
    this._thingsXY.push([584, 156]);
    this._thingsXY.push([584, 260]);
    this._thingsXY.push([584, 360]);
    this._thingsXY.push([748, 261]);
  }

  get thingsXYArray(): any[] {
    return this._thingsXY;
  }

  get thingsArray(): LightGiftInfo[] {
    return this._thingsArray;
  }

  set thingsArray(param1: LightGiftInfo[]) {
    this._thingsArray = param1;
  }

  get thingsType(): any[] {
    return this._thingsType;
  }

  set thingsType(param1: any[]) {
    this._thingsType = param1;
  }

  get pointGroup(): any[] {
    return this._pointGroup;
  }

  set pointGroup(param1: any[]) {
    this._pointGroup = param1;
  }

}
$class(LightRoadModel, "lightRoad.model.LightRoadModel", {
  fields(this: LightRoadModel) {
    this.isOpen = false;
    this.ActivityStartTime = "0000.00.00";
    this.ActivityEndTime = "0000.00.00";
    this._thingsArray ??= null;
    this._thingsXY ??= null;
    this._thingsIntType ??= 0;
    this._thingsType ??= null;
    this._pointGroup ??= null;
    this._thingsType = [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    this._pointGroup = [[5, [1, 2]], [6, [3, 4]], [8, [5, 6]], [11, [7, 8]], [12, [8, 9]], [14, [10, 11]], [16, [12, 13]], [17, [14, 15, 16]]];
  },
  describe: "v:isOpen:Boolean;v:ActivityStartTime:String;v:ActivityEndTime:String;a:thingsIntType:int:readwrite;a:thingsXYArray:Array:readonly;a:thingsArray:__AS3__.vec::Vector.<lightRoad.info::LightGiftInfo>:readwrite;a:thingsType:Array:readwrite;a:pointGroup:Array:readwrite",
});
