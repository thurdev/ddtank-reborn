// Gerado de `ddt/view/tips/FriendGroupTItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../../manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { CustomInfo } from "../../../im/info/CustomInfo";

export class FriendGroupTItem extends Sprite {
  declare _text: FilterFrameText;
  declare _bg: Bitmap;
  declare _info: CustomInfo;
  declare _nickName: string;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.FriendGroupTItem.bg");
    this._text = ComponentFactory.Instance.creatComponentByStylename("GroupTItem.text");
    this.addChild(this._bg);
    this.addChild(this._text);
    this._bg.visible = false;
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  set info(param1: CustomInfo) {
    this._info = param1;
    this._text.text = this._info.Name;
  }

  set NickName(param1: string) {
    this._nickName = param1;
  }

  __overHandler(param1: MouseEvent): void {
    this._bg.visible = true;
  }

  __outHandler(param1: MouseEvent): void {
    this._bg.visible = false;
  }

  __clickHandler(param1: MouseEvent): void {
    SocketManager.Instance.out.sendAddFriend(this._nickName, this._info.ID);
  }

  get height(): number {
    return this._bg.height;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._text) {
      ObjectUtils.disposeObject(this._text);
    }
    this._text = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(FriendGroupTItem, "ddt.view.tips.FriendGroupTItem", {
  implements: [Disposeable],
  fields(this: FriendGroupTItem) {
    this._text ??= null;
    this._bg ??= null;
    this._info ??= null;
    this._nickName ??= null;
  },
  describe: "a:info:im.info::CustomInfo:writeonly;a:NickName:String:writeonly;a:height:Number:readonly",
});
