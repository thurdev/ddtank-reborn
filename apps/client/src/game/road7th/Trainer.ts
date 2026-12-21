// Gerado de `road7th/Trainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics, XML, int } from "@ddt/flash/as3";
import { LoaderTask } from "./loader/LoaderTask";
import { TrainGame } from "./game/TrainGame";
import { PlayerInfo } from "./data/PlayerInfo";
import { Global } from "./core/Global";
import { PathManager } from "./manager/PathManager";
import { SoundManager } from "./manager/SoundManager";
import { ParticleManager } from "../par/ParticleManager";
import { GameManager } from "./manager/GameManager";
import { LoaderEvent } from "./events/LoaderEvent";
import { LayerManager } from "./manager/LayerManager";
import { LayerType } from "./display/LayerType";
import { TweenLite } from "../com/greensock/TweenLite";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLRequestMethod } from "@ddt/flash/net/URLRequestMethod";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import type { GameInfo } from "./game/model/GameInfo";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Event } from "@ddt/flash/events/Event";

export class Trainer {
  declare _game: GameInfo;
  declare _gameLoader: LoaderTask;
  declare _tainerGame: TrainGame;
  declare SmallLoading: any;
  declare _loadedFunc: Function;
  declare _completeFunc: Function;
  declare _progress: number;
  declare _preprogress: number;
  declare _loadTime: number;
  declare _startLoad: boolean;
  declare _startLunch: boolean;
  declare _loadComplete: boolean;
  declare _md5dic: any;
  declare _enterGemeMode: number;

  declare static self: PlayerInfo;

  constructor() {
    $init(this);
  }

  lunch(stage: DisplayObjectContainer, config: XML, smallLoading: any, nickname: string, sex: string, progress: number = 70, loadedFunc: Function = null, completeFunc: Function = null, loadTime: number = 0, md5dic: any = null, $enterGameMode: number = 1): void {
    progress |= 0; loadTime |= 0; $enterGameMode |= 0;
    this._enterGemeMode = $enterGameMode;
    this._md5dic = md5dic;
    this._loadTime = loadTime;
    Trainer.self.sex = sex;
    Trainer.self.nickname = nickname;
    this._progress = progress;
    this._preprogress = 100 - this._progress;
    this._loadedFunc = loadedFunc;
    this._completeFunc = completeFunc;
    Global.initailize(stage, $m(this, "_trainGameOver"));
    this.SmallLoading = smallLoading;
    PathManager.initialize(config);
    SoundManager.instance.setup([], String(config.child("SITE").attribute("value")));
    ParticleManager.initPartical(PathManager.FLASHSITE, "lite");
    if (!this._startLoad) {
      this.startLoad(config, this._md5dic);
    }
    GameManager.Instance.Current.selfGamePlayer.name = nickname;
    GameManager.Instance.Current.selfGamePlayer.hat = Trainer.self.sex == "female" ? 13 : int(51);
    if (Boolean(this.SmallLoading)) {
      this.SmallLoading.Instance.show(false, true);
    }
    this._gameLoader.addEventListener(LoaderEvent.PROGRESS, $m(this, "__progress"));
    this._gameLoader.loadCharacter();
  }

  startLoad(config: XML, md5dic: any, $enterGameMode: number = 1): void {
    $enterGameMode |= 0;
    this._enterGemeMode = $enterGameMode;
    this._md5dic = md5dic;
    this._startLoad = true;
    PathManager.initialize(config);
    this._game = GameManager.Instance.createGame();
    this._gameLoader = new LoaderTask(this.createLoaderPaths(), this._game, config, this._md5dic);
    this._gameLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    this._gameLoader.loadOther();
  }

  enterGame(): void {
    if (this._enterGemeMode == 2) {
      this.fadingComplete();
      Global.trainOver();
      return;
    }
    Global.block.alpha = 0;
    LayerManager.addToLayer(Global.block, LayerType.Top);
    TweenLite.to(Global.block, 1.3, { "alpha": 1, "onComplete": $m(this, "blockComplete") });
  }

  createLoaderPaths(): string[] {
    var paths: string[] = [];
    paths.push(PathManager.solveResourcePath("firstTainer"));
    return paths;
  }

  __complete(event: Event): void {
    if (Boolean(this.SmallLoading)) {
      this.SmallLoading.Instance.hide();
    }
    SoundManager.instance.setupAudioResource();
    this._gameLoader.removeEventListener(LoaderEvent.PROGRESS, $m(this, "__progress"));
    this._gameLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    this._loadTime += this._gameLoader.loadTime;
    this.sendLoadTime(this._loadTime);
    ObjectUtils.disposeObject(this._gameLoader);
    this._gameLoader = null;
    this.enterGame();
  }

  sendLoadTime(loadTime: number): void {
    loadTime |= 0;
    var variables: URLVariables = new URLVariables();
    variables.id = -1;
    variables.type = 2;
    variables.time = loadTime;
    variables.grade = -1;
    variables.serverID = -1;
    var request: URLRequest = new URLRequest(PathManager.solveRequestPath("LogTime.ashx"));
    request.method = URLRequestMethod.POST;
    request.data = variables;
    var loader: URLLoader = new URLLoader();
    loader.load(request);
  }

  blockComplete(): void {
    this._tainerGame = new TrainGame(this._game);
    LayerManager.addToLayer(this._tainerGame, LayerType.Game);
    TweenLite.to(Global.block, 1.3, { "alpha": 0, "onComplete": $m(this, "fadingComplete") });
  }

  fadingComplete(): void {
    if (Boolean(Global.block.parent)) {
      Global.block.parent.removeChild(Global.block);
    }
    if (this._loadedFunc != null) {
      this._loadedFunc.apply(null);
    }
  }

  __progress(event: Event): void {
    var rate: number = int(this._gameLoader.progress * this._progress) + this._preprogress;
    if (Boolean(this.SmallLoading)) {
      this.SmallLoading.Instance.progress = rate > 95 ? 99 : rate;
    }
  }

  _trainGameOver(): void {
    if (this._completeFunc != null) {
      this._completeFunc.apply(null);
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._tainerGame);
  }

}
$class(Trainer, "road7th.Trainer", {
  fields(this: Trainer) {
    this._game ??= null;
    this._gameLoader ??= null;
    this._tainerGame ??= null;
    this.SmallLoading ??= undefined;
    this._loadedFunc ??= null;
    this._completeFunc ??= null;
    this._progress ??= 0;
    this._preprogress ??= 0;
    this._loadTime ??= 0;
    this._startLoad ??= false;
    this._startLunch ??= false;
    this._loadComplete ??= false;
    this._md5dic ??= null;
    this._enterGemeMode ??= 0;
  },
});
$statics(Trainer, ["self"], () => {
  Trainer.self = new PlayerInfo();
});
