// Gerado de `com/pickgliss/ui/controls/alert/BaseAlerFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { Frame } from "../Frame";
import { ComponentFactory } from "../../ComponentFactory";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { StageReferance } from "../../../toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../utils/ObjectUtils";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { InteractiveEvent } from "../../../events/InteractiveEvent";
import { ComponentSetting } from "../../ComponentSetting";
import { FrameEvent } from "../../../events/FrameEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { TextButton } from "../TextButton";
import { Component } from "../../core/Component";
import type { BaseButton } from "../BaseButton";
import type { AlertInfo } from "../../vo/AlertInfo";

export class BaseAlerFrame extends Frame {
  declare _buttonToBottom: number;
  declare _cancelButton: BaseButton;
  declare _cancelButtonStyle: string;
  declare _info: AlertInfo;
  declare _sound: any;
  declare _submitButton: BaseButton;
  declare _submitButtonStyle: string;
  declare _isBand: boolean;

  static readonly P_buttonToBottom: string = "buttonToBottom";
  static readonly P_cancelButton: string = "submitButton";
  static readonly P_info: string = "info";
  static readonly P_submitButton: string = "submitButton";

  constructor() {
    super();
  }

  set buttonToBottom(param1: number) {
    param1 |= 0;
    if (this._buttonToBottom == param1) {
      return;
    }
    this._buttonToBottom = param1;
    this.onPropertiesChanged(BaseAlerFrame.P_buttonToBottom);
  }

  set cancelButtonEnable(param1: boolean) {
    this._cancelButton.enable = param1;
  }

  set cancelButtonStyle(param1: string) {
    if (this._cancelButtonStyle == param1) {
      return;
    }
    this._cancelButtonStyle = param1;
    this._cancelButton = ComponentFactory.Instance.creat(this._cancelButtonStyle);
    this.onPropertiesChanged(BaseAlerFrame.P_cancelButton);
  }

  dispose(): void {
    var _loc1_: DisplayObject = $as(StageReferance.stage.focus, DisplayObject);
    if (_loc1_ && this.contains(_loc1_)) {
      StageReferance.stage.focus = null;
    }
    if (this._submitButton) {
      this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
      ObjectUtils.disposeObject(this._submitButton);
      this._submitButton = null;
    }
    if (this._cancelButton) {
      this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCancelClick"));
      ObjectUtils.disposeObject(this._cancelButton);
      this._cancelButton = null;
    }
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    this._info = null;
    super.dispose();
  }

  get info(): AlertInfo {
    return this._info;
  }

  get isBand(): boolean {
    return this._isBand;
  }

  set isBand(param1: boolean) {
    this._isBand = param1;
  }

  set info(param1: AlertInfo) {
    if (this._info == param1) {
      return;
    }
    if (this._info) {
      this._info.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__onInfoChanged"));
    }
    this._info = param1;
    this._info.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__onInfoChanged"));
    this.onPropertiesChanged(BaseAlerFrame.P_info);
  }

  set submitButtonEnable(param1: boolean) {
    this._submitButton.enable = param1;
  }

  set submitButtonStyle(param1: string) {
    if (this._submitButtonStyle == param1) {
      return;
    }
    this._submitButtonStyle = param1;
    this._submitButton = ComponentFactory.Instance.creat(this._submitButtonStyle);
    this.onPropertiesChanged(BaseAlerFrame.P_submitButton);
  }

  __onCancelClick(param1: MouseEvent): void {
    if (this._sound != null) {
      ComponentSetting.PLAY_SOUND_FUNC(this._sound);
    }
    this.onResponse(FrameEvent.CANCEL_CLICK);
  }

  __onCloseClick(param1: MouseEvent): void {
    if (this._sound != null) {
      ComponentSetting.PLAY_SOUND_FUNC(this._sound);
    }
    super.__onCloseClick(param1);
  }

