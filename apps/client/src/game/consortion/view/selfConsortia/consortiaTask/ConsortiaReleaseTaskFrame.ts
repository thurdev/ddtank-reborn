// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaReleaseTaskFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ConsortionModelControl } from "../../../ConsortionModelControl";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { ServerConfigManager } from "../../../../ddt/manager/ServerConfigManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { ConsortiaTaskModel } from "./ConsortiaTaskModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { UpGradeLackRichesFrame } from "../UpGradeLackRichesFrame";

export class ConsortiaReleaseTaskFrame extends BaseAlerFrame {
  declare _arr: any[];

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.submitLabel = LanguageMgr.GetTranslation("consortia.task.releaseTable");
    _loc1_.showCancel = false;
    this.info = _loc1_;
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.conortion.releaseContent");
    this.addToContent(_loc2_);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (ConsortionModelControl.Instance.TaskModel.isHaveTask_noRelease) {
        ConsortionModelControl.Instance.TaskModel.isHaveTask_noRelease = false;
        ObjectUtils.disposeObject(this);
      }
      else {
        this.__okClick();
        ObjectUtils.disposeObject(this);
      }
    }
    else {
      ObjectUtils.disposeObject(this);
    }
  }

  __okClick(): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("consortia.task.okTable"), LanguageMgr.GetTranslation("consortia.task.OKContent", ServerConfigManager.instance.MissionRiches[PlayerManager.Instance.Self.consortiaInfo.Level - 1]), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.moveEnable = false;
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
  }

  _responseII(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.consortiaInfo.Riches < ServerConfigManager.instance.MissionRiches[PlayerManager.Instance.Self.consortiaInfo.Level - 1]) {
        this.__openRichesTip();
      }
      else {
        SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.RELEASE_TASK);
        SocketManager.Instance.out.sendReleaseConsortiaTask(ConsortiaTaskModel.SUMBIT_TASK);
        ObjectUtils.disposeObject(this);
      }
    }
    ObjectUtils.disposeObject($as(param1.currentTarget, BaseAlerFrame));
  }

  __openRichesTip(): void {
    SoundManager.instance.play("047");
    var _loc1_: UpGradeLackRichesFrame = ComponentFactory.Instance.creatComponentByStylename("upGradeLackRichesFrame");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortiaReleaseTaskFrame, "consortion.view.selfConsortia.consortiaTask.ConsortiaReleaseTaskFrame", {
  fields(this: ConsortiaReleaseTaskFrame) {
    this._arr ??= null;
    this._arr = [3, 3, 5, 5, 8, 8, 10, 10, 12, 12];
  },
});
