// Gerado de `giftSystem/view/giftAndRecord/GiftAndRecord.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { MyGiftCellInfo } from "../../data/MyGiftCellInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { MyGiftView } from "./MyGiftView";
import type { GiftRecord } from "./GiftRecord";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";

export class GiftAndRecord extends Sprite {
  declare _BG: Scale9CornerImage;
  declare _btnGroup: SelectedButtonGroup;
  declare _myGiftBtn: SelectedButton;
  declare _giftRecordBtn: SelectedButton;
  declare _myGiftView: MyGiftView;
  declare _giftRecord: GiftRecord;
  declare _info: PlayerInfo;

  static readonly MYGIFT: number = 0;
  static readonly GIFTRECORD: number = 1;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatComponentByStylename("GiftAndRecord.BG");
    this._myGiftBtn = ComponentFactory.Instance.creatComponentByStylename("GiftAndRecord.myGiftBtn");
    this._giftRecordBtn = ComponentFactory.Instance.creatComponentByStylename("GiftAndRecord.recordBtn");
    this.addChild(this._BG);
    this.addChild(this._myGiftBtn);
    this.addChild(this._giftRecordBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._myGiftBtn);
    this._btnGroup.addSelectItem(this._giftRecordBtn);
    this._btnGroup.selectIndex = 0;
    this.__changeHandler(null);
  }

  initEvent(): void {
    this._myGiftBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._giftRecordBtn.addEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    PlayerManager.Instance.addEventListener(PlayerManager.GIFT_INFO_CHANGE, $m(this, "__upMyGiftView"));
  }

  removeEvent(): void {
    this._myGiftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._giftRecordBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__soundPlay"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    PlayerManager.Instance.removeEventListener(PlayerManager.GIFT_INFO_CHANGE, $m(this, "__upMyGiftView"));
    if (this._info.ID == PlayerManager.Instance.Self.ID) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upData"));
      PlayerManager.Instance.removeEventListener(DictionaryEvent.ADD, $m(this, "__addItem"));
      PlayerManager.Instance.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upItem"));
    }
  }

  __upMyGiftView(param1: Event): void {
    if (this._myGiftView && this._info) {
      this._myGiftView.setList(this._info.myGiftData);
    }
  }

  __changeHandler(param1: Event): void {
    switch (this._btnGroup.selectIndex) {
      case GiftAndRecord.MYGIFT:
        this.showMyGiftView();
        break;
      case GiftAndRecord.GIFTRECORD:
        this.showGiftRecord();
    }
  }

  showMyGiftView(): void {
    if (this._myGiftView == null) {
      this._myGiftView = ComponentFactory.Instance.creatCustomObject("myGiftView");
      this.addChild(this._myGiftView);
    }
    if (this._info) {
      this._myGiftView.setList(this._info.myGiftData);
    }
    this._myGiftView.visible = true;
    if (this._giftRecord) {
      this._giftRecord.visible = false;
    }
  }

  showGiftRecord(): void {
    if (this._giftRecord == null) {
      this._giftRecord = ComponentFactory.Instance.creatCustomObject("giftRecord");
      this.addChild(this._giftRecord);
    }
    if (this._info) {
      this._giftRecord.playerInfo = this._info;
    }
    this._giftRecord.visible = true;
    if (this._myGiftView) {
      this._myGiftView.visible = false;
    }
  }

  set info(param1: PlayerInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    if (this._myGiftView) {
      this._myGiftView.setList(this._info.myGiftData);
      if (this._info.ID == PlayerManager.Instance.Self.ID) {
        this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upData"));
        PlayerManager.Instance.addEventListener(DictionaryEvent.ADD, $m(this, "__addItem"));
        PlayerManager.Instance.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upItem"));
      }
    }
    this._btnGroup.selectIndex = 0;
    this.__changeHandler(null);
  }

  __upItem(param1: DictionaryEvent): void {
    this._myGiftView.upItem($as(param1.data, MyGiftCellInfo));
  }

  __addItem(param1: DictionaryEvent): void {
    this._myGiftView.addItem($as(param1.data, MyGiftCellInfo));
  }

  __upData(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("myGiftData")) {
      this._myGiftView.setList(this._info.myGiftData);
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
    if (this._myGiftBtn) {
      ObjectUtils.disposeObject(this._myGiftBtn);
    }
    this._myGiftBtn = null;
    if (this._giftRecordBtn) {
      ObjectUtils.disposeObject(this._giftRecordBtn);
    }
    this._giftRecordBtn = null;
    if (this._btnGroup) {
      this._btnGroup.dispose();
    }
    this._btnGroup = null;
    if (this._myGiftView) {
      this._myGiftView.dispose();
    }
    this._myGiftView = null;
    if (this._giftRecord) {
      this._giftRecord.dispose();
    }
    this._giftRecord = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftAndRecord, "giftSystem.view.giftAndRecord.GiftAndRecord", {
  implements: [Disposeable],
  fields(this: GiftAndRecord) {
    this._BG ??= null;
    this._btnGroup ??= null;
    this._myGiftBtn ??= null;
    this._giftRecordBtn ??= null;
    this._myGiftView ??= null;
    this._giftRecord ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
