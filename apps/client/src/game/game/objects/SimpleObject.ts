// Gerado de `game/objects/SimpleObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, Class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../phy/object/PhysicalObj";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PhysicsLayer } from "../../phy/object/PhysicsLayer";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { SmallLiving } from "../view/smallMap/SmallLiving";
import { ActionMovie } from "../../road/game/resource/ActionMovie";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { SmallObject } from "../../phy/object/SmallObject";
import type { FrameLabel } from "@ddt/flash/display/FrameLabel";
import { Event } from "@ddt/flash/events/Event";

export class SimpleObject extends PhysicalObj {
  declare m_model: string;
  declare m_action: string;
  declare m_movie: MovieClip;
  declare actionMapping: Dictionary;
  declare _smallMapView: SmallObject;
  declare _isBottom: boolean;

  constructor(param1: number, param2: number, param3: string, param4: string, param5: boolean = false) {
    param1 |= 0; param2 |= 0;
    super(param1, param2);
    this.actionMapping = new Dictionary();
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.scrollRect = null;
    this.m_model = param3;
    this.m_action = param4;
    this._isBottom = param5;
    this.creatMovie(this.m_model);
    this.playAction(this.m_action);
    this.initSmallMapView();
  }

  get layer(): number {
    if (this._isBottom) {
      return PhysicsLayer.AppointBottom;
    }
    return PhysicsLayer.SimpleObject;
  }

  creatMovie(param1: string): void {
    var _loc2_: any = $as(ModuleLoader.getDefinition(this.m_model), "Class");
    if (_loc2_) {
      this.m_movie = new _loc2_();
      this.addChild(this.m_movie);
      this.__stopAtLastFrame(this.m_movie);
    }
  }

  /** PATCH pixi-load (flicker preto no mapa do Barão): ver tools/as3-to-ts/patches/game/objects/SimpleObject.ts.json */
  __stopAtLastFrame(mc: MovieClip): void {
    var onFrame = (): void => {
      if (!mc || this.m_movie !== mc) {
        mc?.removeEventListener(Event.ENTER_FRAME, onFrame);
        return;
      }
      if (mc.currentFrame >= mc.totalFrames) {
        mc.stop();
        mc.removeEventListener(Event.ENTER_FRAME, onFrame);
      }
    };
    mc.addEventListener(Event.ENTER_FRAME, onFrame);
  }

  initSmallMapView(): void {
    if (this.layerType == 0) {
      this._smallMapView = new SmallLiving();
      this._smallMapView.visible = false;
    }
  }

  get smallView(): SmallObject {
    return this._smallMapView;
  }

  playAction(param1: string): void {
    var _loc2_: FrameLabel = null;
    if (this.actionMapping.get(param1)) {
      param1 = this.actionMapping.get(param1);
    }
    if ($is(this.m_movie, ActionMovie)) {
      if (param1 != "") {
        this.m_movie.gotoAndPlay(param1);
      }
      return;
    }
    if (this.m_movie) {
      if ($is(param1, "String")) {
        for (_loc2_ of $each(this.m_movie.currentLabels)) {
          if (_loc2_.name == param1) {
            this.m_movie.gotoAndPlay(param1);
          }
        }
      }
    }
    if (param1 == "1" || param1 == "2") {
      this.m_movie.gotoAndPlay(param1);
    }
    if (this._smallMapView != null) {
      this._smallMapView.visible = param1 == "2";
    }
  }

  collidedByObject(param1: PhysicalObj): void {
    this.playAction("pick");
  }

  setActionMapping(param1: string, param2: string): void {
    if ($is(this.m_movie, ActionMovie)) {
      ($as(this.m_movie, ActionMovie)).setActionMapping(param1, param2);
      return;
    }
    this.actionMapping.set(param1, param2);
  }

  dispose(): void {
    var _loc1_: SoundTransform = new SoundTransform();
    _loc1_.volume = 0;
    if (this.m_movie) {
      this.m_movie.stop();
      this.m_movie.soundTransform = _loc1_;
    }
    super.dispose();
    if (this.m_movie && this.m_movie.parent) {
      this.removeChild(this.m_movie);
    }
    this.m_movie = null;
    if (this._smallMapView) {
      this._smallMapView.dispose();
      this._smallMapView = null;
    }
  }

  get movie(): MovieClip {
    return this.m_movie;
  }

}
$class(SimpleObject, "game.objects.SimpleObject", {
  fields(this: SimpleObject) {
    this.m_model ??= null;
    this.m_action ??= null;
    this.m_movie ??= null;
    this.actionMapping ??= null;
    this._smallMapView ??= null;
    this._isBottom ??= false;
  },
  describe: "a:layer:int:readonly;a:smallView:phy.object::SmallObject:readonly;a:movie:flash.display::MovieClip:readonly",
});
