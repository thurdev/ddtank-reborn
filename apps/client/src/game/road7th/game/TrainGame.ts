// Gerado de `road7th/game/TrainGame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $keys, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MapView } from "./view/MapView";
import { EnergyView } from "./view/EnergyView";
import { ToolStripView } from "./view/state/ToolStripView";
import { SmallMapView } from "./view/smallMap/SmallMapView";
import { LeftPlayerCartoonView } from "./left/LeftPlayerCartoonView";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { GameLiving } from "./object/GameLiving";
import { StepManager } from "../manager/StepManager";
import { GameManager } from "../manager/GameManager";
import { SoundManager } from "../manager/SoundManager";
import { Point } from "@ddt/flash/geom/Point";
import { LocalPlayer } from "./model/LocalPlayer";
import { GameLocalPlayer } from "./object/GameLocalPlayer";
import { GameEvent } from "../events/GameEvent";
import { GameOverAction } from "./actions/GameOverAction";
import { Global } from "../core/Global";
import { GameState } from "../data/GameState";
import { ClassUtils } from "../utils/ClassUtils";
import { Living } from "./model/Living";
import { MovieClipWrapper } from "../utils/MovieClipWrapper";
import { PromptManager } from "./view/prompt/PromptManager";
import { ShootPercentView } from "./view/blood/ShootPercentView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { GameInfo } from "./model/GameInfo";
import type { Box } from "./model/Box";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";
import type { Bomb } from "./model/Bomb";

export class TrainGame extends Sprite {
  declare _map: MapView;
  declare _game: GameInfo;
  declare _energyView: EnergyView;
  declare _stateView: ToolStripView;
  declare _smallMapView: SmallMapView;
  declare _leftCartoonView: LeftPlayerCartoonView;
  declare _boxs: Dictionary;
  declare _livings: Dictionary;
  declare _selfPlayer: GameLiving;
  declare ENERGY_X: number;
  declare ENERGY_Y: number;
  declare STATE_X: number;
  declare STATE_Y: number;
  declare SMALLMAP_X: number;
  declare SMALLMAP_Y: number;

  constructor(game: GameInfo) {
    super();
    $init(this);
    this._game = game;
    this.configUI();
    this.addEvent();
    StepManager.Instance.gameView = this;
    StepManager.Instance.gotoStep(StepManager.Instance.STEPI);
    GameManager.Instance.turnTo(this._game.selfGamePlayer);
  }

  configUI(): void {
    this._map = new MapView(this._game);
    this.addChild(this._map);
    SoundManager.instance.playGameBackMusic(this._game.map.music);
    SoundManager.instance.stopAllSound();
    this._energyView = new EnergyView(this._game.selfGamePlayer);
    this.addChild(this._energyView);
    this._energyView.x = this.ENERGY_X;
    this._energyView.y = this.ENERGY_Y;
    this._stateView = new ToolStripView(this._game.selfGamePlayer);
    this.addChild(this._stateView);
    this._stateView.x = this.STATE_X;
    this._stateView.y = this.STATE_Y;
    this._smallMapView = new SmallMapView();
    this.addChild(this._smallMapView);
    this._smallMapView.setMap(this._map);
    this._smallMapView.x = this.SMALLMAP_X;
    this._smallMapView.y = this.SMALLMAP_Y;
    this.creatLivings();
    var pos: Point = this._game.selfGamePlayer.pos;
    this._map.setCenter(pos.x, pos.y, false);
  }

  setEnergyViewVis(boo: boolean): void {
    this._energyView.visible = boo;
  }

  get selfPlayer(): GameLiving {
    return this._selfPlayer;
  }

  set selfPlayer(value: GameLiving) {
    if (this._selfPlayer == value) {
      return;
    }
    this._selfPlayer = value;
  }

  creatLivings(): void {
    var id: any = null;
    var living: any = null;
    var gameLiving: any = null;
    for (id of $keys(this._game.livings)) {
      living = this._game.livings.get(id);
      if (Boolean(living.isSelf)) {
        gameLiving = new GameLocalPlayer((living as LocalPlayer));
        this._selfPlayer = gameLiving;
      }
      else {
        gameLiving = new GameLiving(living);
      }
      this._map.addPhysical(gameLiving);
    }
  }

  addEvent(): void {
    this._game.addEventListener(GameEvent.AddBox, $m(this, "__addBox"));
    this._game.addEventListener(GameEvent.RemoveBox, $m(this, "__removeBox"));
    this._game.addEventListener(GameEvent.AddLiving, $m(this, "__addLiving"));
    this._game.addEventListener(GameEvent.RemoveLiving, $m(this, "__removeLiving"));
    this._game.addEventListener(GameEvent.CurrentChanged, $m(this, "__currentChanged"));
    this._game.addEventListener(GameEvent.StateChanged, $m(this, "__stateChanged"));
    this._game.addEventListener(GameEvent.GameOver, $m(this, "__gameOver"));
    GameManager.Instance.addEventListener(GameEvent.HitLiving, $m(this, "_hitLiving"));
    GameManager.Instance.addEventListener(GameEvent.HitSelf, $m(this, "_hitSelf"));
  }

  __gameOver(event: GameEvent): void {
    this._map.act(new GameOverAction(this._map, $m(this, "trainOver")));
  }

  trainOver(): void {
    Global.trainOver();
  }

  __stateChanged(event: GameEvent): void {
    if (this._leftCartoonView == null && this._game.state == GameState.Fight) {
      this._leftCartoonView = new LeftPlayerCartoonView(this._game);
      this.addChild(this._leftCartoonView);
    }
  }

