// Gerado de `com/pickgliss/ui/controls/SelectedTextButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SelectedButton } from "./SelectedButton";
import { InnerRectangle } from "../../geom/InnerRectangle";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { ObjectUtils } from "../../utils/ObjectUtils";
import type { TextField } from "@ddt/flash/text/TextField";
import type { OuterRectPos } from "../../geom/OuterRectPos";
import type { Point } from "@ddt/flash/geom/Point";

export class SelectedTextButton extends SelectedButton {
  declare _selectedTextField: TextField;
  declare _unSelectedTextField: TextField;
  declare _text: string;
  declare _textStyle: string;
  declare _selectedBackgoundInnerRect: InnerRectangle;
  declare _unselectedBackgoundInnerRect: InnerRectangle;
  declare _backgoundInnerRectString: string;
  declare _unSelectedButtonOuterRectPosString: string;
  declare _unSelectedButtonOuterRectPos: OuterRectPos;

  static readonly P_backgoundInnerRect: string = "backgoundInnerRect";
  static readonly P_text: string = "text";
  static readonly P_selectedTextField: string = "selectedtextField";
  static readonly P_unSelectedTextField: string = "unselectedtextField";
  static readonly P_selected: string = "selected";
  static readonly P_unSelectedButtonOuterRectPos: string = "unSelectedButtonOuterRectPos";

  constructor() {
    super();
  }

  set unSelectedButtonOuterRectPosString(param1: string) {
    if (this._unSelectedButtonOuterRectPosString == param1) {
      return;
    }
    this._unSelectedButtonOuterRectPosString = param1;
    this._unSelectedButtonOuterRectPos = ClassUtils.CreatInstance("com.pickgliss.geom.OuterRectPos", ComponentFactory.parasArgs(this._unSelectedButtonOuterRectPosString));
    this.onPropertiesChanged("unSelectedButtonOuterRectPos");
  }

  set backgoundInnerRectString(param1: string) {
    if (this._backgoundInnerRectString == param1) {
      return;
    }
    this._backgoundInnerRectString = param1;
    var _loc2_: any[] = ComponentFactory.parasArgs(this._backgoundInnerRectString);
    if (_loc2_.length > 0 && _loc2_[0] != "") {
      this._selectedBackgoundInnerRect = ClassUtils.CreatInstance("com.pickgliss.geom.InnerRectangle", String(_loc2_[0]).split("|"));
    }
    if (_loc2_.length > 1 && _loc2_[1] != "") {
      this._unselectedBackgoundInnerRect = ClassUtils.CreatInstance("com.pickgliss.geom.InnerRectangle", String(_loc2_[1]).split("|"));
    }
    this.onPropertiesChanged("backgoundInnerRect");
  }

  dispose(): void {
    if (this._selectedTextField) {
      ObjectUtils.disposeObject(this._selectedTextField);
    }
    this._selectedTextField = null;
    if (this._unSelectedTextField) {
      ObjectUtils.disposeObject(this._unSelectedTextField);
    }
    this._unSelectedTextField = null;
    super.dispose();
  }

  set text(param1: string) {
    if (this._text == param1) {
      return;
    }
    this._text = param1;
    this.onPropertiesChanged("text");
  }

  set selectedTextField(param1: TextField) {
    if (this._selectedTextField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._selectedTextField);
    this._selectedTextField = param1;
    this.onPropertiesChanged("selectedtextField");
  }

  set unSelectedTextField(param1: TextField) {
    if (this._unSelectedTextField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._unSelectedTextField);
    this._unSelectedTextField = param1;
    this.onPropertiesChanged("unselectedtextField");
  }

  set textStyle(param1: string) {
    if (this._textStyle == param1) {
      return;
    }
    this._textStyle = param1;
    var _loc2_: any[] = ComponentFactory.parasArgs(param1);
    if (_loc2_.length > 0 && _loc2_[0] != "") {
      this.selectedTextField = ComponentFactory.Instance.creatComponentByStylename(_loc2_[0]);
    }
    if (_loc2_.length > 1 && _loc2_[1] != "") {
      this.unSelectedTextField = ComponentFactory.Instance.creatComponentByStylename(_loc2_[1]);
    }
  }

  addChildren(): void {
    super.addChildren();
    if (this._selectedTextField) {
      this.addChild(this._selectedTextField);
    }
    if (this._unSelectedTextField) {
      this.addChild(this._unSelectedTextField);
    }
  }

