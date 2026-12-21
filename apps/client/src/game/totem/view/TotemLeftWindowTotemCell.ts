// Gerado de `totem/view/TotemLeftWindowTotemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TweenLite } from "../../com/greensock/TweenLite";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TotemLeftWindowTotemCell extends Sprite {
  declare level: number;
  declare index: number;
  declare isCurCanClick: boolean;
  declare isHasLighted: boolean;
  declare _halo: MovieClip;
  declare _bgIconSprite: Sprite;
  declare _ligthCross: MovieClip;

  constructor(param1: Bitmap, param2: Bitmap) {
    super();
    $init(this);
    this.mouseEnabled = false;
    this._bgIconSprite = new Sprite();
    param2.x = param1.x + 22;
    param2.y = param1.y + 3;
    this._bgIconSprite.addChild(param1);
    this._bgIconSprite.addChild(param2);
    this.addChild(this._bgIconSprite);
    this._halo = ComponentFactory.Instance.creat("asset.totem.totemPointHalo");
    this._halo.gotoAndStop(1);
    this._halo.x = 46;
    this._halo.y = 78;
    this._halo.scaleX = 0.8;
    this._halo.scaleY = 0.8;
    this._halo.mouseChildren = false;
    this._halo.mouseEnabled = false;
    this._halo.alpha = 0.2;
    this._halo.mc.gotoAndStop(1);
    this.addChildAt(this._halo, 0);
    this._ligthCross = ComponentFactory.Instance.creat("asset.totem.lightCross");
    this._ligthCross.gotoAndStop(1);
    this._ligthCross.alpha = 0;
    this._ligthCross.x = 44;
    this._ligthCross.y = 78;
    this._ligthCross.mouseChildren = false;
    this._ligthCross.mouseEnabled = false;
    this._ligthCross.scaleX = 1.6;
    this._ligthCross.scaleY = 2;
    this.addChild(this._ligthCross);
  }

  showLigthCross(): void {
    if (this._ligthCross) {
      TweenLite.to(this._ligthCross, 0.5, { "alpha": 1 });
    }
  }

  hideLigthCross(): void {
    if (this._ligthCross) {
      TweenLite.to(this._ligthCross, 0.5, { "alpha": 0 });
    }
  }

  get bgIconWidth(): number {
    return this._bgIconSprite.width;
  }

  setBgIconSpriteFilter(param1: any[]): void {
    this._bgIconSprite.filters = param1;
  }

  dimOutHalo(): void {
    if (this._halo) {
      TweenLite.to(this._halo, 0.5, { "alpha": 0.2, "scaleX": 0.8, "scaleY": 0.8, "onComplete": $m(this, "dimOutHaloCompleteHandler") });
    }
  }

  dimOutHaloCompleteHandler(): void {
    if (this._halo) {
      this._halo.mc.gotoAndStop(1);
    }
  }

  brightenHalo(): void {
    if (this._halo) {
      TweenLite.to(this._halo, 0.5, { "alpha": 1, "scaleX": 1, "scaleY": 1, "onComplete": $m(this, "brightenHaloCompleteHandler") });
    }
  }

  brightenHaloCompleteHandler(): void {
    if (this._halo) {
      this._halo.mc.gotoAndPlay(1);
    }
  }

  dispose(): void {
    if (this._halo) {
      this._halo.gotoAndStop(2);
      if (this._halo.parent) {
        this._halo.parent.removeChild(this._halo);
      }
      this._halo = null;
    }
    if (this._ligthCross) {
      this._ligthCross.gotoAndStop(2);
      if (this._ligthCross.parent) {
        this._ligthCross.parent.removeChild(this._ligthCross);
      }
      this._ligthCross = null;
    }
  }

}
$class(TotemLeftWindowTotemCell, "totem.view.TotemLeftWindowTotemCell", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowTotemCell) {
    this.level ??= 0;
    this.index ??= 0;
    this.isCurCanClick ??= false;
    this.isHasLighted ??= false;
    this._halo ??= null;
    this._bgIconSprite ??= null;
    this._ligthCross ??= null;
  },
  describe: "v:level:int;v:index:int;v:isCurCanClick:Boolean;v:isHasLighted:Boolean;a:bgIconWidth:Number:readonly",
});
