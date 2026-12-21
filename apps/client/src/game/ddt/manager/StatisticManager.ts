// Gerado de `ddt/manager/StatisticManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ServerManager } from "./ServerManager";

export class StatisticManager {
  declare isStatistic: boolean;
  declare IsNovice: boolean;
  declare _loginServer: boolean;
  declare _loginHall: boolean;
  declare _loginRoomList: boolean;
  declare _loginRoom: boolean;
  declare _gameOver: boolean;
  declare _game: boolean;
  declare _gameNum: number;
  declare _saveFile: boolean;
  declare _newbook: boolean;
  declare _checkSex: boolean;
  declare _loading: boolean;
  declare _mapLoading: boolean;
  declare gameNumII: number;

  static StatisticPage: string = "ddt_game/List_BI_Click.ashx";
  static siteName: string = "";
  static loginRoomListNum: number = 0;
  static readonly LOADING: string = "loading";
  static readonly CHECKSEX: string = "checkSex";
  static readonly LOGINSERVER: string = "loginServer";
  static readonly LOGINHALL: string = "loginHall";
  static readonly LOGINROOMLIST: string = "loginRoomList";
  static readonly LOGINROOM: string = "loginRoom";
  static readonly GAME: string = "game";
  static readonly MAPLOADING: string = "mapLoading";
  static readonly GAMEOVER: string = "gameOver";
  static readonly SAVEFILE: string = "saveFile";
  static readonly NEWBOOK: string = "newBook";
  static readonly USERGUIDE: string = "userGuide";
  static readonly REGISTERCHARACTER: string = "registerCharacter";
  static readonly TRAINER1OVER: string = "tra1Over";
  static readonly TRAINER1ENTERTIP: string = "tra1EnterTip";
  static readonly TRAINER1LOADING: string = "tra1Loading";
  static readonly TRAINER1QUESTION1: string = "tra1Question1";
  static readonly TRAINER1QUESTION2: string = "tra1Question2";
  static _instance: StatisticManager = null;

  constructor() {
    $init(this);
  }

  static Instance(): StatisticManager {
    if (StatisticManager._instance == null) {
      StatisticManager._instance = new StatisticManager();
    }
    return StatisticManager._instance;
  }

  startAction(param1: string, param2: string): void {
    var _loc3_: any = null;
    if (this.isStatistic) {
      _loc3_ = new Object();
      _loc3_.appid = "1";
      _loc3_.style = param1 + "_" + param2;
      _loc3_.subid = ServerManager.Instance.AgentID;
    }
  }

  get gameNum(): number {
    return this._gameNum;
  }

}
$class(StatisticManager, "ddt.manager.StatisticManager", {
  fields(this: StatisticManager) {
    this.isStatistic = true;
    this.IsNovice = false;
    this._loginServer = true;
    this._loginHall = true;
    this._loginRoomList = true;
    this._loginRoom = true;
    this._gameOver = true;
    this._game = true;
    this._gameNum = 0;
    this._saveFile = true;
    this._newbook = true;
    this._checkSex = true;
    this._loading = true;
    this._mapLoading = true;
    this.gameNumII = 0;
  },
  describe: "v:isStatistic:Boolean;v:IsNovice:Boolean;v:gameNumII:Number;a:gameNum:int:readonly",
});
