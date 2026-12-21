// Gerado de `bagAndInfo/cell/BaseCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ICell } from "../../ddt/interfaces/ICell";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { CellContentCreator } from "./CellContentCreator";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { DragEffect } from "./DragEffect";
import { DragManager } from "../../ddt/manager/DragManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EquipType } from "../../ddt/data/EquipType";
import { GoodTipInfo } from "../../ddt/view/tips/GoodTipInfo";
import { Event } from "@ddt/flash/events/Event";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { CellEvent } from "../../ddt/events/CellEvent";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";
import type { IDragable } from "../../ddt/interfaces/IDragable";

export class BaseCell extends Sprite {
  declare _bg: DisplayObject;
  declare _contentHeight: number;
  declare _contentWidth: number;
  declare _info: ItemTemplateInfo;
  declare _loadingasset: MovieClip;
  declare _pic: CellContentCreator;
  declare _picPos: Point;
  declare _showLoading: boolean;
  declare _showTip: boolean;
  declare _smallPic: Sprite;
  declare _tipData: any;
  declare _tipDirection: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _allowDrag: boolean;
  declare _overBg: DisplayObject;
  declare _locked: boolean;
  declare _isSurpriseRouletteCellGQ: boolean;

  constructor(param1: DisplayObject, param2: ItemTemplateInfo = null, param3: boolean = true, param4: boolean = true) {
    super();
    $init(this);
    this._bg = param1;
    this._showLoading = param3;
    this._showTip = param4;
    this.init();
    this.initTip();
    this.initEvent();
    this.info = param2;
  }

  set overBg(param1: DisplayObject) {
    ObjectUtils.disposeObject(this._overBg);
    this._overBg = param1;
    if (this._overBg) {
      this._overBg.visible = false;
      this.addChildAt(this._overBg, 1);
    }
  }

  get overBg(): DisplayObject {
    return this._overBg;
  }

  set PicPos(param1: Point) {
    this._picPos = param1;
    this.updateSize(this._pic);
  }

  get allowDrag(): boolean {
    return this._allowDrag;
  }

