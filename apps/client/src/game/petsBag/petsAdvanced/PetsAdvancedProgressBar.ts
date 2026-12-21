// Gerado de `petsBag/petsAdvanced/PetsAdvancedProgressBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class PetsAdvancedProgressBar extends Sprite {
  declare _progressBg: Bitmap;
  declare _progressBar: Bitmap;
  declare _progressTxt: FilterFrameText;
  declare _progressBarMask: Sprite;
  declare _progressMc: MovieClip;
  declare _currentExp: number;
  declare _max: number;
  declare _sumWidth: number;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  addEvent(): void {
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
    if (this._progressMc.currentFrame >= 25) {
      this._progressMc.stop();
      this._progressBar.visible = true;
      this._progressBg.visible = true;
      this._progressMc.visible = false;
      this.removeEvent();
      this.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.PROGRESS_MOVIE_COMPLETE));
    }
  }

  initView(): void {
    if (PetsAdvancedManager.Instance.currentViewType == 1) {
      this._progressMc = ComponentFactory.Instance.creat("petsBag.risingStar.progressMc");
      this._progressBg = ComponentFactory.Instance.creat("petsBag.risingStar.petsBag.progressBg");
      this._progressBar = ComponentFactory.Instance.creat("petsBag.risingStar.petsBag.progressBar");
      this._progressTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.progressTxt");
      PositionUtils.setPos(this._progressTxt, "petsBag.risingStar.progressTxtPos");
    }
    else if (PetsAdvancedManager.Instance.currentViewType == 2) {
      this._progressMc = ComponentFactory.Instance.creat("petsBag.evolution.progressMc");
      this._progressBg = ComponentFactory.Instance.creat("petsBag.evolution.progressBg");
      this._progressBar = ComponentFactory.Instance.creat("petsBag.evolution.progressBar");
      this._progressTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.progressTxt");
      PositionUtils.setPos(this._progressTxt, "petsBag.ecolution.progressTxtPos");
    }
    else {
      this._progressMc = ComponentFactory.Instance.creat("petsBag.evolution.progressMc");
      this._progressBg = ComponentFactory.Instance.creat("assets.PetsBag.eatPets.expBarBg");
      this._progressBar = ComponentFactory.Instance.creat("assets.PetsBag.eatPets.expBar");
      this._progressTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.progressTxt");
      PositionUtils.setPos(this._progressTxt, "petsBag.eatPets.progressTxtPos");
    }
    this.addChild(this._progressMc);
    this._progressMc.stop();
    this._progressMc.visible = false;
    this.addChild(this._progressBg);
    this.addChild(this._progressBar);
    this.addChild(this._progressTxt);
    this._sumWidth = this._progressBar.width - 20;
    this._progressBarMask = new Sprite();
    this._progressBarMask.graphics.beginFill(16777215, 1);
    this._progressBarMask.graphics.drawRect(0, 0, this._sumWidth, this._progressBar.height);
    this._progressBarMask.graphics.endFill();
    this._progressBarMask.x = this._progressBar.x + 9;
    this._progressBarMask.y = this._progressBar.y;
    this._progressBar.cacheAsBitmap = true;
    this._progressBar.mask = this._progressBarMask;
    this.addChild(this._progressBarMask);
    this.setProgress(0);
  }

  setProgress(param1: number, param2: boolean = false): void {
    param1 = +param1;
    this._currentExp = int(param1);
    if (param2) {
      this._progressBarMask.width = this._sumWidth;
      this._progressTxt.text = "100%";
      this._progressBar.visible = false;
      this._progressBg.visible = false;
      this._progressMc.visible = true;
      this._progressMc.play();
      PetsAdvancedManager.Instance.isAllMovieComplete = false;
      PetsAdvancedManager.Instance.frame.enableBtn = false;
      this.addEvent();
    }
    else {
      this._progressBarMask.width = Math.floor(this._currentExp / this._max * this._sumWidth * 100) / 100;
      this._progressTxt.text = Math.floor(this._currentExp / this._max * 10000) / 100 + "%";
    }
  }

  maxAdvancedGrade(): void {
    this.max = 0;
    this._progressBarMask.width = this._sumWidth;
    this._progressTxt.text = "100%";
  }

  removeEvent(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  dispose(): void {
    this.removeEvent();
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    this._progressMc = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get max(): number {
    return this._max;
  }

  set max(param1: number) {
    param1 = +param1;
    this._max = int(param1);
  }

  get currentExp(): number {
    return this._currentExp;
  }

  set currentExp(param1: number) {
    param1 |= 0;
    this._currentExp = param1;
  }

}
$class(PetsAdvancedProgressBar, "petsBag.petsAdvanced.PetsAdvancedProgressBar", {
  implements: [Disposeable],
  fields(this: PetsAdvancedProgressBar) {
    this._progressBg ??= null;
    this._progressBar ??= null;
    this._progressTxt ??= null;
    this._progressBarMask ??= null;
    this._progressMc ??= null;
    this._currentExp ??= 0;
    this._max ??= 0;
    this._sumWidth ??= NaN;
  },
  describe: "a:max:Number:readwrite;a:currentExp:int:readwrite",
});
