// Gerado de `ddt/data/player/ConsortiaPlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BasePlayer } from "./BasePlayer";
import { Direction } from "../../view/character/Direction";
import { PlayerManager } from "../../manager/PlayerManager";
import { PlayerState } from "./PlayerState";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { ConsortionModelControl } from "../../../consortion/ConsortionModelControl";

export class ConsortiaPlayerInfo extends BasePlayer {
  declare PosX: number;
  declare PosY: number;
  declare Direct: Direction;
  declare privateID: number;
  declare DutyID: number;
  declare IsChat: boolean;
  declare IsDiplomatism: boolean;
  declare IsDownGrade: boolean;
  declare IsEditorDescription: boolean;
  declare IsEditorPlacard: boolean;
  declare IsEditorUser: boolean;
  declare IsExpel: boolean;
  declare IsInvite: boolean;
  declare IsManageDuty: boolean;
  declare IsRatify: boolean;
  declare RatifierID: number;
  declare RatifierName: string;
  declare Remark: string;
  declare _IsVote: boolean;
  declare LastWeekRichesOffer: number;
  declare IsBandChat: boolean;
  declare LastDate: string;
  declare isSelected: boolean;
  declare minute: number;
  declare day: number;

  constructor() {
    super();
  }

  get IsVote(): boolean {
    return this._IsVote;
  }

  set IsVote(param1: boolean) {
    this._IsVote = param1;
  }

  get OffLineHour(): number {
    if (this.NickName == PlayerManager.Instance.Self.NickName || this.playerState.StateID != PlayerState.OFFLINE) {
      return -2;
    }
    var _loc1_: number = 0;
    var _loc2_: Date = DateUtils.dealWithStringDate(this.LastDate);
    var _loc3_: Date = DateUtils.dealWithStringDate(ConsortionModelControl.Instance.model.systemDate);
    var _loc4_: number = (_loc3_.valueOf() - _loc2_.valueOf()) / 3600000;
    _loc1_ = _loc4_ < 1 ? int(int(-1)) : int(int(Math.floor(_loc4_)));
    if (_loc4_ < 1) {
      this.minute = int(_loc4_ * 60);
      if (this.minute <= 0) {
        this.minute = 1;
      }
    }
    if (_loc4_ > 24 && _loc4_ < 720) {
      this.day = int(Math.floor(_loc4_ / 24));
    }
    return _loc1_;
  }

}
$class(ConsortiaPlayerInfo, "ddt.data.player.ConsortiaPlayerInfo", {
  fields(this: ConsortiaPlayerInfo) {
    this.PosX = 300;
    this.PosY = 300;
    this.Direct ??= null;
    this.privateID ??= 0;
    this.DutyID ??= 0;
    this.IsChat ??= false;
    this.IsDiplomatism ??= false;
    this.IsDownGrade ??= false;
    this.IsEditorDescription ??= false;
    this.IsEditorPlacard ??= false;
    this.IsEditorUser ??= false;
    this.IsExpel ??= false;
    this.IsInvite ??= false;
    this.IsManageDuty ??= false;
    this.IsRatify ??= false;
    this.RatifierID ??= 0;
    this.RatifierName ??= null;
    this.Remark ??= null;
    this._IsVote ??= false;
    this.LastWeekRichesOffer ??= 0;
    this.IsBandChat ??= false;
    this.LastDate ??= null;
    this.isSelected ??= false;
    this.minute ??= 0;
    this.day ??= 0;
    this.Direct = Direction.getDirectionFromAngle(2);
  },
  describe: "v:PosX:int;v:PosY:int;v:Direct:ddt.view.character::Direction;v:privateID:int;v:DutyID:int;v:IsChat:Boolean;v:IsDiplomatism:Boolean;v:IsDownGrade:Boolean;v:IsEditorDescription:Boolean;v:IsEditorPlacard:Boolean;v:IsEditorUser:Boolean;v:IsExpel:Boolean;v:IsInvite:Boolean;v:IsManageDuty:Boolean;v:IsRatify:Boolean;v:RatifierID:int;v:RatifierName:String;v:Remark:String;v:LastWeekRichesOffer:int;v:IsBandChat:Boolean;v:LastDate:String;v:isSelected:Boolean;v:minute:int;v:day:int;a:IsVote:Boolean:readwrite;a:OffLineHour:int:readonly",
});
