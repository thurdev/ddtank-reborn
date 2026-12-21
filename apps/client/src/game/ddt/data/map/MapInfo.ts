// Gerado de `ddt/data/map/MapInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class MapInfo {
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

  static G: number = 0.98;
  static readonly TANABATA_ID: number = 70001;

  constructor() {
    $init(this);
  }

}
$class(MapInfo, "ddt.data.map.MapInfo", {
  fields(this: MapInfo) {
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
  },
  describe: "v:ID:int;v:Name:String;v:isOpen:Boolean;v:canSelect:Boolean;v:ForegroundWidth:Number;v:ForegroundHeight:Number;v:ForePic:String;v:BackroundWidht:Number;v:BackroundHeight:Number;v:BackPic:String;v:DeadWidth:Number;v:DeadHeight:Number;v:DeadPic:String;v:Pic:String;v:Description:String;v:BackMusic:String;v:Weight:int;v:Wind:Number;v:DragIndex:int;v:Type:int",
});
