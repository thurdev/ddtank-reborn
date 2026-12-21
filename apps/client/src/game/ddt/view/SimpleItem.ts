// Gerado de `ddt/view/SimpleItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SimpleItem extends Component {
  declare _backStyle: string;
  declare _foreStyle: string;
  declare _back: DisplayObject;
  declare _fore: DisplayObject[];
  declare _foreLinks: any[];

  static readonly P_backStyle: string = "backStyle";
  static readonly P_foreStyle: string = "foreStyle";

  constructor() {
    super();
  }

  init(): void {
    this._fore = [];
    this._foreLinks = new Array();
    super.init();
  }

  set backStyle(param1: string) {
    if (param1 == this._backStyle) {
      return;
    }
    this._backStyle = param1;
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
    }
    this._back = ComponentFactory.Instance.creat(this._backStyle);
    this.onPropertiesChanged(SimpleItem.P_backStyle);
  }

  set foreStyle(param1: string) {
    if (param1 == this._foreStyle) {
      return;
    }
    this._foreStyle = param1;
    this.clearObject();
    this._foreLinks = ComponentFactory.parasArgs(param1);
    this.onPropertiesChanged(SimpleItem.P_foreStyle);
  }

  clearObject(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._foreLinks.length) {
      if (this._foreLinks[_loc1_]) {
        ObjectUtils.disposeObject(this._foreLinks[_loc1_]);
      }
      _loc1_++;
    }
  }

  createObject(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._foreLinks.length) {
      _loc1_ = ComponentFactory.Instance.creat(this._foreLinks[_loc2_]);
      this._fore.push(_loc1_);
      _loc2_++;
    }
  }

  get foreItems(): DisplayObject[] {
    return this._fore;
  }

  get backItem(): DisplayObject {
    return this._back;
  }

  addChildren(): void {
    super.addChildren();
    if (this._back) {
      this.addChild(this._back);
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._fore.length) {
      this.addChild(this._fore[_loc1_]);
      _loc1_++;
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(SimpleItem.P_backStyle)) {
      if (this._back && (this._back.width > 0 || this._back.height > 0)) {
        this._width = this._back.width;
        this._height = this._back.height;
      }
    }
    if (this._changedPropeties.get(SimpleItem.P_foreStyle)) {
      this.createObject();
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._fore.length) {
      ObjectUtils.disposeObject(this._fore[_loc1_]);
      this._fore[_loc1_] = null;
      _loc1_++;
    }
    this._foreLinks = null;
    super.dispose();
  }

}
$class(SimpleItem, "ddt.view.SimpleItem", {
  fields(this: SimpleItem) {
    this._backStyle ??= null;
    this._foreStyle ??= null;
    this._back ??= null;
    this._fore ??= null;
    this._foreLinks ??= null;
  },
  describe: "a:backStyle:String:writeonly;a:foreStyle:String:writeonly;a:foreItems:__AS3__.vec::Vector.<flash.display::DisplayObject>:readonly;a:backItem:flash.display::DisplayObject:readonly",
});
