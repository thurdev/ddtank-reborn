// Gerado de `petsBag/petsAdvanced/PetsBasicInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { StarBar } from "../view/item/StarBar";
import { PetBigItem } from "../view/item/PetBigItem";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { PetInfo } from "../../pet/date/PetInfo";

export class PetsBasicInfoView extends Sprite {
  declare _petName: FilterFrameText;
  declare _starBar: StarBar;
  declare _lvTxt: FilterFrameText;
  declare _petBigItem: PetBigItem;
  declare _advancedMc: MovieClip;
  declare _times: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(PetsAdvancedEvent.STARORGRADE_MOVIE_COMPLETE, $m(this, "__movieHandler"));
  }

  __movieHandler(param1: PetsAdvancedEvent): void {
    this._advancedMc = ComponentFactory.Instance.creat("petsBag.advanced.AdvancedMc");
    this.addChild(this._advancedMc);
    PositionUtils.setPos(this._advancedMc, "petsBag.advaced.advancedMcPos");
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
    if (this._advancedMc && this._advancedMc.currentFrame >= 22) {
      ++this._times;
      if (this._times == 3) {
        this._times = 0;
        this._advancedMc.stop();
        this.removeChild(this._advancedMc);
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
        this.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.ALL_MOVIE_COMPLETE));
      }
    }
  }

  initView(): void {
    this._petName = ComponentFactory.Instance.creatComponentByStylename("petsBag.text.PetName");
    this.addChild(this._petName);
    PositionUtils.setPos(this._petName, "petsBag.advaced.petNamePos");
    this._lvTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.text.Lv");
    this.addChild(this._lvTxt);
    PositionUtils.setPos(this._lvTxt, "petsBag.advaced.lvTxtPos");
    this._starBar = new StarBar();
    PositionUtils.setPos(this._starBar, "petsBag.advaced.starBarPos");
    this.addChild(this._starBar);
    this._petBigItem = new PetBigItem();
    PositionUtils.setPos(this._petBigItem, "petsBag.advaced.petBigItemPos");
    this.addChild(this._petBigItem);
  }

  setInfo(param1: PetInfo): void {
    this._petName.text = param1.Name;
    this._lvTxt.text = !!Boolean(param1) ? param1.Level.toString() : "";
    this._starBar.starNum(!!Boolean(param1) ? int(int(param1.StarLevel)) : int(int(0)));
    this._petBigItem.info = param1;
    this._petBigItem.initTips();
    if (this._petBigItem.fightImg) {
      this._petBigItem.fightImg.visible = false;
    }
  }

  updateStar(param1: number): void {
    param1 |= 0;
    this._starBar.starNum(param1);
  }

  removeEvent(): void {
    this.removeEventListener(PetsAdvancedEvent.STARORGRADE_MOVIE_COMPLETE, $m(this, "__movieHandler"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._petName);
    this._petName = null;
    ObjectUtils.disposeObject(this._lvTxt);
    this._lvTxt = null;
    ObjectUtils.disposeObject(this._starBar);
    this._starBar = null;
    ObjectUtils.disposeObject(this._petBigItem);
    this._petBigItem = null;
    ObjectUtils.disposeObject(this._advancedMc);
    this._advancedMc = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsBasicInfoView, "petsBag.petsAdvanced.PetsBasicInfoView", {
  implements: [Disposeable],
  fields(this: PetsBasicInfoView) {
    this._petName ??= null;
    this._starBar ??= null;
    this._lvTxt ??= null;
    this._petBigItem ??= null;
    this._advancedMc ??= null;
    this._times = 0;
  },
});
