// Gerado de `ddt/view/common/church/ChurchDialogueRejectPropose.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BagCell } from "../../../../bagAndInfo/cell/BagCell";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../../../bagAndInfo/cell/CellFactory";
import { ItemManager } from "../../../manager/ItemManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ChurchDialogueRejectPropose extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _cell: BagCell;
  declare _alertInfo: AlertInfo;
  declare _name_txt: FilterFrameText;
  declare _cellPoint: Rectangle;
  declare _msgInfo: string;

  constructor() {
    super();
    this.initialize();
  }

  get msgInfo(): string {
    return this._msgInfo;
  }

  set msgInfo(param1: string) {
    this._msgInfo = param1;
    this._name_txt.text = this._msgInfo;
    this._name_txt.x = 220 - this._name_txt.width;
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.showCancel = false;
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.RejectProposeAsset");
    this.addToContent(this._bg);
    this._name_txt = ComponentFactory.Instance.creat("common.church.churchDialogueRejectProposeUserNameAsset");
    this.addToContent(this._name_txt);
    this._cellPoint = ComponentFactory.Instance.creat("common.church.churchDialogueRejectProposeUserNamePoint");
    this._cell = $as(CellFactory.instance.createPersonalInfoCell(-1, ItemManager.Instance.getTemplateById(11105), true), BagCell);
    this._cell.setContentSize(this._cellPoint.width, this._cellPoint.height);
    this._cell.x = this._cellPoint.x;
    this._cell.y = this._cellPoint.y;
    this.addToContent(this._cell);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  show(): void {
    SoundManager.instance.play("018");
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._alertInfo = null;
    this._cellPoint = null;
    this._cell = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._name_txt);
    this._name_txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchDialogueRejectPropose, "ddt.view.common.church.ChurchDialogueRejectPropose", {
  fields(this: ChurchDialogueRejectPropose) {
    this._bg ??= null;
    this._cell ??= null;
    this._alertInfo ??= null;
    this._name_txt ??= null;
    this._cellPoint ??= null;
    this._msgInfo ??= null;
  },
  describe: "a:msgInfo:String:readwrite",
});
