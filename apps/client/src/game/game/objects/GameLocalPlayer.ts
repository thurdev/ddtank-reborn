// Gerado de `game/objects/GameLocalPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, int } from "@ddt/flash/as3";
import { GamePlayer } from "./GamePlayer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Point } from "@ddt/flash/geom/Point";
import { Timer } from "@ddt/flash/utils/Timer";
import { LocalPlayer } from "../model/LocalPlayer";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Player } from "../model/Player";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { KeyStroke } from "../../org/aswing/KeyStroke";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { DragMapAnimation } from "../animations/DragMapAnimation";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SelfSkipAction } from "../actions/SelfSkipAction";
import { getTimer } from "@ddt/flash/utils/functions";
import { SelfPlayerWalkAction } from "../actions/SelfPlayerWalkAction";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AnimationLevel } from "../animations/AnimationLevel";
import { BaseSetCenterAnimation } from "../animations/BaseSetCenterAnimation";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import { PlayerBeatAction } from "../actions/PlayerBeatAction";
import { MapView } from "../view/map/MapView";
import { FocusInLivingAction } from "../actions/FocusInLivingAction";
import { NewHandFightHelpIIAction } from "../actions/newHand/NewHandFightHelpIIAction";
import { NewHandFightHelpAction } from "../actions/newHand/NewHandFightHelpAction";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import type { GameCharacter } from "../../ddt/view/character/GameCharacter";
import type { Event } from "@ddt/flash/events/Event";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";

export class GameLocalPlayer extends GamePlayer {
  declare _takeAim: MovieClip;
  declare _moveStripContainer: Sprite;
  declare _moveStrip: Bitmap;
  declare _ballpos$GameLocalPlayer: Point;
  declare _shootTimer: Timer;
  declare mouseAsset: MovieClip;
  declare _turned: boolean;
  declare _keyDownTime: number;
  declare _transmissionEffoct: MovieClip;
  declare _isShooting: boolean;
  declare _shootCount: number;
  declare _shootPoint: Point;
  declare _shootOverCount: number;

  static readonly MAX_MOVE_TIME: number = 10;

  constructor(param1: LocalPlayer, param2: ShowCharacter, param3: GameCharacter = null) {
    super(param1, param2, param3);
  }

  get localPlayer(): LocalPlayer {
    return $as(this.info, LocalPlayer);
  }

  get aim(): MovieClip {
    return this._takeAim;
  }

  set pos(param1: Point) {
    if (param1.x < 1000) {}
    this.x = param1.x;
    this.y = param1.y;
  }

  initView(): void {
    super.initView();
    this._ballpos$GameLocalPlayer = new Point(30, -20);
    this._takeAim = ClassUtils.CreatInstance("asset.game.TakeAimAsset");
    this._takeAim.x = this._ballpos$GameLocalPlayer.x * -1;
    this._takeAim.y = this._ballpos$GameLocalPlayer.y;
    this._takeAim["hand"].rotation = this.localPlayer.currentWeapInfo.armMinAngle;
    this._takeAim.mouseChildren = this._takeAim.mouseEnabled = false;
    this._moveStripContainer = new Sprite();
    this._moveStripContainer.addChild(ComponentFactory.Instance.creatBitmap("asset.game.moveStripBgAsset"));
    this._moveStrip = ComponentFactory.Instance.creatBitmap("asset.game.moveStripAsset");
    this._moveStripContainer.addChild(this._moveStrip);
    this._moveStripContainer.mouseChildren = this._moveStripContainer.mouseEnabled = false;
    if (this._consortiaName) {
      this._moveStripContainer.x = 0;
      this._moveStripContainer.y = this._consortiaName.y + 22;
    }
    else {
      this._moveStripContainer.x = 0;
      this._moveStripContainer.y = this._nickName.y + 22;
    }
    this.localPlayer.energy = this.localPlayer.maxEnergy;
    this.mouseAsset = $as(ClassUtils.CreatInstance("asset.game.MouseShape"), MovieClip);
    this.mouseAsset.visible = false;
    this._shootTimer = new Timer(Player.SHOOT_TIMER);
  }

