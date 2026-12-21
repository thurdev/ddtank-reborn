// Gerado de `ddt/data/player/PlayerState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { SharedManager } from "../../manager/SharedManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { LanguageMgr } from "../../manager/LanguageMgr";

export class PlayerState {
  declare _stateID: number;
  declare _autoReply: string;
  declare _priority: number;

  static readonly OFFLINE: number = 0;
  static readonly ONLINE: number = 1;
  static readonly AWAY: number = 2;
  static readonly BUSY: number = 3;
  static readonly SHOPPING: number = 4;
  static readonly NO_DISTRUB: number = 5;
  static readonly CLEAN_OUT: number = 6;
  static readonly AUTO: number = 0;
  static readonly MANUAL: number = 1;

  constructor(param1: number, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this._stateID = param1;
    this._priority = param2;
  }

  get StateID(): number {
    return this._stateID;
  }

  get Priority(): number {
    return this._priority;
  }

  get AutoReply(): string {
    switch (this._stateID) {
      case PlayerState.AWAY:
        if (SharedManager.Instance.awayAutoReply[PlayerManager.Instance.Self.ID] != undefined) {
          return SharedManager.Instance.awayAutoReply[PlayerManager.Instance.Self.ID];
        }
        return LanguageMgr.GetTranslation("im.playerState.awayReply");
        break;
      case PlayerState.BUSY:
        if (SharedManager.Instance.busyAutoReply[PlayerManager.Instance.Self.ID] != undefined) {
          return SharedManager.Instance.busyAutoReply[PlayerManager.Instance.Self.ID];
        }
        return LanguageMgr.GetTranslation("im.playerState.busyReply");
        break;
      case PlayerState.NO_DISTRUB:
        if (SharedManager.Instance.noDistrubAutoReply[PlayerManager.Instance.Self.ID] != undefined) {
          return SharedManager.Instance.noDistrubAutoReply[PlayerManager.Instance.Self.ID];
        }
        return LanguageMgr.GetTranslation("im.playerState.noDisturbReply");
        break;
      case PlayerState.SHOPPING:
        if (SharedManager.Instance.shoppingAutoReply[PlayerManager.Instance.Self.ID] != undefined) {
          return SharedManager.Instance.shoppingAutoReply[PlayerManager.Instance.Self.ID];
        }
        return LanguageMgr.GetTranslation("im.playerState.shoppingReply");
        break;
      case PlayerState.CLEAN_OUT:
        if (SharedManager.Instance.shoppingAutoReply[PlayerManager.Instance.Self.ID] != undefined) {
          return SharedManager.Instance.shoppingAutoReply[PlayerManager.Instance.Self.ID];
        }
        return LanguageMgr.GetTranslation("im.playerState.cleanOutReply");
        break;
      default:
        return "";
    }
  }

  set AutoReply(param1: string) {
    switch (this._stateID) {
      case PlayerState.AWAY:
        $dset(SharedManager.Instance.awayAutoReply, PlayerManager.Instance.Self.ID, param1);
        break;
      case PlayerState.BUSY:
        $dset(SharedManager.Instance.busyAutoReply, PlayerManager.Instance.Self.ID, param1);
        break;
      case PlayerState.NO_DISTRUB:
        $dset(SharedManager.Instance.noDistrubAutoReply, PlayerManager.Instance.Self.ID, param1);
        break;
      case PlayerState.SHOPPING:
        $dset(SharedManager.Instance.shoppingAutoReply, PlayerManager.Instance.Self.ID, param1);
        break;
      case PlayerState.CLEAN_OUT:
        $dset(SharedManager.Instance.shoppingAutoReply, PlayerManager.Instance.Self.ID, param1);
    }
    SharedManager.Instance.save();
  }

  convertToString(): string {
    switch (this._stateID) {
      case PlayerState.AWAY:
        return LanguageMgr.GetTranslation("im.playerState.away");
      case PlayerState.OFFLINE:
        return LanguageMgr.GetTranslation("im.playerState.offline");
      case PlayerState.BUSY:
        return LanguageMgr.GetTranslation("im.playerState.busy");
      case PlayerState.NO_DISTRUB:
        return LanguageMgr.GetTranslation("im.playerState.noDisturb");
      case PlayerState.ONLINE:
        return LanguageMgr.GetTranslation("im.playerState.online");
      case PlayerState.SHOPPING:
        return LanguageMgr.GetTranslation("im.playerState.shopping");
      case PlayerState.CLEAN_OUT:
        return LanguageMgr.GetTranslation("im.playerState.cleanOut");
      default:
        return "Desconhecido";
    }
  }

}
$class(PlayerState, "ddt.data.player.PlayerState", {
  fields(this: PlayerState) {
    this._stateID ??= 0;
    this._autoReply ??= null;
    this._priority ??= 0;
  },
  describe: "a:StateID:int:readonly;a:Priority:int:readonly;a:AutoReply:String:readwrite",
});
