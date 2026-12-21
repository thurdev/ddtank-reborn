// Gerado de `road7th/game/model/Bomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { BombActionType } from "../actions/BombActionType";
import type { BallInfo } from "./BallInfo";

export class Bomb {
  declare Id: number;
  declare X: number;
  declare Y: number;
  declare VX: number;
  declare VY: number;
  declare Actions: any[];
  declare UsedActions: any[];
  declare bombId: number;
  declare changedPartical: string;
  declare Template: BallInfo;
  declare IsHole: boolean;
  declare damageMod: number;

  static BombCount: number = 0;
  declare static defaultBombRect: Rectangle;
  static readonly FLY_BOMB: number = 3;

  constructor() {
    $init(this);
    this.bombId = Bomb.BombCount++;
  }

  set attack(value: number) {
    value |= 0;
    this.Template.attack = value;
  }

  get attack(): number {
    return this.Template.attack;
  }

  get target(): Point {
    for (var i: number = 0; i < this.Actions.length; i++) {
      if (this.Actions[i].type == BombActionType.BOMB) {
        return new Point(this.Actions[i].param1, this.Actions[i].param2);
      }
      if (this.Actions[i].type == BombActionType.FLY_OUT) {
        return new Point(this.Actions[i].param1, this.Actions[i].param2);
      }
    }
    for (var j: number = 0; j < this.UsedActions.length; j++) {
      if (this.UsedActions[j].type == BombActionType.BOMB) {
        return new Point(this.UsedActions[j].param1, this.UsedActions[j].param2);
      }
      if (this.UsedActions[j].type == BombActionType.FLY_OUT) {
        return new Point(this.UsedActions[j].param1, this.UsedActions[j].param2);
      }
    }
    return null;
  }

}
$class(Bomb, "road7th.game.model.Bomb", {
  fields(this: Bomb) {
    this.Id ??= 0;
    this.X ??= 0;
    this.Y ??= 0;
    this.VX ??= 0;
    this.VY ??= 0;
    this.Actions = new Array();
    this.UsedActions = new Array();
    this.bombId ??= 0;
    this.changedPartical ??= null;
    this.Template ??= null;
    this.IsHole ??= false;
    this.damageMod ??= NaN;
  },
  describe: "v:Id:int;v:X:int;v:Y:int;v:VX:int;v:VY:int;v:Actions:Array;v:UsedActions:Array;v:bombId:int;v:changedPartical:String;v:Template:road7th.game.model::BallInfo;v:IsHole:Boolean;v:damageMod:Number;a:attack:int:readwrite;a:target:flash.geom::Point:readonly",
});
$statics(Bomb, ["defaultBombRect"], () => {
  Bomb.defaultBombRect = new Rectangle(-30, -30, 60, 60);
});
