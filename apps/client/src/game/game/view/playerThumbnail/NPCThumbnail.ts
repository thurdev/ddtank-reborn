// Gerado de `game/view/playerThumbnail/NPCThumbnail.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { HeadFigure } from "./HeadFigure";
import { BloodItem } from "./BloodItem";
import { TextField } from "@ddt/flash/text/TextField";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SimpleBoss } from "../../model/SimpleBoss";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { Living } from "../../model/Living";
import type { BitmapFilter } from "@ddt/flash/filters/BitmapFilter";

export class NPCThumbnail extends Sprite {
  declare _living: Living;
  declare _headFigure: HeadFigure;
  declare _blood: BloodItem;
  declare _name: TextField;
  declare _tipContainer: Sprite;
  declare lightingFilter: BitmapFilter;

  constructor(param1: Living) {
    super();
    $init(this);
    this._living = param1;
    this.init();
    this.initEvents();
  }

  init(): void {
    this._headFigure = new HeadFigure(28, 28, this._living);
    this._blood = new BloodItem(this._living.maxBlood);
    this._name = new TextField();
    this.initHead();
    this.initBlood();
    this.initName();
  }

  initHead(): void {
    this._headFigure.x = 7;
    this._headFigure.y = 8;
    this.addChild(this._headFigure);
  }

  initBlood(): void {
    this._blood.x = 38;
    this._blood.y = 26;
    this.addChild(this._blood);
  }

  initName(): void {
    var _loc1_: number = 0;
    this._name.autoSize = "left";
    this._name.wordWrap = false;
    this._name.text = this._living.name;
    if (this._name.width > 65) {
      _loc1_ = this._name.getCharIndexAtPoint(50, 5);
      this._name.text = this._name.text.substring(0, _loc1_) + "...";
    }
    this._name.mouseEnabled = false;
    this.addChild(this._name);
  }

  initEvents(): void {
    if (this._living) {
      this._living.addEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
      this._living.addEventListener(LivingEvent.DIE, $m(this, "__die"));
      this._living.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__shineChange"));
      this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
      this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
    }
  }

  __updateBlood(param1: LivingEvent): void {
    this._blood.bloodNum = this._living.blood;
  }

  __die(param1: LivingEvent): void {
    if (this._headFigure) {
      this._headFigure.gray();
    }
    if (this._blood) {
      this._blood.visible = false;
    }
  }

  __shineChange(param1: LivingEvent): void {
    var _loc2_: SimpleBoss = $as(this._living, SimpleBoss);
  }

  overHandler(param1: MouseEvent): void {
    if (this.lightingFilter) {
      this.filters = [this.lightingFilter];
    }
  }

  outHandler(param1: MouseEvent): void {
    this.filters = null;
  }

  setUpLintingFilter(): void {
    var _loc1_: any[] = new Array();
    _loc1_ = _loc1_.concat([1, 0, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 1, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 1, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 0, 1, 0]);
    this.lightingFilter = new ColorMatrixFilter(_loc1_);
  }

  removeEvents(): void {
    if (this._living) {
      this._living.removeEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
      this._living.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
      this._living.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__shineChange"));
      this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "overHandler"));
      this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "outHandler"));
    }
  }

  updateView(): void {
    if (!this._living) {
      this.visible = false;
    }
    else {
      if (this._headFigure) {
        this._headFigure.dispose();
        this._headFigure = null;
      }
      if (this._blood) {
        this._blood = null;
      }
      this.init();
    }
  }

  set info(param1: Living) {
    if (!param1) {
      this.removeEvents();
    }
    this._living = param1;
    this.updateView();
  }

  dispose(): void {
    if (this._tipContainer) {
      if (this._tipContainer.parent) {
        this.removeChild(this._tipContainer);
      }
      this._tipContainer = null;
    }
    this.removeEvents();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._headFigure.dispose();
    this._headFigure = null;
    this._blood.dispose();
    this._blood = null;
    this._living = null;
  }

}
$class(NPCThumbnail, "game.view.playerThumbnail.NPCThumbnail", {
  implements: [Disposeable],
  fields(this: NPCThumbnail) {
    this._living ??= null;
    this._headFigure ??= null;
    this._blood ??= null;
    this._name ??= null;
    this._tipContainer ??= null;
    this.lightingFilter ??= null;
  },
  describe: "a:info:game.model::Living:writeonly",
});
