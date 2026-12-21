// Gerado de `overSeasCommunity/OverSeasCommunController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TaskManager } from "../ddt/manager/TaskManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";

export class OverSeasCommunController extends EventDispatcher {
  declare _fbSendID: number;
  declare _fbAction: string;
  declare _fbObject: string;
  declare _fbParam: string;
  declare _fbMessage: string;
  declare _fbUserName: string;
  declare _fbUserID: number;
  declare _fbServerID: number;
  declare firstStrength: boolean;
  declare firstCompose: boolean;
  declare firstMarry: boolean;
  declare firstClub: boolean;
  declare antEasy: boolean;
  declare boguEasy: boolean;
  declare boguNormal: boolean;
  declare boguHard: boolean;
  declare xieshenHard: boolean;
  declare PVPDaily: boolean;
  declare guildWarDaily: boolean;
  declare PVPVictoryDaily: boolean;
  declare PVP2V2Daily: boolean;

  static readonly ACHIEVE: string = "Achieve";
  static readonly COMPLETE: string = "Complete";
  static readonly JOIN: string = "Join";
  static readonly DEFEAT: string = "Defeat";
  static readonly PUBLISH: string = "Publish";
  static readonly LEVEL: string = "Level";
  static readonly STRENGTH: string = "Strength";
  static readonly FUSION: string = "Fusion";
  static readonly MARRIAGE: string = "Marriage";
  static readonly CONSORTIA: string = "Consortia";
  static readonly BOSS: string = "Boss";
  static readonly PVP: string = "PVP";
  static readonly GUILD: string = "Guild";
  static readonly PVP2V2: string = "PvP2V2";
  static _instance: OverSeasCommunController = null;

  constructor() {
    super();
    $init(this);
  }

  static instance(): OverSeasCommunController {
    if (!OverSeasCommunController._instance) {
      OverSeasCommunController._instance = new OverSeasCommunController();
    }
    return OverSeasCommunController._instance;
  }

  facebookFeedSetUp(): void {
  }

  setFacebookParam(param1: number, param2: string, param3: string, param4: string, param5: string): void {
    param1 |= 0;
    this._fbSendID = param1;
    this._fbAction = param2;
    this._fbObject = param3;
    this._fbParam = param4;
    this.sendQuest();
    this.facebookSendToFeed(param5);
  }

