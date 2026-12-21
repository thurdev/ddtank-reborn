// Gerado de `road7th/game/view/state/PowerStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ClassUtils } from "../../../utils/ClassUtils";
import { PromptManager } from "../prompt/PromptManager";
import { Point } from "@ddt/flash/geom/Point";
import { LivingEvent } from "../../../events/LivingEvent";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class PowerStrip extends Sprite {
  declare _powerStrip: Bitmap;
  declare _powerMask: Sprite;
  declare _powerEff: MovieClip;
  declare _self: LocalPlayer;
  declare _showNotMana: boolean;

  constructor(self: LocalPlayer) {
    super();
    $init(this);
    this._self = self;
    this._initUI();
    this._addEvt();
  }

  _initUI(): void {
    this._powerStrip = new Bitmap(ClassUtils.CreatInstance("asset.game.energy.back"));
    this._powerEff = ClassUtils.CreatInstance("asset.game.powerStripLightAssetII");
    this._powerMask = this._drawMask(this._powerStrip.width, this._powerStrip.height);
    this.addChild(this._powerStrip);
    this.addChild(this._powerEff);
    this.addChild(this._powerMask);
    this._powerStrip.mask = this._powerMask;
  }

  _drawMask(w: number, h: number): Sprite {
    w = +w; h = +h;
    var sp: Sprite = new Sprite();
    sp.graphics.beginFill(0, 0);
    sp.graphics.drawRect(0, 0, w, h);
    sp.graphics.endFill();
    return sp;
  }

  powerState(nowBlood: number, maxBlood: number): void {
    nowBlood |= 0; maxBlood |= 0;
    this._powerMask.width = nowBlood / maxBlood * this._powerStrip.width;
    this._powerMask.x = this._powerStrip.width - this._powerMask.width;
    this._powerEff.visible = nowBlood == maxBlood ? false : Boolean(true);
    if (this._showNotMana && nowBlood < maxBlood * 0.1) {
      this._showNotMana = false;
      this.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_NOTENOGH_MANA, true, new Point(-52, -154)));
    }
  }

  _addEvt(): void {
    this._self.addEventListener(LivingEvent.EnergyChanged, $m(this, "_energyChanged"));
  }

  _removeEvt(): void {
    this._self.removeEventListener(LivingEvent.EnergyChanged, $m(this, "_energyChanged"));
  }

  _energyChanged(e: LivingEvent): void {
    this.powerState(this._self.energy, 1000);
  }

  dispose(): void {
    if (Boolean(this._powerStrip.bitmapData)) {
      this._powerStrip.bitmapData.dispose();
    }
    if (Boolean(this._powerStrip.parent)) {
      this._powerStrip.parent.removeChild(this._powerStrip);
    }
    if (Boolean(this._powerMask.parent)) {
      this._powerMask.parent.removeChild(this._powerMask);
    }
    if (Boolean(this._powerEff.parent)) {
      this._powerEff.parent.removeChild(this._powerEff);
    }
    this._powerStrip = null;
    this._powerMask = null;
    this._powerEff = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(PowerStrip, "road7th.game.view.state.PowerStrip", {
  fields(this: PowerStrip) {
    this._powerStrip ??= null;
    this._powerMask ??= null;
    this._powerEff ??= null;
    this._self ??= null;
    this._showNotMana = true;
  },
});
