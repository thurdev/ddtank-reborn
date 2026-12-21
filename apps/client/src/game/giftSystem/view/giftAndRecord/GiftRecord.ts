// Gerado de `giftSystem/view/giftAndRecord/GiftRecord.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { RecordParent } from "./RecordParent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { GiftController } from "../../GiftController";
import { GiftEvent } from "../../GiftEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";

export class GiftRecord extends Sprite {
  declare _playerInfo: PlayerInfo;
  declare _BG: Bitmap;
  declare _btnGroup: SelectedButtonGroup;
  declare _receivedBtn: SelectedButton;
  declare _sendedBtn: SelectedButton;
  declare _recordView: RecordParent;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.GiftRecord.BG");
    this._receivedBtn = ComponentFactory.Instance.creatComponentByStylename("GiftRecord.receivedBtn");
    this._sendedBtn = ComponentFactory.Instance.creatComponentByStylename("GiftRecord.sendedBtn");
    this._recordView = ComponentFactory.Instance.creatCustomObject("recordParent");
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._receivedBtn);
    this._btnGroup.addSelectItem(this._sendedBtn);
    this._btnGroup.selectIndex = 0;
    this.addChild(this._BG);
    this.addChild(this._receivedBtn);
    this.addChild(this._sendedBtn);
    this.addChild(this._recordView);
  }

  initEvent(): void {
    this._receivedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._sendedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changehandler"));
    GiftController.Instance.addEventListener(GiftEvent.LOAD_RECORD_COMPLETE, $m(this, "__setRecordList"));
  }

  removeEvent(): void {
    this._receivedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._sendedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changehandler"));
    GiftController.Instance.removeEventListener(GiftEvent.LOAD_RECORD_COMPLETE, $m(this, "__setRecordList"));
  }

  set playerInfo(param1: PlayerInfo) {
    this._playerInfo = param1;
    this._recordView.playerInfo = this._playerInfo;
    this._btnGroup.selectIndex = 0;
    this.__changehandler(null);
  }

  __changehandler(param1: Event): void {
    switch (this._btnGroup.selectIndex) {
      case RecordParent.RECEIVED:
        GiftController.Instance.loadRecord(GiftController.RECEIVEDPATH, this._playerInfo.ID);
        break;
      case RecordParent.SENDED:
        GiftController.Instance.loadRecord(GiftController.SENDEDPATH, this._playerInfo.ID);
    }
  }

  __setRecordList(param1: GiftEvent): void {
    if (param1.str == GiftController.RECEIVEDPATH && this._btnGroup.selectIndex == 0 || param1.str == GiftController.SENDEDPATH && this._btnGroup.selectIndex == 1) {
      this._recordView.setList(GiftController.Instance.recordInfo, this._btnGroup.selectIndex);
    }
  }

  __soundPlay(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  dispose(): void {
    this.removeEvent();
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
    }
    this._btnGroup = null;
    if (this._receivedBtn) {
      ObjectUtils.disposeObject(this._receivedBtn);
    }
    this._receivedBtn = null;
    if (this._sendedBtn) {
      ObjectUtils.disposeObject(this._sendedBtn);
    }
    this._sendedBtn = null;
    if (this._recordView) {
      this._recordView.dispose();
    }
    this._recordView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftRecord, "giftSystem.view.giftAndRecord.GiftRecord", {
  implements: [Disposeable],
  fields(this: GiftRecord) {
    this._playerInfo ??= null;
    this._BG ??= null;
    this._btnGroup ??= null;
    this._receivedBtn ??= null;
    this._sendedBtn ??= null;
    this._recordView ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:writeonly",
});
