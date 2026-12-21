// Gerado de `consortion/view/selfConsortia/ConsortionJobManageFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $vector } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { JobManageItem } from "./JobManageItem";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ConsortiaDutyInfo } from "../../data/ConsortiaDutyInfo";

export class ConsortionJobManageFrame extends Frame {
  declare _bg: Bitmap;
  declare _levelExplain: ScaleFrameImage;
  declare _cancel: TextButton;
  declare _list: VBox;
  declare _items: JobManageItem[];

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaRightsFrame.titleText");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.jobManage.bg");
    this._levelExplain = ComponentFactory.Instance.creatComponentByStylename("consortion.jobManage.levelExplain");
    this._list = ComponentFactory.Instance.creatComponentByStylename("consortion.jobManage.list");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.jobManage.cancel");
    this.addToContent(this._bg);
    this.addToContent(this._levelExplain);
    this.addToContent(this._list);
    this.addToContent(this._cancel);
    this._cancel.text = LanguageMgr.GetTranslation("close");
    this._items = $vector(5, null);
    this.setDataList(ConsortionModelControl.Instance.model.dutyList);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.DUTY_LIST_CHANGE, $m(this, "__dutyListChange"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.DUTY_LIST_CHANGE, $m(this, "__dutyListChange"));
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      _loc1_++;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __dutyListChange(param1: ConsortionEvent): void {
    this.setDataList(ConsortionModelControl.Instance.model.dutyList);
  }

  setDataList(param1: ConsortiaDutyInfo[]): void {
    var _loc2_: number = 0;
    this.clearList();
    if (param1) {
      _loc2_ = 0;
      while (_loc2_ < param1.length) {
        this._items[_loc2_] = new JobManageItem();
        this._items[_loc2_].dutyInfo = param1[_loc2_];
        this._items[_loc2_].name = String(_loc2_);
        this._items[_loc2_].addEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
        this._list.addChild(this._items[_loc2_]);
        _loc2_++;
      }
    }
    this._levelExplain.setFrame(1);
  }

  clearList(): void {
    this._list.disposeAllChildren();
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._items[_loc1_] = null;
      _loc1_++;
    }
  }

  __itemClickHandler(param1: MouseEvent): void {
    var _loc2_: number = 0;
    while (_loc2_ < 5) {
      if (param1.currentTarget != this._items[_loc2_]) {
        this._items[_loc2_].selected = false;
        this._items[_loc2_].editable = false;
      }
      else {
        this._items[_loc2_].selected = true;
        this._levelExplain.setFrame(_loc2_ + 1);
      }
      _loc2_++;
    }
  }

  dispose(): void {
    this.removeEvent();
    this.clearList();
    super.dispose();
    this._bg = null;
    this._levelExplain = null;
    this._cancel = null;
    this._list = null;
    this._items = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionJobManageFrame, "consortion.view.selfConsortia.ConsortionJobManageFrame", {
  fields(this: ConsortionJobManageFrame) {
    this._bg ??= null;
    this._levelExplain ??= null;
    this._cancel ??= null;
    this._list ??= null;
    this._items ??= null;
  },
});
