// Gerado de `exitPrompt/MissionSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class MissionSprite extends Sprite {
  declare oldHeight: number;
  declare BG_X: number;
  declare BG_Y: number;
  declare BG_WIDTH: number;
  declare _arr: any[];

  constructor(param1: any[]) {
    super();
    $init(this);
    this._arr = param1;
    this._init(this._arr);
  }

  _init(param1: any[]): void {
    var _loc3_: ScaleBitmapImage = null;
    var _loc4_: FilterFrameText = null;
    var _loc5_: FilterFrameText = null;
    var _loc2_: number = 0;
    _loc3_ = null;
    _loc4_ = null;
    _loc5_ = null;
    _loc2_ = 0;
    while (_loc2_ < param1.length) {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.MissionText0");
      _loc4_.text = $as(param1[_loc2_][0], "String");
      _loc4_.y = _loc4_.height * _loc2_ * 3 / 2;
      this.addChild(_loc4_);
      _loc5_ = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.MissionText1");
      _loc5_.text = $as(param1[_loc2_][1], "String");
      _loc5_.y = _loc5_.height * _loc2_ * 3 / 2;
      this.addChild(_loc5_);
      _loc2_++;
    }
    this.oldHeight = int(this.height);
    _loc3_ = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.MissionBG");
    this.addChild(_loc3_);
    _loc3_.x = this.BG_X;
    _loc3_.y = this.BG_Y;
    _loc3_.width = this.BG_WIDTH;
    _loc3_.height = this.height - this.BG_Y;
    this.setChildIndex(_loc3_, 0);
  }

  get content(): any[] {
    return this._arr;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(MissionSprite, "exitPrompt.MissionSprite", {
  implements: [Disposeable],
  fields(this: MissionSprite) {
    this.oldHeight ??= 0;
    this.BG_X = 4;
    this.BG_Y = -37;
    this.BG_WIDTH = 315;
    this._arr ??= null;
  },
  describe: "v:oldHeight:int;c:BG_Y:int;a:content:Array:readonly",
});
