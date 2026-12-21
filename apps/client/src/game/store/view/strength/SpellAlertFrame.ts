// Gerado de `store/view/strength/SpellAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../../bagAndInfo/cell/CellFactory";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class SpellAlertFrame extends BaseAlerFrame {
  declare _cell: BagCell;
  declare _alertText: FilterFrameText;
  declare _alertInfo: AlertInfo;

  static readonly CLOSE: string = "close";
  static readonly SUBMIT: string = "submit";

  constructor() {
    super();
    this.initContainer();
  }

  initContainer(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._alertInfo.enterEnable = true;
    this._alertInfo.escEnable = true;
    this.info = this._alertInfo;
    this._alertText = ComponentFactory.Instance.creatComponentByStylename("store.view.strength.alertText");
    this._alertText.text = LanguageMgr.GetTranslation("store.view.strength.noneSymble");
    this.addToContent(this._alertText);
    this._cell = $as(CellFactory.instance.createPersonalInfoCell(-1, ItemManager.Instance.getTemplateById(11020), true), BagCell);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("store.view.strength.cellPos");
    this._cell.x = _loc1_.x;
    this._cell.y = _loc1_.y;
    this._cell.setContentSize(60, 60);
    this.addToContent(this._cell);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
  }

  __frameEvent(param1: FrameEvent): void {
    this.dispose();
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispatchEvent(new Event(SpellAlertFrame.CLOSE));
        SoundManager.instance.play("008");
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        SoundManager.instance.play("008");
        this.dispatchEvent(new Event(SpellAlertFrame.SUBMIT));
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    if (this._alertText) {
      this._alertText.dispose();
    }
    this._alertText = null;
    if (this._cell) {
      this._cell.dispose();
    }
    this._cell = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SpellAlertFrame, "store.view.strength.SpellAlertFrame", {
  implements: [Disposeable],
  fields(this: SpellAlertFrame) {
    this._cell ??= null;
    this._alertText ??= null;
    this._alertInfo ??= null;
  },
});
