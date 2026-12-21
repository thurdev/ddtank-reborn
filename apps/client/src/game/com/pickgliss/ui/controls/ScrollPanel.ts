// Gerado de `com/pickgliss/ui/controls/ScrollPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { DisplayObjectViewport } from "./DisplayObjectViewport";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { ComponentFactory } from "../ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { IntRectangle } from "../../geom/IntRectangle";
import { IntPoint } from "../../geom/IntPoint";
import { DisplayUtils } from "../../utils/DisplayUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { Scrollbar } from "./Scrollbar";
import type { IViewprot } from "../core/IViewprot";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { IntDimension } from "../../geom/IntDimension";
import type { InteractiveEvent } from "../../events/InteractiveEvent";

export class ScrollPanel extends Component {
  declare _backgound: DisplayObject;
  declare _backgoundInnerRect: InnerRectangle;
  declare _backgoundInnerRectString: string;
  declare _backgoundStyle: string;
  declare _hScrollProxy: number;
  declare _hScrollbar: Scrollbar;
  declare _hScrollbarInnerRect: InnerRectangle;
  declare _hScrollbarInnerRectString: string;
  declare _hScrollbarStyle: string;
  declare _vScrollProxy: number;
  declare _vScrollbar: Scrollbar;
  declare _vScrollbarInnerRect: InnerRectangle;
  declare _vScrollbarInnerRectString: string;
  declare _vScrollbarStyle: string;
  declare _viewSource: IViewprot;
  declare _viewportInnerRect: InnerRectangle;
  declare _viewportInnerRectString: string;

  static readonly AUTO: number = 1;
  static readonly OFF: number = 2;
  static readonly ON: number = 0;
  static readonly P_backgound: string = "backgound";
  static readonly P_backgoundInnerRect: string = "backgoundInnerRect";
  static readonly P_hScrollProxy: string = "hScrollProxy";
  static readonly P_hScrollbar: string = "vScrollbar";
  static readonly P_hScrollbarInnerRect: string = "hScrollbarInnerRect";
  static readonly P_vScrollProxy: string = "vScrollProxy";
  static readonly P_vScrollbar: string = "vScrollbar";
  static readonly P_vScrollbarInnerRect: string = "vScrollbarInnerRect";
  static readonly P_viewSource: string = "viewSource";
  static readonly P_viewportInnerRect: string = "viewportInnerRect";

  constructor(param1: boolean = true) {
    super();
    if (param1) {
      this._viewSource = new DisplayObjectViewport();
      this._viewSource.addStateListener($m(this, "__onViewportStateChanged"));
    }
  }

  set backgound(param1: DisplayObject) {
    if (this._backgound == param1) {
      return;
    }
    if (this._backgound) {
      ObjectUtils.disposeObject(this._backgound);
    }
    this._backgound = param1;
    this.onPropertiesChanged(ScrollPanel.P_backgound);
  }

