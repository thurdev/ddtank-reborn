// Gerado de `consortion/ConsortionControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { ClubView } from "./view/club/ClubView";
import { SelfConsortiaView } from "./view/selfConsortia/SelfConsortiaView";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { ChatManager } from "../ddt/manager/ChatManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ChatInputView } from "../ddt/view/chat/ChatInputView";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ConsortionModel } from "./ConsortionModel";
import { StateType } from "../ddt/states/StateType";
import { ConsortionModelControl } from "./ConsortionModelControl";
import { ConsortionEvent } from "./event/ConsortionEvent";
import type { Event } from "@ddt/flash/events/Event";

export class ConsortionControl extends BaseStateView {
  declare _club: ClubView;
  declare _selfConsortia: SelfConsortiaView;
  declare _state: string;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    MainToolBar.Instance.show();
    ChatManager.Instance.state = ChatManager.CHAT_CONSORTIA_CHAT_VIEW;
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      ChatManager.Instance.input.savePreChannel();
      ChatManager.Instance.inputChannel = ChatInputView.CONSORTIA;
    }
    SocketManager.Instance.out.sendCurrentState(1);
    this.initEvent();
    this.enterCurrentView();
    this.addChild(ChatManager.Instance.view);
  }

  enterCurrentView(): void {
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      this.consortiaState = ConsortionModel.SELF_CONSORTIA;
    }
    else {
      this.consortiaState = ConsortionModel.CLUB;
    }
  }

  set consortiaState(param1: string) {
    if (this._state == param1) {
      return;
    }
    this._state = param1;
    if (param1 == ConsortionModel.CLUB) {
      if (this._selfConsortia) {
        this._selfConsortia.dispose();
      }
      this._selfConsortia = null;
      if (this._club == null) {
        this._club = new ClubView();
      }
      this._club.enterClub();
      this.addChildAt(this._club, 0);
    }
    else {
      if (this._club) {
        this._club.dispose();
      }
      this._club = null;
      if (this._selfConsortia == null) {
        this._selfConsortia = new SelfConsortiaView();
      }
      this._selfConsortia.enterSelfConsortion();
      this.addChildAt(this._selfConsortia, 0);
    }
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    this._state = "";
    this.removeEvent();
    if (this._club) {
      this._club.dispose();
    }
    this._club = null;
    if (this._selfConsortia) {
      this._selfConsortia.dispose();
    }
    this._selfConsortia = null;
    MainToolBar.Instance.hide();
    ChatManager.Instance.input.revertChannel();
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.CONSORTIA;
  }

  initEvent(): void {
    ConsortionModelControl.Instance.addEventListener(ConsortionEvent.CONSORTION_STATE_CHANGE, $m(this, "____consortiaStateChannge"));
  }

  removeEvent(): void {
    ConsortionModelControl.Instance.removeEventListener(ConsortionEvent.CONSORTION_STATE_CHANGE, $m(this, "____consortiaStateChannge"));
  }

  ____consortiaStateChannge(param1: Event): void {
    this.enterCurrentView();
  }

}
$class(ConsortionControl, "consortion.ConsortionControl", {
  fields(this: ConsortionControl) {
    this._club ??= null;
    this._selfConsortia ??= null;
    this._state ??= null;
  },
});
