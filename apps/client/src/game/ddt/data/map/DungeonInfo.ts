// Gerado de `ddt/data/map/DungeonInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DungeonInfo {
  declare ID: number;
  declare Description: string;
  declare SimpleTemplateIds: string;
  declare NormalTemplateIds: string;
  declare HardTemplateIds: string;
  declare TerrorTemplateIds: string;
  declare Pic: string;
  declare Name: string;
  declare AdviceTips: string;
  declare LevelLimits: number;
  declare isOpen: boolean;
  declare BossFightNeedMoney: string;
  declare Ordering: number;
  declare Type: number;

  static readonly EASY: number = 0;
  static readonly NORMAL: number = 1;
  static readonly HARD: number = 2;
  static readonly HERO: number = 3;

  constructor() {
    $init(this);
  }

}
$class(DungeonInfo, "ddt.data.map.DungeonInfo", {
  fields(this: DungeonInfo) {
    this.ID ??= 0;
    this.Description ??= null;
    this.SimpleTemplateIds ??= null;
    this.NormalTemplateIds ??= null;
    this.HardTemplateIds ??= null;
    this.TerrorTemplateIds ??= null;
    this.Pic ??= null;
    this.Name ??= null;
    this.AdviceTips ??= null;
    this.LevelLimits ??= 0;
    this.isOpen = true;
    this.BossFightNeedMoney ??= null;
    this.Ordering ??= 0;
    this.Type ??= 0;
  },
  describe: "v:ID:int;v:Description:String;v:SimpleTemplateIds:String;v:NormalTemplateIds:String;v:HardTemplateIds:String;v:TerrorTemplateIds:String;v:Pic:String;v:Name:String;v:AdviceTips:String;v:LevelLimits:int;v:isOpen:Boolean;v:BossFightNeedMoney:String;v:Ordering:int;v:Type:int",
});
