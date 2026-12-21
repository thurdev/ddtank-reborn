// Gerado de `game/view/playerThumbnail/BossThumbnail.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { HeadFigure } from "./HeadFigure";
import { BossBloodItem } from "./BossBloodItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { WorldBossManager } from "../../../worldboss/WorldBossManager";
import { WorldBossRoomEvent } from "../../../worldboss/event/WorldBossRoomEvent";
import { WorldBossCutHpMC } from "../../../worldboss/view/WorldBossCutHpMC";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { SimpleBoss } from "../../model/SimpleBoss";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Living } from "../../model/Living";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BitmapFilter } from "@ddt/flash/filters/BitmapFilter";
import type { Point } from "@ddt/flash/geom/Point";

export class BossThumbnail extends Sprite {
  declare _bg: Bitmap;
  declare _living: Living;
  declare _headFigure: HeadFigure;
  declare _blood: BossBloodItem;
  declare _name: FilterFrameText;
  declare lightingFilter: BitmapFilter;

  constructor(param1: Living) {
    super();
    $init(this);
    this._living = param1;
    this.init();
    this.initEvents();
  }

  init(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.bossThumbnailBgAsset");
    this.addChild(this._bg);
    this._headFigure = new HeadFigure(62, 62, this._living);
    this.addChild(this._headFigure);
    this._headFigure.y = 11;
    this._headFigure.x = 4;
    if (RoomManager.Instance.current.type == RoomInfo.WORLD_BOSS_FIGHT) {
      this._blood = new BossBloodItem(WorldBossManager.Instance.bossInfo.total_Blood);
      WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.BOSS_HP_UPDATA, $m(this, "__showCutHp"));
      this._blood.bloodNum = int(WorldBossManager.Instance.bossInfo.current_Blood);
    }
    else {
      this._blood = new BossBloodItem(this._living.maxBlood);
      this.__updateBlood(null);
    }
    this.addChild(this._blood);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("room.bossThumbnailHPPos");
    this._blood.x = _loc1_.x;
    this._blood.y = _loc1_.y;
    this._name = ComponentFactory.Instance.creatComponentByStylename("asset.game.bossThumbnailNameTxt");
    this.addChild(this._name);
    this._name.text = this._living.name;
  }

  __showCutHp(param1: WorldBossRoomEvent): void {
    if (WorldBossManager.Instance.bossInfo.cutValue <= 0) {
      return;
    }
    if (this._blood) {
      this._blood.updateBlood(WorldBossManager.Instance.bossInfo.current_Blood, WorldBossManager.Instance.bossInfo.total_Blood);
    }
    var _loc2_: WorldBossCutHpMC = new WorldBossCutHpMC(WorldBossManager.Instance.bossInfo.cutValue);
    PositionUtils.setPos(_loc2_, "fightBoss.numMC.pos");
    this.addChildAt(_loc2_, 0);
  }

  initEvents(): void {
    if (this._living) {
      this._living.addEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
      this._living.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    }
  }

  __updateBlood(param1: LivingEvent): void {
    this._blood.bloodNum = this._living.blood;
    if (this._living.blood <= 0) {
      if (this._headFigure) {
        this._headFigure.gray();
      }
    }
  }

  __die(param1: LivingEvent): void {
    if (this._headFigure) {
      this._headFigure.gray();
    }
    if (this._blood) {
      this._blood.visible = false;
    }
  }

  __shineChange(param1: LivingEvent): void {
    var _loc2_: SimpleBoss = $as(this._living, SimpleBoss);
    if (_loc2_ && _loc2_.isAttacking) {}
  }

  setUpLintingFilter(): void {
    var _loc1_: any[] = new Array();
    _loc1_ = _loc1_.concat([1, 0, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 1, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 1, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 0, 1, 0]);
    this.lightingFilter = new ColorMatrixFilter(_loc1_);
  }

  removeEvents(): void {
    if (this._living) {
      this._living.removeEventListener(LivingEvent.BLOOD_CHANGED, $m(this, "__updateBlood"));
      this._living.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    }
  }

  updateView(): void {
    if (!this._living) {
      this.visible = false;
    }
    else {
      if (this._headFigure) {
        this._headFigure.dispose();
        this._headFigure = null;
      }
      if (this._blood) {
        this._blood = null;
      }
      this.init();
    }
  }

  set info(param1: Living) {
    if (!param1) {
      this.removeEvents();
    }
    this._living = param1;
    this.updateView();
  }

  get Id(): number {
    if (!this._living) {
      return -1;
    }
    return this._living.LivingID;
  }

  dispose(): void {
    this.removeEvents();
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this._living = null;
    this._headFigure.dispose();
    this._headFigure = null;
    this._blood.dispose();
    this._blood = null;
    this._name.dispose();
    this._name = null;
    this.lightingFilter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BossThumbnail, "game.view.playerThumbnail.BossThumbnail", {
  implements: [Disposeable],
  fields(this: BossThumbnail) {
    this._bg ??= null;
    this._living ??= null;
    this._headFigure ??= null;
    this._blood ??= null;
    this._name ??= null;
    this.lightingFilter ??= null;
  },
  describe: "a:info:game.model::Living:writeonly;a:Id:int:readonly",
});
