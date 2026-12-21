// Gerado de `fightLib/view/FightLibView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { FightLibPlayerInfoView } from "./FightLibPlayerInfoView";
import type { LessonsView } from "./LessonsView";

export class FightLibView extends Sprite {
  declare _playerInfoView: FightLibPlayerInfoView;
  declare _lessonsView: LessonsView;

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.hideGuide();
  }

  dispose(): void {
    if (this._playerInfoView) {
      ObjectUtils.disposeObject(this._playerInfoView);
      this._playerInfoView = null;
    }
    if (this._lessonsView) {
      ObjectUtils.disposeObject(this._lessonsView);
      this._lessonsView = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  startup(): void {
    this._playerInfoView.info = (PlayerManager.Instance.Self as PlayerInfo);
  }

  hideGuide(): void {
    this._lessonsView.getGuild().stop();
    this._lessonsView.getGuild().visible = false;
  }

  showGuild(param1: number): void {
    param1 |= 0;
    this._lessonsView.hideShine();
    if (!this._lessonsView.getGuild().visible) {
      this._lessonsView.getGuild().visible = true;
    }
    this._lessonsView.showShine(param1);
    this._lessonsView.getGuild().gotoAndStop(param1);
  }

  configUI(): void {
    this._playerInfoView = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibPlayerInfoView");
    this.addChild(this._playerInfoView);
    this._lessonsView = ComponentFactory.Instance.creatCustomObject("fightLib.view.LessonsView");
    this.addChild(this._lessonsView);
  }

}
$class(FightLibView, "fightLib.view.FightLibView", {
  implements: [Disposeable],
  fields(this: FightLibView) {
    this._playerInfoView ??= null;
    this._lessonsView ??= null;
  },
});
