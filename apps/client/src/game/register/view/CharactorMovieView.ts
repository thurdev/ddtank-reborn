// Gerado de `register/view/CharactorMovieView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { RegisterState } from "../RegisterState";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";

export class CharactorMovieView extends Sprite {
  declare _movieCharactorBoy: MovieImage;
  declare _movieCharactorGirl: MovieImage;
  declare _sex: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  dispose(): void {
    this.removeEvent();
    if (Boolean(this._movieCharactorBoy)) {
      ObjectUtils.disposeObject(this._movieCharactorBoy);
      this._movieCharactorBoy = null;
    }
    if (Boolean(this._movieCharactorGirl)) {
      ObjectUtils.disposeObject(this._movieCharactorGirl);
      this._movieCharactorGirl = null;
    }
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  get sex(): boolean {
    return this._sex;
  }

  set sex(val: boolean) {
    if (this._sex != val) {
      this._sex = val;
      if (this._sex == RegisterState.Boy) {
        this._movieCharactorBoy.visible = true;
        this._movieCharactorBoy.movie.gotoAndPlay(1);
        this._movieCharactorGirl.visible = false;
      }
      else if (this._sex == RegisterState.Girl) {
        this._movieCharactorGirl.visible = true;
        this._movieCharactorGirl.movie.gotoAndPlay(1);
        this._movieCharactorBoy.visible = false;
      }
    }
  }

  __onAddToStage(evt: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
    if (this._sex == RegisterState.Boy) {
      this._movieCharactorBoy.visible = true;
      this._movieCharactorBoy.movie.gotoAndPlay(1);
      this._movieCharactorGirl.visible = false;
    }
    else if (this._sex == RegisterState.Girl) {
      this._movieCharactorGirl.visible = true;
      this._movieCharactorGirl.movie.gotoAndPlay(1);
      this._movieCharactorBoy.visible = false;
    }
  }

  addEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
  }

  initView(): void {
    this._movieCharactorBoy = ComponentFactory.Instance.creat("choicefigure.MovieCharactorBoy");
    this.addChild(this._movieCharactorBoy);
    this._movieCharactorBoy.movie.stop();
    this._movieCharactorBoy.visible = false;
    this._movieCharactorGirl = ComponentFactory.Instance.creat("choicefigure.MovieCharactorGirl");
    this.addChild(this._movieCharactorGirl);
    this._movieCharactorGirl.movie.stop();
    this._movieCharactorGirl.visible = false;
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
  }

}
$class(CharactorMovieView, "register.view.CharactorMovieView", {
  implements: [Disposeable],
  fields(this: CharactorMovieView) {
    this._movieCharactorBoy ??= null;
    this._movieCharactorGirl ??= null;
    this._sex = false;
  },
  describe: "a:sex:Boolean:readwrite",
});
