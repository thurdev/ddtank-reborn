// Gerado de `game/view/experience/ExpResultSeal.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";

export class ExpResultSeal extends Sprite {
  declare _luckyShapes: DisplayObject[];
  declare _luckyExp: boolean;
  declare _luckyOffer: boolean;
  declare _bitmap: Bitmap;
  declare _starMc: MovieClip;
  declare _effectMc: MovieClip;
  declare _result: string;

  static readonly WIN: string = "win";
  static readonly LOSE: string = "lose";

  constructor(param1: string = "lose", param2: boolean = false, param3: boolean = false) {
    super();
    $init(this);
    this._result = param1;
    this._luckyExp = param2;
    this._luckyOffer = param3;
    this.init();
  }

  init(): void {
    PositionUtils.setPos(this, "experience.ResultSealPos");
    if (this._result == ExpResultSeal.WIN) {
      this._bitmap = ComponentFactory.Instance.creatBitmap("asset.experience.rightViewWin");
      this._starMc = ComponentFactory.Instance.creat("experience.WinStar");
      this._effectMc = ComponentFactory.Instance.creat("experience.WinEffectLight");
      this.addChild(this._starMc);
      this.addChildAt(this._effectMc, 0);
    }
    else {
      this._bitmap = ComponentFactory.Instance.creatBitmap("asset.experience.rightViewLose");
    }
    this.addChild(this._bitmap);
    if (this._luckyExp) {
      this._luckyShapes.push(ComponentFactory.Instance.creat("asset.expView.LuckyExp"));
    }
    if (this._luckyOffer) {
      this._luckyShapes.push(ComponentFactory.Instance.creat("asset.expView.LuckyOffer"));
    }
    var _loc1_: Point = ComponentFactory.Instance.creat("experience.ResultSealLuckyLeft");
    var _loc2_: number = 0;
    while (_loc2_ < this._luckyShapes.length) {
      this._luckyShapes[_loc2_].x = _loc1_.x + _loc2_ * 124;
      this.addChild(this._luckyShapes[_loc2_]);
      _loc2_++;
    }
  }

  dispose(): void {
    if (this._starMc && this._starMc.parent) {
      this._starMc.parent.removeChild(this._starMc);
    }
    if (this._effectMc && this._effectMc.parent) {
      this._effectMc.parent.removeChild(this._effectMc);
    }
    this._starMc = null;
    this._effectMc = null;
    if (this._bitmap) {
      ObjectUtils.disposeObject(this._bitmap);
      this._bitmap = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    var _loc1_: DisplayObject = this._luckyShapes.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._luckyShapes.shift();
    }
  }

}
$class(ExpResultSeal, "game.view.experience.ExpResultSeal", {
  implements: [Disposeable],
  fields(this: ExpResultSeal) {
    this._luckyShapes ??= null;
    this._luckyExp ??= false;
    this._luckyOffer ??= false;
    this._bitmap ??= null;
    this._starMc ??= null;
    this._effectMc ??= null;
    this._result ??= null;
    this._luckyShapes = [];
  },
});
