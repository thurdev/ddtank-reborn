// Gerado de `road7th/game/model/BallInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";

export class BallInfo {
  declare ID: number;
  declare Name: string;
  declare Mass: number;
  declare Power: number;
  declare Radii: number;
  declare SpinV: number;
  declare SpinVA: number;
  declare Amount: number;
  declare Wind: number;
  declare Weight: number;
  declare DragIndex: number;
  declare Shake: boolean;
  declare ShootSound: string;
  declare BombSound: string;
  declare ActionType: number;
  declare blastOutID: number;
  declare craterID: number;
  declare FlyingPartical: number;
  declare attack: number;
  declare particalID: number;
  declare bombRect: Rectangle;

  constructor() {
    $init(this);
  }

  getCarrayBall(): Point {
    return new Point(0, 90);
  }

}
$class(BallInfo, "road7th.game.model.BallInfo", {
  fields(this: BallInfo) {
    this.ID = 2;
    this.Name ??= null;
    this.Mass = 1;
    this.Power ??= NaN;
    this.Radii ??= NaN;
    this.SpinV = 1000;
    this.SpinVA = 1;
    this.Amount = 1;
    this.Wind ??= 0;
    this.Weight ??= 0;
    this.DragIndex ??= 0;
    this.Shake ??= false;
    this.ShootSound ??= null;
    this.BombSound ??= null;
    this.ActionType ??= 0;
    this.blastOutID ??= 0;
    this.craterID ??= 0;
    this.FlyingPartical ??= 0;
    this.attack ??= 0;
    this.particalID ??= 0;
    this.bombRect = new Rectangle(-40, -40, 80, 80);
  },
  describe: "v:ID:int;v:Name:String;v:Mass:Number;v:Power:Number;v:Radii:Number;v:SpinV:Number;v:SpinVA:Number;v:Amount:Number;v:Wind:int;v:Weight:int;v:DragIndex:int;v:Shake:Boolean;v:ShootSound:String;v:BombSound:String;v:ActionType:int;v:blastOutID:int;v:craterID:int;v:FlyingPartical:int;v:attack:int;v:particalID:int;v:bombRect:flash.geom::Rectangle",
});
