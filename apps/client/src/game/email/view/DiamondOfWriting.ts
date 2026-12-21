// Gerado de `email/view/DiamondOfWriting.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { DiamondBase } from "./DiamondBase";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EmailEvent } from "./EmailEvent";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { BagLockedController } from "../../baglocked/BagLockedController";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DiamondOfWriting extends DiamondBase {
  declare _cellGoodsID: number;
  declare _annex: ItemTemplateInfo;
  declare _bagLocked: BagLockedController;
  declare _tipStyle: string;
  declare _tipData: any;
  declare _tipDirctions: string;
  declare _tipGapV: number;
  declare _tipGapH: number;

  constructor() {
    super();
    this.tipStyle = "ddt.view.tips.OneLineTip";
    this.tipDirctions = "0";
    this.tipGapV = 5;
    this.tipData = LanguageMgr.GetTranslation("tank.view.emailII.WritingView.annex.tip");
    ShowTipManager.Instance.addTip(this);
  }

  get annex(): ItemTemplateInfo {
    return this._annex;
  }

  set annex(value: ItemTemplateInfo) {
    this._annex = value;
  }

  initView(): void {
    super.initView();
    this.mouseEnabled = true;
    this.mouseChildren = true;
    this.buttonMode = true;
    this._cell.visible = true;
    this._cell.allowDrag = true;
  }

  update(): void {
    if (this._annex == null) {
      this.centerMC.setFrame(1);
      this.centerMC.visible = true;
    }
    this._cell.info = this._annex;
  }

  addEvent(): void {
    this._cell.addEventListener(Event.CHANGE, $m(this, "__dragInBag"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  removeEvent(): void {
    this._cell.removeEventListener(Event.CHANGE, $m(this, "__dragInBag"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  setBagUnlock(): void {
    this._cell.clearLinkCell();
  }

  __click(event: MouseEvent): void {
    this.dispatchEvent(new EmailEvent(EmailEvent.SHOW_BAGFRAME));
    if (this._annex) {
      this._cell.dragStart();
    }
  }

  __dragInBag(event: Event): void {
    this.annex = this._cell.info;
    if (this.annex) {
      this.dispatchEvent(new EmailEvent(EmailEvent.DRAGIN_ANNIEX));
    }
    else {
      this.dispatchEvent(new EmailEvent(EmailEvent.DRAGOUT_ANNIEX));
    }
  }

  dispose(): void {
    super.dispose();
    this._annex = null;
    this._bagLocked;
    ShowTipManager.Instance.removeTip(this);
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  get tipData(): any {
    return this._tipData;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipStyle(value: string) {
    if (this._tipStyle == value) {
      return;
    }
    this._tipStyle = value;
  }

  set tipData(value: any) {
    if (this._tipData == value) {
      return;
    }
    this._tipData = value;
  }

  set tipDirctions(value: string) {
    if (this._tipDirctions == value) {
      return;
    }
    this._tipDirctions = value;
  }

  set tipGapV(value: number) {
    value |= 0;
    if (this._tipGapV == value) {
      return;
    }
    this._tipGapV = value;
  }

  set tipGapH(value: number) {
    value |= 0;
    if (this._tipGapH == value) {
      return;
    }
    this._tipGapH = value;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(DiamondOfWriting, "email.view.DiamondOfWriting", {
  implements: [ITipedDisplay],
  fields(this: DiamondOfWriting) {
    this._cellGoodsID ??= 0;
    this._annex ??= null;
    this._bagLocked ??= null;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._tipDirctions ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
  },
  describe: "a:annex:ddt.data.goods::ItemTemplateInfo:readwrite;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
