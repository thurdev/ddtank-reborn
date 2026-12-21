// Gerado de `ddt/manager/EffortMovieClipManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EffortMovieClipView } from "../../effortView/movieClip/EffortMovieClipView";
import { EffortHonorMovieClipView } from "../../effortView/movieClip/EffortHonorMovieClipView";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { EffortRewardInfo } from "../data/effort/EffortRewardInfo";
import type { EffortInfo } from "../data/effort/EffortInfo";
import type { Event } from "@ddt/flash/events/Event";

export class EffortMovieClipManager {
  declare infoQueue: any[];
  declare currentMoive: EffortMovieClipView;
  declare currentHonorMoive: EffortHonorMovieClipView;

  static _instance: EffortMovieClipManager = null;

  constructor() {
    $init(this);
    this.infoQueue = [];
  }

  static get Instance(): EffortMovieClipManager {
    if (EffortMovieClipManager._instance == null) {
      EffortMovieClipManager._instance = new EffortMovieClipManager();
    }
    return EffortMovieClipManager._instance;
  }

  addQueue(param1: EffortInfo): void {
    if (!this.infoQueue) {
      this.infoQueue = [];
    }
    if (this.infoQueue.length > 5) {
      return;
    }
    this.infoQueue.push(param1);
    if (StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW) {
      this.playMovie();
    }
  }

  show(): void {
    this.playMovie();
  }

  stop(): void {
    if (this.currentHonorMoive) {
      this.currentHonorMoive.removeEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__honorMovieEnd"));
      this.currentHonorMoive.dispose();
    }
    this.currentHonorMoive = null;
    if (this.currentMoive) {
      this.currentMoive.removeEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__movieEnd"));
      this.currentMoive.dispose();
    }
    this.currentMoive = null;
    this.infoQueue = null;
  }

  playMovie(): void {
    if (this.infoQueue && this.infoQueue[0]) {
      CacheSysManager.lock(CacheConsts.ALERT_IN_MOVIE);
      if (!this.currentMoive) {
        this.currentMoive = new EffortMovieClipView(this.infoQueue[0]);
        this.currentMoive.addEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__movieEnd"));
      }
    }
    else {
      this.movieEndHandler();
    }
  }

  playHonorMovie(): void {
    if (this.infoQueue && this.infoQueue[0]) {
      if (!this.currentHonorMoive) {
        this.currentHonorMoive = new EffortHonorMovieClipView(this.infoQueue[0]);
        this.currentHonorMoive.addEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__honorMovieEnd"));
      }
    }
    else {
      this.movieEndHandler();
    }
  }

  movieEndHandler(): void {
    CacheSysManager.unlock(CacheConsts.ALERT_IN_MOVIE);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_MOVIE, 1000);
  }

  __movieEnd(param1: Event): void {
    var _loc2_: number = 0;
    if (this.currentMoive) {
      this.currentMoive.removeEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__movieEnd"));
      this.currentMoive.dispose();
    }
    this.currentMoive = null;
    if (this.infoQueue[0] && this.infoQueue[0].effortRewardArray) {
      _loc2_ = 0;
      while (_loc2_ < this.infoQueue[0].effortRewardArray.length) {
        if (($as(this.infoQueue[0].effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 1) {
          this.playHonorMovie();
        }
        _loc2_++;
      }
    }
    else {
      this.infoQueue.shift();
      this.playMovie();
    }
  }

  __honorMovieEnd(param1: Event): void {
    if (this.currentHonorMoive) {
      this.currentHonorMoive.removeEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__honorMovieEnd"));
      this.currentHonorMoive.dispose();
    }
    this.currentHonorMoive = null;
    if (this.currentMoive) {
      this.currentMoive.removeEventListener(EffortMovieClipView.MOVIE_END, $m(this, "__movieEnd"));
      this.currentMoive.dispose();
    }
    this.currentMoive = null;
    this.infoQueue.shift();
    this.playMovie();
  }

}
$class(EffortMovieClipManager, "ddt.manager.EffortMovieClipManager", {
  fields(this: EffortMovieClipManager) {
    this.infoQueue ??= null;
    this.currentMoive ??= null;
    this.currentHonorMoive ??= null;
  },
});
