// Gerado de `game/view/smallMap/GameTurnButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre } from "@ddt/flash/as3";
import { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class GameTurnButton extends TextButton {
  declare _turnShine: MovieClipWrapper;
  declare _container: DisplayObjectContainer;
  declare isFirst: boolean;

  constructor(param1: DisplayObjectContainer) {
    var $pre__container: DisplayObjectContainer = null;
    $pre__container = param1;
    super(...$pre(new.target, { "_container": $pre__container }, []) as []);
  }

  init(): void {
    var _loc1_: MovieClip = null;
    super.init();
    _loc1_ = ComponentFactory.Instance.creat("asset.game.smallmap.TurnShine");
    _loc1_.x = 29;
    _loc1_.y = 9;
    this._turnShine = new MovieClipWrapper(_loc1_);
  }

  shine(): void {
    if (this.parent == null && this._container) {
      this._container.addChild(this);
    }
    if (this._turnShine && this._turnShine.movie) {
      this.addChildAt(this._turnShine.movie, 0);
      this._turnShine.addEventListener(Event.COMPLETE, $m(this, "__shineComplete"));
      this._turnShine.gotoAndPlay(1);
    }
  }

  __shineComplete(param1: Event): void {
    this._turnShine.removeEventListener(Event.COMPLETE, $m(this, "__shineComplete"));
    if (this._turnShine.movie.parent) {
      this._turnShine.movie.parent.removeChild(this._turnShine.movie);
    }
  }

  get width(): number {
    if (this._back) {
      return this._back.width;
    }
    return 60;
  }

  dispose(): void {
    this._container = null;
    if (this._turnShine) {
      this._turnShine.removeEventListener(Event.COMPLETE, $m(this, "__shineComplete"));
      ObjectUtils.disposeObject(this._turnShine);
      this._turnShine = null;
    }
    super.dispose();
  }

  set width(value: any) { super.width = value; }
}
$class(GameTurnButton, "game.view.smallMap.GameTurnButton", {
  fields(this: GameTurnButton) {
    this._turnShine ??= null;
    this._container ??= null;
    this.isFirst = true;
  },
  describe: "v:isFirst:Boolean;a:width:Number:readonly",
});
