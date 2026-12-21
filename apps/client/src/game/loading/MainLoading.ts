// Gerado de `loading/MainLoading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $cls, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { GameMainState } from "../hamster/GameMainState";
import { Shape } from "@ddt/flash/display/Shape";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { Loading } from "../Loading";
import { TweenLite } from "../com/greensock/TweenLite";
import { Sine } from "../com/greensock/easing/Sine";
import { Event } from "@ddt/flash/events/Event";

export class MainLoading extends Sprite {
  declare _asset: Sprite;
  declare hammer: GameMainState;
  declare _blackShape: Shape;
  declare _progress: number;

  constructor() {
    super();
    $init(this);
    this._asset = new ($cls("asset.loading.MainLoadingAsset"))();
    this.addChild(this._asset);
    this.drawBlackShape();
    this.initHamster();
  }

  initHamster(): void {
    this.hammer = new GameMainState();
    this.hammer.x = 220;
    this.hammer.y = 75;
    this.hammer.scaleX = this.hammer.scaleY = 0.85;
    this.addChild(this.hammer);
  }

  drawBlackShape(): void {
    this._blackShape = new Shape();
    this._blackShape.graphics.beginFill(0, 1);
    this._blackShape.graphics.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    this._blackShape.graphics.endFill();
  }

  removeEvent(): void {
  }

  set progress(pg: number) {
    pg |= 0;
    var p: number = 0;
    if (this._asset == null) {
      return;
    }
    if (this._progress == pg) {
      this._asset["progressTxt"].text = this.frame + "%";
      if (this.frame >= this.getnextProgress()) {
        this._asset["progressItem"].stop();
      }
      return;
    }
    if (pg < 0) {
      pg = 0;
    }
    else if (p > 100) {
      pg == 100;
    }
    this._progress = pg;
    var n: number = 1;
    p = 0;
    var name: string = "";
    if (this._progress <= 40) {
      name = "File Game";
      p = int(this._progress / 40 * 100);
    }
    else if (this._progress < 75) {
      name = "Arquivo do sistema";
      p = int(this._progress % 5 / 5 * 100);
      if (p > 0) {
        p += this.random();
      }
      n = int((this._progress - 40) / 5 + 2);
    }
    else if (this._progress < 99) {
      name = "Modelo";
      p = int(this._progress % 5 / 5 * 100);
      if (p > 0) {
        p += this.random();
      }
      n = int((this._progress - 75) / 5 + 9);
    }
    else {
      name = "Modelo";
      p = 100;
      n = Loading.LOADER_TOTAL_NUM;
    }
    this._asset["loaderinfoTxt"].text = "Carregando" + "[" + name + "]" + ":   " + (n > 9 ? "" : " ") + n + "/" + Loading.LOADER_TOTAL_NUM;
    this._asset["progressTxt"].text = p + "%";
    this._asset["progressItem"].gotoAndPlay(p);
    if (this._progress >= 99) {
      this._asset["progressItem"].gotoAndStop(100);
    }
  }

  random(): number {
    return int(Math.random() * 4 - 8);
  }

  getnextProgress(): number {
    var p: number = 0;
    if (this._progress <= 40) {
      p = int(this._progress / 40 * 100 + 2);
    }
    else if (this._progress < 75) {
      p = int(this._progress % 5 / 5 * 100 + 16);
      if (p > 0) {
        p += this.random();
      }
    }
    else if (this._progress < 99) {
      p = int(this._progress % 5 / 5 * 100 + 16);
      if (p > 0) {
        p += this.random();
      }
    }
    else {
      p = 100;
    }
    return p;
  }

  get progress(): number {
    return this._progress;
  }

  set frame(value: number) {
    value |= 0;
    this._asset["progressItem"].gotoAndStop(value);
  }

  get frame(): number {
    return int(this._asset["progressItem"].currentFrame);
  }

  get clearCacheBtn(): Sprite {
    return this._asset["clearCacheBtn"];
  }

  dispose(): void {
    TweenLite.killTweensOf(this._blackShape);
    if (Boolean(this.hammer) && Boolean(this.hammer.parent)) {
      this.hammer.dispose();
    }
    this.hammer = null;
    this._blackShape = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
    this.removeChild(this._asset);
    this.removeEvent();
    this._asset = null;
  }

  hide(): void {
    this._blackShape.alpha = 0;
    this.addChild(this._blackShape);
    TweenLite.to(this._blackShape, 1, { "alpha": 1, "onComplete": $m(this, "onhideOver"), "ease": $m(Sine, "easeIn") });
  }

  show(): void {
    TweenLite.to(this._blackShape, 1, { "alpha": 1, "onComplete": $m(this, "onShowOver"), "ease": $m(Sine, "easeIn") });
  }

  onhideOver(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  onShowOver(): void {
    this.dispose();
  }

}
$class(MainLoading, "loading.MainLoading", {
  implements: [Disposeable],
  fields(this: MainLoading) {
    this._asset ??= null;
    this.hammer ??= null;
    this._blackShape ??= null;
    this._progress ??= 0;
  },
  describe: "a:progress:int:readwrite;a:frame:int:readwrite;a:clearCacheBtn:flash.display::Sprite:readonly",
});
