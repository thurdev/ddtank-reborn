// Gerado de `church/view/invite/ChurchInviteController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ChurchInviteModel } from "./ChurchInviteModel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ConsortionModelControl } from "../../../consortion/ConsortionModelControl";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { ChurchInviteView } from "./ChurchInviteView";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class ChurchInviteController {
  declare _view: ChurchInviteView;
  declare _model: ChurchInviteModel;

  constructor() {
    $init(this);
    this.init();
  }

  init(): void {
    this._model = new ChurchInviteModel();
    this._view = ComponentFactory.Instance.creat("church.invite.ChurchInviteView");
    this._view.controller = this;
    this._view.model = this._model;
  }

  getView(): Sprite {
    return this._view;
  }

  refleshList(param1: number, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    if (param1 == 0) {
      this.setList(0, PlayerManager.Instance.onlineFriendList);
    }
    else if (param1 == 1) {
      this.setList(1, ConsortionModelControl.Instance.model.onlineConsortiaMemberList);
    }
  }

  isOnline(param1: any): boolean {
    return param1.State == 1;
  }

  setList(param1: number, param2: any[]): void {
    param1 |= 0;
    this._model.setList(param1, param2);
  }

  hide(): void {
    this._view.hide();
  }

  showView(): void {
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    this._view.show();
  }

  dispose(): void {
    this._model.dispose();
    this._model = null;
    if (this._view && this._view.parent) {
      this._view.parent.removeChild(this._view);
    }
    if (this._view) {
      this._view.dispose();
    }
    this._view = null;
  }

}
$class(ChurchInviteController, "church.view.invite.ChurchInviteController", {
  fields(this: ChurchInviteController) {
    this._view ??= null;
    this._model ??= null;
  },
});
