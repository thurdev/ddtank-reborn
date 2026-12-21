// Gerado de `ddt/view/common/GradeContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";

export class GradeContainer extends Sprite {
  declare _timer: Timer;
  declare _grade: MovieClip;
  declare _topLayer: boolean;

  constructor(param1: boolean = false) {
    super();
    $init(this);
    this._topLayer = param1;
    this.init();
  }

  init(): void {
    this._timer = new Timer(6000, 1);
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
  }

  __timerComplete(param1: TimerEvent): void {
    this.clearGrade();
  }

  clearGrade(): void {
    if (this._grade != null) {
      if (this._grade.parent) {
        this._grade.stop();
        this._grade["lv_mc"]["lv_mc_init"]["video"].clear();
        this._grade.parent.removeChild(this._grade);
      }
      this._grade = null;
    }
    if (this._timer) {
      this._timer.stop();
    }
  }

  setGrade(param1: MovieClip): void {
    this.clearGrade();
    this._grade = param1;
    if (this._grade != null) {
      this._timer.reset();
      this._timer.start();
      this.addChild(this._grade);
    }
  }

  playerGrade(): void {
    var _loc1_: any = $as(ClassUtils.uiSourceDomain.getDefinition("asset.core.playerLevelUpFaileAsset"), "Class");
    var _loc2_: MovieClip = $as(new _loc1_(), MovieClip);
    this.setGrade(_loc2_);
  }

  dispose(): void {
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._timer = null;
    this.clearGrade();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GradeContainer, "ddt.view.common.GradeContainer", {
  fields(this: GradeContainer) {
    this._timer ??= null;
    this._grade ??= null;
    this._topLayer ??= false;
  },
});
