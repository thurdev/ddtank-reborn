// Gerado de `equipDebt/view/EquipDebtFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { EquipItem } from "./EquipItem";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { EquipDebtManager } from "../EquipDebtManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class EquipDebtFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _equipList: VBox;
  declare _equipScroll: ScrollPanel;
  declare _tileText: FilterFrameText;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.tip"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._tileText = ComponentFactory.Instance.creatComponentByStylename("EquipDebtText");
    this._tileText.text = "wellpastdue";
    this._equipList = new VBox();
    this._equipScroll = ComponentFactory.Instance.creatComponentByStylename("EquipDebtItemList");
    this._equipScroll.setView(this._equipList);
    this._equipScroll.vScrollProxy = ScrollPanel.ON;
    this._equipList.strictSize = 66;
    this._equipList.isReverAdd = true;
    this.addToContent(this._tileText);
    this.addToContent(this._equipScroll);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.NONE_BLOCKGOUND);
  }

  setList(param1: any[]): void {
    var _loc3_: EquipItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new EquipItem();
      _loc3_.info = param1[_loc2_];
      this._equipList.addChild(_loc3_);
      _loc2_++;
    }
    this._equipScroll.invalidateViewport();
  }

  removeView(): void {
    super.dispose();
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        EquipDebtManager.Instance.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispose();
        EquipDebtManager.Instance.openEquipDebt();
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(EquipDebtFrame, "equipDebt.view.EquipDebtFrame", {
  fields(this: EquipDebtFrame) {
    this._alertInfo ??= null;
    this._equipList ??= null;
    this._equipScroll ??= null;
    this._tileText ??= null;
  },
});
