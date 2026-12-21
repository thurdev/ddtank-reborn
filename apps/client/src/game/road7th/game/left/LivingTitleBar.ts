// Gerado de `road7th/game/left/LivingTitleBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { TextField } from "@ddt/flash/text/TextField";
import { TeamUtils } from "../../utils/TeamUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { GradientType } from "@ddt/flash/display/GradientType";
import type { Living } from "../model/Living";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class LivingTitleBar extends Sprite {
  declare _living: Living;
  declare _textField: TextField;
  declare _color: number;

  static readonly w: number = 180;
  static readonly h: number = 20;
  static readonly ellipse: number = 6;

  constructor(living: Living) {
    var $pre__living: Living = null;
    $pre__living = living;
    super(...$pre(new.target, { "_living": $pre__living }, []) as []);
    $init(this);
    this._color = TeamUtils.getTeamColor(living.team);
    this.configUI();
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  configUI(): void {
    var format: TextFormat = new TextFormat("Arial", 12, 16777215);
    this._textField = new TextField();
    this._textField.defaultTextFormat = format;
    this._textField.filters = [new GlowFilter(0, 1, 4, 4, 8)];
    this._textField.text = this._living.name;
    this._textField.x = 2;
    this._textField.autoSize = "left";
    this.addChild(this._textField);
    this.drawBackground();
  }

  dispose(): void {
    if (Boolean(this._textField) && Boolean(this._textField.parent)) {
      this._textField.parent.removeChild(this._textField);
    }
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  drawBackground(): void {
    var pen: Graphics = this.graphics;
    var mat: Matrix = new Matrix();
    mat.createGradientBox(LivingTitleBar.w, LivingTitleBar.h);
    pen.beginGradientFill(GradientType.LINEAR, [this._color, this._color], [1, 0], [0, 255], mat);
    pen.moveTo(0, LivingTitleBar.h);
    pen.lineTo(0, LivingTitleBar.ellipse);
    pen.curveTo(0, 0, LivingTitleBar.ellipse, 0);
    pen.lineTo(LivingTitleBar.w, 0);
    pen.lineTo(LivingTitleBar.w, LivingTitleBar.h);
    pen.endFill();
  }

}
$class(LivingTitleBar, "road7th.game.left.LivingTitleBar", {
  implements: [Disposeable],
  fields(this: LivingTitleBar) {
    this._living ??= null;
    this._textField ??= null;
    this._color ??= 0;
  },
});
