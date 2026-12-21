// Gerado de `baglocked/ExplainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { BaglockedManager } from "./BaglockedManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BagLockedController } from "./BagLockedController";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Event } from "@ddt/flash/events/Event";

export class ExplainFrame extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _delPassBtn: TextButton;
  declare _explainMap: Sprite;
  declare _removeLockBtn: TextButton;
  declare _setPassBtn: TextButton;
  declare _updatePassBtn: TextButton;

  constructor() {
    super();
  }

  set bagLockedController(param1: BagLockedController) {
    this._bagLockedController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    this._bagLockedController = null;
    ObjectUtils.disposeObject(this._explainMap);
    this._explainMap = null;
    ObjectUtils.disposeObject(this._setPassBtn);
    this._setPassBtn = null;
    ObjectUtils.disposeObject(this._delPassBtn);
    this._delPassBtn = null;
    ObjectUtils.disposeObject(this._removeLockBtn);
    this._removeLockBtn = null;
    ObjectUtils.disposeObject(this._updatePassBtn);
    this._updatePassBtn = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.BagLockedHelpFrame.titleText");
    this._explainMap = ComponentFactory.Instance.creatCustomObject("baglocked.explainText");
    this.addToContent(this._explainMap);
    this._setPassBtn = ComponentFactory.Instance.creat("baglocked.setPassBtn");
    this._setPassBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.setting");
    this.addToContent(this._setPassBtn);
    this._delPassBtn = ComponentFactory.Instance.creat("baglocked.delPassBtn");
    this._delPassBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.delete");
    this.addToContent(this._delPassBtn);
    this._removeLockBtn = ComponentFactory.Instance.creat("baglocked.removeLockBtn");
    this._removeLockBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.unlock");
    this.addToContent(this._removeLockBtn);
    this._updatePassBtn = ComponentFactory.Instance.creat("baglocked.updatePassBtn");
    this._updatePassBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.modify");
    this.addToContent(this._updatePassBtn);
    this._setPassBtn.visible = !PlayerManager.Instance.Self.bagPwdState;
    this._delPassBtn.visible = !this._setPassBtn.visible;
    this._removeLockBtn.enable = PlayerManager.Instance.Self.bagLocked;
    this._updatePassBtn.enable = PlayerManager.Instance.Self.bagPwdState;
    this.addEvent();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._bagLockedController.close();
    }
  }

  __setPassBtnClick(param1: Event): void {
    SoundManager.instance.play("008");
    if (!PlayerManager.Instance.Self.questionOne) {
      this._bagLockedController.openSetPassFrame1();
    }
    else {
      this._bagLockedController.openSetPassFrameNew();
    }
    this._bagLockedController.closeExplainFrame();
  }

  __delPassBtnClick(param1: Event): void {
    SoundManager.instance.play("008");
    this._bagLockedController.openDelPassFrame();
    this._bagLockedController.closeExplainFrame();
  }

  __removeLockBtnClick(param1: Event): void {
    SoundManager.instance.play("008");
    BaglockedManager.Instance.show();
    this._bagLockedController.close();
  }

  __updatePassBtnClick(param1: Event): void {
    SoundManager.instance.play("008");
    this._bagLockedController.openUpdatePassFrame();
    this._bagLockedController.closeExplainFrame();
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._setPassBtn.addEventListener(MouseEvent.CLICK, $m(this, "__setPassBtnClick"));
    this._delPassBtn.addEventListener(MouseEvent.CLICK, $m(this, "__delPassBtnClick"));
    this._removeLockBtn.addEventListener(MouseEvent.CLICK, $m(this, "__removeLockBtnClick"));
    this._updatePassBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updatePassBtnClick"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._setPassBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__setPassBtnClick"));
    this._delPassBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__delPassBtnClick"));
    this._removeLockBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__removeLockBtnClick"));
    this._updatePassBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updatePassBtnClick"));
  }

}
$class(ExplainFrame, "baglocked.ExplainFrame", {
  fields(this: ExplainFrame) {
    this._bagLockedController ??= null;
    this._delPassBtn ??= null;
    this._explainMap ??= null;
    this._removeLockBtn ??= null;
    this._setPassBtn ??= null;
    this._updatePassBtn ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
