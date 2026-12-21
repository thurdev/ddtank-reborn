// Gerado de `effortView/movieClip/EffortHonorMovieClipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { EffortMovieClipView } from "./EffortMovieClipView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffortRewardInfo } from "../../ddt/data/effort/EffortRewardInfo";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import type { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class EffortHonorMovieClipView extends EffortMovieClipView {
  static readonly HONOR_MAX_FRAME: number = 59;

  constructor(param1: EffortInfo) {
    super(param1);
  }

  init(): void {
    var _loc2_: Point = null;
    this.buttonMode = true;
    this.mouseChildren = true;
    this.mouseEnabled = true;
    this._movieClipView = ComponentFactory.Instance.creat("asset.Effort.honorEffortMovieClipAsset");
    this.addChild(this._movieClipView);
    var _loc1_: number = 0;
    while (_loc1_ < this._info.effortRewardArray.length) {
      if (($as(this._info.effortRewardArray[_loc1_], EffortRewardInfo)).RewardType == 1) {
        this._movieClipView.honorText.text = EffortManager.Instance.splitTitle(($as(this._info.effortRewardArray[_loc1_], EffortRewardInfo)).RewardPara);
      }
      _loc1_++;
    }
    this._movieClipView.honorText.mouseEnabled = false;
    _loc2_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortMovieClipView.EffortMovieClipViewPos");
    this._movieClipView.x = _loc2_.x;
    this._movieClipView.y = _loc2_.y;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
    this._movieClipView.play();
    SoundManager.instance.play("121");
  }

  __cartoonFrameHandler(param1: Event): void {
    if (!this._movieClipView) {
      return;
    }
    if (this._movieClipView.currentFrame <= EffortHonorMovieClipView.HONOR_MAX_FRAME) {
      this.setAlpha();
    }
    if (this._movieClipView.currentFrame == this._movieClipView.totalFrames) {
      this.end();
      this.dispatchEvent(new Event(EffortMovieClipView.MOVIE_END));
    }
  }

  setAlpha(): void {
    if (this._movieClipView.currentFrame <= EffortMovieClipView.ALPHA_FRAME) {
      this._movieClipView.honorText.alpha = this.alphaArray[this._movieClipView.currentFrame];
    }
    else {
      this._movieClipView.honorText.alpha = 1;
    }
  }

}
$class(EffortHonorMovieClipView, "effortView.movieClip.EffortHonorMovieClipView");
