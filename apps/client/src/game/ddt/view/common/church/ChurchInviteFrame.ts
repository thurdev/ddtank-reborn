// Gerado de `ddt/view/common/church/ChurchInviteFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { SocketManager } from "../../../manager/SocketManager";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ChurchInviteFrame extends BaseAlerFrame {
  declare _inviteName: string;
  declare _roomid: number;
  declare _password: string;
  declare _sceneIndex: number;
  declare _name_txt: FilterFrameText;
  declare _bmTitle: Bitmap;
  declare _bmMsg: Bitmap;
  declare _alertInfo: AlertInfo;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  confirmSubmit(): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendEnterRoom(this._roomid, this._password, this._sceneIndex);
    this.dispose();
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  set msgInfo(param1: any) {
    var _loc2_: number = 0;
    this._inviteName = param1["inviteName"];
    this._roomid = int(param1["roomID"]);
    this._password = param1["pwd"];
    this._sceneIndex = int(param1["sceneIndex"]);
    this._name_txt = ComponentFactory.Instance.creatComponentByStylename("common.church.ChurchInviteFrameInfoAsset");
    this._name_txt.text = this._inviteName;
    this.addToContent(this._name_txt);
    this._bmTitle = ComponentFactory.Instance.creatBitmap("asset.church.churchInviteTitleAsset");
    this.addToContent(this._bmTitle);
    this._bmMsg = ComponentFactory.Instance.creatBitmap("asset.church.churchInviteMsgAsset");
    this.addToContent(this._bmMsg);
    this._bmMsg.x = this._name_txt.textWidth + this._name_txt.x + 10;
    _loc2_ = int(this._name_txt.textWidth + this._bmMsg.width + 60);
    this.width = _loc2_;
    this._bmTitle.x = (_loc2_ - this._bmTitle.width) / 2 - 30;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.STAGE_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._alertInfo = null;
    ObjectUtils.disposeObject(this._name_txt);
    this._name_txt = null;
    ObjectUtils.disposeObject(this._bmTitle);
    this._bmTitle = null;
    ObjectUtils.disposeObject(this._bmMsg);
    this._bmMsg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChurchInviteFrame, "ddt.view.common.church.ChurchInviteFrame", {
  fields(this: ChurchInviteFrame) {
    this._inviteName ??= null;
    this._roomid ??= 0;
    this._password ??= null;
    this._sceneIndex ??= 0;
    this._name_txt ??= null;
    this._bmTitle ??= null;
    this._bmMsg ??= null;
    this._alertInfo ??= null;
  },
  describe: "a:msgInfo:Object:writeonly",
});
