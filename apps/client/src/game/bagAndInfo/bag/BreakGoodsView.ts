// Gerado de `bagAndInfo/bag/BreakGoodsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BagCell } from "../cell/BagCell";
import type { ComponentEvent } from "../../com/pickgliss/events/ComponentEvent";

export class BreakGoodsView extends BaseAlerFrame {
  declare _input: FilterFrameText;
  declare _NumString: FilterFrameText;
  declare _tipString: FilterFrameText;
  declare _inputBG: Bitmap;
  declare _cell: BagCell;

  static readonly EnterKeyCode: number = 13;
  static readonly ESCkeyCode: number = 27;

  constructor() {
    super();
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.split");
    this.info = _loc1_;
    this._input = ComponentFactory.Instance.creatComponentByStylename("breakGoodsInput");
    this._inputBG = ComponentFactory.Instance.creatBitmap("asset.core.bg007");
    this._inputBG.x = this._input.x - 1;
    this._inputBG.y = this._input.y - 2;
    this.addToContent(this._inputBG);
    this.addToContent(this._input);
    this._NumString = ComponentFactory.Instance.creatComponentByStylename("breakGoodsNumText");
    this._NumString.text = LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.num");
    this.addToContent(this._NumString);
    this._tipString = ComponentFactory.Instance.creatComponentByStylename("breakGoodsPleasEnterText");
    this._tipString.text = LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.input");
    this.addToContent(this._tipString);
    this.submitButtonEnable = false;
    this.addEvent();
  }

  addEvent(): void {
    this._input.addEventListener(Event.CHANGE, $m(this, "__input"));
    this._input.addEventListener(KeyboardEvent.KEY_UP, $m(this, "__onInputKeyUp"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onToStage"));
  }

  __onToStage(param1: Event): void {
    this.__getFocus(null);
  }

  __onInputKeyUp(param1: KeyboardEvent): void {
    switch (param1.keyCode) {
      case BreakGoodsView.EnterKeyCode:
        this.okFun();
        break;
      case BreakGoodsView.ESCkeyCode:
        this.dispose();
    }
  }

  __getFocus(param1: Event): void {
    this._input.setFocus();
  }

  removeEvent(): void {
    if (this._input) {
      this._input.removeEventListener(Event.CHANGE, $m(this, "__input"));
      this._input.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "__onInputKeyUp"));
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onToStage"));
  }

  __input(param1: Event): void {
    this.submitButtonEnable = this._input.text != "";
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __okClickCall(param1: ComponentEvent): void {
    this.okFun();
  }

  __responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.okFun();
    }
  }

  getFocus(): void {
    if (this.stage) {
      this.stage.focus = this._input;
    }
  }

  okFun(): void {
    SoundManager.instance.play("008");
    var _loc1_: number = int(this._input.text);
    if (_loc1_ > 0 && _loc1_ < this._cell.itemInfo.Count) {
      this._cell.dragCountStart(_loc1_);
      this.dispose();
    }
    else if (_loc1_ == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.wrong2"));
      this._input.text = "";
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.BreakGoodsView.right"));
      this._input.text = "";
    }
  }

  dispose(): void {
    SoundManager.instance.play("008");
    this.removeEvent();
    ObjectUtils.disposeObject(this._inputBG);
    this._inputBG = null;
    ObjectUtils.disposeObject(this._input);
    this._input = null;
    ObjectUtils.disposeObject(this._NumString);
    this._NumString = null;
    ObjectUtils.disposeObject(this._tipString);
    this._tipString = null;
    this._cell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

  get cell(): BagCell {
    return this._cell;
  }

  set cell(param1: BagCell) {
    this._cell = param1;
  }

}
$class(BreakGoodsView, "bagAndInfo.bag.BreakGoodsView", {
  fields(this: BreakGoodsView) {
    this._input ??= null;
    this._NumString ??= null;
    this._tipString ??= null;
    this._inputBG ??= null;
    this._cell ??= null;
  },
  describe: "a:cell:bagAndInfo.cell::BagCell:readwrite",
});
