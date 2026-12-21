// Gerado de `game/view/playerThumbnail/PlayerThumbnailController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { PlayerThumbnailList } from "./PlayerThumbnailList";
import { BossThumbnail } from "./BossThumbnail";
import { Player } from "../../model/Player";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import type { GameInfo } from "../../model/GameInfo";
import type { Living } from "../../model/Living";
import type { GameLiving } from "../../objects/GameLiving";

export class PlayerThumbnailController extends Sprite {
  declare _info: GameInfo;
  declare _team1: DictionaryData;
  declare _team2: DictionaryData;
  declare _list1: PlayerThumbnailList;
  declare _list2: PlayerThumbnailList;
  declare _bossThumbnailContainer: BossThumbnail;

  constructor(param1: GameInfo) {
    var $pre__info: GameInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this.initInfo();
    this._list1 = new PlayerThumbnailList(this._team1, -1);
    this._list2 = new PlayerThumbnailList(this._team2);
    this.addChild(this._list1);
    this._list1.x = 246;
    this._list2.x = 360;
    this.addChild(this._list2);
  }

  initInfo(): void {
    var _loc2_: Living = null;
    var _loc1_: DictionaryData = this._info.livings;
    for (_loc2_ of $each(_loc1_)) {
      if ($is(_loc2_, Player)) {
        if (_loc2_.team == 1) {
          this._team1.add(($as(_loc2_, Player)).playerInfo.ID, _loc2_);
        }
        else if (this._info.gameMode != 5) {
          this._team2.add(($as(_loc2_, Player)).playerInfo.ID, _loc2_);
        }
      }
    }
  }

  set currentBoss(param1: Living) {
    this.removeThumbnailContainer();
    if (param1 == null) {
      return;
    }
    this._bossThumbnailContainer = new BossThumbnail(param1);
    this._bossThumbnailContainer.x = this._list1.x + 110;
    this._bossThumbnailContainer.y = -10;
    this.addChild(this._bossThumbnailContainer);
  }

  removeThumbnailContainer(): void {
    if (this._bossThumbnailContainer) {
      this._bossThumbnailContainer.dispose();
    }
    this._bossThumbnailContainer = null;
  }

  addLiving(param1: GameLiving): void {
    if (param1.info.typeLiving == 4 || param1.info.typeLiving == 5 || param1.info.typeLiving == 6) {
      if (this._info.gameMode != 5) {
        this.currentBoss = param1.info;
      }
    }
    else if (param1.info.typeLiving == 1 || param1.info.typeLiving == 2) {
      this._team2.add(param1.info.LivingID, param1);
    }
  }

  initEvents(): void {
    this._info.livings.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
  }

  removeEvents(): void {
    this._info.livings.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removePlayer"));
  }

  __removePlayer(param1: DictionaryEvent): void {
    var _loc2_: Player = $as(param1.data, Player);
    if (_loc2_ == null) {
      return;
    }
    if (_loc2_.character) {
      _loc2_.character.resetShowBitmapBig();
    }
    if (this._bossThumbnailContainer && this._bossThumbnailContainer.Id == _loc2_.LivingID) {
      this._bossThumbnailContainer.dispose();
      this._bossThumbnailContainer = null;
    }
    else if (_loc2_.team == 1) {
      this._team1.remove(($as(param1.data, Player)).playerInfo.ID);
    }
    else {
      this._team2.remove(($as(param1.data, Player)).playerInfo.ID);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._info = null;
    this._team1 = null;
    this._team2 = null;
    this._list1.dispose();
    this._list2.dispose();
    if (this._bossThumbnailContainer) {
      this._bossThumbnailContainer.dispose();
    }
    this._bossThumbnailContainer = null;
    this._list1 = null;
    this._list2 = null;
  }

}
$class(PlayerThumbnailController, "game.view.playerThumbnail.PlayerThumbnailController", {
  fields(this: PlayerThumbnailController) {
    this._info ??= null;
    this._team1 ??= null;
    this._team2 ??= null;
    this._list1 ??= null;
    this._list2 ??= null;
    this._bossThumbnailContainer ??= null;
    this._team1 = new DictionaryData();
    this._team2 = new DictionaryData();
  },
  describe: "a:currentBoss:game.model::Living:writeonly",
});
