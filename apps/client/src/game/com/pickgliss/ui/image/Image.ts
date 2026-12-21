// Gerado de `com/pickgliss/ui/image/Image.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class Image extends Component {
  declare _display: DisplayObject;
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _resourceLink: string;
  declare _scaleGridArgs: any[];
  declare _scaleGridString: string;

  static readonly BITMAP_IMAGE: number = 1;
  static readonly COMPONENT_IMAGE: number = 0;
  static readonly P_frameFilters: string = "frameFilters";
  static readonly P_reourceLink: string = "resourceLink";
  static readonly P_scale9Grid: string = "scale9Grid";

  constructor() {
    super();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._display);
    this._display = null;
    this._frameFilter = null;
    super.dispose();
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this.frameFilters = ComponentFactory.Instance.creatFrameFilters(this._filterString);
  }

  set frameFilters(param1: any[]) {
    if (this._frameFilter == param1) {
      return;
    }
    this._frameFilter = param1;
    this.onPropertiesChanged(Image.P_frameFilters);
  }

  get resourceLink(): string {
    return this._resourceLink;
  }

  set resourceLink(param1: string) {
    if (param1 == this._resourceLink) {
      return;
    }
    this._resourceLink = param1;
    this.onPropertiesChanged(Image.P_reourceLink);
  }

  get scaleGridString(): string {
    return this._scaleGridString;
  }

  set scaleGridString(param1: string) {
    if (param1 == this._scaleGridString) {
      return;
    }
    this._scaleGridString = param1;
    this._scaleGridArgs = ComponentFactory.parasArgs(this._scaleGridString);
    this.onPropertiesChanged(Image.P_scale9Grid);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    if (this._frameFilter == null || param1 <= 0 || param1 > this._frameFilter.length) {
      return;
    }
    this.filters = this._frameFilter[param1 - 1];
  }

  addChildren(): void {
    if (this._display) {
      this.addChild(this._display);
    }
  }

  get display(): DisplayObject {
    return this._display;
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Image.P_reourceLink)) {
      this.resetDisplay();
    }
    this.updateSize();
    if (this._changedPropeties.get(Image.P_scale9Grid)) {
      this.updateScale9Grid();
    }
    if (this._changedPropeties.get(Image.P_frameFilters) || this._changedPropeties.get(Image.P_reourceLink)) {
      this.setFilters();
    }
  }

  resetDisplay(): void {
    if (this._display) {
      this.removeChild(this._display);
    }
    this._display = ComponentFactory.Instance.creat(this._resourceLink);
    this._width = this._display.width;
    this._height = this._display.height;
    this._changedPropeties.set(Component.P_height, true);
    this._changedPropeties.set(Component.P_width, true);
  }

  setFilters(): void {
    if (this._frameFilter && this._display) {
      this._display.filters = this._frameFilter[0];
    }
  }

  updateScale9Grid(): void {
    var _loc1_: Rectangle = new Rectangle(0, 0, this._display.width, this._display.height);
    _loc1_.left = Number(this._scaleGridArgs[0]);
    _loc1_.top = Number(this._scaleGridArgs[1]);
    _loc1_.right = Number(this._scaleGridArgs[2]);
    _loc1_.bottom = Number(this._scaleGridArgs[3]);
    this._display.scale9Grid = _loc1_;
  }

  updateSize(): void {
    if (this._changedPropeties.get(Component.P_width)) {
      this._display.width = this._width;
    }
    if (this._changedPropeties.get(Component.P_height)) {
      this._display.height = this._height;
    }
  }

}
$class(Image, "com.pickgliss.ui.image.Image", {
  fields(this: Image) {
    this._display ??= null;
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._resourceLink ??= null;
    this._scaleGridArgs ??= null;
    this._scaleGridString ??= null;
  },
  describe: "a:filterString:String:writeonly;a:frameFilters:Array:writeonly;a:resourceLink:String:readwrite;a:scaleGridString:String:readwrite;a:display:flash.display::DisplayObject:readonly",
});
