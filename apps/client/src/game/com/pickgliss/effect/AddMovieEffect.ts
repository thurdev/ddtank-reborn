// Gerado de `com/pickgliss/effect/AddMovieEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseEffect } from "./BaseEffect";
import { IEffect } from "./IEffect";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ObjectUtils } from "../utils/ObjectUtils";
import { ComponentFactory } from "../ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class AddMovieEffect extends BaseEffect {
  declare _movies: DisplayObject[];
  declare _rectangles: Rectangle[];
  declare _data: any[];

  constructor(param1: number) {
    param1 |= 0;
    super(param1);
  }

  initEffect(param1: DisplayObject, param2: any[]): void {
    super.initEffect(param1, param2);
    this._data = param2;
    this.creatMovie();
  }

  get movie(): DisplayObject[] {
    return this._movies;
  }

  dispose(): void {
    super.dispose();
    var _loc1_: number = 0;
    while (_loc1_ < this._movies.length) {
      if ($is(this._movies[_loc1_], MovieClip)) {
        (this._movies[_loc1_] as MovieClip).stop();
      }
      if (this._movies[_loc1_]) {
        ObjectUtils.disposeObject(this._movies[_loc1_]);
      }
      _loc1_++;
    }
    this._movies = null;
  }

  play(): void {
    super.play();
    var _loc1_: number = 0;
    while (_loc1_ < this._movies.length) {
      if ($is(this._movies[_loc1_], MovieClip)) {
        (this._movies[_loc1_] as MovieClip).play();
      }
      if (this._target.parent) {
        this._target.parent.addChild(this._movies[_loc1_]);
      }
      this._movies[_loc1_].x = this._target.x;
      this._movies[_loc1_].y = this._target.y;
      if (this._rectangles.length - 1 >= _loc1_) {
        this._movies[_loc1_].x += this._rectangles[_loc1_].x;
        this._movies[_loc1_].y += this._rectangles[_loc1_].y;
      }
      _loc1_++;
    }
  }

  stop(): void {
    super.stop();
    var _loc1_: number = 0;
    while (_loc1_ < this._movies.length) {
      if ($is(this._movies[_loc1_], MovieClip)) {
        (this._movies[_loc1_] as MovieClip).stop();
      }
      if (this._movies[_loc1_].parent) {
        this._movies[_loc1_].parent.removeChild(this._movies[_loc1_]);
      }
      _loc1_++;
    }
  }

  creatMovie(): void {
    this._movies = [];
    this._rectangles = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._data.length) {
      if ($is(this._data[_loc1_], DisplayObject)) {
        this._movies.push(this._data[_loc1_]);
      }
      else if ($is(this._data[_loc1_], "String")) {
        this._movies.push(ComponentFactory.Instance.creat(this._data[_loc1_]));
      }
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._data.length) {
      if ($is(this._data[_loc2_], Point)) {
        this._rectangles.push(new Rectangle(this._data[_loc2_].x, this._data[_loc2_].y, 0, 0));
      }
      else if ($is(this._data[_loc2_], Rectangle)) {
        this._rectangles.push(this._data[_loc2_]);
      }
      _loc2_++;
    }
    var _loc3_: number = 0;
    while (_loc3_ < this._movies.length) {
      if ($is(this._movies[_loc3_], InteractiveObject)) {
        (this._movies[_loc3_] as InteractiveObject).mouseEnabled = false;
      }
      if ($is(this._movies[_loc3_], DisplayObjectContainer)) {
        (this._movies[_loc3_] as DisplayObjectContainer).mouseChildren = false;
        (this._movies[_loc3_] as DisplayObjectContainer).mouseEnabled = false;
      }
      _loc3_++;
    }
  }

}
$class(AddMovieEffect, "com.pickgliss.effect.AddMovieEffect", {
  implements: [IEffect],
  fields(this: AddMovieEffect) {
    this._movies ??= null;
    this._rectangles ??= null;
    this._data ??= null;
  },
  describe: "a:movie:__AS3__.vec::Vector.<flash.display::DisplayObject>:readonly",
});
