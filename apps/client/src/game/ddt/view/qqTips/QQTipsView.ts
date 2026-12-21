// Gerado de `ddt/view/qqTips/QQTipsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { QQTipsInfo } from "./QQTipsInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { QQtipsManager } from "../../manager/QQtipsManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { Point } from "@ddt/flash/geom/Point";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { PathManager } from "../../manager/PathManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { TimesManager } from "../../../times/TimesManager";
import { CalendarManager } from "../../../calendar/CalendarManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { DesktopManager } from "../../manager/DesktopManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextField } from "@ddt/flash/text/TextField";
import type { Event } from "@ddt/flash/events/Event";

export class QQTipsView extends Sprite {
  declare _qqInfo: QQTipsInfo;
  declare _bg: Bitmap;
  declare _closeBtn: BaseButton;
  declare _titleTxt: FilterFrameText;
  declare _outUrlTxt: TextField;
  declare _moveRect: Sprite;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.QQtipsBG");
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("coreIconQQ.closebt");
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("coreIconQQ.titleTxt");
    this._outUrlTxt = ComponentFactory.Instance.creatCustomObject("coreIconQQ.QQOutUrlTxt");
    this._outUrlTxt.defaultTextFormat = ComponentFactory.Instance.model.getSet("coreIconQQ.qq.outTF");
    this._moveRect = new Sprite();
    this.addChild(this._bg);
    this.addChild(this._closeBtn);
    this.addChild(this._titleTxt);
    this.addChild(this._outUrlTxt);
    this.addChild(this._moveRect);
  }

  initEvents(): void {
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__colseClick"));
    this._outUrlTxt.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
    this._moveRect.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onFrameMoveStart"));
    QQtipsManager.instance.addEventListener(QQtipsManager.COLSE_QQ_TIPSVIEW, $m(this, "__CloseView"));
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
  }

  remvoeEvents(): void {
    if (this._closeBtn) {
      this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__colseClick"));
    }
    if (this._outUrlTxt) {
      this._outUrlTxt.removeEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
    }
    if (this._moveRect) {
      this._moveRect.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onFrameMoveStart"));
    }
    QQtipsManager.instance.removeEventListener(QQtipsManager.COLSE_QQ_TIPSVIEW, $m(this, "__CloseView"));
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
  }

  __colseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ObjectUtils.disposeObject(this);
  }

  __CloseView(param1: Event): void {
    ObjectUtils.disposeObject(this);
  }

  __onKeyDown(param1: KeyboardEvent): void {
    var _loc2_: DisplayObject = $as(StageReferance.stage.focus, DisplayObject);
    if (DisplayUtils.isTargetOrContain(_loc2_, this)) {
      if (param1.keyCode == Keyboard.ESCAPE) {
        SoundManager.instance.play("008");
        ObjectUtils.disposeObject(this);
      }
    }
  }

  __onFrameMoveStart(param1: MouseEvent): void {
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMoveWindow"));
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onFrameMoveStop"));
    this.startDrag();
  }

  __onFrameMoveStop(param1: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__onFrameMoveStop"));
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__onMoveWindow"));
    this.stopDrag();
  }

  __onMoveWindow(param1: MouseEvent): void {
    if (DisplayUtils.isInTheStage(new Point(param1.localX, param1.localY), this)) {
      param1.updateAfterEvent();
    }
    else {
      this.__onFrameMoveStop(null);
    }
  }

  set qqInfo(param1: QQTipsInfo) {
    this._qqInfo = param1;
    this._titleTxt.text = this._qqInfo.title;
    var _loc2_: string = "<a href=\"event:" + "clicktype:" + this._qqInfo.outInType + "\">" + this._qqInfo.content + "</a>";
    this._outUrlTxt.htmlText = _loc2_;
  }

  __onTextClicked(param1: TextEvent): void {
    var _loc2_: URLRequest = new URLRequest(PathManager.solveRequestPath("LogClickTip.ashx"));
    var _loc3_: URLVariables = new URLVariables();
    $dset(_loc3_, "title", this.qqInfo.title);
    _loc2_.data = _loc3_;
    var _loc4_: URLLoader = new URLLoader(_loc2_);
    _loc4_.load(_loc2_);
    _loc4_.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "onIOError"));
    if (this.qqInfo.outInType == 0) {
      this.__playINmoudle();
    }
    else {
      SoundManager.instance.play("008");
      this.gotoPage("http://" + this.qqInfo.url);
    }
    ObjectUtils.disposeObject(this);
  }

  onIOError(param1: IOErrorEvent): void {
  }

  __playINmoudle(): void {
    if (this.qqInfo.outInType == 0) {
      if (this.qqInfo.moduleType == QQTipsInfo.MODULE_TIMES) {
        TimesManager.Instance.showByQQtips(this.qqInfo.inItemID);
      }
      else if (this.qqInfo.moduleType == QQTipsInfo.MODULE_CALENDAR) {
        CalendarManager.getInstance().qqOpen(this.qqInfo.inItemID);
      }
      else if (this.qqInfo.moduleType == QQTipsInfo.MODULE_SHOP) {
        QQtipsManager.instance.gotoShop(this.qqInfo.inItemID);
      }
    }
  }

  gotoPage(param1: string): void {
    var _loc2_: string = null;
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      _loc2_ = "function redict () {window.open(\"" + param1 + "\", \"_blank\")}";
      ExternalInterface.call(_loc2_);
    }
    else {
      navigateToURL(new URLRequest(encodeURI(param1)), "_blank");
    }
  }

  get qqInfo(): QQTipsInfo {
    return this._qqInfo;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false);
    StageReferance.stage.focus = this;
  }

  set moveRect(param1: string) {
    var _loc2_: any[] = param1.split(",");
    this._moveRect.graphics.clear();
    this._moveRect.graphics.beginFill(0, 0);
    this._moveRect.graphics.drawRect(_loc2_[0], _loc2_[1], _loc2_[2], _loc2_[3]);
    this._moveRect.graphics.endFill();
  }

  dispose(): void {
    this.remvoeEvents();
    this._qqInfo = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._closeBtn) {
      ObjectUtils.disposeObject(this._closeBtn);
    }
    this._closeBtn = null;
    if (this._titleTxt) {
      ObjectUtils.disposeObject(this._titleTxt);
    }
    this._titleTxt = null;
    if (this._outUrlTxt) {
      ObjectUtils.disposeObject(this._outUrlTxt);
    }
    this._outUrlTxt = null;
    if (this._moveRect) {
      ObjectUtils.disposeObject(this._moveRect);
    }
    this._moveRect = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    QQtipsManager.instance.isShowTipNow = false;
  }

}
$class(QQTipsView, "ddt.view.qqTips.QQTipsView", {
  implements: [Disposeable],
  fields(this: QQTipsView) {
    this._qqInfo ??= null;
    this._bg ??= null;
    this._closeBtn ??= null;
    this._titleTxt ??= null;
    this._outUrlTxt ??= null;
    this._moveRect ??= null;
  },
  describe: "a:qqInfo:ddt.view.qqTips::QQTipsInfo:readwrite;a:moveRect:String:writeonly",
});
