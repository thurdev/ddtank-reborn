// Gerado de `serverlist/view/ServerDropListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ServerManager } from "../../ddt/manager/ServerManager";
import type { ServerInfo } from "../../ddt/data/ServerInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class ServerDropListItem extends Sprite {
  declare _info: ServerInfo;
  declare _text: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._text = ComponentFactory.Instance.creat("serverlist.hall.ServerNameText");
    this.addChild(this._text);
  }

  set info(param1: ServerInfo) {
    this._info = param1;
    this._text.text = this._info.Name;
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    ServerManager.Instance.connentServer(this._info);
  }

  __onMouseOver(param1: MouseEvent): void {
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
    this._text.background = true;
    this._text.textFormatStyle = "serverlist.ServerNameTextFormatHover";
  }

  __onMouseOut(param1: MouseEvent): void {
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
    this._text.background = false;
    this._text.textFormatStyle = "serverlist.ServerNameTextFormat";
  }

}
$class(ServerDropListItem, "serverlist.view.ServerDropListItem", {
  fields(this: ServerDropListItem) {
    this._info ??= null;
    this._text ??= null;
  },
  describe: "a:info:ddt.data::ServerInfo:writeonly",
});
