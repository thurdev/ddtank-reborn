// Gerado de `game/view/experience/ExpTypeTxt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ExpTweenManager } from "./ExpTweenManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";

export class ExpTypeTxt extends Sprite {
  declare _grayTxt: Bitmap;
  declare _lightTxt: Bitmap;
  declare _valueTxt: FilterFrameText;
  declare _value: number;
  declare _idx: number;
  declare _type: string;
  declare _movie: MovieClip;

  static readonly FIGHTING_EXP: string = "fightingExp";
  static readonly ATTATCH_EXP: string = "attatchExp";
  static readonly EXPLOIT_EXP: string = "exploitExp";

  constructor(param1: string, param2: number, param3: number = 0) {
    param2 |= 0; param3 = +param3;
    super();
    $init(this);
    this._idx = param2;
    this._type = param1;
    this._value = param3;
    this.init();
  }

  init(): void {
    var _loc1_: Point = null;
    switch (this._type) {
      case ExpTypeTxt.FIGHTING_EXP:
        this._grayTxt = ComponentFactory.Instance.creatBitmap("asset.experience.fightExpItemTxt_a" + String(this._idx));
        this._lightTxt = ComponentFactory.Instance.creatBitmap("asset.experience.fightExpItemTxt_b" + String(this._idx));
        this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("experience.expTypeTxt");
        break;
      case ExpTypeTxt.ATTATCH_EXP:
        if (this._idx == 7) {
          this._movie = ComponentFactory.Instance.creat("asset.expView.goForPowerMovieAsset");
          _loc1_ = ComponentFactory.Instance.creatCustomObject("gameOver.goForPowerPosition");
          this._movie.x = _loc1_.x;
          this._movie.y = _loc1_.y;
        }
        else if (this._idx == 8) {
          this._grayTxt = ComponentFactory.Instance.creatBitmap("asset.experience.exploitExpItemTxt_a4");
          this._lightTxt = ComponentFactory.Instance.creatBitmap("asset.experience.attachExpItemTxt_b" + String(this._idx));
        }
        else {
          this._grayTxt = ComponentFactory.Instance.creatBitmap("asset.experience.attachExpItemTxt_a" + String(this._idx));
          this._lightTxt = ComponentFactory.Instance.creatBitmap("asset.experience.attachExpItemTxt_b" + String(this._idx));
        }
        this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("experience.expTypeTxt");
        break;
      case ExpTypeTxt.EXPLOIT_EXP:
        this._grayTxt = ComponentFactory.Instance.creatBitmap("asset.experience.exploitExpItemTxt_a" + String(this._idx));
        this._lightTxt = ComponentFactory.Instance.creatBitmap("asset.experience.exploitExpItemTxt_b" + String(this._idx));
        this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("experience.exploitTypeTxt");
    }
    if (this._valueTxt) {
      this._valueTxt.alpha = 0;
    }
    if (this._grayTxt) {
      this.addChild(this._grayTxt);
    }
    if (Boolean(this.value)) {
      ExpTweenManager.Instance.appendTween(TweenLite.to(this._valueTxt, 0.15, { "y": "-30", "alpha": 1, "onStart": $m(this, "play") }));
      ExpTweenManager.Instance.appendTween(TweenLite.to(this._valueTxt, 0.3, { "y": "-20", "alpha": 0, "delay": 0.1 }));
    }
  }

  play(): void {
    SoundManager.instance.play("142");
    if (this._type == ExpTypeTxt.ATTATCH_EXP && this._idx == 7) {
      this._valueTxt.visible = false;
      if (this._movie) {
        this.addChild(this._movie);
        this._movie.play();
      }
    }
    else {
      this.addChild(this._lightTxt);
      this.addChild(this._valueTxt);
      this._grayTxt.parent.removeChild(this._grayTxt);
      if (this.value < 0) {
        this._valueTxt.text = String(this.value) + "  ";
      }
      else {
        this._valueTxt.text = "+" + String(this.value) + "  ";
      }
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get value(): number {
    return this._value;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._lightTxt);
    ObjectUtils.disposeObject(this._valueTxt);
    this._lightTxt = null;
    this._valueTxt = null;
    if (this._grayTxt) {
      ObjectUtils.disposeObject(this._grayTxt);
      this._grayTxt = null;
    }
    ObjectUtils.disposeObject(this._movie);
    this._movie = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpTypeTxt, "game.view.experience.ExpTypeTxt", {
  implements: [Disposeable],
  fields(this: ExpTypeTxt) {
    this._grayTxt ??= null;
    this._lightTxt ??= null;
    this._valueTxt ??= null;
    this._value ??= NaN;
    this._idx ??= 0;
    this._type ??= null;
    this._movie ??= null;
  },
  describe: "a:value:Number:readonly",
});
