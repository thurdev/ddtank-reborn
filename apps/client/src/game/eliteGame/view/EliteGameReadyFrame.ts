// Gerado de `eliteGame/view/EliteGameReadyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Timer } from "@ddt/flash/utils/Timer";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { EliteGameController } from "../EliteGameController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";

export class EliteGameReadyFrame extends Frame {
  declare _firstLine: FilterFrameText;
  declare _mapNameTitle: FilterFrameText;
  declare _mapName: FilterFrameText;
  declare _timeTitle: FilterFrameText;
  declare _time: FilterFrameText;
  declare _readyTip: FilterFrameText;
  declare _readyBtn: TextButton;
  declare _leftTime: number;
  declare _timer: Timer;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("eliteGame.readyFrame.title");
    this._firstLine = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.firstLine");
    this._mapNameTitle = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.mapNameTitle");
    this._mapName = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.mapName");
    this._timeTitle = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.timeTitle");
    this._time = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.time");
    this._readyTip = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.readyTip");
    this._readyBtn = ComponentFactory.Instance.creatComponentByStylename("eliteGame.readyFrame.readyBtn");
    this.addToContent(this._firstLine);
    this.addToContent(this._mapNameTitle);
    this.addToContent(this._mapName);
    this.addToContent(this._timeTitle);
    this.addToContent(this._time);
    this.addToContent(this._readyTip);
    this.addToContent(this._readyBtn);
    this._firstLine.text = LanguageMgr.GetTranslation("eliteGame.readyFrame.firstLine");
    this._mapNameTitle.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.map");
    this._mapName.text = LanguageMgr.GetTranslation("tank.manager.MapManager.random");
    this._timeTitle.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.huihetime");
    this._time.text = "10" + LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.second");
    this._readyTip.text = LanguageMgr.GetTranslation("eliteGame.readyFrame.alert", this._leftTime);
    this._readyBtn.text = LanguageMgr.GetTranslation("eliteGame.readyFrame.readyOk");
    this._timer = new Timer(1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerhandler"));
    this._timer.start();
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._readyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __timerhandler(param1: TimerEvent): void {
    --this._leftTime;
    this._readyTip.text = LanguageMgr.GetTranslation("eliteGame.readyFrame.alert", this._leftTime);
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    EliteGameController.Instance.joinChampionEliteGame();
    this.dispose();
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    EliteGameController.Instance.setReadyFrame();
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerhandler"));
    this._timer = null;
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._readyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    if (this._firstLine) {
      ObjectUtils.disposeObject(this._firstLine);
    }
    this._firstLine = null;
    if (this._mapNameTitle) {
      ObjectUtils.disposeObject(this._mapNameTitle);
    }
    this._mapNameTitle = null;
    if (this._mapName) {
      ObjectUtils.disposeObject(this._mapName);
    }
    this._mapName = null;
    if (this._timeTitle) {
      ObjectUtils.disposeObject(this._timeTitle);
    }
    this._timeTitle = null;
    if (this._time) {
      ObjectUtils.disposeObject(this._time);
    }
    this._time = null;
    if (this._readyTip) {
      ObjectUtils.disposeObject(this._readyTip);
    }
    this._readyTip = null;
    if (this._readyBtn) {
      ObjectUtils.disposeObject(this._readyBtn);
    }
    this._readyBtn = null;
    super.dispose();
  }

}
$class(EliteGameReadyFrame, "eliteGame.view.EliteGameReadyFrame", {
  fields(this: EliteGameReadyFrame) {
    this._firstLine ??= null;
    this._mapNameTitle ??= null;
    this._mapName ??= null;
    this._timeTitle ??= null;
    this._time ??= null;
    this._readyTip ??= null;
    this._readyBtn ??= null;
    this._leftTime = 30;
    this._timer ??= null;
  },
});
