// Gerado de `effortView/movieClip/EffortMovieClipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AchievementPointView } from "../rightView/AchievementPointView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EffortManager } from "../../ddt/manager/EffortManager";
import type { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortMovieClipView extends Sprite {
  declare _info: EffortInfo;
  declare alphaArray: any[];
  declare _achievementPointView: AchievementPointView;
  declare _movieClipView: MovieClip;

  static readonly MAX_FRAME: number = 75;
  static readonly ALPHA_FRAME: number = 22;
  static readonly MOVIE_END: string = "MovieEnd";

  constructor(param1: EffortInfo) {
    super();
    $init(this);
    this._info = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc2_: Point = null;
    var _loc1_: Point = null;
    _loc2_ = null;
    this.buttonMode = true;
    this.mouseChildren = true;
    this.mouseEnabled = true;
    this._movieClipView = ComponentFactory.Instance.creat("asset.Effort.EffortMovieClipAsset");
    this.addChild(this._movieClipView);
    this._movieClipView.content_txt.text = this._info.Title;
    this._movieClipView.content_txt.mouseEnabled = false;
    this._achievementPointView = new AchievementPointView();
    this._achievementPointView.value = this._info.AchievementPoint;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortMovieClipView.AchievementPointView");
    this._achievementPointView.x = _loc1_.x;
    this._achievementPointView.y = _loc1_.y;
    this._movieClipView.addChild(this._achievementPointView);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortMovieClipView.EffortMovieClipViewPos");
    this._movieClipView.x = _loc2_.x;
    this._movieClipView.y = _loc2_.y;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
    this._movieClipView.play();
    SoundManager.instance.play("121");
  }

  initEvent(): void {
    this._movieClipView.addEventListener(Event.ENTER_FRAME, $m(this, "__cartoonFrameHandler"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__thisClick"));
  }

  __thisClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__thisClick"));
    if (!EffortManager.Instance.getMainFrameVisible()) {
      EffortManager.Instance.isSelf = true;
      EffortManager.Instance.switchVisible();
    }
  }

  __cartoonFrameHandler(param1: Event): void {
    if (!this._movieClipView) {
      return;
    }
    if (this._movieClipView.currentFrame <= EffortMovieClipView.MAX_FRAME) {
      this.setAlpha();
    }
    if (this._movieClipView.currentFrame == this._movieClipView.totalFrames) {
      this.end();
      this.dispatchEvent(new Event(EffortMovieClipView.MOVIE_END));
    }
  }

  end(): void {
    this._movieClipView.removeEventListener(Event.ENTER_FRAME, $m(this, "__cartoonFrameHandler"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__thisClick"));
    this._movieClipView.gotoAndStop(this._movieClipView.totalFrames);
    this.dispose();
  }

  setAlpha(): void {
    if (this._movieClipView.currentFrame <= EffortMovieClipView.ALPHA_FRAME) {
      this._movieClipView.content_txt.alpha = this.alphaArray[this._movieClipView.currentFrame];
      this._achievementPointView.alpha = Number(this.alphaArray[this._movieClipView.currentFrame]);
    }
    else {
      this._movieClipView.content_txt.alpha = 1;
      this._achievementPointView.alpha = 1;
    }
  }

  dispose(): void {
    if (this._achievementPointView && this._achievementPointView.parent) {
      this._achievementPointView.parent.removeChild(this._achievementPointView);
      this._achievementPointView.dispose();
      this._achievementPointView = null;
    }
    if (this._movieClipView && this._movieClipView.parent) {
      this._movieClipView.stop();
      this._movieClipView.parent.removeChild(this._movieClipView);
      this._movieClipView = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortMovieClipView, "effortView.movieClip.EffortMovieClipView", {
  implements: [Disposeable],
  fields(this: EffortMovieClipView) {
    this._info ??= null;
    this.alphaArray ??= null;
    this._achievementPointView ??= null;
    this._movieClipView ??= null;
    this.alphaArray = [0, 0, 0.2, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.66, 0.7, 0.7, 0.7, 0.65, 0.5, 0.4, 0.3, 0.4, 0.5, 0.6, 0.8, 1];
  },
});
