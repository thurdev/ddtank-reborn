// Gerado de `roomLoading/view/RoomLoadingVersusItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Sine } from "../../com/greensock/easing/Sine";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class RoomLoadingVersusItem extends Sprite {
  declare _gameType: Bitmap;
  declare _versusMc: MovieClip;
  declare _hexagram: MovieClip;
  declare _gameMode: number;
  declare _glowFilter: GlowFilter;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._gameMode = param1;
    this.init();
  }

  init(): void {
    this._glowFilter = new GlowFilter();
    this._hexagram = ComponentFactory.Instance.creat("asset.roomLoading.Hexagram");
    this._versusMc = ComponentFactory.Instance.creat("asset.roomLoading.VersusAnimation");
    PositionUtils.setPos(this._hexagram, "asset.roomLoading.HexagramPos");
    PositionUtils.setPos(this._versusMc, "asset.roomLoading.VersusAnimationPos");
    this.addChild(this._hexagram);
    this.addChild(this._versusMc);
    this.createGameModeTxt();
  }

  addEffect(): void {
    TweenMax.to(this._glowFilter, 0.45, { "startAt": { "blurX": 0, "blurY": 0, "color": 16763904, "strength": 0 }, "blurX": 5, "blurY": 5, "color": 16737792, "strength": 0.6, "yoyo": true, "repeat": -1, "ease": $m(Sine, "easeOut"), "onUpdate": $m(this, "updateFilter") });
  }

  updateFilter(): void {
    this._gameType.filters = [this._glowFilter];
  }

  createGameModeTxt(): void {
    switch (this._gameMode) {
      case 0:
      case 4:
      case 9:
      case 11:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_0");
        break;
      case 1:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_1");
        break;
      case 2:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_2");
        break;
      case 7:
      case 10:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_7");
        break;
      case 8:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_8");
        break;
      case 12:
      case 13:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_12");
        break;
      case 15:
      case 16:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_14");
        break;
      default:
        this._gameType = ComponentFactory.Instance.creatBitmap("asset.roomLoading.GameMode_0");
    }
    if (this._gameType) {
      this.addChild(this._gameType);
    }
  }

  dispose(): void {
    if (this._gameType) {
      TweenMax.killTweensOf(this._gameType);
    }
    if (this._glowFilter) {
      TweenMax.killTweensOf(this._glowFilter);
    }
    if (this._gameType) {
      this._gameType.filters = null;
    }
    ObjectUtils.disposeAllChildren(this);
    this._gameType = null;
    this._glowFilter = null;
    this._versusMc = null;
    this._hexagram = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingVersusItem, "roomLoading.view.RoomLoadingVersusItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingVersusItem) {
    this._gameType ??= null;
    this._versusMc ??= null;
    this._hexagram ??= null;
    this._gameMode ??= 0;
    this._glowFilter ??= null;
  },
});
