// Gerado de `room/model/WeaponInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { WeaponBallManager } from "../../ddt/manager/WeaponBallManager";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class WeaponInfo {
  declare _info: ItemTemplateInfo;
  declare armMaxAngle: number;
  declare armMinAngle: number;
  declare commonBall: number;
  declare skillBall: number;
  declare skill: number;
  declare actionType: number;
  declare specialSkillMovie: number;
  declare refineryLevel: number;
  declare bombs: any[];

  static ROTATITON_SPEED: number = 1;

  constructor(param1: ItemTemplateInfo) {
    $init(this);
    this._info = param1;
    this.armMinAngle = Number(param1.Property5);
    this.armMaxAngle = Number(param1.Property6);
    this.commonBall = int(Number(param1.Property1));
    this.skillBall = int(Number(param1.Property2));
    this.actionType = int(Number(param1.Property3));
    this.skill = int(param1.Property4);
    this.bombs = WeaponBallManager.getWeaponBallInfo(param1.TemplateID);
    if (this.bombs && this.bombs[0]) {
      this.commonBall = int(this.bombs[0]);
    }
    this.refineryLevel = int(param1.RefineryLevel);
  }

  get TemplateID(): number {
    return this._info.TemplateID;
  }

  dispose(): void {
    this._info = null;
  }

}
$class(WeaponInfo, "room.model.WeaponInfo", {
  fields(this: WeaponInfo) {
    this._info ??= null;
    this.armMaxAngle = 90;
    this.armMinAngle = 50;
    this.commonBall ??= 0;
    this.skillBall ??= 0;
    this.skill = -1;
    this.actionType ??= 0;
    this.specialSkillMovie ??= 0;
    this.refineryLevel ??= 0;
    this.bombs ??= null;
  },
  describe: "v:armMaxAngle:Number;v:armMinAngle:Number;v:commonBall:int;v:skillBall:int;v:skill:int;v:actionType:int;v:specialSkillMovie:int;v:refineryLevel:int;v:bombs:Array;a:TemplateID:int:readonly",
});
