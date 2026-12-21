// Gerado de `game/animations/ScaleEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TimelineMax } from "../../com/greensock/TimelineMax";
import { TweenProxy } from "../../com/greensock/TweenProxy";
import { BitmapUtils } from "../../ddt/utils/BitmapUtils";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Shape } from "@ddt/flash/display/Shape";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class ScaleEffect extends Sprite {
  declare src1: Bitmap;
  declare src2: Bitmap;
  declare mainTimeLine: TimelineMax;
  declare tp1: TweenProxy;
  declare tp2: TweenProxy;

  constructor(param1: number, param2: BitmapData, param3: number = 1) {
    param1 |= 0; param3 |= 0;
    var _loc4_: BitmapData = null;
    _loc4_ = null;
    super();
    $init(this);
    _loc4_ = param2.clone();
    BitmapUtils.reverseBtimapData(_loc4_);
    this.scaleX = param3;
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, 1000, 600);
    this.graphics.endFill();
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.mainTimeLine = new TimelineMax({ "useFrames": true });
    if (param1 == 1) {
      this.runScale(_loc4_);
    }
    else if (param1 == 2) {
      this.runDownToUp(_loc4_);
    }
    else if (param1 == 3) {
      this.runRightToLeft(_loc4_);
    }
    else if (param1 == 4) {
      this.centerToScale(_loc4_);
    }
  }

  runScale(param1: BitmapData): void {
    this.src1 = new Bitmap(param1, "auto", true);
    this.src2 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.addChild(this.src2);
    this.src1.filters = this.src2.filters = [new GlowFilter(16763904, 1, 38, 38, 0.3)];
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp2 = new TweenProxy(this.src2);
    this.tp2.registrationX = this.src2.width / 2;
    this.tp2.registrationY = this.src2.height / 2;
    this.tp1.x = this.tp2.x = -50;
    this.tp1.y = this.tp2.y = 750;
    this.tp1.alpha = this.tp2.alpha = 0;
    this.tp1.scaleX = this.tp1.scaleY = this.tp2.scaleX = this.tp2.scaleY = 1;
    var _loc2_: any[] = TweenMax.allTo([this.tp1, this.tp2], 4, { "x": 170, "y": 320, "alpha": 0.7, "scaleX": 1.6, "scaleY": 1.6 });
    var _loc3_: any[] = TweenMax.allTo([this.tp1, this.tp2], 30, { "scaleX": 1.7, "scaleY": 1.7, "x": 170, "y": 290 });
    var _loc4_: any[] = TweenMax.allTo([this.tp1, this.tp2], 4, { "scaleX": 3, "scaleY": 3, "alpha": 0 }, 1);
    this.mainTimeLine.appendMultiple(_loc2_);
    this.mainTimeLine.appendMultiple(_loc3_);
    this.mainTimeLine.appendMultiple(_loc4_);
  }

  runUpToDown(param1: BitmapData): void {
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(0, 1);
    _loc2_.graphics.drawRect(0, 0, 1000, 100);
    _loc2_.graphics.drawRect(0, 500, 1000, 100);
    _loc2_.graphics.endFill();
    this.src1 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp1.x = 250;
    this.tp1.y = 0;
    this.tp1.scale = 2;
    var _loc3_: any[] = TweenMax.allTo([this.tp1], 4, { "alpha": 1, "y": 250 });
    var _loc4_: any[] = TweenMax.allTo([this.tp1], 40, { "y": 290 });
    var _loc5_: any[] = TweenMax.allTo([this.tp1], 4, { "alpha": 0, "y": 700 });
    this.mainTimeLine.appendMultiple(_loc3_);
    this.mainTimeLine.appendMultiple(_loc4_);
    this.mainTimeLine.appendMultiple(_loc5_);
  }

  runRightToLeft(param1: BitmapData): void {
    this.src1 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp1.x = 1200;
    this.tp1.y = 270;
    this.tp1.alpha = 1;
    var _loc2_: TweenMax = TweenMax.to(this.tp1, 8, { "x": 170, "alpha": 1, "scaleX": 1.8, "scaleY": 1.8 });
    var _loc3_: TweenMax = TweenMax.to(this.tp1, 26, { "x": 150 });
    var _loc4_: TweenMax = TweenMax.to(this.tp1, 4, { "x": 0, "alpha": 0 });
    this.mainTimeLine.append(_loc2_);
    this.mainTimeLine.append(_loc3_);
    this.mainTimeLine.append(_loc4_);
  }

  changeRegist(): void {
    this.tp1.registrationX = this.src1.width;
    this.tp1.registrationY = this.src1.height;
  }

  runDownToUp(param1: BitmapData): void {
    this.src1 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp1.x = 170;
    this.tp1.y = 1000;
    this.tp1.scale = 2;
    var _loc2_: any[] = TweenMax.allTo([this.tp1], 4, { "alpha": 1, "y": 290 });
    var _loc3_: any[] = TweenMax.allTo([this.tp1], 22, { "y": 250 });
    var _loc4_: any[] = TweenMax.allTo([this.tp1], 4, { "alpha": 0, "y": -100 });
    this.mainTimeLine.appendMultiple(_loc2_, 8);
    this.mainTimeLine.appendMultiple(_loc3_);
    this.mainTimeLine.appendMultiple(_loc4_);
  }

  runLeftToRight(param1: BitmapData): void {
    this.src1 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp1.x = 0;
    this.tp1.y = 270;
    this.tp1.scaleY = 1.8;
    this.tp1.scaleX = 1.8;
    this.tp1.alpha = 0.5;
    var _loc2_: TweenMax = TweenMax.to(this.tp1, 3, { "x": 220, "alpha": 0.8 });
    var _loc3_: TweenMax = TweenMax.to(this.tp1, 24, { "scaleX": 2.1, "scaleY": 2.1, "x": 240 });
    var _loc4_: TweenMax = TweenMax.to(this.tp1, 5, { "scaleX": 4, "scaleY": 4, "alpha": 0 });
    this.mainTimeLine.append(_loc2_);
    this.mainTimeLine.append(_loc3_);
    this.mainTimeLine.append(_loc4_);
  }

  centerToScale(param1: BitmapData): void {
    this.src1 = new Bitmap(param1, "auto", true);
    this.src2 = new Bitmap(param1, "auto", true);
    this.addChild(this.src1);
    this.addChild(this.src2);
    this.src1.filters = this.src2.filters = [new GlowFilter(16763904, 1, 40, 40, 0.3)];
    this.tp1 = new TweenProxy(this.src1);
    this.tp1.registrationX = this.src1.width / 2;
    this.tp1.registrationY = this.src1.height / 2;
    this.tp2 = new TweenProxy(this.src2);
    this.tp2.registrationX = this.src2.width / 2;
    this.tp2.registrationY = this.src2.height / 2;
    this.tp1.x = this.tp2.x = 170;
    this.tp1.y = this.tp2.y = 270;
    this.tp1.scaleX = this.tp1.scaleY = this.tp2.scaleX = this.tp2.scaleY = 0;
    this.tp1.alpha = this.tp2.alpha = 0.2;
    var _loc2_: any[] = TweenMax.allTo([this.tp1, this.tp2], 6, { "scaleX": 2, "scaleY": 2, "alpha": 0.8 });
    var _loc3_: any[] = TweenMax.allTo([this.tp1, this.tp2], 28, { "scaleX": 2.2, "scaleY": 2.2 });
    var _loc4_: any[] = TweenMax.allTo([this.tp1, this.tp2], 4, { "scaleX": 3, "scaleY": 3, "alpha": 0 }, 2);
    this.mainTimeLine.appendMultiple(_loc2_);
    this.mainTimeLine.appendMultiple(_loc3_);
    this.mainTimeLine.appendMultiple(_loc4_);
  }

  dispose(): void {
    this.mainTimeLine.complete(true);
    this.mainTimeLine = null;
    this.tp1 = null;
    this.tp2 = null;
    if (this.src1) {
      if (this.src1.parent) {
        this.src1.parent.removeChild(this.src1);
      }
      try {
        this.src1.bitmapData.dispose();
      } catch (e: any) {
      }
      this.src1 = null;
    }
    if (this.src2) {
      if (this.src2.parent) {
        this.src2.parent.removeChild(this.src2);
      }
      try {
        this.src2.bitmapData.dispose();
      } catch (e: any) {
      }
      this.src2 = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ScaleEffect, "game.animations.ScaleEffect", {
  implements: [Disposeable],
  fields(this: ScaleEffect) {
    this.src1 ??= null;
    this.src2 ??= null;
    this.mainTimeLine ??= null;
    this.tp1 ??= null;
    this.tp2 ??= null;
  },
});
