// Gerado de `ddt/dailyRecord/DailyRecordFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DailyRecordControl } from "./DailyRecordControl";
import { DailyRecordItem } from "./DailyRecordItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { DailiyRecordInfo } from "./DailiyRecordInfo";
import type { Event } from "@ddt/flash/events/Event";

export class DailyRecordFrame extends Frame {
  declare _titleImg: Bitmap;
  declare _bg: Scale9CornerImage;
  declare _vbox: VBox;
  declare _list: ScrollPanel;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.dailyRecord.title");
    this._titleImg = ComponentFactory.Instance.creatBitmap("asset.core.dailyRecord.titleImg");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("dailyRecord.bg");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("dailyRecord.vbox");
    this._list = ComponentFactory.Instance.creatComponentByStylename("dailyRecord.panel");
    this.addToContent(this._titleImg);
    this.addToContent(this._bg);
    this.addToContent(this._list);
    this._list.setView(this._vbox);
    this.setData(DailyRecordControl.Instance.recordList);
  }

  setData(param1: DailiyRecordInfo[]): void {
    var _loc3_: DailyRecordItem = null;
    ObjectUtils.disposeAllChildren(this._vbox);
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new DailyRecordItem();
      this._vbox.addChild(_loc3_);
      _loc3_.setData(_loc2_, param1[_loc2_]);
      _loc2_++;
    }
    this._list.invalidateViewport();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    DailyRecordControl.Instance.addEventListener(DailyRecordControl.RECORDLIST_IS_READY, $m(this, "__dataIsOk"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    DailyRecordControl.Instance.removeEventListener(DailyRecordControl.RECORDLIST_IS_READY, $m(this, "__dataIsOk"));
  }

  __dataIsOk(param1: Event): void {
    this.setData(DailyRecordControl.Instance.recordList);
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    if (this._titleImg) {
      ObjectUtils.disposeObject(this._titleImg);
    }
    this._titleImg = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._vbox) {
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DailyRecordFrame, "ddt.dailyRecord.DailyRecordFrame", {
  fields(this: DailyRecordFrame) {
    this._titleImg ??= null;
    this._bg ??= null;
    this._vbox ??= null;
    this._list ??= null;
  },
});
