// Gerado de `fightLib/command/PopupHFrameCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class PopupHFrameCommand extends BaseFightLibCommand {
  declare _infoString: string;
  declare _okLabel: string;
  declare _cancelLabel: string;
  declare _okCallBack: Function;
  declare _cancellCallBack: Function;
  declare _showOkBtn: boolean;
  declare _showCancelBtn: boolean;
  declare _alert: BaseAlerFrame;

  constructor(param1: string, param2: string = "", param3: Function = null, param4: string = "", param5: Function = null, param6: boolean = true, param7: boolean = false) {
    super();
    this._infoString = param1;
    this._okLabel = param2;
    this._cancelLabel = param4;
    this._okCallBack = param3;
    this._cancellCallBack = param5;
    this._showOkBtn = param6;
    this._showCancelBtn = param7;
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._cancellCallBack != null) {
          this._cancellCallBack.apply(null);
        }
        this.closeAlert();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this._okCallBack != null) {
          this._okCallBack.apply(null);
        }
        this.closeAlert();
    }
  }

  excute(): void {
    super.excute();
    var _loc1_: BaseAlerFrame = this._alert;
    this._alert = AlertManager.Instance.simpleAlert("", this._infoString, this._okLabel, this._cancelLabel, false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    this._alert.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    if (_loc1_ && _loc1_ != this._alert) {
      _loc1_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
      ObjectUtils.disposeObject(_loc1_);
    }
  }

  finish(): void {
    if (this._okCallBack != null) {
      this._okCallBack.apply(null);
    }
    this.closeAlert();
    super.finish();
  }

  undo(): void {
    this.closeAlert();
    super.undo();
  }

  dispose(): void {
    this._okCallBack = null;
    this._cancellCallBack = null;
    this._okLabel = null;
    this._cancelLabel = null;
    this.closeAlert();
  }

  closeFrame(): void {
  }

  closeAlert(): void {
    if (this._alert) {
      ObjectUtils.disposeObject(this._alert);
      this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
      this._alert = null;
    }
  }

}
$class(PopupHFrameCommand, "fightLib.command.PopupHFrameCommand", {
  fields(this: PopupHFrameCommand) {
    this._infoString ??= null;
    this._okLabel ??= null;
    this._cancelLabel ??= null;
    this._okCallBack ??= null;
    this._cancellCallBack ??= null;
    this._showOkBtn ??= false;
    this._showCancelBtn ??= false;
    this._alert ??= null;
  },
});
