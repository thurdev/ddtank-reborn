// Gerado de `road7th/game/view/prompt/PromptView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PromptBaseView } from "./PromptBaseView";
import { Event } from "@ddt/flash/events/Event";
import { PromptManager } from "./PromptManager";
import { MoveView } from "./MoveView";
import { ClassUtils } from "../../../utils/ClassUtils";
import { Global } from "../../../core/Global";
import { SoundManager } from "../../../manager/SoundManager";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { setTimeout } from "@ddt/flash/utils/functions";
import { CanNotDoView } from "./CanNotDoView";
import { NotEnoghMana } from "./NotEnoghMana";
import type { Point } from "@ddt/flash/geom/Point";

export class PromptView {
  declare _viewDic: Dictionary;

  constructor() {
    $init(this);
  }

  showPrompt(num: number, isAutoDispose: boolean = false, point: Point = null, fun: Function = null): PromptBaseView {
    num |= 0;
    if (Boolean(this._viewDic.get(String(num)))) {
      this._viewDic.get(String(num)).dispose();
    }
    var viewBase: PromptBaseView = new PromptBaseView();
    this._viewDic.set(String(num), viewBase);
    viewBase.id = num;
    viewBase.isAutoDispose = isAutoDispose;
    viewBase.point = point;
    viewBase.completeFun = fun;
    viewBase.addEventListener(Event.COMPLETE, $m(this, "_viewBaseComplete"));
    switch (num) {
      case PromptManager.Instance.SHOW_MOVETO_LEFT:
      case PromptManager.Instance.SHOW_MOVETO_RIGHT:
        this._buildMoveToView(num, viewBase);
        break;
      case PromptManager.Instance.SHOW_MISSION_COMPLETE:
        this._buildMissionComplete(viewBase);
        break;
      case PromptManager.Instance.SHOW_BOGU_SPEAK_I:
        this._buildBoguSpeak("Atire em mim, não sabe atirar?", viewBase);
        break;
      case PromptManager.Instance.SHOW_MISSION_KILLBOGU:
        this._buildKillBoguInfo(viewBase);
        break;
      case PromptManager.Instance.SHOW_HOWTO_KILLBOGU_I:
        this._buildHowtoKillBogu("asset.trainer.mcEnergy", viewBase);
        break;
      case PromptManager.Instance.SHOW_INFO_YOUCANDO:
        this._buildYouCanDo(viewBase);
        break;
      case PromptManager.Instance.SHOW_INFO_YOUCANNOTDO:
        this._buildYouCanNotDo("Só pode usar no seu turno", viewBase);
        break;
      case PromptManager.Instance.SHOW_BOGU_SPEAK_II:
        this._buildBoguSpeak("Vou ficar mais longe, vamos ver se você acerta", viewBase);
        break;
      case PromptManager.Instance.SHOW_HOWTO_KILLBOGU_II:
        this._buildHowtoKillBogu("asset.trainer.mcBigEnergyAsset", viewBase);
        break;
      case PromptManager.Instance.SHOW_POWER_NOTENOGH:
        this._buildYouCanNotDo("energia insuficiente", viewBase);
        break;
      case PromptManager.Instance.SHOW_NOTENOGH_MANA:
        this._buildNotEnoghMana(viewBase);
    }
    return viewBase;
  }

  disposePrompt(num: number): void {
    num |= 0;
    if (Boolean(this._viewDic.get(String(num)))) {
      this._viewDic.get(String(num)).dispose();
    }
    this._viewDic.set(String(num), null);
  }

  _buildMoveToView(num: number, viewBase: PromptBaseView): void {
    num |= 0;
    viewBase.view = new MoveView(num);
  }

  _buildMissionComplete(viewBase: PromptBaseView): void {
    viewBase.view = ClassUtils.CreatInstance("game.trainer.achiveAsset");
    viewBase.view.addEventListener(Event.COMPLETE, $m(this, "_showMissionOKOver"));
    viewBase.view.x = Global.stageWidth / 2;
    viewBase.view.y = Global.stageHeight / 2;
    SoundManager.instance.play("018");
  }

  _showMissionOKOver(e: Event): void {
    (e.currentTarget as MovieClip).removeEventListener(Event.COMPLETE, $m(this, "_showMissionOKOver"));
    (e.currentTarget as MovieClip).stop();
    if (Boolean((e.currentTarget as MovieClip).parent)) {
      (e.currentTarget as MovieClip).parent.removeChild((e.currentTarget as MovieClip));
    }
  }

  _buildBoguSpeak(str: string, viewBase: PromptBaseView): void {
    var showOverFunc: Function = null;
    showOverFunc = (): void => {
      viewBase.view.dispatchEvent(new Event(Event.COMPLETE));
    };
    viewBase.view = ClassUtils.CreatInstance("ChatBall16000Trainer");
    viewBase.view["textFile"].text = str;
    viewBase.view["textFile"].mouseEnabled = false;
    setTimeout(showOverFunc, 3000);
  }

  _buildKillBoguInfo(viewBase: PromptBaseView): void {
    viewBase.view = ClassUtils.CreatInstance("asset.trainer.mcBeatBoguAsset");
    viewBase.view.addEventListener(Event.COMPLETE, $m(this, "_showKillBoguOver"));
  }

  _showKillBoguOver(e: Event): void {
    (e.currentTarget as MovieClip).removeEventListener(Event.COMPLETE, $m(this, "_showKillBoguOver"));
    (e.currentTarget as MovieClip).stop();
    if (Boolean((e.currentTarget as MovieClip).parent)) {
      (e.currentTarget as MovieClip).parent.removeChild((e.currentTarget as MovieClip));
    }
  }

  _buildHowtoKillBogu(str: string, viewBase: PromptBaseView): void {
    viewBase.view = ClassUtils.CreatInstance(str);
  }

  _buildYouCanDo(viewBase: PromptBaseView): void {
    viewBase.view = ClassUtils.CreatInstance("asset.game.TurnAsset");
  }

  _buildYouCanNotDo(str: string, viewBase: PromptBaseView): void {
    viewBase.view = new CanNotDoView(str);
  }

  _buildNotEnoghMana(viewBase: PromptBaseView): void {
    viewBase.view = new NotEnoghMana();
  }

  _viewBaseComplete(e: Event): void {
    var num: string = String((e.currentTarget as PromptBaseView).id);
    if (Boolean(this._viewDic.get(num).isAutoDispose)) {
      this._viewDic.get(num).dispose();
      this._viewDic.set(num, null);
    }
  }

  dispose(): void {
    var item: any = null;
    for (item of $each(this._viewDic)) {
      this._viewDic.get(item).dispose();
    }
  }

}
$class(PromptView, "road7th.game.view.prompt.PromptView", {
  fields(this: PromptView) {
    this._viewDic = new Dictionary();
  },
});
