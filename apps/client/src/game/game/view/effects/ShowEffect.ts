// Gerado de `game/view/effects/ShowEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShowEffect extends Sprite {
  declare _type: string;
  declare _pic: DisplayObject;
  declare tmp: number;
  declare add: boolean;

  static GUARD: string = "guard";

  constructor(param1: string) {
    super();
    $init(this);
    this._type = param1;
    this.init();
  }

  init(): void {
    this.initPicture();
    this.addChild(this._pic);
    this.addEventListener(Event.ENTER_FRAME, $m(this, "enterFrameHandler"));
  }

  enterFrameHandler(param1: Event): void {
    if (this._pic.alpha > 0.95) {
      ++this.tmp;
      if (this.tmp == 20) {
        this.add = false;
        this._pic.alpha = 0.9;
      }
    }
    if (this._pic.alpha < 1) {
      if (this.add) {
        this._pic.y -= 8;
        this._pic.alpha += 0.22;
      }
      else {
        this._pic.y -= 6;
        this._pic.alpha -= 0.1;
      }
    }
    if (this._pic.alpha < 0.05) {
      this.dispose();
    }
  }

  initPicture(): void {
    switch (this._type) {
      case ShowEffect.GUARD:
        this._pic = $as(ComponentFactory.Instance.creatBitmap("asset.game.guardAsset"), Bitmap);
        break;
      default:
        this._pic = new MovieClip();
    }
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "enterFrameHandler"));
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._pic = null;
  }

}
$class(ShowEffect, "game.view.effects.ShowEffect", {
  implements: [Disposeable],
  fields(this: ShowEffect) {
    this._type ??= null;
    this._pic ??= null;
    this.tmp = 0;
    this.add = true;
  },
});
