// Gerado de `noviceactivity/NoviceActivityFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { NoviceActivityLeftView } from "./NoviceActivityLeftView";
import { NoviceActivityRightView } from "./NoviceActivityRightView";
import { NoviceActivityManager } from "./NoviceActivityManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { NoviceActivityInfo } from "./NoviceActivityInfo";

export class NoviceActivityFrame extends Frame {
  declare _leftview: NoviceActivityLeftView;
  declare _rightview: NoviceActivityRightView;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    NoviceActivityManager.instance.currentRightType = 1;
    this._titleText = LanguageMgr.GetTranslation("noviceactivity.mainframe.title");
    this._leftview = new NoviceActivityLeftView();
    PositionUtils.setPos(this._leftview, "noviceactivity.mainframe.leftview.pos");
    this.addToContent(this._leftview);
    this._rightview = new NoviceActivityRightView();
    PositionUtils.setPos(this._rightview, "noviceactivity.mainframe.rightview.pos");
    this.addToContent(this._rightview);
    this._rightview.setInfo(NoviceActivityManager.instance.recordList[0], NoviceActivityManager.instance.list[0]);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  setRightView(param1: NoviceActivityInfo, param2: NoviceActivityInfo): void {
    if (this._rightview) {
      this._rightview.setInfo(param1, param2);
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    if (this._leftview) {
      ObjectUtils.disposeObject(this._leftview);
    }
    this._leftview = null;
    if (this._rightview) {
      ObjectUtils.disposeObject(this._rightview);
    }
    this._rightview = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NoviceActivityFrame, "noviceactivity.NoviceActivityFrame", {
  fields(this: NoviceActivityFrame) {
    this._leftview ??= null;
    this._rightview ??= null;
  },
});
