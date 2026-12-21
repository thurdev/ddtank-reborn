// Gerado de `im/StateIconButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDropListTarget } from "../com/pickgliss/ui/controls/list/IDropListTarget";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StateIconButton extends Sprite {
  declare _btn: BaseButton;
  declare _stateIcon: ScaleFrameImage;

  constructor() {
    super();
    $init(this);
    this._btn = ComponentFactory.Instance.creatComponentByStylename("IMView.selectStateBtn");
    this.addChild(this._btn);
    this._stateIcon = ComponentFactory.Instance.creatComponentByStylename("im.stateIcon");
    this._stateIcon.setFrame(PlayerManager.Instance.Self.playerState.StateID);
    this._stateIcon.mouseChildren = false;
    this._stateIcon.mouseEnabled = false;
    this.addChild(this._stateIcon);
  }

  setCursor(param1: number): void {
    param1 |= 0;
    this._stateIcon.setFrame(param1);
  }

  setFrame(param1: number): void {
    param1 |= 0;
    this._stateIcon.setFrame(param1);
  }

  get caretIndex(): number {
    return 0;
  }

  setValue(param1: any): void {
    this._stateIcon.setFrame((param1 as PlayerState).StateID);
    if (PlayerManager.Instance.Self.playerState.StateID != (param1 as PlayerState).StateID) {
      SocketManager.Instance.out.sendFriendState((param1 as PlayerState).StateID);
    }
    PlayerManager.Instance.Self.playerState = param1;
  }

  getValueLength(): number {
    return 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
  }

}
$class(StateIconButton, "im.StateIconButton", {
  implements: [IDropListTarget, Disposeable],
  fields(this: StateIconButton) {
    this._btn ??= null;
    this._stateIcon ??= null;
  },
  describe: "a:caretIndex:int:readonly",
});
