// Gerado de `game/view/playerThumbnail/HeadFigure.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Player } from "../../model/Player";
import { Living } from "../../model/Living";
import { Event } from "@ddt/flash/events/Event";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { PixelSnapping } from "@ddt/flash/display/PixelSnapping";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { SimpleBoss } from "../../model/SimpleBoss";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";

export class HeadFigure extends Sprite {
  declare _head: Bitmap;
  declare _info: Player;
  declare _width: number;
  declare _height: number;
  declare _living: Living;
  declare _isGray: boolean;

  constructor(param1: number, param2: number, param3: any = null) {
    param1 = +param1; param2 = +param2;
    super();
    $init(this);
    if ($is(param3, Player)) {
      this._info = $as(param3, Player);
      if (this._info && this._info.character) {
        this._info.character.addEventListener(Event.COMPLETE, $m(this, "bitmapChange"));
      }
    }
    else {
      this._living = $as(param3, Living);
      this._living.addEventListener(Event.COMPLETE, $m(this, "bitmapChange"));
    }
    this._width = param1;
    this._height = param2;
    this.initFigure();
    this.width = param1;
    this.height = param2;
  }

  initFigure(): void {
    if (this._living) {
      this._head = new Bitmap(this._living.thumbnail.clone(), "auto", true);
      this.addChild(this._head);
    }
    else if (this._info && this._info.character) {
      this.drawHead(this._info.character.characterBitmapdata);
      this.addChild(this._head);
    }
  }

  bitmapChange(param1: Event): void {
    if (!this._info || !this._info.character) {
      return;
    }
    this.drawHead(this._info.character.characterBitmapdata);
    if (this._isGray) {
      this.gray();
    }
  }

  drawHead(param1: BitmapData): void {
    if (param1 == null) {
      return;
    }
    if (this._head) {
      if (this._head.parent) {
        this._head.parent.removeChild(this._head);
      }
      this._head.bitmapData.dispose();
      this._head = null;
    }
    this._head = new Bitmap(new BitmapData(this._width, this._height, true, 0), PixelSnapping.AUTO, true);
    var _loc2_: Rectangle = this.getHeadRect();
    var _loc3_: Matrix = new Matrix();
    _loc3_.identity();
    _loc3_.scale(this._width / _loc2_.width, this._height / _loc2_.height);
    _loc3_.translate(-_loc2_.x * (this._width / _loc2_.width), -_loc2_.y * (this._height / _loc2_.height));
    this._head.bitmapData.draw(param1, _loc3_);
    this.addChild(this._head);
  }

  getHeadRect(): Rectangle {
    if (this._info == null) {
      if ($is(this._living, SimpleBoss)) {
        return new Rectangle(0, 0, 300, 300);
      }
      return new Rectangle(-2, -2, 80, 80);
    }
    if (this._info.playerInfo.getSuitsType() == 1) {
      return new Rectangle(21, 12, 167, 165);
    }
    return new Rectangle(16, 58, 170, 170);
  }

  gray(): void {
    if (this._head) {
      this._head.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
    }
    this._isGray = true;
  }

  dispose(): void {
    if (this._info) {
      if (this._info.character) {
        this._info.character.removeEventListener(Event.COMPLETE, $m(this, "bitmapChange"));
      }
    }
    if (this._head) {
      if (this._head.parent) {
        this._head.parent.removeChild(this._head);
      }
      this._head.bitmapData.dispose();
      this._head = null;
    }
    this._living = null;
    this._head = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HeadFigure, "game.view.playerThumbnail.HeadFigure", {
  implements: [Disposeable],
  fields(this: HeadFigure) {
    this._head ??= null;
    this._info ??= null;
    this._width ??= NaN;
    this._height ??= NaN;
    this._living ??= null;
    this._isGray = false;
  },
});