  sendQuest(): void {
    if (this._fbSendID == -1) {
      return;
    }
    switch (this._fbSendID) {
      case 6:
        if (TaskManager.getQuestByID(2005) != null) {
          SocketManager.Instance.out.sendQuestCheck(2005, 1, 0);
        }
      case 5:
        if (TaskManager.getQuestByID(2004) != null) {
          SocketManager.Instance.out.sendQuestCheck(2004, 1, 0);
        }
      case 4:
        if (TaskManager.getQuestByID(2003) != null) {
          SocketManager.Instance.out.sendQuestCheck(2003, 1, 0);
        }
      case 3:
        if (TaskManager.getQuestByID(2002) != null) {
          SocketManager.Instance.out.sendQuestCheck(2002, 1, 0);
        }
      case 2:
        if (TaskManager.getQuestByID(2001) != null) {
          SocketManager.Instance.out.sendQuestCheck(2001, 1, 0);
        }
      case 1:
        if (TaskManager.getQuestByID(2000) != null) {
          SocketManager.Instance.out.sendQuestCheck(2000, 1, 0);
        }
        break;
      case 7:
        this.firstStrength = false;
        if (TaskManager.getQuestByID(2006) != null) {
          SocketManager.Instance.out.sendQuestCheck(2006, 1, 0);
        }
        break;
      case 8:
        this.firstCompose = false;
        if (TaskManager.getQuestByID(2007) != null) {
          SocketManager.Instance.out.sendQuestCheck(2007, 1, 0);
        }
        break;
      case 9:
        this.firstMarry = false;
        if (TaskManager.getQuestByID(2008) != null) {
          SocketManager.Instance.out.sendQuestCheck(2008, 1, 0);
        }
        break;
      case 10:
        this.firstClub = false;
        if (TaskManager.getQuestByID(2009) != null) {
          SocketManager.Instance.out.sendQuestCheck(2009, 1, 0);
        }
        break;
      case 11:
        this.antEasy = false;
        if (TaskManager.getQuestByID(2010) != null) {
          SocketManager.Instance.out.sendQuestCheck(2010, 1, 0);
        }
        break;
      case 14:
        this.boguEasy = false;
        if (TaskManager.getQuestByID(2013) != null) {
          SocketManager.Instance.out.sendQuestCheck(2013, 1, 0);
        }
        break;
      case 15:
        this.boguNormal = false;
        if (TaskManager.getQuestByID(2014) != null) {
          SocketManager.Instance.out.sendQuestCheck(2014, 1, 0);
        }
        break;
      case 17:
        this.boguHard = false;
        if (TaskManager.getQuestByID(2016) != null) {
          SocketManager.Instance.out.sendQuestCheck(2016, 1, 0);
        }
        break;
      case 18:
        this.xieshenHard = false;
        if (TaskManager.getQuestByID(2017) != null) {
          SocketManager.Instance.out.sendQuestCheck(2017, 1, 0);
        }
        break;
      case 13:
        this.guildWarDaily = false;
        if (TaskManager.getQuestByID(2012) != null) {
          SocketManager.Instance.out.sendQuestCheck(2012, 1, 0);
        }
      case 12:
        this.PVPDaily = false;
        if (TaskManager.getQuestByID(2011) != null) {
          SocketManager.Instance.out.sendQuestCheck(2011, 1, 0);
        }
        break;
      case 16:
        this.PVPVictoryDaily = false;
        if (TaskManager.getQuestByID(2015) != null) {
          SocketManager.Instance.out.sendQuestCheck(2015, 1, 0);
        }
        break;
      case 19:
        this.PVP2V2Daily = false;
        if (TaskManager.getQuestByID(2018) != null) {
          SocketManager.Instance.out.sendQuestCheck(2018, 1, 0);
        }
    }
  }

  get serverID(): number {
    return this._fbServerID;
  }

  set serverID(param1: number) {
    param1 |= 0;
    this._fbServerID = param1;
  }

  facebookSendToFeed(param1: string): void {
    var _loc2_: any = { "share_type": "1", "picture_type": "1", "picture": "", "caption": "", "description": param1 };
    ExternalInterface.call("facebookSend", _loc2_);
  }

}
$class(OverSeasCommunController, "overSeasCommunity.OverSeasCommunController", {
  fields(this: OverSeasCommunController) {
    this._fbSendID = -1;
    this._fbAction ??= null;
    this._fbObject ??= null;
    this._fbParam ??= null;
    this._fbMessage ??= null;
    this._fbUserName ??= null;
    this._fbUserID ??= 0;
    this._fbServerID ??= 0;
    this.firstStrength = true;
    this.firstCompose = true;
    this.firstMarry = true;
    this.firstClub = true;
    this.antEasy = true;
    this.boguEasy = true;
    this.boguNormal = true;
    this.boguHard = true;
    this.xieshenHard = true;
    this.PVPDaily = true;
    this.guildWarDaily = true;
    this.PVPVictoryDaily = true;
    this.PVP2V2Daily = true;
  },
  describe: "v:firstStrength:Boolean;v:firstCompose:Boolean;v:firstMarry:Boolean;v:firstClub:Boolean;v:antEasy:Boolean;v:boguEasy:Boolean;v:boguNormal:Boolean;v:boguHard:Boolean;v:xieshenHard:Boolean;v:PVPDaily:Boolean;v:guildWarDaily:Boolean;v:PVPVictoryDaily:Boolean;v:PVP2V2Daily:Boolean;a:serverID:int:readwrite",
});
