// Gerado de `ddt/view/bossbox/BossBoxView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { AwardsView } from "./AwardsView";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SoundManager } from "../../manager/SoundManager";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../manager/SocketManager";
import { BossBoxManager } from "../../manager/BossBoxManager";
import { FightLibManager } from "../../manager/FightLibManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { Event } from "@ddt/flash/events/Event";

export class BossBoxView extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _downBox: MovieImage;
  declare _templateIds: any[];
  declare boxType: number;
  declare boxID: number;
  declare _time: Timer;
  declare awards: AwardsView;
  declare _fightLibType: number;
  declare _fightLibLevel: number;
  declare _mission: number;
  declare _winTime: number;

  constructor(param1: number, param2: number, param3: any[], param4: number = -1, param5: number = -1) {
    param1 |= 0; param2 |= 0; param4 |= 0; param5 |= 0;
    super();
    $init(this);
    this.buttonMode = true;
    this._templateIds = param3;
    this.boxType = param1;
    this.boxID = param2;
    this._fightLibType = param4;
    this._fightLibLevel = param5;
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("bossbox.TimeBoxBG");
    this._downBox = ComponentFactory.Instance.creat("bossbox.downBox");
    this.addChild(this._bg);
    this.addChild(this._downBox);
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("1001");
    this._winTime = setTimeout($m(this, "startMusic"), 3000);
  }

  startMusic(): void {
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("1001");
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "_boxClick"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "_boxClick"));
  }

  _boxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._downBox.movie.gotoAndPlay("openBox");
    this.removeEvent();
    this._time = new Timer(500, 1);
    this._time.start();
    this._time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_time_complete"));
  }

  _time_complete(param1: TimerEvent): void {
    this.awards = ComponentFactory.Instance.creat("bossbox.AwardsViewAsset");
    this.awards.closeButton.visible = false;
    this.awards.escEnable = false;
    this.awards.boxType = this.boxType;
    this.awards.goodsList = this._templateIds;
    this.awards.addEventListener(AwardsView.HAVEBTNCLICK, $m(this, "_close"));
    LayerManager.Instance.addToLayer(this.awards, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.removeChild(this._downBox);
    this.removeChild(this._bg);
    this._downBox = null;
    this._bg = null;
    this._time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_time_complete"));
    this._time.stop();
    this._time = null;
  }

  _close(param1: Event): void {
    switch (this.boxType) {
      case 0:
        SocketManager.Instance.out.sendGetTimeBox(1, this.boxType);
        break;
      case 1:
        SocketManager.Instance.out.sendGetTimeBox(1, this.boxType);
        BossBoxManager.instance.showOtherGradeBox();
        break;
      case BossBoxManager.FightLibAwardBox:
        SocketManager.Instance.out.sendGetTimeBox(2, -1, this._fightLibType, this._fightLibLevel);
        FightLibManager.Instance.gainAward(FightLibManager.Instance.lastInfo);
        break;
      case BossBoxManager.SignAward:
    }
    this.dispose();
  }

  dispose(): void {
    SoundManager.instance.resumeMusic();
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._downBox) {
      ObjectUtils.disposeObject(this._downBox);
    }
    this._downBox = null;
    clearTimeout(this._winTime);
    if (this._time) {
      this._time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_time_complete"));
      this._time.stop();
    }
    this._time = null;
    if (this.awards) {
      this.awards.removeEventListener(AwardsView.HAVEBTNCLICK, $m(this, "_close"));
      ObjectUtils.disposeObject(this.awards);
    }
    this.awards = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BossBoxView, "ddt.view.bossbox.BossBoxView", {
  implements: [Disposeable],
  fields(this: BossBoxView) {
    this._bg ??= null;
    this._downBox ??= null;
    this._templateIds ??= null;
    this.boxType = 0;
    this.boxID ??= 0;
    this._time ??= null;
    this.awards ??= null;
    this._fightLibType ??= 0;
    this._fightLibLevel ??= 0;
    this._mission ??= 0;
    this._winTime ??= 0;
  },
  describe: "v:boxType:int;v:boxID:int",
});
