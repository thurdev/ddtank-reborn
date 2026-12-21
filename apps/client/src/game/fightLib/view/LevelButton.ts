// Gerado de `fightLib/view/LevelButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $is } from "@ddt/flash/as3";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AddMovieEffect } from "../../com/pickgliss/effect/AddMovieEffect";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LevelButton extends BaseButton {
  declare _shineEffect: IEffect;
  declare _shine: boolean;
  declare _selected: boolean;
  declare _selectedBitmap: Bitmap;

  constructor() {
    super();
  }

  static createShineEffect(param1: LevelButton): IEffect {
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("fightLib.Lessons.LevelShinePosition");
    return EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, param1, "fightLib.Lessons.LevelShine", _loc2_);
  }

  init(): void {
    super.init();
    this._shineEffect = LevelButton.createShineEffect(this);
    this._selectedBitmap = ComponentFactory.Instance.creatBitmap("fightLib.Lessons.hardness.Selected");
    this.addChildAt(this._selectedBitmap, 0);
    this.enable = false;
  }

  dispose(): void {
    if (this._selectedBitmap) {
      ObjectUtils.disposeObject(this._selectedBitmap);
      this._selectedBitmap = null;
    }
    if (this._shineEffect) {
      EffectManager.Instance.removeEffect(this._shineEffect);
      this._shineEffect = null;
    }
    super.dispose();
  }

  set enable(param1: boolean) {
    if (this._enable != param1) {
      super.enable = param1;
      if (this._enable) {
        this.filters = null;
      }
      else {
        this.filters = [ComponentFactory.Instance.model.getSet("fightLib.Lessons.GrayFilter")];
      }
      if (this._shine) {
        this.shine = false;
      }
      if (this._selected) {
        this.selected = false;
      }
    }
  }

  get shine(): boolean {
    return this._shine;
  }

  set shine(param1: boolean) {
    var _loc2_: DisplayObject = null;
    if (this._shine != param1) {
      this._shine = param1;
      if (this._shine) {
        if (this._enable) {
          this._shineEffect.play();
        }
      }
      else {
        this._shineEffect.stop();
        for (_loc2_ of $each((this._shineEffect as AddMovieEffect).movie)) {
          if ($is(_loc2_, MovieClip)) {
            (_loc2_ as MovieClip).gotoAndStop(1);
          }
        }
      }
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected != param1) {
      this._selected = param1;
      this._selectedBitmap.visible = this._selected;
      this.setChildIndex(this._selectedBitmap, this.numChildren - 1);
    }
  }

  get enable(): any { return super.enable; }
}
$class(LevelButton, "fightLib.view.LevelButton", {
  fields(this: LevelButton) {
    this._shineEffect ??= null;
    this._shine = false;
    this._selected = false;
    this._selectedBitmap ??= null;
  },
  describe: "a:enable:Boolean:writeonly;a:shine:Boolean:readwrite;a:selected:Boolean:readwrite",
});
