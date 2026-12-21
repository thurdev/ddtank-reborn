// Gerado de `game/view/Bomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Point } from "@ddt/flash/geom/Point";
import { ActionType } from "../objects/ActionType";
import type { BallInfo } from "../../ddt/data/BallInfo";

export class Bomb extends EventDispatcher {
  declare Id: number;
  declare X: number;
  declare Y: number;
  declare VX: number;
  declare VY: number;
  declare Actions: any[];
  declare UsedActions: any[];
  declare Template: BallInfo;
  declare targetX: number;
  declare targetY: number;
  declare damageMod: number;
  declare changedPartical: string;
  declare i: number;
  declare number: number;
  declare shootCount: number;
  declare IsHole: boolean;

  static readonly FLY_BOMB: number = 3;
  static readonly FREEZE_BOMB: number = 1;

  constructor() {
    super();
    $init(this);
  }

  checkFly(param1: any[], param2: any[]): boolean {
    if (int(param1[0]) != int(param2[0])) {
      return true;
    }
    return false;
  }

  get target(): Point {
    var _loc1_: number = 0;
    while (_loc1_ < this.Actions.length) {
      if (this.Actions[_loc1_].type == ActionType.BOMB) {
        return new Point(this.Actions[_loc1_].param1, this.Actions[_loc1_].param2);
      }
      if (this.Actions[_loc1_].type == ActionType.FLY_OUT) {
        return new Point(this.Actions[_loc1_].param1, this.Actions[_loc1_].param2);
      }
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this.UsedActions.length) {
      if (this.UsedActions[_loc2_].type == ActionType.BOMB) {
        return new Point(this.UsedActions[_loc2_].param1, this.UsedActions[_loc2_].param2);
      }
      if (this.UsedActions[_loc2_].type == ActionType.FLY_OUT) {
        return new Point(this.UsedActions[_loc2_].param1, this.UsedActions[_loc2_].param2);
      }
      _loc2_++;
    }
    return null;
  }

  get isCritical(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this.Actions.length) {
      if (this.Actions[_loc1_].type == ActionType.BOMBED) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

}
$class(Bomb, "game.view.Bomb", {
  fields(this: Bomb) {
    this.Id ??= 0;
    this.X ??= 0;
    this.Y ??= 0;
    this.VX ??= 0;
    this.VY ??= 0;
    this.Actions ??= null;
    this.UsedActions ??= null;
    this.Template ??= null;
    this.targetX ??= NaN;
    this.targetY ??= NaN;
    this.damageMod ??= NaN;
    this.changedPartical ??= null;
    this.i = 0;
    this.number ??= 0;
    this.shootCount ??= 0;
    this.IsHole ??= false;
    this.Actions = new Array();
    this.UsedActions = new Array();
  },
  describe: "v:Id:int;v:X:int;v:Y:int;v:VX:int;v:VY:int;v:Actions:Array;v:UsedActions:Array;v:Template:ddt.data::BallInfo;v:targetX:Number;v:targetY:Number;v:damageMod:Number;v:changedPartical:String;v:number:int;v:shootCount:int;v:IsHole:Boolean;a:target:flash.geom::Point:readonly;a:isCritical:Boolean:readonly",
});
