// Gerado de `com/pickgliss/ui/core/Component.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "./Disposeable";
import { ITipedDisplay } from "./ITipedDisplay";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { ComponentEvent } from "../../events/ComponentEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_ShowTipManager from "../ShowTipManager";
let ShowTipManager!: typeof $lazy_ShowTipManager.ShowTipManager; type ShowTipManager = $lazy_ShowTipManager.ShowTipManager;
$late(() => { ShowTipManager = $cls("com.pickgliss.ui.ShowTipManager"); });

export class Component extends Sprite {
  declare _bitmapdata: BitmapData;
  declare _changeCount: number;
  declare _changedPropeties: Dictionary;
  declare _height: number;
  declare _id: number;
  declare _tipData: any;
  declare _tipDirction: string;
  declare _tipGapV: number;
  declare _tipGapH: number;
  declare _tipStyle: string;
  declare _width: number;
  declare stylename: string;

  static readonly P_height: string = "height";
  static readonly P_tipData: string = "tipData";
  static readonly P_tipDirction: string = "tipDirction";
  static readonly P_tipGap: string = "tipGap";
  static readonly P_tipStyle: string = "tipStyle";
  static readonly P_width: string = "width";

  constructor() {
    super();
    $init(this);
    this.init();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  beginChanges(): void {
    ++this._changeCount;
  }

  commitChanges(): void {
    --this._changeCount;
    this.invalidate();
  }

  getMousePosition(): Point {
    return new Point(this.mouseX, this.mouseY);
  }

  dispose(): void {
    this._changedPropeties = null;
    ObjectUtils.disposeObject(this._bitmapdata);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ShowTipManager.Instance.removeTip(this);
    ComponentFactory.Instance.removeComponent(this._id);
    this.dispatchEvent(new ComponentEvent(ComponentEvent.DISPOSE));
  }

  draw(): void {
    this.onProppertiesUpdate();
    this.addChildren();
    this.dispatchEvent(new ComponentEvent(ComponentEvent.PROPERTIES_CHANGED, this._changedPropeties));
    this._changedPropeties = new Dictionary(true);
  }

  getBitmapdata(param1: boolean = false): BitmapData {
    if (this._bitmapdata == null || param1) {
      ObjectUtils.disposeObject(this._bitmapdata);
      this._bitmapdata = new BitmapData(this._width, this._height, true, 16711680);
      this._bitmapdata.draw(this);
    }
    return this._bitmapdata;
  }

  get height(): number {
    return this._height;
  }

  set height(param1: number) {
    param1 = +param1;
    if (param1 == this._height) {
      return;
    }
    this._height = param1;
    this.onPropertiesChanged(Component.P_height);
  }

  get id(): number {
    return this._id;
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

  move(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this.x = param1;
    this.y = param2;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (this._tipData == param1) {
      return;
    }
    this._tipData = param1;
    this.onPropertiesChanged(Component.P_tipData);
  }

  get tipDirctions(): string {
    return this._tipDirction;
  }

  set tipDirctions(param1: string) {
    if (this._tipDirction == param1) {
      return;
    }
    this._tipDirction = param1;
    this.onPropertiesChanged(Component.P_tipDirction);
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    if (this._tipGapV == param1) {
      return;
    }
    this._tipGapV = param1;
    this.onPropertiesChanged(Component.P_tipGap);
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    if (this._tipGapH == param1) {
      return;
    }
    this._tipGapH = param1;
    this.onPropertiesChanged(Component.P_tipGap);
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    if (this._tipStyle == param1) {
      return;
    }
    this._tipStyle = param1;
    this.onPropertiesChanged(Component.P_tipStyle);
  }

  get width(): number {
    return this._width;
  }

  set width(param1: number) {
    param1 = +param1;
    if (param1 == this._width) {
      return;
    }
    this._width = param1;
    this.onPropertiesChanged(Component.P_width);
  }

  set x(param1: number) {
    param1 = +param1;
    super.x = Math.round(param1);
    this.onPosChanged();
  }

  set y(param1: number) {
    param1 = +param1;
    super.y = Math.round(param1);
    this.onPosChanged();
  }

  addChildren(): void {
  }

  init(): void {
    this.addChildren();
  }

  invalidate(): void {
    if (this._changeCount <= 0) {
      this._changeCount = 0;
      this.draw();
    }
  }

  onPropertiesChanged(param1: string = null): void {
    if (this._changedPropeties.get(param1)) {
      return;
    }
    if (param1 != null) {
      this._changedPropeties.set(param1, true);
    }
    this.invalidate();
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(Component.P_tipDirction) || this._changedPropeties.get(Component.P_tipGap) || this._changedPropeties.get(Component.P_tipStyle) || this._changedPropeties.get(Component.P_tipData)) {
      ShowTipManager.Instance.addTip(this);
    }
  }

  get displayWidth(): number {
    return super.width;
  }

  get displayHeight(): number {
    return super.height;
  }

  onPosChanged(): void {
  }

  get x(): any { return super.x; }
  get y(): any { return super.y; }
}
$class(Component, "com.pickgliss.ui.core.Component", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: Component) {
    this._bitmapdata ??= null;
    this._changeCount = 0;
    this._changedPropeties ??= null;
    this._height = 0;
    this._id = -1;
    this._tipData ??= null;
    this._tipDirction ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
    this._tipStyle ??= null;
    this._width = 0;
    this.stylename ??= null;
    this._changedPropeties = new Dictionary();
  },
  describe: "v:stylename:String;a:height:Number:readwrite;a:id:int:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite;a:tipStyle:String:readwrite;a:width:Number:readwrite;a:x:Number:writeonly;a:y:Number:writeonly;a:displayWidth:Number:readonly;a:displayHeight:Number:readonly",
});
