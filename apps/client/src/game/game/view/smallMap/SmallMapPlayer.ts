// Gerado de `game/view/smallMap/SmallMapPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SimpleBoss } from "../../model/SimpleBoss";
import { SmallEnemy } from "../../model/SmallEnemy";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { TurnedLiving } from "../../model/TurnedLiving";
import { GameManager } from "../../GameManager";
import type { Living } from "../../model/Living";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class SmallMapPlayer extends Sprite {
  declare _info: Living;
  declare _player: MovieClip;

  constructor(param1: Living) {
    super();
    $init(this);
    this._info = param1;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    if ($is(this._info, SimpleBoss) || $is(this._info, SmallEnemy)) {
      if (this._info.team == 1) {
        this.createPlayer(ComponentFactory.Instance.creatCustomObject("asset.game.SmallMapPlayer1Asset"));
        return;
      }
    }
    if (this._info.team == 1) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer9Asset"));
    }
    else if (this._info.team == 2) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer10Asset"));
    }
    else if (this._info.team == 3) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer11Asset"));
    }
    else if (this._info.team == 4) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer12Asset"));
    }
    else if (this._info.team == 5) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer13Asset"));
    }
    else if (this._info.team == 6) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer14Asset"));
    }
    else if (this._info.team == 7) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer15Asset"));
    }
    else if (this._info.team == 8) {
      this.createPlayer(ClassUtils.CreatInstance("asset.game.SmallMapPlayer16Asset"));
    }
  }

  initEvent(): void {
    this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__change"));
    this._info.addEventListener(LivingEvent.HIDDEN_CHANGED, $m(this, "__hide"));
    this._info.addEventListener(LivingEvent.DIE, $m(this, "__die"));
  }

  dispose(): void {
    this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__change"));
    this._info.removeEventListener(LivingEvent.HIDDEN_CHANGED, $m(this, "__hide"));
    this._info.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._info = null;
    this._player.stop();
    this._player = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  createPlayer(param1: MovieClip): void {
    this._player = param1;
    this._player.scaleY = 1.2;
    this._player.scaleX = 1.2;
    param1["attrack_mc"].visible = false;
    this.addChild(this._player);
    if (this._info.isSelf) {
      param1["player_mc"].gotoAndPlay(1);
    }
    else {
      param1["player_mc"].gotoAndStop(8);
    }
  }

  __change(param1: LivingEvent): void {
    if (($as(this._info, TurnedLiving)).isAttacking) {
      this._player["attrack_mc"].visible = true;
    }
    else {
      this._player["attrack_mc"].visible = false;
    }
  }

  __hide(param1: LivingEvent): void {
    if (this._info.isHidden) {
      if (this._info.team != GameManager.Instance.Current.selfGamePlayer.team) {
        this.alpha = 0;
        this.visible = false;
      }
      else {
        this.alpha = 0.5;
      }
    }
    else {
      this.alpha = 1;
      this.visible = true;
    }
  }

  __die(param1: LivingEvent): void {
    this._player["attrack_mc"].visible = false;
  }

}
$class(SmallMapPlayer, "game.view.smallMap.SmallMapPlayer", {
  fields(this: SmallMapPlayer) {
    this._info ??= null;
    this._player ??= null;
  },
});
