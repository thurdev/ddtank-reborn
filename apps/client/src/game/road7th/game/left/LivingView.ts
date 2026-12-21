// Gerado de `road7th/game/left/LivingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Shape } from "@ddt/flash/display/Shape";
import { LivingTitleBar } from "./LivingTitleBar";
import { ClassUtils } from "../../utils/ClassUtils";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Living } from "../model/Living";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class LivingView extends Sprite {
  declare _living: Living;
  declare _movie: MovieClip;
  declare _livingShape: Shape;
  declare _title: LivingTitleBar;

  constructor(living: Living) {
    var $pre__living: Living = null;
    $pre__living = living;
    super(...$pre(new.target, { "_living": $pre__living }, []) as []);
    $init(this);
    this.configUI();
    this.drawLiving();
  }

  configUI(): void {
    this._movie = ClassUtils.CreatInstance("asset.game.LeftPlayerCiteAssetT");
    this.addChild(this._movie);
    this._livingShape = new Shape();
    this._livingShape.y = -5;
    this._movie["leftCite"].addChild(this._livingShape);
    this._title = new LivingTitleBar(this._living);
    this._movie["leftCite"].addChild(this._title);
  }

  enter(): void {
    this._movie.gotoAndPlay("in");
  }

  leaving(): void {
    this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frame"));
    this._movie.gotoAndPlay("out");
  }

  __frame(event: Event): void {
    if (this._movie.currentFrame >= this._movie.totalFrames) {
      this.stop();
    }
  }

  stop(): void {
    this._movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frame"));
    this.dispose();
  }

  drawLiving(): void {
    var shot: BitmapData = this._living.shot;
    var pen: Graphics = this._livingShape.graphics;
    pen.clear();
    pen.beginBitmapFill(shot);
    pen.drawRect(0, 0, shot.width, shot.height);
    pen.endFill();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._livingShape);
    this._livingShape = null;
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._movie);
    this._movie = null;
    this._living = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(LivingView, "road7th.game.left.LivingView", {
  implements: [Disposeable],
  fields(this: LivingView) {
    this._living ??= null;
    this._movie ??= null;
    this._livingShape ??= null;
    this._title ??= null;
  },
});
