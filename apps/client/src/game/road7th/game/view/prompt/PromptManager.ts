// Gerado de `road7th/game/view/prompt/PromptManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PromptView } from "./PromptView";
import { LayerManager } from "../../../manager/LayerManager";
import { LayerType } from "../../../display/LayerType";
import type { Point } from "@ddt/flash/geom/Point";
import type { PromptBaseView } from "./PromptBaseView";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PromptManager {
  declare SHOW_MOVETO_LEFT: number;
  declare SHOW_MOVETO_RIGHT: number;
  declare SHOW_MISSION_COMPLETE: number;
  declare SHOW_BOGU_SPEAK_I: number;
  declare SHOW_MISSION_KILLBOGU: number;
  declare SHOW_HOWTO_KILLBOGU_I: number;
  declare SHOW_INFO_YOUCANDO: number;
  declare SHOW_INFO_YOUCANNOTDO: number;
  declare SHOW_BOGU_SPEAK_II: number;
  declare SHOW_HOWTO_KILLBOGU_II: number;
  declare SHOW_POWER_NOTENOGH: number;
  declare SHOW_NOTENOGH_MANA: number;
  declare isShowYouCanotDo: boolean;
  declare _viewFct: PromptView;

  static _instance: PromptManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): PromptManager {
    var _loc1_: any = PromptManager._instance || new PromptManager();
    PromptManager._instance = PromptManager._instance || new PromptManager();
    return _loc1_;
  }

  show(num: number, isAutoDispose: boolean = false, xypoint: Point = null, callbackFun: Function = null): void {
    num |= 0;
    if (num == this.SHOW_INFO_YOUCANNOTDO && !this.isShowYouCanotDo) {
      return;
    }
    if (!this._viewFct) {
      this._viewFct = new PromptView();
    }
    var promptView: PromptBaseView = this._viewFct.showPrompt(num, isAutoDispose, xypoint, callbackFun);
    LayerManager.addToLayer(promptView.view, LayerType.Top);
  }

  build(num: number, isAutoDispose: boolean = false, xypoint: Point = null, callbackFun: Function = null): DisplayObject {
    num |= 0;
    if (!this._viewFct) {
      this._viewFct = new PromptView();
    }
    var promptView: PromptBaseView = this._viewFct.showPrompt(num, isAutoDispose, xypoint, callbackFun);
    return promptView.view;
  }

  disposeByID(num: number): void {
    num |= 0;
    this._viewFct.disposePrompt(num);
  }

  dispose(): void {
    this._viewFct.dispose();
  }

}
$class(PromptManager, "road7th.game.view.prompt.PromptManager", {
  fields(this: PromptManager) {
    this.SHOW_MOVETO_LEFT = 0;
    this.SHOW_MOVETO_RIGHT = 1;
    this.SHOW_MISSION_COMPLETE = 2;
    this.SHOW_BOGU_SPEAK_I = 3;
    this.SHOW_MISSION_KILLBOGU = 4;
    this.SHOW_HOWTO_KILLBOGU_I = 5;
    this.SHOW_INFO_YOUCANDO = 6;
    this.SHOW_INFO_YOUCANNOTDO = 7;
    this.SHOW_BOGU_SPEAK_II = 8;
    this.SHOW_HOWTO_KILLBOGU_II = 9;
    this.SHOW_POWER_NOTENOGH = 10;
    this.SHOW_NOTENOGH_MANA = 11;
    this.isShowYouCanotDo = true;
    this._viewFct ??= null;
  },
  describe: "c:SHOW_MOVETO_LEFT:int;c:SHOW_MOVETO_RIGHT:int;c:SHOW_MISSION_COMPLETE:int;c:SHOW_BOGU_SPEAK_I:int;c:SHOW_MISSION_KILLBOGU:int;c:SHOW_HOWTO_KILLBOGU_I:int;c:SHOW_INFO_YOUCANDO:int;c:SHOW_INFO_YOUCANNOTDO:int;c:SHOW_BOGU_SPEAK_II:int;c:SHOW_HOWTO_KILLBOGU_II:int;c:SHOW_POWER_NOTENOGH:int;c:SHOW_NOTENOGH_MANA:int;v:isShowYouCanotDo:Boolean",
});