  set selected(param1: boolean) {
    super.selected = param1;
    if (this._selectedTextField) {
      this._selectedTextField.visible = param1;
    }
    if (this._unSelectedTextField) {
      this._unSelectedTextField.visible = !param1;
    }
    this.onPropertiesChanged("selected");
  }

  onProppertiesUpdate(): void {
    var _loc2_: any = null;
    var _loc1_: any = null;
    super.onProppertiesUpdate();
    if (this._selected && this._selectedTextField) {
      this._selectedTextField.text = this._text;
    }
    else if (!this._selected && this._unSelectedTextField) {
      this._unSelectedTextField.text = this._text;
    }
    if (this._autoSizeAble) {
      if (this._selected && this._selectedTextField) {
        _loc2_ = this._selectedBackgoundInnerRect.getInnerRect(this._selectedTextField.textWidth, this._selectedTextField.textHeight);
        this._width = this._selectedButton.width = Number(_loc2_.width);
        this._height = this._selectedButton.height = Number(_loc2_.height);
        this._selectedTextField.x = this._selectedBackgoundInnerRect.para1;
        this._selectedTextField.y = this._selectedBackgoundInnerRect.para3;
      }
      else if (!this._selected && this._unSelectedTextField) {
        this.upUnselectedButtonPos();
        _loc1_ = this._unselectedBackgoundInnerRect.getInnerRect(this._unSelectedTextField.textWidth, this._unSelectedTextField.textHeight);
        this._width = this._unSelectedButton.width = Number(_loc1_.width);
        this._height = this._unSelectedButton.height = Number(_loc1_.height);
        this._unSelectedTextField.x = this._unselectedBackgoundInnerRect.para1 + this._unSelectedButton.x;
        this._unSelectedTextField.y = this._unselectedBackgoundInnerRect.para3 + this._unSelectedButton.y;
      }
      else if (this._selected) {
        this._width = this._selectedButton.width;
        this._height = this._selectedButton.height;
      }
      else {
        this.upUnselectedButtonPos();
        this._width = this._unSelectedButton.width;
        this._height = this._unSelectedButton.height;
      }
    }
    else {
      this.upUnselectedButtonPos();
      this._selectedButton.width = this._unSelectedButton.width = this._width;
      this._selectedButton.height = this._unSelectedButton.height = this._height;
      if (this._selectedTextField) {
        this._selectedTextField.x = (this._width - this._selectedTextField.textWidth) / 2;
        this._selectedTextField.y = (this._height - this._selectedTextField.textHeight) / 2;
      }
      if (this._unSelectedTextField) {
        this._unSelectedTextField.x = (this._width - this._unSelectedTextField.textWidth) / 2;
        this._unSelectedTextField.y = (this._height - this._unSelectedTextField.textHeight) / 2;
      }
    }
  }

  upUnselectedButtonPos(): void {
    if (this._unSelectedButton == null || this._selectedButton == null) {
      return;
    }
    if (this._unSelectedButtonOuterRectPos == null) {
      return;
    }
    var _loc1_: Point = this._unSelectedButtonOuterRectPos.getPos(this._unSelectedButton.width, this._unSelectedButton.height, this._selectedButton.width, this._selectedButton.height);
    this._unSelectedButton.x = _loc1_.x;
    this._unSelectedButton.y = _loc1_.y;
  }

  get selected(): any { return super.selected; }
}
$class(SelectedTextButton, "com.pickgliss.ui.controls.SelectedTextButton", {
  fields(this: SelectedTextButton) {
    this._selectedTextField ??= null;
    this._unSelectedTextField ??= null;
    this._text = "";
    this._textStyle ??= null;
    this._selectedBackgoundInnerRect ??= null;
    this._unselectedBackgoundInnerRect ??= null;
    this._backgoundInnerRectString ??= null;
    this._unSelectedButtonOuterRectPosString ??= null;
    this._unSelectedButtonOuterRectPos ??= null;
    this._selectedBackgoundInnerRect = new InnerRectangle(0, 0, 0, 0, -1);
    this._unselectedBackgoundInnerRect = new InnerRectangle(0, 0, 0, 0, -1);
  },
  describe: "a:unSelectedButtonOuterRectPosString:String:writeonly;a:backgoundInnerRectString:String:writeonly;a:text:String:writeonly;a:selectedTextField:flash.text::TextField:writeonly;a:unSelectedTextField:flash.text::TextField:writeonly;a:textStyle:String:writeonly;a:selected:Boolean:writeonly",
});
