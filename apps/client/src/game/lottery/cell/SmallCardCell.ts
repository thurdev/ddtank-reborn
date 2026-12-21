// Gerado de `lottery/cell/SmallCardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SmallCardCell extends Sprite {
  declare _cardId: number;
  declare _selected: boolean;
  declare _selectedBg: ScaleBitmapImage;
  declare _pic: ScaleFrameImage;
  declare _tipData: any;
  declare _tipDirection: string;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipStyle: string;
  declare _enable: boolean;

  static readonly BIG: string = "";
  static readonly SMALL: string = "";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  set cardId(param1: number) {
    param1 |= 0;
    if (this._cardId == param1) {
      return;
    }
    this._cardId = param1;
    this._pic.setFrame(this._cardId);
    this.tipData = LanguageMgr.GetTranslation("tank.lottery.cradName" + String(this._cardId));
  }

  get cardId(): number {
    return this._cardId;
  }

  get hasCard(): boolean {
    return this._cardId > 0;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    this._selectedBg.visible = this._selected;
  }

  set enable(param1: boolean) {
    if (this._enable == param1) {
      return;
    }
    this._enable = param1;
    if (this._enable && this._pic) {
      this._pic.filters = null;
    }
    else {
      this._pic.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
  }

  get enable(): boolean {
    return this._enable;
  }

  initView(): void {
    this._pic = ComponentFactory.Instance.creatComponentByStylename("lottery.cardCell.cardPic");
    this.addChild(this._pic);
    this._pic.setFrame(1);
    this._selectedBg = ComponentFactory.Instance.creatComponentByStylename("lottery.cardCell.selctedBg");
    this.addChild(this._selectedBg);
    this._selectedBg.visible = false;
    this.updateSize();
    ShowTipManager.Instance.addTip(this);
    this.tipStyle = "ddt.view.tips.OneLineTip";
    this.tipDirctions = "5";
    this.tipGapH = -2;
    this.tipGapV = -2;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
  }

  __onMouseOver(param1: MouseEvent): void {
    if (this._cardId > 0 && this._enable && this._pic) {
      this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    if (this._cardId > 0 && this._enable && this._pic) {
      this.filters = null;
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
  }

  updateSize(): void {
    var _loc1_: Rectangle = null;
    _loc1_ = null;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("lottery.cardCell.picSmallSize");
    this._pic.width = _loc1_.width;
    this._pic.height = _loc1_.height;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("lottery.cardCell.selectedSmallSize");
    this._selectedBg.width = _loc1_.width;
    this._selectedBg.height = _loc1_.height;
    this._selectedBg.x = _loc1_.x;
    this._selectedBg.y = _loc1_.y;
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

  asDisplayObject(): DisplayObject {
    return this._pic;
  }

  dispose(): void {
    this.removeEvent();
  }

}
$class(SmallCardCell, "lottery.cell.SmallCardCell", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: SmallCardCell) {
    this._cardId ??= 0;
    this._selected ??= false;
    this._selectedBg ??= null;
    this._pic ??= null;
    this._tipData ??= null;
    this._tipDirection ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._tipStyle ??= null;
    this._enable = true;
  },
  describe: "a:cardId:int:readwrite;a:hasCard:Boolean:readonly;a:selected:Boolean:writeonly;a:enable:Boolean:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
