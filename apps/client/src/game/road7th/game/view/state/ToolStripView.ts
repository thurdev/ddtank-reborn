// Gerado de `road7th/game/view/state/ToolStripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BloodStrip } from "./BloodStrip";
import { PowerStrip } from "./PowerStrip";
import { ClassUtils } from "../../../utils/ClassUtils";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class ToolStripView extends Sprite {
  declare _bg: Bitmap;
  declare _bloodStrip: BloodStrip;
  declare _powerStrip: PowerStrip;
  declare _self: LocalPlayer;
  declare BLOOD_X: number;
  declare BLOOD_Y: number;
  declare POWER_X: number;
  declare POWER_Y: number;

  constructor(self: LocalPlayer) {
    super();
    $init(this);
    this._self = self;
    this._buildUI();
  }

  _buildUI(): void {
    this._bg = new Bitmap(ClassUtils.CreatInstance("asset.game.health.back"));
    this.addChild(this._bg);
    this._bloodStrip = new BloodStrip(this._self);
    this._bloodStrip.x = this.BLOOD_X;
    this._bloodStrip.y = this.BLOOD_Y;
    this.addChild(this._bloodStrip);
    this._bloodStrip.bloodState(this._self.blood, this._self.maxBlood);
    this._powerStrip = new PowerStrip(this._self);
    this._powerStrip.x = this.POWER_X;
    this._powerStrip.y = this.POWER_Y;
    this.addChild(this._powerStrip);
    this._powerStrip.powerState(100, 100);
  }

  changePower(nowBlood: number, maxBlood: number): void {
    nowBlood |= 0; maxBlood |= 0;
    this._powerStrip.powerState(nowBlood, maxBlood);
  }

  changeHP(nowBlood: number, maxBlood: number): void {
    nowBlood |= 0; maxBlood |= 0;
    this._bloodStrip.bloodState(nowBlood, maxBlood);
  }

  dispose(): void {
    if (Boolean(this._bg.bitmapData)) {
      this._bg.bitmapData.dispose();
    }
    if (Boolean(this._bg.parent)) {
      this._bg.parent.removeChild(this._bg);
    }
    this._bloodStrip.dispose();
    this._powerStrip.dispose();
    this._bg = null;
    this._bloodStrip = null;
    this._powerStrip = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(ToolStripView, "road7th.game.view.state.ToolStripView", {
  fields(this: ToolStripView) {
    this._bg ??= null;
    this._bloodStrip ??= null;
    this._powerStrip ??= null;
    this._self ??= null;
    this.BLOOD_X = 5;
    this.BLOOD_Y = 22;
    this.POWER_X = 6;
    this.POWER_Y = 5;
  },
});