  __addBox(e: GameEvent): void {
    var boxInfo: Box = null;
    var box: PhysicalObj = null;
    boxInfo = e.params[0];
    box = ClassUtils.CreatInstance(boxInfo.className);
    box.x = boxInfo.x;
    box.y = boxInfo.y;
    this._boxs.set(boxInfo.name, box);
    this._map.addPhysical(box);
  }

  __removeBox(e: GameEvent): void {
    var str: string = e.params[0];
    this._boxs.get(str).dispose();
    this._boxs.set(str, null);
  }

  __currentChanged(event: GameEvent): void {
    var _turnMovie: any = null;
    var living: Living = this._game.currentLiving;
    var pt: Point = living.pos;
    if (living.isSelf && StepManager.Instance.nowStep != StepManager.Instance.STEPI && StepManager.Instance.nowStep != StepManager.Instance.STEPII) {
      _turnMovie = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.TurnAsset"), true, true);
      _turnMovie.repeat = false;
      _turnMovie.movie.x = 440;
      _turnMovie.movie.y = 200;
      _turnMovie.movie.mouseEnabled = false;
      _turnMovie.movie.mouseChildren = false;
      this.addChild(_turnMovie.movie);
      SoundManager.instance.play("016");
    }
    if (living.focus) {
      this._map.setCenter(pt.x, pt.y, true);
    }
  }

  __removeLiving(e: GameEvent): void {
    var str: string = String(e.params[0].LivingID);
    this._map.removePhysical(this._livings.get(str));
    this._livings.set(str, null);
  }

  __addLiving(e: GameEvent): void {
    var gameLiving: GameLiving = new GameLiving(e.params[0]);
    this._map.addPhysical(gameLiving);
    this._livings.set(String((e.params[0] as Living).LivingID), gameLiving);
    gameLiving.doAction(Living.BORN_ACTION, $m(this, "_boguBuildOver"));
    this._map.setCenter(gameLiving.x, gameLiving.y, true);
  }

  _boguBuildOver(): void {
    if (StepManager.Instance.nowStep == StepManager.Instance.STEPIII) {
      this.addChild(PromptManager.Instance.build(PromptManager.Instance.SHOW_BOGU_SPEAK_I, true, new Point(574, 365)));
    }
    else if (StepManager.Instance.nowStep == StepManager.Instance.STEPV) {
      StepManager.Instance.boduSpeakII();
    }
  }

  _hitLiving(e: GameEvent): void {
    var living: Living = null;
    var bomb: Bomb = null;
    living = null;
    var _removeLiving: Function = null;
    _removeLiving = (): void => {
      GameManager.Instance.Current.removeLiving(living);
    };
    bomb = e.params[0];
    living = e.params[1];
    var shootPer: ShootPercentView = new ShootPercentView(bomb.attack);
    shootPer.x = living.pos.x;
    shootPer.y = living.pos.y;
    this._map.addToPhyLayer(shootPer);
    if (living.blood - bomb.attack <= 0) {
      living.blood = 0;
      this._livings.get(String(living.LivingID)).doAction(Living.DIE_ACTION, _removeLiving);
      if (StepManager.Instance.nowStep == StepManager.Instance.STEPIII) {
        StepManager.Instance.gotoStep(StepManager.Instance.STEPIV);
      }
      else if (StepManager.Instance.nowStep == StepManager.Instance.STEPV) {
        StepManager.Instance.gotoStep(StepManager.Instance.STEPVI);
      }
    }
    else {
      living.blood -= bomb.attack;
    }
  }

  _hitSelf(e: GameEvent): void {
    var bomb: Bomb = e.params[0];
    var living: Living = e.params[1];
    var shootPer: ShootPercentView = new ShootPercentView(bomb.attack);
    shootPer.x = living.pos.x;
    shootPer.y = living.pos.y;
    this._map.addToPhyLayer(shootPer);
  }

  removeEvent(): void {
    this._game.removeEventListener(GameEvent.AddBox, $m(this, "__addBox"));
    this._game.removeEventListener(GameEvent.RemoveBox, $m(this, "__removeBox"));
    this._game.removeEventListener(GameEvent.AddLiving, $m(this, "__addLiving"));
    this._game.removeEventListener(GameEvent.RemoveLiving, $m(this, "__removeLiving"));
    this._game.removeEventListener(GameEvent.CurrentChanged, $m(this, "__currentChanged"));
    GameManager.Instance.removeEventListener(GameEvent.HitLiving, $m(this, "_hitLiving"));
  }

  dispose(): void {
    this.removeEvent();
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
    ObjectUtils.disposeObject(this._map);
    this._map = null;
    ObjectUtils.disposeObject(this._energyView);
    this._energyView = null;
    ObjectUtils.disposeObject(this._leftCartoonView);
    this._leftCartoonView = null;
    ObjectUtils.disposeObject(this._stateView);
    this._stateView = null;
    ObjectUtils.disposeObject(this._smallMapView);
    this._smallMapView = null;
  }

}
$class(TrainGame, "road7th.game.TrainGame", {
  implements: [Disposeable],
  fields(this: TrainGame) {
    this._map ??= null;
    this._game ??= null;
    this._energyView ??= null;
    this._stateView ??= null;
    this._smallMapView ??= null;
    this._leftCartoonView ??= null;
    this._boxs = new Dictionary();
    this._livings = new Dictionary();
    this._selfPlayer ??= null;
    this.ENERGY_X = 102;
    this.ENERGY_Y = 555;
    this.STATE_X = 781;
    this.STATE_Y = 554;
    this.SMALLMAP_X = 811;
    this.SMALLMAP_Y = 2;
  },
  describe: "a:selfPlayer:road7th.game.object::GameLiving:readwrite",
});