  set backgoundInnerRectString(param1: string) {
    if (this._backgoundInnerRectString == param1) {
      return;
    }
    this._backgoundInnerRectString = param1;
    this._backgoundInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._backgoundInnerRectString));
    this.onPropertiesChanged(ScrollPanel.P_backgoundInnerRect);
  }

  set backgoundStyle(param1: string) {
    if (this._backgoundStyle == param1) {
      return;
    }
    this._backgoundStyle = param1;
    this.backgound = ComponentFactory.Instance.creat(this._backgoundStyle);
  }

  get displayObjectViewport(): DisplayObjectViewport {
    return $as(this._viewSource, DisplayObjectViewport);
  }

  dispose(): void {
    if (this._vScrollbar) {
      this._vScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._vScrollbar);
    }
    this._vScrollbar = null;
    if (this._hScrollbar) {
      this._hScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._hScrollbar);
    }
    this._hScrollbar = null;
    if (this._backgound) {
      ObjectUtils.disposeObject(this._backgound);
    }
    this._backgound = null;
    if (this._viewSource) {
      ObjectUtils.disposeObject(this._viewSource);
    }
    this._viewSource = null;
    this.removeEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "__onMouseWheel"));
    super.dispose();
  }

  getShowHScrollbarExtendHeight(): number {
    var _loc1_: Rectangle = null;
    if (this._height == 0 || this._hScrollbarInnerRect == null) {
      return 0;
    }
    var _loc2_: Rectangle = this._viewportInnerRect.getInnerRect(this._width, this._height);
    var _loc3_: Rectangle = this._hScrollbarInnerRect.getInnerRect(this._width, this._height);
    _loc1_ = _loc2_.union(_loc3_);
    return _loc2_.height - _loc1_.height;
  }

  getVisibleRect(): IntRectangle {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: IntDimension = this._viewSource.getViewSize();
    if (this._hScrollbar == null) {
      _loc2_ = 0;
      _loc4_ = _loc5_.width;
    }
    else {
      _loc2_ = this._hScrollbar.scrollValue;
      _loc4_ = this._hScrollbar.visibleAmount;
    }
    if (this._vScrollbar == null) {
      _loc1_ = 0;
      _loc3_ = _loc5_.height;
    }
    else {
      _loc1_ = this._vScrollbar.scrollValue;
      _loc3_ = this._vScrollbar.visibleAmount;
    }
    return new IntRectangle(_loc2_, _loc1_, _loc4_, _loc3_);
  }

  set hScrollProxy(param1: number) {
    param1 |= 0;
    if (this._hScrollProxy == param1) {
      return;
    }
    this._hScrollProxy = param1;
    this.onPropertiesChanged(ScrollPanel.P_hScrollProxy);
  }

  get hScrollbar(): Scrollbar {
    return this._hScrollbar;
  }

  set hScrollbar(param1: Scrollbar) {
    if (this._hScrollbar == param1) {
      return;
    }
    if (this._hScrollbar) {
      this._hScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._hScrollbar);
    }
    this._hScrollbar = param1;
    this._hScrollbar.addStateListener($m(this, "__onScrollValueChange"));
    this.onPropertiesChanged(ScrollPanel.P_hScrollbar);
  }

  set hScrollbarInnerRectString(param1: string) {
    if (this._hScrollbarInnerRectString == param1) {
      return;
    }
    this._hScrollbarInnerRectString = param1;
    this._hScrollbarInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._hScrollbarInnerRectString));
    this.onPropertiesChanged(ScrollPanel.P_hScrollbarInnerRect);
  }

  set hScrollbarStyle(param1: string) {
    if (this._hScrollbarStyle == param1) {
      return;
    }
    this._hScrollbarStyle = param1;
    this.hScrollbar = ComponentFactory.Instance.creat(this._hScrollbarStyle);
  }

  set hUnitIncrement(param1: number) {
    param1 |= 0;
    this._viewSource.horizontalUnitIncrement = param1;
  }

  invalidateViewport(param1: boolean = false): void {
    var _loc2_: number = 0;
    var _loc3_: IntPoint = null;
    if ($is(this._viewSource, DisplayObjectViewport)) {
      if (param1) {
        this.displayObjectViewport.invalidateView();
        _loc2_ = this.viewPort.getViewSize().height;
        _loc3_ = new IntPoint(0, _loc2_);
        this.viewPort.viewPosition = _loc3_;
      }
      else {
        this.displayObjectViewport.invalidateView();
      }
    }
  }

  setView(param1: DisplayObject): void {
    if ($is(this._viewSource, DisplayObjectViewport)) {
      this.displayObjectViewport.setView(param1);
    }
  }

  set vScrollProxy(param1: number) {
    param1 |= 0;
    if (this._vScrollProxy == param1) {
      return;
    }
    this._vScrollProxy = param1;
    this.onPropertiesChanged(ScrollPanel.P_vScrollProxy);
  }

  get vScrollbar(): Scrollbar {
    return this._vScrollbar;
  }

  set vScrollbar(param1: Scrollbar) {
    if (this._vScrollbar == param1) {
      return;
    }
    if (this._vScrollbar) {
      this._vScrollbar.removeStateListener($m(this, "__onScrollValueChange"));
      ObjectUtils.disposeObject(this._vScrollbar);
    }
    this._vScrollbar = param1;
    this._vScrollbar.addStateListener($m(this, "__onScrollValueChange"));
    this.onPropertiesChanged(ScrollPanel.P_vScrollbar);
  }

  set vScrollbarInnerRectString(param1: string) {
    if (this._vScrollbarInnerRectString == param1) {
      return;
    }
    this._vScrollbarInnerRectString = param1;
    this._vScrollbarInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._vScrollbarInnerRectString));
    this.onPropertiesChanged(ScrollPanel.P_vScrollbarInnerRect);
  }

  set vScrollbarStyle(param1: string) {
    if (this._vScrollbarStyle == param1) {
      return;
    }
    this._vScrollbarStyle = param1;
    this.vScrollbar = ComponentFactory.Instance.creat(this._vScrollbarStyle);
  }

  set vUnitIncrement(param1: number) {
    param1 |= 0;
    this._viewSource.verticalUnitIncrement = param1;
  }

  get viewPort(): IViewprot {
    return this._viewSource;
  }

  set viewPort(param1: IViewprot) {
    if (this._viewSource == param1) {
      return;
    }
    if (this._viewSource) {
      this._viewSource.removeStateListener($m(this, "__onViewportStateChanged"));
      ObjectUtils.disposeObject(this._viewSource);
    }
    this._viewSource = param1;
    this._viewSource.addStateListener($m(this, "__onViewportStateChanged"));
    this.onPropertiesChanged(ScrollPanel.P_viewSource);
  }

  set viewportInnerRectString(param1: string) {
    if (this._viewportInnerRectString == param1) {
      return;
    }
    this._viewportInnerRectString = param1;
    this._viewportInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._viewportInnerRectString));
    this.onPropertiesChanged(ScrollPanel.P_viewportInnerRect);
  }

  __onMouseWheel(param1: MouseEvent): void {
    var _loc2_: IntPoint = this._viewSource.viewPosition.clone();
    _loc2_.y -= param1.delta * this._viewSource.verticalUnitIncrement;
    this._viewSource.viewPosition = _loc2_;
  }

  setViewPosition(param1: number): void {
    param1 |= 0;
    var _loc2_: IntPoint = this._viewSource.viewPosition.clone();
    _loc2_.y += param1 * this._viewSource.verticalUnitIncrement;
    this._viewSource.viewPosition = _loc2_;
  }

  __onScrollValueChange(param1: InteractiveEvent): void {
    this.viewPort.scrollRectToVisible(this.getVisibleRect());
  }

  __onViewportStateChanged(param1: InteractiveEvent): void {
    this.syncScrollPaneWithViewport();
  }

  addChildren(): void {
    super.addChildren();
    if (this._backgound) {
      this.addChild(this._backgound);
    }
    if (this._viewSource) {
      this.addChild(this._viewSource.asDisplayObject());
    }
    if (this._vScrollbar) {
      this.addChild(this._vScrollbar);
    }
    if (this._hScrollbar) {
      this.addChild(this._hScrollbar);
    }
  }

  init(): void {
    this.initEvent();
    super.init();
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "__onMouseWheel"));
  }

  layoutComponent(): void {
    if (this._vScrollbar) {
      DisplayUtils.layoutDisplayWithInnerRect(this._vScrollbar, this._vScrollbarInnerRect, this._width, this._height);
    }
    if (this._hScrollbar) {
      DisplayUtils.layoutDisplayWithInnerRect(this._hScrollbar, this._hScrollbarInnerRect, this._width, this._height);
    }
    if (this._backgound) {
      DisplayUtils.layoutDisplayWithInnerRect(this._backgound, this._backgoundInnerRect, this._width, this._height);
    }
    if (this._viewSource) {
      DisplayUtils.layoutDisplayWithInnerRect(this._viewSource.asDisplayObject(), this._viewportInnerRect, this._width, this._height);
    }
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
    if (this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(ScrollPanel.P_vScrollbarInnerRect) || this._changedPropeties.get(ScrollPanel.P_hScrollbarInnerRect) || this._changedPropeties.get(ScrollPanel.P_vScrollbar) || this._changedPropeties.get(ScrollPanel.P_hScrollbar) || this._changedPropeties.get(ScrollPanel.P_viewportInnerRect) || this._changedPropeties.get(ScrollPanel.P_viewSource)) {
      this.layoutComponent();
    }
    if (this._changedPropeties.get(ScrollPanel.P_viewSource)) {
      this.syncScrollPaneWithViewport();
    }
    if (this._changedPropeties.get(ScrollPanel.P_vScrollProxy) || this._changedPropeties.get(ScrollPanel.P_hScrollProxy)) {
      if (this._vScrollbar) {
        this._vScrollbar.visible = this._vScrollProxy == ScrollPanel.ON;
      }
      if (this._hScrollbar) {
        this._hScrollbar.visible = this._hScrollProxy == ScrollPanel.ON;
      }
    }
  }

  syncScrollPaneWithViewport(): void {
    var _loc1_: IntDimension = null;
    var _loc2_: IntDimension = null;
    var _loc3_: IntPoint = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    if (this._viewSource != null) {
      _loc1_ = this._viewSource.getExtentSize();
      if (_loc1_.width <= 0 || _loc1_.height <= 0) {
        return;
      }
      _loc2_ = this._viewSource.getViewSize();
      _loc3_ = this._viewSource.viewPosition;
      if (this._vScrollbar != null) {
        _loc4_ = _loc1_.height;
        _loc5_ = _loc2_.height;
        _loc6_ = int(Math.max(0, Math.min(_loc3_.y, _loc5_ - _loc4_)));
        this._vScrollbar.unitIncrement = this._viewSource.verticalUnitIncrement;
        this._vScrollbar.blockIncrement = this._viewSource.verticalBlockIncrement;
        this._vScrollbar.getModel().setRangeProperties(_loc6_, _loc4_, 0, _loc5_, false);
      }
      if (this._hScrollbar != null) {
        _loc4_ = _loc1_.width;
        _loc5_ = _loc2_.width;
        _loc6_ = int(Math.max(0, Math.min(_loc3_.x, _loc5_ - _loc4_)));
        this._hScrollbar.unitIncrement = this._viewSource.horizontalUnitIncrement;
        this._hScrollbar.blockIncrement = this._viewSource.horizontalBlockIncrement;
        this._hScrollbar.getModel().setRangeProperties(_loc6_, _loc4_, 0, _loc5_, false);
      }
      this.updateAutoHiddenScroll();
    }
  }

  updateAutoHiddenScroll(): void {
    var _loc1_: Rectangle = null;
    var _loc2_: Rectangle = null;
    var _loc3_: Rectangle = null;
    var _loc4_: Rectangle = null;
    if (this._vScrollbar == null && this._hScrollbar == null) {
      return;
    }
    if (this._vScrollbar != null) {
      if (this._vScrollProxy == ScrollPanel.AUTO) {
        this._vScrollbar.visible = this._vScrollbar.getThumbVisible();
      }
      if (this._vScrollProxy == ScrollPanel.AUTO && this._vScrollbar.maximum == 0) {
        this._vScrollbar.visible = false;
      }
    }
    if (this._hScrollbar) {
      if (this._hScrollProxy == ScrollPanel.AUTO) {
        this._hScrollbar.visible = this._hScrollbar.getThumbVisible();
      }
      if (this._hScrollProxy == ScrollPanel.AUTO && this._hScrollbar.maximum == 0) {
        this._hScrollbar.visible = false;
      }
    }
    if (this._vScrollProxy == ScrollPanel.AUTO || this._hScrollProxy == ScrollPanel.AUTO) {
      _loc2_ = this._viewportInnerRect.getInnerRect(this._width, this._height);
      if (this._vScrollbarInnerRect) {
        _loc3_ = this._vScrollbarInnerRect.getInnerRect(this._width, this._height);
      }
      if (this._hScrollbarInnerRect) {
        _loc4_ = this._hScrollbarInnerRect.getInnerRect(this._width, this._height);
      }
      if (this._vScrollbar != null) {
        if (!this._vScrollbar.getThumbVisible() || this._vScrollbar.visible == false) {
          _loc1_ = _loc2_.union(_loc3_);
        }
      }
      if (this._hScrollbar != null) {
        if (!this._hScrollbar.getThumbVisible() || this._hScrollbar.visible == false) {
          if (_loc1_) {
            _loc1_ = _loc1_.union(_loc4_);
          }
          else {
            _loc1_ = _loc2_.union(_loc4_);
          }
        }
      }
      if (_loc1_ == null) {
        _loc1_ = _loc2_;
      }
      this._viewSource.x = _loc1_.x;
      this._viewSource.y = _loc1_.y;
      this._viewSource.width = _loc1_.width;
      this._viewSource.height = _loc1_.height;
    }
  }

}
$class(ScrollPanel, "com.pickgliss.ui.controls.ScrollPanel", {
  fields(this: ScrollPanel) {
    this._backgound ??= null;
    this._backgoundInnerRect ??= null;
    this._backgoundInnerRectString ??= null;
    this._backgoundStyle ??= null;
    this._hScrollProxy ??= 0;
    this._hScrollbar ??= null;
    this._hScrollbarInnerRect ??= null;
    this._hScrollbarInnerRectString ??= null;
    this._hScrollbarStyle ??= null;
    this._vScrollProxy ??= 0;
    this._vScrollbar ??= null;
    this._vScrollbarInnerRect ??= null;
    this._vScrollbarInnerRectString ??= null;
    this._vScrollbarStyle ??= null;
    this._viewSource ??= null;
    this._viewportInnerRect ??= null;
    this._viewportInnerRectString ??= null;
  },
  describe: "a:backgound:flash.display::DisplayObject:writeonly;a:backgoundInnerRectString:String:writeonly;a:backgoundStyle:String:writeonly;a:displayObjectViewport:com.pickgliss.ui.controls::DisplayObjectViewport:readonly;a:hScrollProxy:int:writeonly;a:hScrollbar:com.pickgliss.ui.controls::Scrollbar:readwrite;a:hScrollbarInnerRectString:String:writeonly;a:hScrollbarStyle:String:writeonly;a:hUnitIncrement:int:writeonly;a:vScrollProxy:int:writeonly;a:vScrollbar:com.pickgliss.ui.controls::Scrollbar:readwrite;a:vScrollbarInnerRectString:String:writeonly;a:vScrollbarStyle:String:writeonly;a:vUnitIncrement:int:writeonly;a:viewPort:com.pickgliss.ui.core::IViewprot:readwrite;a:viewportInnerRectString:String:writeonly",
});
