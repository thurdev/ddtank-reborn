// Gerado de `road7th/data/BallInfoFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { BallInfo } from "../game/model/BallInfo";
import { Rectangle } from "@ddt/flash/geom/Rectangle";

export class BallInfoFactory {
  constructor() {
    $init(this);
  }

  static createBallInfo(id: number): BallInfo {
    id |= 0;
    var fun: Function = $as(BallInfoFactory["ballInfo" + id], "Function");
    if (fun != null) {
      return BallInfoFactory["ballInfo" + id]();
    }
    return null;
  }

  static ballInfo121(): BallInfo {
    var ballInfo: any = null;
    ballInfo = new BallInfo();
    ballInfo.ID = 121;
    ballInfo.ShootSound = "029";
    ballInfo.BombSound = "089";
    ballInfo.particalID = 3;
    ballInfo.Mass = 10;
    ballInfo.Amount = 1;
    ballInfo.blastOutID = 121;
    ballInfo.craterID = 121;
    ballInfo.DragIndex = 1;
    ballInfo.FlyingPartical = 3;
    ballInfo.Power = 1;
    ballInfo.Radii = 55;
    ballInfo.SpinV = 180;
    ballInfo.SpinVA = 1;
    ballInfo.Weight = 70;
    ballInfo.Wind = 240;
    return ballInfo;
  }

  static createBombRect(baseRect: Rectangle, factor: number): Rectangle {
    factor = +factor;
    var rect: Rectangle = new Rectangle();
    rect.x = baseRect.x * factor;
    rect.y = baseRect.y * factor;
    rect.width = baseRect.width * factor;
    rect.height = baseRect.height * factor;
    return rect;
  }

}
$class(BallInfoFactory, "road7th.data.BallInfoFactory");
