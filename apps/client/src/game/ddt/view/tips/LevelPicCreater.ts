// Gerado de `ddt/view/tips/LevelPicCreater.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class LevelPicCreater {
  static readonly pathTip: string = "asset.core.leveltip.";
  static LEVELTIPCLASSES: any[] = ["Level_Tip_0", "Level_Tip_1", "Level_Tip_2", "Level_Tip_3", "Level_Tip_4", "Level_Tip_5", "Level_Tip_6", "Level_Tip_7", "Level_Tip_8", "Level_Tip_9"];

  constructor() {
    $init(this);
  }

  static creatLelvePic(param1: number): Sprite {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: Bitmap = null;
    var _loc6_: Bitmap = null;
    var _loc2_: Sprite = new Sprite();
    if (param1 < 10) {
      _loc2_.addChild(ComponentFactory.Instance.creatBitmap(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[param1]));
    }
    else if (param1 > 9) {
      _loc3_ = int(param1 / 10);
      _loc4_ = param1 % 10;
      _loc5_ = ComponentFactory.Instance.creatBitmap(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc3_]);
      _loc6_ = ComponentFactory.Instance.creatBitmap(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc4_]);
      _loc6_.x = _loc5_.width;
      _loc2_.addChild(_loc5_);
      _loc2_.addChild(_loc6_);
    }
    return _loc2_;
  }

  static creatLevelPicInContainer(param1: DisplayObjectContainer, param2: number, param3: number, param4: number, param5: boolean = true): void {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc7_: Bitmap = null;
    var _loc8_: Bitmap = null;
    var _loc6_: number = 0;
    _loc7_ = null;
    _loc8_ = null;
    if (param2 > 9) {
      _loc6_ = uint(Math.floor(param2 / 10));
      _loc7_ = ComponentFactory.Instance.creat(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc6_]);
      _loc7_.x = param3 - 4;
      _loc7_.y = param4;
      param1.addChild(_loc7_);
      _loc6_ = uint(param2 % 10);
      _loc8_ = ComponentFactory.Instance.creat(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc6_]);
      _loc8_.x = _loc7_.x + _loc7_.width - 3;
      _loc8_.y = _loc7_.y;
      param1.addChild(_loc8_);
    }
    else if (param5) {
      _loc6_ = 0;
      _loc7_ = ComponentFactory.Instance.creat(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc6_]);
      _loc7_.x = param3 - 4;
      _loc7_.y = param4;
      param1.addChild(_loc7_);
      _loc6_ = uint(param2);
      _loc8_ = ComponentFactory.Instance.creat(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc6_]);
      _loc8_.x = _loc7_.x + _loc7_.width - 3;
      _loc8_.y = _loc7_.y;
      param1.addChild(_loc8_);
    }
    else {
      _loc6_ = uint(param2);
      _loc8_ = ComponentFactory.Instance.creat(LevelPicCreater.pathTip + LevelPicCreater.LEVELTIPCLASSES[_loc6_]);
      _loc8_.x = param3;
      _loc8_.y = param4;
      param1.addChild(_loc8_);
    }
  }

}
$class(LevelPicCreater, "ddt.view.tips.LevelPicCreater");