  set allowDrag(param1: boolean) {
    this._allowDrag = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    this.clearLoading();
    this.clearCreatingContent();
    this._info = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dragDrop(param1: DragEffect): void {
  }

  dragStart(): void {
    if (this._info && !this.locked && this.stage && this._allowDrag) {
      if (DragManager.startDrag(this, this._info, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE)) {
        this.locked = true;
      }
    }
  }

  dragStop(param1: DragEffect): void {
    if (param1.action == DragEffect.NONE) {
      this.locked = false;
    }
  }

  get editLayer(): number {
    return this._pic.editLayer;
  }

  getContent(): Sprite {
    return this._pic;
  }

  getSmallContent(): Sprite {
    this._pic.height = 40;
    this._pic.width = 40;
    return this._pic;
  }

  getSource(): IDragable {
    return this;
  }

  set grayFilters(param1: boolean) {
    if (param1) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
  }

  get height(): number {
    return this._bg.height + this._bg.y * 2;
  }

  get info(): ItemTemplateInfo {
    return this._info;
  }

  set info(param1: ItemTemplateInfo) {
    if (this._info == param1 && !this._info) {
      return;
    }
    if (this._info) {
      this.clearCreatingContent();
      ObjectUtils.disposeObject(this._pic);
      this._pic = null;
      this.clearLoading();
      this._tipData = null;
      this.locked = false;
    }
    this._info = param1;
    if (this._info) {
      if (this._showLoading) {
        this.createLoading();
      }
      this._pic = new CellContentCreator();
      this._pic.info = this._info;
      this._pic.loadSync($m(this, "createContentComplete"));
      this.addChild(this._pic);
      if (EquipType.isCardBox(this.info)) {
        this.tipStyle = "core.CardBoxTipPanel";
        this.tipData = this._info;
      }
      else if (this._info.CategoryID != EquipType.CARDEQUIP) {
        this.tipStyle = "core.GoodsTip";
        this._tipData = new GoodTipInfo();
        (this._tipData as GoodTipInfo).itemInfo = this.info;
      }
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get locked(): boolean {
    return this._locked;
  }

  set locked(param1: boolean) {
    if (this._locked == param1) {
      return;
    }
    this._locked = param1;
    this.updateLockState();
    if ($is(this._info, InventoryItemInfo)) {
      $dset(this._info, "lock", this._locked);
    }
    this.dispatchEvent(new CellEvent(CellEvent.LOCK_CHANGED));
  }

  setColor(param1: any): boolean {
    return this._pic.setColor(param1);
  }

  setContentSize(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this._contentWidth = param1;
    this._contentHeight = param2;
    this.updateSize(this._pic);
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  get tipDirctions(): string {
    return this._tipDirection;
  }

  set tipDirctions(param1: string) {
    this._tipDirection = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  get width(): number {
    return this._bg.width;
  }

  clearCreatingContent(): void {
    if (this._pic == null) {
      return;
    }
    if (this._pic.parent) {
      this._pic.parent.removeChild(this._pic);
    }
    this._pic.clearLoader();
    this._pic.dispose();
    this._pic = null;
  }

  createChildren(): void {
    this._contentWidth = this._bg.width - 2;
    this._contentHeight = this._bg.height - 2;
    this.addChildAt(this._bg, 0);
    this._pic = new CellContentCreator();
  }

  createContentComplete(): void {
    this.clearLoading();
    this.updateSize(this._pic);
  }

  createDragImg(): DisplayObject {
    var _loc1_: Bitmap = null;
    if (this._pic && this._pic.width > 0 && this._pic.height > 0) {
      _loc1_ = new Bitmap(new BitmapData(this._pic.width / this._pic.scaleX, this._pic.height / this._pic.scaleY, true, 0));
      _loc1_.bitmapData.draw(this._pic);
      return _loc1_;
    }
    return null;
  }

  createLoading(): void {
    if (this._loadingasset == null) {
      this._loadingasset = ComponentFactory.Instance.creat("bagAndInfo.cell.BaseCellLoadingAsset");
    }
    this.updateSizeII(this._loadingasset);
    this.addChild(this._loadingasset);
  }

  init(): void {
    this._allowDrag = true;
    if (this._showTip) {
      ShowTipManager.Instance.addTip(this);
    }
    this.createChildren();
  }

  initTip(): void {
    this.tipDirctions = "7,6,2,1,5,4,0,3,6";
    this.tipGapV = 10;
    this.tipGapH = 10;
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "onMouseClick"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "onMouseOut"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "onMouseOver"));
  }

  onMouseClick(param1: MouseEvent): void {
  }

  onMouseOut(param1: MouseEvent): void {
    if (this._overBg) {
      this._overBg.visible = false;
    }
  }

  onMouseOver(param1: MouseEvent): void {
    if (this._overBg) {
      this._overBg.visible = true;
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "onMouseClick"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "onMouseOut"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "onMouseOver"));
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.width = this._contentWidth - 2;
      param1.height = this._contentHeight - 2;
      if (this._picPos != null) {
        param1.x = this._picPos.x;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

  clearLoading(): void {
    if (this._loadingasset) {
      this._loadingasset.stop();
    }
    ObjectUtils.disposeObject(this._loadingasset);
    this._loadingasset = null;
  }

  updateLockState(): void {
    if (this._locked) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
  }

  set surpriseRouletteCellGQ(param1: boolean) {
    this._isSurpriseRouletteCellGQ = param1;
  }

  updateSizeII(param1: Sprite): void {
    if (this._isSurpriseRouletteCellGQ && param1) {
      if (this._picPos != null) {
        param1.x = this._picPos.x - 2;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y - 2;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
    if (this._isSurpriseRouletteCellGQ && param1) {
      if (this._picPos != null) {
        param1.x = this._picPos.x - 2;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y - 2;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(BaseCell, "bagAndInfo.cell.BaseCell", {
  implements: [ICell, ITipedDisplay, Disposeable],
  fields(this: BaseCell) {
    this._bg ??= null;
    this._contentHeight ??= NaN;
    this._contentWidth ??= NaN;
    this._info ??= null;
    this._loadingasset ??= null;
    this._pic ??= null;
    this._picPos ??= null;
    this._showLoading ??= false;
    this._showTip ??= false;
    this._smallPic ??= null;
    this._tipData ??= null;
    this._tipDirection ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._allowDrag ??= false;
    this._overBg ??= null;
    this._locked ??= false;
    this._isSurpriseRouletteCellGQ = false;
  },
  describe: "a:overBg:flash.display::DisplayObject:readwrite;a:PicPos:flash.geom::Point:writeonly;a:allowDrag:Boolean:readwrite;a:editLayer:int:readonly;a:grayFilters:Boolean:writeonly;a:height:Number:readonly;a:info:ddt.data.goods::ItemTemplateInfo:readwrite;a:locked:Boolean:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite;a:width:Number:readonly;a:surpriseRouletteCellGQ:Boolean:writeonly",
});
