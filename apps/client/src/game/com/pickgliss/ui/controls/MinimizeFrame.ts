// Gerado de `com/pickgliss/ui/controls/MinimizeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "./Frame";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { FrameEvent } from "../../events/FrameEvent";
import type { BaseButton } from "./BaseButton";
import type { InnerRectangle } from "../../geom/InnerRectangle";

export class MinimizeFrame extends Frame {
  declare _minimizeButton: BaseButton;
  declare _minimizeInnerRect: InnerRectangle;
  declare _minimizeRectString: string;
  declare _minimizeStyle: string;

  static readonly P_minimizeButton: string = "minimizeButton";
  static readonly P_minimizeRect: string = "minimizeInnerRect";

  constructor() {
    super();
  }

  addChildren(): void {
    super.addChildren();
    if (this._minimizeButton) {
      this.addChild(this._minimizeButton);
    }
  }

  set minimizeRectString(param1: string) {
    if (this._minimizeRectString == param1) {
      return;
    }
    this._minimizeRectString = param1;
    this._minimizeInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._minimizeRectString));
    this.onPropertiesChanged(Frame.P_closeInnerRect);
  }

  get minimizeButton(): BaseButton {
    return this._minimizeButton;
  }

  set minimizeButton(param1: BaseButton) {
    if (this._minimizeButton == param1) {
      return;
    }
    if (this._minimizeButton) {
      this._minimizeButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onMinimizeClick"));
      ObjectUtils.disposeObject(this._minimizeButton);
    }
    this._minimizeButton = param1;
    this.onPropertiesChanged(MinimizeFrame.P_minimizeButton);
  }

  set minimizeStyle(param1: string) {
    if (this._minimizeStyle == param1) {
      return;
    }
    this._minimizeStyle = param1;
    this.minimizeButton = ComponentFactory.Instance.creat(this._minimizeStyle);
  }

  updateMinimizePos(): void {
    if (this._minimizeButton && this._minimizeInnerRect) {
      DisplayUtils.layoutDisplayWithInnerRect(this._minimizeButton, this._minimizeInnerRect, this._width, this._height);
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(MinimizeFrame.P_minimizeButton)) {
      this._minimizeButton.addEventListener(MouseEvent.CLICK, $m(this, "__onMinimizeClick"));
    }
    if (this._changedPropeties.get(MinimizeFrame.P_minimizeButton) || this._changedPropeties.get(MinimizeFrame.P_minimizeRect)) {
      this.updateMinimizePos();
    }
  }

  __onMinimizeClick(param1: MouseEvent): void {
    this.onResponse(FrameEvent.MINIMIZE_CLICK);
  }

  dispose(): void {
    super.dispose();
    if (this._minimizeButton) {
      this._minimizeButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onMinimizeClick"));
      ObjectUtils.disposeObject(this._minimizeButton);
    }
    this._minimizeButton = null;
  }

}
$class(MinimizeFrame, "com.pickgliss.ui.controls.MinimizeFrame", {
  fields(this: MinimizeFrame) {
    this._minimizeButton ??= null;
    this._minimizeInnerRect ??= null;
    this._minimizeRectString ??= null;
    this._minimizeStyle ??= null;
  },
  describe: "a:minimizeRectString:String:writeonly;a:minimizeButton:com.pickgliss.ui.controls::BaseButton:readwrite;a:minimizeStyle:String:writeonly",
});
