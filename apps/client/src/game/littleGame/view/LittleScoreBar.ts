// Gerado de `littleGame/view/LittleScoreBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";

export class LittleScoreBar extends Sprite {
  declare _self: SelfInfo;
  declare _back: DisplayObject;
  declare _scoreField: GradientText;

  constructor(self: SelfInfo) {
    var $pre__self: SelfInfo = null;
    $pre__self = self;
    super(...$pre(new.target, { "_self": $pre__self }, []) as []);
    $init(this);
    this.configUI();
    this.addEvent();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatBitmap("asset.littleGame.ScoreBack");
    this.addChild(this._back);
    this._scoreField = ComponentFactory.Instance.creatComponentByStylename("littleGame.ScoreField");
    this.addChild(this._scoreField);
    this._scoreField.text = String(this._self.Score);
    this._scoreField.x = this._back.width - this._scoreField.width - 6;
  }

  addEvent(): void {
    this._self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyChanged"));
  }

  removeEvent(): void {
    this._self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfPropertyChanged"));
  }

  __selfPropertyChanged(event: PlayerPropertyEvent): void {
    if (event.changedProperties.get("Score")) {
      this._scoreField.text = String(this._self.Score);
      this._scoreField.x = this._back.width - this._scoreField.width - 6;
    }
  }

  dispose(): void {
    this.removeEvent();
    this._self = null;
    ObjectUtils.disposeObject(this._scoreField);
    this._scoreField = null;
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LittleScoreBar, "littleGame.view.LittleScoreBar", {
  implements: [Disposeable],
  fields(this: LittleScoreBar) {
    this._self ??= null;
    this._back ??= null;
    this._scoreField ??= null;
  },
});