  initListener(): void {
    super.initListener();
    this.localPlayer.addEventListener(LivingEvent.SEND_SHOOT_ACTION, $m(this, "__sendShoot"));
    this.localPlayer.addEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChanged"));
    this.localPlayer.addEventListener(LivingEvent.GUNANGLE_CHANGED, $m(this, "__gunangleChanged"));
    this.localPlayer.addEventListener(LivingEvent.SKIP, $m(this, "__skip"));
    this.localPlayer.addEventListener(LivingEvent.SETCENTER, $m(this, "__setCenter"));
    this._shootTimer.addEventListener(TimerEvent.TIMER, $m(this, "__shootTimer"));
    KeyboardManager.getInstance().registerKeyAction(KeyStroke.VK_LEFT, $m(this, "__turnLeft"));
    KeyboardManager.getInstance().registerKeyAction(KeyStroke.VK_A, $m(this, "__turnLeft"));
    KeyboardManager.getInstance().registerKeyAction(KeyStroke.VK_RIGHT, $m(this, "__turnRight"));
    KeyboardManager.getInstance().registerKeyAction(KeyStroke.VK_D, $m(this, "__turnRight"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_UP, $m(this, "__keyUp"));
  }

  __setCenter(param1: LivingEvent): void {
    var _loc2_: any[] = param1.paras;
    this.map.animateSet.addAnimation(new DragMapAnimation(_loc2_[0], _loc2_[1], true));
  }

  dispose(): void {
    this._shootTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__shootTimer"));
    this.localPlayer.removeEventListener(LivingEvent.SEND_SHOOT_ACTION, $m(this, "__sendShoot"));
    this.localPlayer.removeEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChanged"));
    this.localPlayer.removeEventListener(LivingEvent.GUNANGLE_CHANGED, $m(this, "__gunangleChanged"));
    this.localPlayer.removeEventListener(LivingEvent.SKIP, $m(this, "__skip"));
    this.localPlayer.removeEventListener(LivingEvent.SETCENTER, $m(this, "__setCenter"));
    KeyboardManager.getInstance().unregisterKeyAction(KeyStroke.VK_LEFT, $m(this, "__turnLeft"));
    KeyboardManager.getInstance().unregisterKeyAction(KeyStroke.VK_A, $m(this, "__turnLeft"));
    KeyboardManager.getInstance().unregisterKeyAction(KeyStroke.VK_RIGHT, $m(this, "__turnRight"));
    KeyboardManager.getInstance().unregisterKeyAction(KeyStroke.VK_D, $m(this, "__turnRight"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_UP, $m(this, "__keyUp"));
    this._map.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    if (this._takeAim && this._takeAim.parent) {
      this._takeAim.parent.removeChild(this._takeAim);
    }
    this._takeAim.stop();
    this._takeAim = null;
    this._moveStripContainer.removeChild(this._moveStrip);
    this._moveStrip.bitmapData.dispose();
    this._moveStrip = null;
    if (this._moveStripContainer && this._moveStripContainer.parent) {
      this._moveStripContainer.parent.removeChild(this._moveStripContainer);
    }
    this._moveStripContainer = null;
    this._shootTimer.stop();
    this._shootTimer = null;
    this.mouseAsset.stop();
    if (this.mouseAsset.parent) {
      this.mouseAsset.parent.removeChild(this.mouseAsset);
    }
    this.mouseAsset = null;
    super.dispose();
  }

  __skip(param1: LivingEvent): void {
    this.act(new SelfSkipAction(this.localPlayer));
  }

  __keyUp(param1: KeyboardEvent): void {
    this._keyDownTime = 0;
  }

  __turnLeft(): void {
    if (!this._isShooting) {
      if (this.info.direction == 1) {
        this.info.direction = -1;
        if (this._keyDownTime == 0) {
          this._keyDownTime = getTimer();
        }
      }
      this.walk();
    }
  }

  __turnRight(): void {
    if (!this._isShooting) {
      if (this.info.direction == -1) {
        this.info.direction = 1;
        if (this._keyDownTime == 0) {
          this._keyDownTime = getTimer();
        }
      }
      this.walk();
    }
  }

  walk(): void {
    if (!this._isMoving && this.localPlayer.isAttacking && (this._keyDownTime == 0 || getTimer() - this._keyDownTime > GameLocalPlayer.MAX_MOVE_TIME)) {
      this.act(new SelfPlayerWalkAction(this));
    }
  }

  showTransmissionEffoct(): void {
    if (this._transmissionEffoct) {
      ObjectUtils.disposeObject(this._transmissionEffoct);
      this._transmissionEffoct = null;
    }
    if (this._player) {
      this._player.visible = false;
    }
    if (this._nickName) {
      this._nickName.visible = false;
    }
    if (this._bloodStripBg) {
      this._bloodStripBg.visible = false;
    }
    if (this._HPStrip) {
      this._HPStrip.visible = false;
    }
    if (this._consortiaName) {
      this._consortiaName.visible = false;
    }
    if (this._buffBar) {
      this._buffBar.visible = false;
    }
    this._transmissionEffoct = ClassUtils.CreatInstance("asset.game.transmittedEffoct");
    this._transmissionEffoct.x = this._player.x;
    this._transmissionEffoct.y = this._player.y;
    this._transmissionEffoct.play();
    this.addChild(this._transmissionEffoct);
  }

  startMoving(): void {
    this._isMoving = true;
  }

  stopMoving(): void {
    this._vx.clearMotion();
    this._vy.clearMotion();
    this._isMoving = false;
  }

  __attackingChanged(param1: LivingEvent): void {
    super.__attackingChanged(param1);
    if (this.localPlayer.isAttacking && this.localPlayer.isLiving) {
      this.act(new SelfPlayerWalkAction(this));
    }
    this.localPlayer.clearPropArr();
  }

  attackingViewChanged(): void {
    super.attackingViewChanged();
    if (this.localPlayer.isAttacking && this.localPlayer.isLiving) {
      this._player.addChild(this._takeAim);
      this.addChild(this._moveStripContainer);
    }
    else {
      if (this._player.contains(this._takeAim)) {
        this._player.removeChild(this._takeAim);
      }
      if (this._moveStripContainer.parent) {
        this.removeChild(this._moveStripContainer);
      }
    }
  }

  die(): void {
    this.localPlayer.dander = 0;
    if (this._player.contains(this._takeAim)) {
      this._player.removeChild(this._takeAim);
    }
    if (this._moveStripContainer && this._moveStripContainer.parent) {
      this._moveStripContainer.parent.removeChild(this._moveStripContainer);
    }
    if (this.map) {
      this.map.animateSet.addAnimation(new BaseSetCenterAnimation(this.x, this.y - 150, 50, false, AnimationLevel.MIDDLE));
      if (RoomManager.Instance.current.type != RoomInfo.ACTIVITY_DUNGEON_ROOM) {
        this.map.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
      }
    }
    this._shootTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__shootTimer"));
    this.setCollideRect(-8, -8, 16, 16);
    super.die();
  }

  __mouseClick(param1: MouseEvent): void {
    var _loc2_: Point = null;
    _loc2_ = this._map.globalToLocal(new Point(param1.stageX, param1.stageY));
    this._map.addChild(this.mouseAsset);
    SoundManager.instance.play("041");
    this.mouseAsset.x = _loc2_.x;
    this.mouseAsset.y = _loc2_.y;
    this.mouseAsset.visible = true;
    GameInSocketOut.sendGhostTarget(_loc2_);
  }

  hideTargetMouseTip(): void {
    this.mouseAsset.visible = false;
  }

  __usingItem(param1: LivingEvent): void {
    super.__usingItem(param1);
    if ($is(param1.paras[0], ItemTemplateInfo)) {
      this.localPlayer.energy -= int(param1.paras[0].Property4);
    }
  }

  __sendShoot(param1: LivingEvent): void {
    this._shootPoint = this.shootPoint();
    this._shootCount = 0;
    this.shootOverCount = 0;
    this.localPlayer.isAttacking = false;
    this._isShooting = true;
    this.map.animateSet.addAnimation(new BaseSetCenterAnimation(this.x, this.y - 150, 1, false, AnimationLevel.HIGHT));
    GameInSocketOut.sendGameCMDDirection(this.info.direction);
    GameInSocketOut.sendShootTag(true, this.localPlayer.shootTime);
    if (this.localPlayer.shootType == 0) {
      this.localPlayer.force = Number(param1.paras[0]);
      this._shootTimer.start();
      this.__shootTimer(null);
    }
    else {
      this.act(new PlayerBeatAction(this));
    }
  }

  __shootTimer(param1: Event): void {
    var _loc2_: number = NaN;
    var _loc3_: number = 0;
    if (this.localPlayer && this.localPlayer.isLiving && this._shootCount < this.localPlayer.shootCount) {
      _loc2_ = this.localPlayer.calcBombAngle();
      _loc3_ = int(this.localPlayer.force);
      GameInSocketOut.sendGameCMDShoot(this._shootPoint.x, this._shootPoint.y, _loc3_, _loc2_);
      (this._map as MapView).gameView.setRecordRotation();
      ++this._shootCount;
    }
  }

  __shoot(param1: LivingEvent): void {
    super.__shoot(param1);
    this.localPlayer.lastFireBombs = param1.paras[0];
    if (RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) {
      if (this._shootCount >= this.localPlayer.shootCount && this.map) {
        this.map.act(new FocusInLivingAction(this.map.getOneSimpleBoss));
      }
    }
  }

  __beginNewTurn(param1: LivingEvent): void {
    super.__beginNewTurn(param1);
    this.map.act(new NewHandFightHelpIIAction(this.localPlayer, param1.value - param1.old));
    this.map.act(new NewHandFightHelpAction(this.localPlayer, this._shootOverCount, this.map));
    this._shootCount = 0;
    this.shootOverCount = 0;
    this._shootTimer.reset();
    if (this._player.contains(this._takeAim)) {
      this._player.removeChild(this._takeAim);
    }
    this._isShooting = false;
  }

  get shootOverCount(): number {
    return this._shootOverCount;
  }

  set shootOverCount(param1: number) {
    param1 |= 0;
    this._shootOverCount = param1;
    if (this._shootOverCount == this._shootCount) {
      this._isShooting = false;
    }
  }

  __gunangleChanged(param1: LivingEvent): void {
    this._takeAim["hand"].rotation = this.localPlayer.gunAngle;
  }

  __energyChanged(param1: LivingEvent): void {
    if (this.localPlayer.isLiving) {
      this._moveStrip.scaleX = this.localPlayer.energy / this.localPlayer.maxEnergy;
    }
  }

  __usePetSkill(param1: LivingEvent): void {
    if (this._info.isLocked) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.campBattle.onlyFly"));
      return;
    }
    super.__usePetSkill(param1);
    var _loc2_: PetSkillTemplateInfo = PetSkillManager.getSkillByID(param1.value);
    if (_loc2_.isActiveSkill) {
      switch (_loc2_.BallType) {
        case 0:
        case 3:
          this.localPlayer.spellKillEnabled = false;
          break;
        case 1:
        case 2:
          this.localPlayer.soulPropEnabled = this.localPlayer.propEnabled = this.localPlayer.flyEnabled = this.localPlayer.deputyWeaponEnabled = this.localPlayer.rightPropEnabled = this.localPlayer.spellKillEnabled = false;
      }
    }
  }

  get pos(): any { return super.pos; }
}
$class(GameLocalPlayer, "game.objects.GameLocalPlayer", {
  fields(this: GameLocalPlayer) {
    this._takeAim ??= null;
    this._moveStripContainer ??= null;
    this._moveStrip ??= null;
    this._ballpos$GameLocalPlayer ??= null;
    this._shootTimer ??= null;
    this.mouseAsset ??= null;
    this._turned ??= false;
    this._keyDownTime ??= 0;
    this._transmissionEffoct ??= null;
    this._isShooting = false;
    this._shootCount = 0;
    this._shootPoint ??= null;
    this._shootOverCount = 0;
  },
  describe: "a:localPlayer:game.model::LocalPlayer:readonly;a:aim:flash.display::MovieClip:readonly;a:pos:flash.geom::Point:writeonly;a:shootOverCount:int:readwrite",
});