  __onKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER && this.enterEnable || param1.keyCode == Keyboard.ESCAPE && this.escEnable) {
      if (this._sound != null) {
        ComponentSetting.PLAY_SOUND_FUNC(this._sound);
      }
    }
    super.__onKeyDown(param1);
  }

  __onSubmitClick(param1: MouseEvent): void {
    if (this._sound != null) {
      ComponentSetting.PLAY_SOUND_FUNC(this._sound);
    }
    this.onResponse(FrameEvent.SUBMIT_CLICK);
  }

  addChildren(): void {
    super.addChildren();
    if (this._submitButton) {
      this.addChild(this._submitButton);
    }
    if (this._cancelButton) {
      this.addChild(this._cancelButton);
    }
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(BaseAlerFrame.P_info)) {
      this._sound = this._info.sound;
      this._escEnable = this._info.escEnable;
      this._enterEnable = this.info.enterEnable;
      this._titleText = this._info.title;
      this._changedPropeties.set(Frame.P_titleText, true);
      this._moveEnable = this._info.moveEnable;
      this._changedPropeties.set(Frame.P_moveEnable, true);
    }
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(BaseAlerFrame.P_info) || this._changedPropeties.get(BaseAlerFrame.P_submitButton) || this._changedPropeties.get(BaseAlerFrame.P_cancelButton)) {
      if (this._cancelButton && this._info) {
        this._cancelButton.visible = this._info.showCancel;
        this._cancelButton.enable = this._info.cancelEnabled;
        if ($is(this._cancelButton, TextButton)) {
          (this._cancelButton as TextButton).text = this._info.cancelLabel;
        }
        if (this._cancelButton.visible) {
          this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCancelClick"));
        }
      }
      if (this._submitButton && this._info) {
        this._submitButton.visible = this._info.showSubmit;
        this._submitButton.enable = this._info.submitEnabled;
        if ($is(this._submitButton, TextButton)) {
          (this._submitButton as TextButton).text = this._info.submitLabel;
        }
        if (this._submitButton.visible) {
          this._submitButton.addEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
        }
      }
    }
    if (this._changedPropeties.get(BaseAlerFrame.P_info) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(BaseAlerFrame.P_buttonToBottom)) {
      this.updatePos();
    }
  }

  onResponse(param1: number): void {
    param1 |= 0;
    if (this._info && this._info.autoDispose) {
      this.dispose();
    }
    super.onResponse(param1);
  }

  updatePos(): void {
    if (this._info == null) {
      return;
    }
    if (this._info.bottomGap) {
      this._buttonToBottom = int(this._info.bottomGap);
    }
    if (this._submitButton) {
      this._submitButton.y = this._height - this._submitButton.height - this._buttonToBottom;
    }
    if (this._cancelButton) {
      this._cancelButton.y = this._height - this._cancelButton.height - this._buttonToBottom;
    }
    if (this._info.showCancel || this._info.showSubmit) {
      if (this._info.customPos) {
        if (this._submitButton) {
          this._submitButton.x = this._info.customPos.x;
          this._submitButton.y = this._info.customPos.y;
          if (this._cancelButton) {
            this._cancelButton.x = this._info.customPos.x + this._cancelButton.width + this._info.buttonGape;
            this._cancelButton.y = this._info.customPos.y;
          }
        }
        else if (this._cancelButton) {
          this._cancelButton.x = this._info.customPos.x;
          this._cancelButton.y = this._info.customPos.y;
        }
      }
      else {
        if (this._info.autoButtonGape) {
          if (this._submitButton != null && this._cancelButton != null) {
            this._info.buttonGape = int((this._width - this._submitButton.width - this._cancelButton.width) / 2);
          }
        }
        if (!this._info.showCancel && this._submitButton) {
          this._submitButton.x = (this._width - this._submitButton.width) / 2;
        }
        else if (!this._info.showSubmit && this._cancelButton) {
          this._cancelButton.x = (this._width - this._cancelButton.width) / 2;
        }
        else if (this._cancelButton != null && this._submitButton != null) {
          this._submitButton.x = (this._width - this._submitButton.width - this._cancelButton.width - this._info.buttonGape) / 2;
          this._cancelButton.x = this._submitButton.x + this._submitButton.width + this._info.buttonGape;
        }
      }
    }
  }

  __onInfoChanged(param1: InteractiveEvent): void {
    this.onPropertiesChanged(BaseAlerFrame.P_info);
  }

}
$class(BaseAlerFrame, "com.pickgliss.ui.controls.alert.BaseAlerFrame", {
  fields(this: BaseAlerFrame) {
    this._buttonToBottom ??= 0;
    this._cancelButton ??= null;
    this._cancelButtonStyle ??= null;
    this._info ??= null;
    this._sound ??= undefined;
    this._submitButton ??= null;
    this._submitButtonStyle ??= null;
    this._isBand ??= false;
  },
  describe: "a:buttonToBottom:int:writeonly;a:cancelButtonEnable:Boolean:writeonly;a:cancelButtonStyle:String:writeonly;a:info:com.pickgliss.ui.vo::AlertInfo:readwrite;a:isBand:Boolean:readwrite;a:submitButtonEnable:Boolean:writeonly;a:submitButtonStyle:String:writeonly",
});
