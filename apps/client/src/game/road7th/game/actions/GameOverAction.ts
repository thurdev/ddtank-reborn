// Gerado de `road7th/game/actions/GameOverAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameManager } from "../../manager/GameManager";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../utils/ClassUtils";
import { MovieClipWrapper } from "../../utils/MovieClipWrapper";
import { SoundManager } from "../../manager/SoundManager";
import { LayerManager } from "../../manager/LayerManager";
import { LayerType } from "../../display/LayerType";
import type { MapView } from "../view/MapView";
import type { GameInfo } from "../model/GameInfo";

export class GameOverAction extends BaseAction {
  declare _executed: boolean;
  declare _count: number;
  declare _map: MapView;
  declare _current: GameInfo;
  declare _func: Function;

  constructor(map: MapView, func: Function, waitTime: number = 3000) {
    waitTime = +waitTime;
    var $pre__map: MapView = null;
    $pre__map = map;
    var $pre__func: Function = null;
    $pre__func = func;
    var $pre__count: number = 0;
    $pre__count = int(waitTime / 40);
    super(...$pre(new.target, { "_map": $pre__map, "_func": $pre__func, "_count": $pre__count }, []) as []);
  }

  execute(): void {
    var movie: any = null;
    if (!this._executed) {
      this._executed = true;
      if (GameManager.Instance.Current.selfGamePlayer.isWin) {
        movie = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.winAsset") as MovieClip), true, true);
      }
      else {
        movie = new MovieClipWrapper((ClassUtils.CreatInstance("asset.game.lostAsset") as MovieClip), true, true);
      }
      SoundManager.instance.play("040");
      movie.movie.x = 500;
      movie.movie.y = 360;
      LayerManager.addToLayer(movie.movie, LayerType.Top);
    }
    else {
      --this._count;
      if (this._count <= 0) {
        this._func();
        this._isFinished = true;
        this.cancel();
      }
    }
  }

  cancel(): void {
    this._current = null;
    this._map = null;
    this._func = null;
  }

}
$class(GameOverAction, "road7th.game.actions.GameOverAction", {
  fields(this: GameOverAction) {
    this._executed ??= false;
    this._count ??= 0;
    this._map ??= null;
    this._current = GameManager.Instance.Current;
    this._func ??= null;
  },
});
