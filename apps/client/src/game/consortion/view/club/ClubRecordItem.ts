// Gerado de `consortion/view/club/ClubRecordItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClubRecordList } from "./ClubRecordList";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { System } from "@ddt/flash/system/System";
import { IMController } from "../../../im/IMController";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";

export class ClubRecordItem extends Sprite {
  declare _info: any;
  declare _type: number;
  declare _name: FilterFrameText;
  declare _button: BaseButton;
  declare _contactChairmanBtn: BaseButton;
  declare _copyName: BaseButton;

  static RECORDITEM_HEIGHT: number = 30;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._type = param1;
    this.init();
  }

  get height(): number {
    return ClubRecordItem.RECORDITEM_HEIGHT;
  }

  init(): void {
    this._name = ComponentFactory.Instance.creatComponentByStylename("club.recordItem.name");
    if (this._type == ClubRecordList.INVITE) {
      this._button = ComponentFactory.Instance.creatComponentByStylename("club.acceptInvent");
    }
    else {
      this._button = ComponentFactory.Instance.creatComponentByStylename("club.cancelApply");
      this._contactChairmanBtn = ComponentFactory.Instance.creatComponentByStylename("club.contactChairmanBtn");
      this._copyName = ComponentFactory.Instance.creatComponentByStylename("club.copyNameBtn");
      this._copyName.addEventListener(MouseEvent.CLICK, $m(this, "__copyHandler"));
      this._contactChairmanBtn.addEventListener(MouseEvent.CLICK, $m(this, "__contactChairman"));
      this.addChild(this._contactChairmanBtn);
      this.addChild(this._copyName);
    }
    this.addChild(this._name);
    this.addChild(this._button);
    this._button.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __copyHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    System.setClipboard(this._info.ChairmanName);
  }

  __contactChairman(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    IMController.Instance.alertPrivateFrame(this._info.ChairmanID);
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._type == ClubRecordList.INVITE) {
      SocketManager.Instance.out.sendConsortiaInvatePass(this._info.ID);
    }
    else {
      SocketManager.Instance.out.sendConsortiaTryinDelete(this._info.ID);
    }
  }

  set info(param1: any) {
    this._info = param1;
    this._name.text = param1.ConsortiaName;
  }

  dispose(): void {
    this._button.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    if (this._contactChairmanBtn) {
      this._contactChairmanBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__contactChairman"));
      ObjectUtils.disposeObject(this._contactChairmanBtn);
      this._contactChairmanBtn = null;
    }
    if (this._copyName) {
      this._copyName.removeEventListener(MouseEvent.CLICK, $m(this, "__copyHandler"));
      ObjectUtils.disposeObject(this._copyName);
      this._copyName = null;
    }
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._button) {
      ObjectUtils.disposeObject(this._button);
    }
    this._button = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ClubRecordItem, "consortion.view.club.ClubRecordItem", {
  implements: [Disposeable],
  fields(this: ClubRecordItem) {
    this._info ??= undefined;
    this._type ??= 0;
    this._name ??= null;
    this._button ??= null;
    this._contactChairmanBtn ??= null;
    this._copyName ??= null;
  },
  describe: "a:height:Number:readonly;a:info:*:writeonly",
});
