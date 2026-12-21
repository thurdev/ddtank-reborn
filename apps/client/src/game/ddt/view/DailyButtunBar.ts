// Gerado de `ddt/view/DailyButtunBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../manager/PathManager";
import { LanguageMgr } from "../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { SoundManager } from "../manager/SoundManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FeedbackManager } from "../../feedback/FeedbackManager";
import { UIModuleSmallLoading } from "./UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class DailyButtunBar extends Sprite {
  declare _inited: boolean;
  declare _downLoadClientBtn: SimpleBitmapButton;
  declare _complainBtn: SimpleBitmapButton;
  declare _dailyBtn: SimpleBitmapButton;
  declare _complainShineEffect: IEffect;

  static instance: DailyButtunBar = null;

  constructor() {
    super();
    $init(this);
    this._inited = false;
  }

  static get Insance(): DailyButtunBar {
    if (DailyButtunBar.instance == null) {
      DailyButtunBar.instance = new DailyButtunBar();
    }
    return DailyButtunBar.instance;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._dailyBtn);
    this._dailyBtn = null;
    ObjectUtils.disposeObject(this._downLoadClientBtn);
    this._downLoadClientBtn = null;
    ObjectUtils.disposeObject(this._complainBtn);
    this._complainBtn = null;
    if (this._complainShineEffect) {
      EffectManager.Instance.removeEffect(this._complainShineEffect);
      this._complainShineEffect = null;
    }
    this._inited = false;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  hide(): void {
    this.dispose();
  }

  initView(): void {
    var _loc1_: Rectangle = null;
    if (this._inited) {
      return;
    }
    this._dailyBtn = ComponentFactory.Instance.creatComponentByStylename("toolbar.ShortCutBtn");
    if (PathManager.shortCutEnable()) {
      this._dailyBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.shortcut");
      this.addChild(this._dailyBtn);
    }
    this._downLoadClientBtn = ComponentFactory.Instance.creatComponentByStylename("core.hall.clientDownloadBtn");
    this._downLoadClientBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.downLoadClient");
    if (PathManager.solveClientDownloadPath() != "") {
      if (!PathManager.shortCutEnable()) {
        this._downLoadClientBtn.y = this._dailyBtn.y;
      }
      this.addChild(this._downLoadClientBtn);
    }
    this._downLoadClientBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onActionClick"));
    if (PathManager.solveFeedbackEnable()) {
      this._complainBtn = ComponentFactory.Instance.creatComponentByStylename("toolbar.complainbtn");
      this.addChild(this._complainBtn);
      if (PathManager.solveClientDownloadPath() == "") {
        this._complainBtn.y -= 43;
      }
      _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.btnGlowRec");
      this._complainShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._complainBtn, "asset.feedback.btnGlow", _loc1_);
    }
    this.initEvent();
    this._inited = true;
  }

  __onActionClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    navigateToURL(new URLRequest(PathManager.solveClientDownloadPath()));
  }

  show(): void {
    this.initView();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, false, 0, false);
    if (FeedbackManager.instance.feedbackReplyData) {
      if (FeedbackManager.instance.feedbackReplyData.length <= 0) {
        this.setComplainGlow(false);
      }
      else {
        this.setComplainGlow(true);
      }
    }
  }

  setComplainGlow(param1: boolean): void {
    if (param1) {
      if (this._complainShineEffect) {
        this._complainShineEffect.play();
      }
    }
    else if (this._complainShineEffect) {
      this._complainShineEffect.stop();
    }
  }

  __onComplainClick(param1: MouseEvent): void {
    var event: MouseEvent = param1;
    SoundManager.instance.play("015");
    try {
      FeedbackManager.instance.show();
      return;
    } catch (e: any) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.FEEDBACK);
      return;
    }
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FEEDBACK) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __complainShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.FEEDBACK) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__complainShow"));
      UIModuleSmallLoading.Instance.hide();
      FeedbackManager.instance.show();
    }
  }

  __onShortCutClick(param1: MouseEvent): void {
    SoundManager.instance.play("015");
    var _loc2_: string = PathManager.solveLogin();
    var _loc3_: string = escape(_loc2_);
    if (ExternalInterface.available) {
      ExternalInterface.call("setFlashCall");
    }
    navigateToURL(new URLRequest("CreatShortCut.ashx?gameurl=" + _loc3_), "_blank");
  }

  initEvent(): void {
    if (this._dailyBtn) {
      this._dailyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onShortCutClick"));
    }
    if (PathManager.solveFeedbackEnable()) {
      this._complainBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onComplainClick"));
    }
  }

  removeEvent(): void {
    if (this._dailyBtn != null) {
      this._dailyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onShortCutClick"));
    }
    if (PathManager.solveFeedbackEnable()) {
      if (this._complainBtn != null) {
        this._complainBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onComplainClick"));
      }
    }
    if (this._downLoadClientBtn) {
      this._downLoadClientBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onActionClick"));
    }
  }

}
$class(DailyButtunBar, "ddt.view.DailyButtunBar", {
  implements: [Disposeable],
  fields(this: DailyButtunBar) {
    this._inited ??= false;
    this._downLoadClientBtn ??= null;
    this._complainBtn ??= null;
    this._dailyBtn ??= null;
    this._complainShineEffect ??= null;
  },
});
