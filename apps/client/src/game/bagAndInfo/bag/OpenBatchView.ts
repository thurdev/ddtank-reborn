// Gerado de `bagAndInfo/bag/OpenBatchView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { EquipType } from "../../ddt/data/EquipType";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class OpenBatchView extends BaseAlerFrame {
  declare _item: InventoryItemInfo;
  declare _txt: FilterFrameText;
  declare _inputBg: Bitmap;
  declare _inputText: FilterFrameText;
  declare _maxBtn: SimpleBitmapButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  set item(param1: InventoryItemInfo) {
    this._item = param1;
  }

  initView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.bag.item.openBatch.titleStr"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    _loc1_.moveEnable = false;
    _loc1_.autoDispose = false;
    _loc1_.sound = "008";
    this.info = _loc1_;
    this._txt = ComponentFactory.Instance.creatComponentByStylename("openBatchView.promptTxt");
    this._txt.text = LanguageMgr.GetTranslation("ddt.bag.item.openBatch.promptStr");
    this._inputBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.openBatchView.inputBg");
    this._inputText = ComponentFactory.Instance.creatComponentByStylename("openBatchView.inputTxt");
    this._inputText.text = "1";
    this._maxBtn = ComponentFactory.Instance.creatComponentByStylename("openBatchView.maxBtn");
    this.addToContent(this._txt);
    this.addToContent(this._inputBg);
    this.addToContent(this._inputText);
    this.addToContent(this._maxBtn);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "responseHandler"), false, 0, true);
    this._maxBtn.addEventListener(MouseEvent.CLICK, $m(this, "changeMaxHandler"), false, 0, true);
    this._inputText.addEventListener(Event.CHANGE, $m(this, "inputTextChangeHandler"), false, 0, true);
  }

  changeMaxHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._item) {
      this._inputText.text = this._item.Count.toString();
    }
  }

  inputTextChangeHandler(param1: Event): void {
    var _loc2_: number = 0;
    if (this._item) {
      _loc2_ = int(this._inputText.text);
      if (_loc2_ > this._item.Count) {
        this._inputText.text = this._item.Count.toString();
      }
      if (_loc2_ < 1) {
        this._inputText.text = "1";
      }
    }
  }

  responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this._item) {
          if (this._item.CategoryID != EquipType.CARDBOX) {
            SocketManager.Instance.out.sendItemOpenUp(this._item.BagType, this._item.Place, int(this._inputText.text));
          }
        }
        this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "responseHandler"));
    this._maxBtn.removeEventListener(MouseEvent.CLICK, $m(this, "changeMaxHandler"));
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "inputTextChangeHandler"));
  }

  dispose(): void {
    super.dispose();
    this._item = null;
    this._txt = null;
    this._inputBg = null;
    this._inputText = null;
    this._maxBtn = null;
  }

}
$class(OpenBatchView, "bagAndInfo.bag.OpenBatchView", {
  fields(this: OpenBatchView) {
    this._item ??= null;
    this._txt ??= null;
    this._inputBg ??= null;
    this._inputText ??= null;
    this._maxBtn ??= null;
  },
  describe: "a:item:ddt.data.goods::InventoryItemInfo:writeonly",
});
