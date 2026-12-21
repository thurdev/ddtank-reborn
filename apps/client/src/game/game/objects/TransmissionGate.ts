// Gerado de `game/objects/TransmissionGate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, Class } from "@ddt/flash/as3";
import { SimpleObject } from "./SimpleObject";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { LabyrinthManager } from "../../labyrinth/LabyrinthManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { Timer } from "@ddt/flash/utils/Timer";
import type { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TransmissionGate extends SimpleObject {
  declare _lightColor: ColorTransform;
  declare _normalColor: ColorTransform;
  declare _tipData: any;
  declare _tipDirction: string;
  declare _tipGapV: number;
  declare _tipGapH: number;
  declare _tipStyle: string;
  declare _timer: Timer;

  constructor(param1: number, param2: number, param3: string, param4: string) {
    param1 |= 0; param2 |= 0;
    super(param1, param2, param3, param4);
    this._canCollided = true;
    this.setCollideRect(-50, -100, 50, 100);
    this.getCollideRect();
    this._lightColor = new ColorTransform();
    this._lightColor.redOffset = 0;
    this._lightColor.greenOffset = 145;
    this._lightColor.blueOffset = 239;
    this._normalColor = new ColorTransform();
    this.mouseChildren = true;
    this.mouseEnabled = true;
    this.buttonMode = false;
    this.tipStyle = "ddt.view.tips.OneLineTip";
    this.tipDirctions = "4";
    this.tipGapV = 90;
    this.tipGapH = -20;
    if (LabyrinthManager.Instance.model.currentFloor == 30) {
      this.tipData = LanguageMgr.GetTranslation("game.objects.TransmissionGate.tips");
    }
    else {
      this.tipData = LanguageMgr.GetTranslation("game.objects.TransmissionGate.tipsII");
    }
    ShowTipManager.Instance.addTip(this);
  }

  __timerComplete(param1: TimerEvent): void {
    GameInSocketOut.sendGameSkipNext(0);
  }

  creatMovie(param1: string): void {
    var _loc2_: any = $as(ModuleLoader.getDefinition(this.m_model), "Class");
    if (_loc2_) {
      this.m_movie = new _loc2_();
      this.m_movie.scaleY = 1.7;
      this.m_movie.scaleX = 1.7;
      this.m_movie.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onOver"));
      this.m_movie.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onOut"));
      this.m_movie.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
      this.addChild(this.m_movie);
    }
  }

  __onClick(param1: MouseEvent): void {
  }

  __onOut(param1: MouseEvent): void {
    if (this.m_movie && this.m_movie.transform) {
      this.m_movie.transform.colorTransform = this._normalColor;
    }
  }

  __onOver(param1: MouseEvent): void {
    if (this.m_movie && this.m_movie.transform) {
      this.m_movie.transform.colorTransform = this._lightColor;
    }
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    if (this.m_movie) {
      this.m_movie.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onOver"));
      this.m_movie.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onOut"));
    }
    super.dispose();
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (this._tipData == param1) {
      return;
    }
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirction;
  }

  set tipDirctions(param1: string) {
    if (this._tipDirction == param1) {
      return;
    }
    this._tipDirction = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    if (this._tipGapV == param1) {
      return;
    }
    this._tipGapV = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    if (this._tipGapH == param1) {
      return;
    }
    this._tipGapH = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    if (this._tipStyle == param1) {
      return;
    }
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(TransmissionGate, "game.objects.TransmissionGate", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: TransmissionGate) {
    this._lightColor ??= null;
    this._normalColor ??= null;
    this._tipData ??= null;
    this._tipDirction ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
    this._tipStyle ??= null;
    this._timer ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite;a:tipStyle:String:readwrite",
});
