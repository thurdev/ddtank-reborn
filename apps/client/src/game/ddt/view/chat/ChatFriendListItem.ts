// Gerado de `ddt/view/chat/ChatFriendListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { TextField } from "@ddt/flash/text/TextField";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { PositionUtils } from "../../utils/PositionUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BasePlayer } from "../../data/player/BasePlayer";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ChatFriendListItem extends Sprite {
  declare _bg: Bitmap;
  declare _contentTxt: TextField;
  declare _fun: Function;
  declare _info: BasePlayer;
  declare _spaceLine: Bitmap;

  static readonly SELECT: string = "select";

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._spaceLine);
    this._spaceLine = null;
    if (this._contentTxt && this._contentTxt.parent) {
      this._contentTxt.parent.removeChild(this._contentTxt);
      this._contentTxt = null;
    }
    this._info = null;
    this._fun = null;
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  get info(): BasePlayer {
    return this._info;
  }

  __mouseClick(param1: MouseEvent): void {
    if (this._fun != null) {
      SoundManager.instance.play("008");
      this._fun(this._info.NickName, this._info.ID);
    }
  }

  __mouseOut(param1: MouseEvent): void {
    this._bg.alpha = 0;
  }

  __mouseOver(param1: MouseEvent): void {
    this._bg.alpha = 1;
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("asset.chat.FriendListItemBg");
    this._spaceLine = ComponentFactory.Instance.creat("asset.chat.FriendListItemSpaceLine");
    this._contentTxt = new TextField();
    this._contentTxt.defaultTextFormat = new TextFormat("Verdana", 12, 15787731);
    this._contentTxt.filters = [new GlowFilter(0, 1, 2, 2, 10)];
    this._contentTxt.height = this._bg.height;
    this._contentTxt.width = this._bg.width;
    PositionUtils.setPos(this._contentTxt, "chat.FriendListContentTxtPos");
    this._contentTxt.mouseEnabled = false;
    this.addChild(this._bg);
    this.addChild(this._spaceLine);
    this.addChild(this._contentTxt);
    this._bg.alpha = 0;
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  updateItem(): void {
    this._contentTxt.text = this._info.NickName;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.updateItem();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(ChatFriendListItem, "ddt.view.chat.ChatFriendListItem", {
  implements: [IListCell, Disposeable],
  fields(this: ChatFriendListItem) {
    this._bg ??= null;
    this._contentTxt ??= null;
    this._fun ??= null;
    this._info ??= null;
    this._spaceLine ??= null;
  },
  describe: "a:info:ddt.data.player::BasePlayer:readonly",
});
