// Gerado de `game/view/playerThumbnail/PlayerThumbnailList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { PlayerThumbnailTip } from "../../../ddt/view/tips/PlayerThumbnailTip";
import { PlayerThumbnail } from "./PlayerThumbnail";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { Point } from "@ddt/flash/geom/Point";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { Player } from "../../model/Player";
import type { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PlayerThumbnailList extends Sprite {
  declare _info: DictionaryData;
  declare _players: DictionaryData;
  declare _dirct: number;
  declare _thumbnailTip: PlayerThumbnailTip;

  constructor(param1: DictionaryData, param2: number = 1) {
    param2 |= 0;
    super();
    $init(this);
    this._dirct = param2;
    this._info = param1;
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc2_: any = null;
    var _loc3_: PlayerThumbnail = null;
    this._players = new DictionaryData();
    if (this._info) {
      _loc1_ = 0;
      for (_loc2_ of $keys(this._info)) {
        _loc3_ = new PlayerThumbnail(this._info.get(_loc2_), this._dirct);
        _loc3_.addEventListener("playerThumbnailEvent", $m(this, "__onTipClick"));
        this._players.add(_loc2_, _loc3_);
        this.addChild(_loc3_);
      }
    }
    this.arrange();
  }

  __onTipClick(param1: Event): void {
    var e: Event = null;
    var __addTip: Function = null;
    e = param1;
    __addTip = (param1: Event): void => {
      if (($as(param1.currentTarget, PlayerThumbnailTip)).tipDisplay) {
        ($as(param1.currentTarget, PlayerThumbnailTip)).tipDisplay.recoverTip();
      }
    };
    this._thumbnailTip = $as(ShowTipManager.Instance.getTipInstanceByStylename("ddt.view.tips.PlayerThumbnailTip"), PlayerThumbnailTip);
    if (this._thumbnailTip == null) {
      this._thumbnailTip = ShowTipManager.Instance.createTipByStyleName("ddt.view.tips.PlayerThumbnailTip");
      this._thumbnailTip.addEventListener("playerThumbnailTipItemClick", __addTip);
    }
    this._thumbnailTip.tipDisplay = $as(e.currentTarget, PlayerThumbnail);
    this._thumbnailTip.x = this.mouseX;
    this._thumbnailTip.y = Number(e.currentTarget.height + e.currentTarget.y + 12);
    PositionUtils.setPos(this._thumbnailTip, this.localToGlobal(new Point(this._thumbnailTip.x, this._thumbnailTip.y)));
    LayerManager.Instance.addToLayer(this._thumbnailTip, LayerManager.GAME_DYNAMIC_LAYER, false);
  }

  arrange(): void {
    var _loc2_: DisplayObject = null;
    var _loc1_: number = 0;
    while (_loc1_ < this.numChildren) {
      _loc2_ = this.getChildAt(_loc1_);
      if (this._dirct < 0) {
        _loc2_.x = (_loc1_ + 1) * (_loc2_.width + 4) * this._dirct;
      }
      else {
        _loc2_.x = _loc1_ * (_loc2_.width + 4) * this._dirct;
      }
      _loc1_++;
    }
  }

  initEvents(): void {
    this._info.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    this._info.addEventListener(DictionaryEvent.ADD, $m(this, "__addLiving"));
  }

  removeEvents(): void {
    this._info.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
    this._info.removeEventListener(DictionaryEvent.ADD, $m(this, "__addLiving"));
  }

  __addLiving(param1: DictionaryEvent): void {
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: Player = $as(param1.data, Player);
    if (_loc2_ && _loc2_.playerInfo) {
      if (this._players.get(_loc2_.playerInfo.ID)) {
        this._players.get(_loc2_.playerInfo.ID).removeEventListener("playerThumbnailEvent", $m(this, "__onTipClick"));
        this._players.get(_loc2_.playerInfo.ID).dispose();
        this._players.delete(_loc2_.playerInfo.ID);
      }
    }
  }

  dispose(): void {
    var _loc1_: any = null;
    this.removeEvents();
    for (_loc1_ of $keys(this._players)) {
      if (this._players.get(_loc1_)) {
        this._players.get(_loc1_).removeEventListener("playerThumbnailEvent", $m(this, "__onTipClick"));
        this._players.get(_loc1_).dispose();
      }
    }
    this._players = null;
    if (this._thumbnailTip) {
      this._thumbnailTip.tipDisplay = null;
    }
    this._thumbnailTip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerThumbnailList, "game.view.playerThumbnail.PlayerThumbnailList", {
  implements: [Disposeable],
  fields(this: PlayerThumbnailList) {
    this._info ??= null;
    this._players ??= null;
    this._dirct ??= 0;
    this._thumbnailTip ??= null;
  },
});
