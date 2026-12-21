// Gerado de `trainer/data/LevelRewardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PlayerManager } from "../../ddt/manager/PlayerManager";

export class LevelRewardInfo {
  declare sort: number;
  declare title: string;
  declare content: string;
  declare boyItems: any[];
  declare girlItems: any[];

  constructor() {
    $init(this);
  }

  get items(): any[] {
    if (PlayerManager.Instance.Self.Sex) {
      return this.boyItems;
    }
    return this.girlItems;
  }

}
$class(LevelRewardInfo, "trainer.data.LevelRewardInfo", {
  fields(this: LevelRewardInfo) {
    this.sort ??= 0;
    this.title ??= null;
    this.content ??= null;
    this.boyItems ??= null;
    this.girlItems ??= null;
  },
  describe: "v:sort:int;v:title:String;v:content:String;v:boyItems:Array;v:girlItems:Array;a:items:Array:readonly",
});
