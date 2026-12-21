// Gerado de `ddt/view/common/PlayerIconSpan.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre, int } from "@ddt/flash/as3";
import { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import { LevelIcon } from "./LevelIcon";
import { VipLevelIcon } from "./VipLevelIcon";
import { MarriedIcon } from "./MarriedIcon";
import { AcademyIcon } from "../academyCommon/academyIcon/AcademyIcon";
import { StateManager } from "../../manager/StateManager";
import { StateType } from "../../states/StateType";
import { GameManager } from "../../../game/GameManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { AcademyManager } from "../../manager/AcademyManager";
import type { BasePlayer } from "../../data/player/BasePlayer";

export class PlayerIconSpan extends VBox {
  declare _info: BasePlayer;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _academyIcon: AcademyIcon;

  constructor(param1: BasePlayer) {
    var $pre__info: BasePlayer = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
  }

  init(): void {
    var _loc1_: number = 0;
    super.init();
    if (this._info) {
      if (this._levelIcon == null) {
        this._levelIcon = new LevelIcon();
      }
      this._levelIcon.setSize(LevelIcon.SIZE_BIG);
      _loc1_ = 1;
      if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
        _loc1_ = GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID) == null ? int(int(-1)) : int(int(GameManager.Instance.Current.findLivingByPlayerID(this._info.ID, this._info.ZoneID).team));
      }
      this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false, _loc1_);
      this.addChild(this._levelIcon);
      if (this._info.ID == PlayerManager.Instance.Self.ID || this._info.IsVIP) {
        if (this._vipIcon == null) {
          this._vipIcon = new VipLevelIcon();
          this.addChild(this._vipIcon);
        }
        this._vipIcon.setInfo(this._info);
        if (!this._info.IsVIP) {
          this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        }
        else {
          this._vipIcon.filters = null;
        }
      }
      else if (this._vipIcon) {
        this._vipIcon.dispose();
        this._vipIcon = null;
      }
      if (this._info.SpouseID > 0) {
        if (this._marriedIcon == null) {
          this._marriedIcon = new MarriedIcon();
        }
        this._marriedIcon.tipData = { "nickName": this._info.SpouseName, "gender": this._info.Sex };
        this.addChild(this._marriedIcon);
      }
      else if (this._marriedIcon) {
        this._marriedIcon.dispose();
        this._marriedIcon = null;
      }
    }
    else {
      if (this._levelIcon) {
        this._levelIcon.dispose();
        this._levelIcon = null;
      }
      if (this._vipIcon) {
        this._vipIcon.dispose();
        this._vipIcon = null;
      }
      if (this._marriedIcon) {
        this._marriedIcon.dispose();
        this._marriedIcon = null;
      }
    }
    if (this.getShowAcademyIcon()) {
      this._academyIcon = new AcademyIcon();
      this._academyIcon.tipData = this._info;
      this._academyIcon.visible = true;
      this.addChild(this._academyIcon);
    }
    else if (this._academyIcon) {
      this._academyIcon.tipData = this._info;
    }
    if (this._marriedIcon) {
      if (this._vipIcon) {
        this._marriedIcon.y = 150;
      }
      else {
        this._marriedIcon.y = 120;
      }
      if (this._academyIcon) {
        this._academyIcon.y = this._marriedIcon.y + this._marriedIcon.height + 6;
      }
    }
    else if (this._vipIcon) {
      if (this._academyIcon) {
        this._academyIcon.y = this._vipIcon.y + this._vipIcon.height + 6;
      }
    }
    else if (this._academyIcon) {
      this._academyIcon.y = this._levelIcon.y + this._levelIcon.height + 3;
    }
  }

  getShowAcademyIcon(): boolean {
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
      if (!this._academyIcon && this._info.apprenticeshipState != AcademyManager.NONE_STATE) {
        return true;
      }
      return false;
    }
    if (!this._academyIcon && this._info.ID == PlayerManager.Instance.Self.ID) {
      return true;
    }
    if (!this._academyIcon && this._info.ID != PlayerManager.Instance.Self.ID && this._info.apprenticeshipState != AcademyManager.NONE_STATE) {
      return true;
    }
    return false;
  }

}
$class(PlayerIconSpan, "ddt.view.common.PlayerIconSpan", {
  fields(this: PlayerIconSpan) {
    this._info ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._academyIcon ??= null;
  },
});
