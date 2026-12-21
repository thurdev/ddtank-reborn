// Gerado de `im/messagebox/MessageBoxItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PresentRecordInfo } from "../info/PresentRecordInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { IMController } from "../IMController";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class MessageBoxItem extends Sprite {
  declare _recordInfo: PresentRecordInfo;
  declare _hotArea: Sprite;
  declare _stateImg: ScaleFrameImage;
  declare _sex: ScaleFrameImage;
  declare _name: FilterFrameText;
  declare _delete: SimpleBitmapButton;
  declare _newSign: Bitmap;
  declare _PlayerInfo: PlayerInfo;

  static readonly DELETE: string = "delete";

  constructor() {
    super();
    $init(this);
    this._stateImg = ComponentFactory.Instance.creatComponentByStylename("messageboxItem.bg");
    this._sex = ComponentFactory.Instance.creatComponentByStylename("core.im.CityIcon");
    this._name = ComponentFactory.Instance.creatComponentByStylename("messageboxItem.name");
    this._newSign = ComponentFactory.Instance.creatBitmap("asset.messagebox.newSign");
    this._delete = ComponentFactory.Instance.creatComponentByStylename("messageboxItem.delete");
    this._hotArea = new Sprite();
    this._hotArea.graphics.beginFill(0, 0);
    this._hotArea.graphics.drawRect(0, 0, this._stateImg.width, this._stateImg.height);
    this._hotArea.graphics.endFill();
    this.addChild(this._hotArea);
    this.addChild(this._stateImg);
    this.addChild(this._sex);
    this.addChild(this._name);
    this.addChild(this._newSign);
    this.addChild(this._delete);
    PositionUtils.setPos(this._sex, "messagebox.sexPos");
    this._delete.visible = false;
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._delete.addEventListener(MouseEvent.CLICK, $m(this, "__deleteHandler"));
  }

  get height(): number {
    return this._stateImg.height;
  }

  __deleteHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    IMController.Instance.removePrivateMessage(this._recordInfo.id);
    this.dispatchEvent(new Event(MessageBoxItem.DELETE));
  }

  __outHandler(param1: MouseEvent): void {
    if (this._recordInfo.exist == PresentRecordInfo.UNREAD) {
      this._stateImg.visible = true;
      this._stateImg.setFrame(2);
    }
    else {
      this._stateImg.visible = false;
    }
    this._delete.visible = false;
  }

  __overHandler(param1: MouseEvent): void {
    this._delete.visible = true;
    this._stateImg.visible = true;
    this._stateImg.setFrame(1);
  }

  set recordInfo(param1: PresentRecordInfo) {
    this._recordInfo = param1;
    if (param1.exist == PresentRecordInfo.UNREAD) {
      this._newSign.visible = true;
      this._stateImg.visible = true;
      this._stateImg.setFrame(2);
    }
    else {
      this._newSign.visible = false;
      this._stateImg.visible = false;
    }
    this._PlayerInfo = PlayerManager.Instance.findPlayer(param1.id);
    if (!this._PlayerInfo.NickName) {
      SocketManager.Instance.out.sendItemEquip(param1.id, false);
      this._PlayerInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__infoHandler"));
    }
    else {
      this._sex.setFrame(!!this._PlayerInfo.Sex ? int(int(1)) : int(int(2)));
      this._name.text = this._PlayerInfo.NickName;
    }
  }

  __infoHandler(param1: Event): void {
    this._PlayerInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__infoHandler"));
    this._sex.setFrame(!!this._PlayerInfo.Sex ? int(int(1)) : int(int(2)));
    this._name.text = this._PlayerInfo.NickName;
  }

  get recordInfo(): PresentRecordInfo {
    return this._recordInfo;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._delete.removeEventListener(MouseEvent.CLICK, $m(this, "__deleteHandler"));
    this._recordInfo = null;
    if (this._hotArea) {
      ObjectUtils.disposeObject(this._hotArea);
    }
    this._hotArea = null;
    if (this._stateImg) {
      ObjectUtils.disposeObject(this._stateImg);
    }
    this._stateImg = null;
    if (this._sex) {
      ObjectUtils.disposeObject(this._sex);
    }
    this._sex = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._delete) {
      ObjectUtils.disposeObject(this._delete);
    }
    this._delete = null;
    if (this._newSign) {
      ObjectUtils.disposeObject(this._newSign);
    }
    this._newSign = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(MessageBoxItem, "im.messagebox.MessageBoxItem", {
  implements: [Disposeable],
  fields(this: MessageBoxItem) {
    this._recordInfo ??= null;
    this._hotArea ??= null;
    this._stateImg ??= null;
    this._sex ??= null;
    this._name ??= null;
    this._delete ??= null;
    this._newSign ??= null;
    this._PlayerInfo ??= null;
  },
  describe: "a:height:Number:readonly;a:recordInfo:im.info::PresentRecordInfo:readwrite",
});
