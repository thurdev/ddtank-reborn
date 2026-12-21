// Gerado de `eliteGame/view/EliteGameRuleView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EliteGameController } from "../EliteGameController";
import { EliteGameEvent } from "../EliteGameEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Event } from "@ddt/flash/events/Event";

export class EliteGameRuleView extends Sprite {
  declare _ruleBmp: Bitmap;
  declare _btnBG: ScaleBitmapImage;
  declare _joinScoreRoom: SimpleBitmapButton;
  declare _showRank: SimpleBitmapButton;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._ruleBmp = ComponentFactory.Instance.creatBitmap("EliteGame.ruleBmp");
    this._btnBG = ComponentFactory.Instance.creatComponentByStylename("eliteGame.ruleview.btnBG");
    this._joinScoreRoom = ComponentFactory.Instance.creatComponentByStylename("eliteGame.ruleview.joinRoom");
    this._showRank = ComponentFactory.Instance.creatComponentByStylename("eliteGame.ruleview.showRank");
    this.addChild(this._ruleBmp);
    this.addChild(this._btnBG);
    this.addChild(this._joinScoreRoom);
    this.addChild(this._showRank);
    this._joinScoreRoom.enable = false;
    this.checkState();
    this._joinScoreRoom.addEventListener(MouseEvent.CLICK, $m(this, "__joinHandler"));
    this._showRank.addEventListener(MouseEvent.CLICK, $m(this, "__showHandler"));
    EliteGameController.Instance.addEventListener(EliteGameEvent.ELITEGAME_STATE_CHANGE, $m(this, "__stateChangeHandler"));
  }

  checkState(): void {
    if (PlayerManager.Instance.Self.Grade >= 30 && PlayerManager.Instance.Self.Grade <= 40 && this.hasState(EliteGameController.SCORE_PHASE_30_40) || PlayerManager.Instance.Self.Grade >= 41 && PlayerManager.Instance.Self.Grade <= 50 && this.hasState(EliteGameController.SCORE_PHASE_41_50)) {
      this._joinScoreRoom.enable = true;
    }
    else {
      this._joinScoreRoom.enable = false;
    }
    if (this.hasState(EliteGameController.CHAMPION_PHASE_30_40) || this.hasState(EliteGameController.CHAMPION_PHASE_41_50)) {}
  }

  hasState(param1: number): boolean {
    param1 |= 0;
    var _loc2_: any[] = EliteGameController.Instance.getState();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (_loc2_[_loc3_] == param1) {
        return true;
      }
      _loc3_++;
    }
    return false;
  }

  __stateChangeHandler(param1: Event): void {
    this.checkState();
  }

  __showHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    EliteGameController.Instance.alertPaarungFrame();
  }

  __joinHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    EliteGameController.Instance.joinEliteGame();
  }

  dispose(): void {
    this._joinScoreRoom.removeEventListener(MouseEvent.CLICK, $m(this, "__joinHandler"));
    this._showRank.removeEventListener(MouseEvent.CLICK, $m(this, "__showHandler"));
    EliteGameController.Instance.removeEventListener(EliteGameEvent.ELITEGAME_STATE_CHANGE, $m(this, "__stateChangeHandler"));
    if (this._ruleBmp) {
      ObjectUtils.disposeObject(this._ruleBmp);
    }
    this._ruleBmp = null;
    if (this._btnBG) {
      ObjectUtils.disposeObject(this._btnBG);
    }
    this._btnBG = null;
    if (this._joinScoreRoom) {
      ObjectUtils.disposeObject(this._joinScoreRoom);
    }
    this._joinScoreRoom = null;
    if (this._showRank) {
      ObjectUtils.disposeObject(this._showRank);
    }
    this._showRank = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EliteGameRuleView, "eliteGame.view.EliteGameRuleView", {
  implements: [Disposeable],
  fields(this: EliteGameRuleView) {
    this._ruleBmp ??= null;
    this._btnBG ??= null;
    this._joinScoreRoom ??= null;
    this._showRank ??= null;
  },
});
