// Gerado de `road7th/game/view/state/BloodStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TextField } from "@ddt/flash/text/TextField";
import { ClassUtils } from "../../../utils/ClassUtils";
import { LivingEvent } from "../../../events/LivingEvent";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { TextFormatAlign } from "@ddt/flash/text/TextFormatAlign";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class BloodStrip extends Sprite {
  declare _HPStrip: Bitmap;
  declare _HPmask: Sprite;
  declare _HPTxt: TextField;
  declare _self: LocalPlayer;

  constructor(self: LocalPlayer) {
    super();
    $init(this);
    this._self = self;
    this._initUI();
    this._addEvent();
  }

  _initUI(): void {
    this._HPStrip = new Bitmap(ClassUtils.CreatInstance("asset.game.blood.SelfBack"));
    this.addChild(this._HPStrip);
    this._HPmask = this._drawMask(this._HPStrip.width, this._HPStrip.height);
    this._HPmask.x = this._HPStrip.x;
    this._HPmask.y = this._HPStrip.y - 1;
    this.addChild(this._HPmask);
    this._HPStrip.mask = this._HPmask;
    this._HPTxt = new TextField();
    this._HPTxt.defaultTextFormat = this._buildFormat();
    this._HPTxt.filters = [this._buildFilter()];
    this._HPTxt.mouseEnabled = false;
    this._HPTxt.width = 46;
    this._HPTxt.height = 18;
    this._HPTxt.x = 40;
    this.addChild(this._HPTxt);
  }

  _addEvent(): void {
    this._self.addEventListener(LivingEvent.BloodChanged, $m(this, "_bloodChanged"));
  }

  _bloodChanged(e: LivingEvent): void {
    this.bloodState(this._self.blood, this._self.maxBlood);
  }

  _drawMask(w: number, h: number): Sprite {
    w = +w; h = +h;
    var sp: Sprite = new Sprite();
    sp.graphics.beginFill(0, 0);
    sp.graphics.drawRect(0, 0, w, h);
    sp.graphics.endFill();
    return sp;
  }

  _buildFormat(): TextFormat {
    var format: TextFormat = new TextFormat();
    format.font = "Arial";
    format.color = 16777215;
    format.size = 12;
    format.bold = true;
    format.align = TextFormatAlign.CENTER;
    return format;
  }

  _buildFilter(): GlowFilter {
    return new GlowFilter(0, 1, 4, 4, 10);
  }

  bloodState(nowBlood: number, maxBlood: number): void {
    nowBlood |= 0; maxBlood |= 0;
    this._HPmask.width = nowBlood / maxBlood * this._HPStrip.width;
    this._HPmask.x = this._HPStrip.width - this._HPmask.width;
    this._HPTxt.text = String(nowBlood);
  }

  dispose(): void {
    if (Boolean(this._HPStrip.bitmapData)) {
      this._HPStrip.bitmapData.dispose();
    }
    if (Boolean(this._HPStrip.parent)) {
      this._HPStrip.parent.removeChild(this._HPStrip);
    }
    if (Boolean(this._HPmask.parent)) {
      this._HPmask.parent.removeChild(this._HPmask);
    }
    if (Boolean(this._HPTxt.parent)) {
      this._HPTxt.parent.removeChild(this._HPTxt);
    }
    this._HPStrip = null;
    this._HPmask = null;
    this._HPTxt = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(BloodStrip, "road7th.game.view.state.BloodStrip", {
  fields(this: BloodStrip) {
    this._HPStrip ??= null;
    this._HPmask ??= null;
    this._HPTxt ??= null;
    this._self ??= null;
  },
});
