// Gerado de `hallIcon/view/HallRightIconView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import { SmallBoxButton } from "../../ddt/view/bossbox/SmallBoxButton";
import { HallIconPanel } from "./HallIconPanel";
import { HallIconManager } from "../HallIconManager";
import { HallIconEvent } from "../event/HallIconEvent";
import { HallIconInfo } from "../info/HallIconInfo";
import { HallIcon } from "./HallIcon";
import { HallIconType } from "../HallIconType";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BossBoxManager } from "../../ddt/manager/BossBoxManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { Step } from "../../trainer/data/Step";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ComponentSetting } from "../../com/pickgliss/ui/ComponentSetting";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LittleGameManager } from "../../littleGame/LittleGameManager";
import { WorldBossManager } from "../../worldboss/WorldBossManager";
import { AccumulativeManager } from "../../accumulativeLogin/AccumulativeManager";
import { NoviceActivityManager } from "../../noviceactivity/NoviceActivityManager";
import { LeftGunRouletteManager } from "../../roulette/LeftGunRouletteManager";
import { NewChickenBoxManager } from "../../newChickenBox/controller/NewChickenBoxManager";
import { ChickActivationManager } from "../../chickActivation/ChickActivationManager";
import { LuckStarManager } from "../../luckStar/manager/LuckStarManager";
import { GuildMemberWeekManager } from "../../guildMemberWeek/manager/GuildMemberWeekManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ArrowType } from "../../trainer/data/ArrowType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class HallRightIconView extends Sprite {
  declare _iconBox: HBox;
  declare _boxButton: SmallBoxButton;
  declare _wonderFulPlay: HallIconPanel;
  declare _activity: HallIconPanel;
  declare _lastCreatTime: number;
  declare _showArrowSp: Sprite;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._showArrowSp = new Sprite();
    this.addChild(this._showArrowSp);
    this._iconBox = new HBox();
    this._iconBox.spacing = 5;
    this.addChild(this._iconBox);
    this.updateActivityIcon();
    this.updateWonderfulPlayIcon();
    this.checkShowBossBox();
  }

  initEvent(): void {
    HallIconManager.instance.model.addEventListener(HallIconEvent.UPDATE_RIGHTICON_VIEW, $m(this, "__updateIconViewHandler"));
    HallIconManager.instance.model.addEventListener(HallIconEvent.UPDATE_BATCH_RIGHTICON_VIEW, $m(this, "__updateBatchIconViewHandler"));
    HallIconManager.instance.addEventListener(HallIconEvent.CHECK_HALLICONEXPERIENCEOPEN, $m(this, "__checkHallIconExperienceOpenHandler"));
  }

  addChildBox($child: DisplayObject): void {
    this._iconBox.addChild($child);
    this._iconBox.arrange();
    this._iconBox.x = -this._iconBox.width;
  }

  __updateBatchIconViewHandler(evt: HallIconEvent): void {
    var info: HallIconInfo = null;
    var dic: Dictionary = HallIconManager.instance.model.cacheRightIconDic;
    for (info of $each(dic)) {
      this.updateIconView(info);
    }
  }

  __updateIconViewHandler(evt: HallIconEvent): void {
    var iconInfo: HallIconInfo = (evt.data as HallIconInfo);
    this.updateIconView(iconInfo);
  }

  updateIconView($iconInfo: HallIconInfo): void {
    if ($iconInfo.halltype == HallIcon.WONDERFULPLAY && this._wonderFulPlay) {
      this.commonUpdateIconPanelView(this._wonderFulPlay, $iconInfo, false);
    }
    else if ($iconInfo.halltype == HallIcon.ACTIVITY && this._activity) {
      this.commonUpdateIconPanelView(this._activity, $iconInfo, true);
    }
    else {
      switch ($iconInfo.icontype) {
        case HallIconType.WONDERFULPLAY:
          this.updateWonderfulPlayIcon();
          break;
        case HallIconType.ACTIVITY:
          this.updateActivityIcon();
      }
    }
  }

  commonUpdateIconPanelView($hallIconPanel: HallIconPanel, $iconInfo: HallIconInfo, flag: boolean = false): void {
    var tempIcon: HallIcon = null;
    if ($iconInfo.isopen) {
      tempIcon = $as($hallIconPanel.getIconByType($iconInfo.icontype), HallIcon);
      if (!tempIcon) {
        tempIcon = $as($hallIconPanel.addIcon(this.createHallIconPanelIcon($iconInfo), $iconInfo.icontype, $iconInfo.orderid, flag), HallIcon);
      }
      tempIcon.updateIcon($iconInfo);
    }
    else {
      $hallIconPanel.removeIconByType($iconInfo.icontype);
    }
    $hallIconPanel.arrange();
  }

  updateWonderfulPlayIcon(): void {
    if (HallIconManager.instance.model.wonderFulPlayIsOpen) {
      if (this._wonderFulPlay == null) {
        this._wonderFulPlay = new HallIconPanel("assets.hallIcon.wonderfulPlayIcon", HallIconPanel.BOTTOM, 6);
        this._wonderFulPlay.addEventListener(MouseEvent.CLICK, $m(this, "__wonderFulPlayClickHandler"));
        this.addChildBox(this._wonderFulPlay);
      }
    }
    else {
      this.removeWonderfulPlayIcon();
    }
  }

  checkShowBossBox(): void {
    if (BossBoxManager.instance.isShowBoxButton()) {
      if (this._boxButton == null) {
        this._boxButton = new SmallBoxButton(SmallBoxButton.HALL_POINT);
      }
      this.addChildBox(this._boxButton);
    }
    else {
      this.removeBossBox();
    }
  }

  __wonderFulPlayClickHandler(evt: MouseEvent): void {
    var icon: HallIcon = null;
    if (this._wonderFulPlay && evt.target == this._wonderFulPlay.mainIcon) {
      this.topIndex();
      this.checkNoneActivity(this._wonderFulPlay.count);
      this.checkRightIconTaskClickHandler(HallIcon.WONDERFULPLAY);
      return;
    }
    if (getTimer() - this._lastCreatTime < 1000) {
      return;
    }
    this._lastCreatTime = getTimer();
    if ($is(evt.target, HallIcon)) {
      icon = $as(evt.target, HallIcon);
      if (icon.iconInfo.halltype == HallIcon.WONDERFULPLAY) {
        switch (icon.iconInfo.icontype) {
          case HallIconType.LEAGUE:
            SoundManager.instance.playButtonSound();
            if (!WeakGuildManager.Instance.checkOpen(Step.GAME_ROOM_OPEN, 20)) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 20));
              return;
            }
            StateManager.setState(StateType.ROOM_LIST);
            ComponentSetting.SEND_USELOG_ID(3);
            if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_CLICKED)) {
              SocketManager.Instance.out.syncWeakStep(Step.GAME_ROOM_CLICKED);
            }
            break;
          case HallIconType.LITTLEGAMENOTE:
            SoundManager.instance.play("008");
            if (LittleGameManager.Instance.hasActive()) {
              StateManager.setState(StateType.LITTLEHALL);
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII"));
            }
            break;
          case HallIconType.WORLDBOSSENTRANCE1:
            SoundManager.instance.play("008");
            if (WorldBossManager.Instance.isOpen) {
              StateManager.setState(StateType.WORLDBOSS_AWARD);
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII"));
            }
            break;
          case HallIconType.WANTSTRONG:
            SoundManager.instance.play("008");
            if (WorldBossManager.Instance.isOpen) {
              StateManager.setState(StateType.WORLDBOSS_AWARD);
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII"));
            }
            break;
          case HallIconType.WORLDBOSSENTRANCE4:
            SoundManager.instance.play("008");
            if (WorldBossManager.Instance.isOpen) {
              StateManager.setState(StateType.WORLDBOSS_AWARD);
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII"));
            }
            break;
          default:
            break;
        }
      }
    }
  }

  updateActivityIcon(): void {
    if (HallIconManager.instance.model.activityIsOpen) {
      if (this._activity == null) {
        this._activity = new HallIconPanel("assets.hallIcon.activityIcon", HallIconPanel.BOTTOM, 6);
        this._activity.addEventListener(MouseEvent.CLICK, $m(this, "__activityClickHandler"));
        this.addChildBox(this._activity);
      }
    }
    else {
      this.removeActivityIcon();
    }
  }

  __activityClickHandler(evt: MouseEvent): void {
    var icon: HallIcon = null;
    if (this._activity && evt.target == this._activity.mainIcon) {
      this.topIndex();
      this.checkNoneActivity(this._activity.count);
      this.checkRightIconTaskClickHandler(HallIcon.ACTIVITY);
      return;
    }
    if (getTimer() - this._lastCreatTime < 1000) {
      return;
    }
    this._lastCreatTime = getTimer();
    if ($is(evt.target, HallIcon)) {
      icon = $as(evt.target, HallIcon);
      if (icon.iconInfo.halltype == HallIcon.ACTIVITY) {
        switch (icon.iconInfo.icontype) {
          case HallIconType.ACCUMULATIVE_LOGIN:
            AccumulativeManager.instance.showFrame();
            break;
          case HallIconType.LIMITACTIVITY:
            NoviceActivityManager.instance.show();
            break;
          case HallIconType.LEFTGUNROULETTE:
            LeftGunRouletteManager.instance.showTurnplate();
            break;
          case HallIconType.NEWCHICKENBOX:
            NewChickenBoxManager.instance.enterNewBoxView(evt);
            break;
          case HallIconType.CHICKACTIVATION:
            SoundManager.instance.play("008");
            ChickActivationManager.instance.showFrame();
            break;
          case HallIconType.LUCKSTAR:
            LuckStarManager.Instance.onClickLuckyStarIocn(evt);
            break;
          case HallIconType.GUILDMEMBERWEEK:
            GuildMemberWeekManager.instance.onClickguildMemberWeekIcon(evt);
            break;
        }
      }
    }
  }

  createHallIconPanelIcon($iconInfo: HallIconInfo): HallIcon {
    var iconString: string = null;
    switch ($iconInfo.icontype) {
      case HallIconType.LEAGUE:
        iconString = "assets.hallIcon.leagueIcon";
        break;
      case HallIconType.ACCUMULATIVE_LOGIN:
        iconString = "assets.hallIcon.accumulativeLoginIcon";
        break;
      case HallIconType.LIMITACTIVITY:
        iconString = "assets.hallIcon.limitActivityIcon";
        break;
      case HallIconType.LEFTGUNROULETTE:
        iconString = "assets.hallIcon.rouletteGunIcon";
        break;
      case HallIconType.NEWCHICKENBOX:
        iconString = "assets.hallIcon.newChickenBoxIcon";
        break;
      case HallIconType.LITTLEGAMENOTE:
        iconString = "assets.hallIcon.littleGameNoteIcon";
        break;
      case HallIconType.WORLDBOSSENTRANCE1:
        iconString = "assets.hallIcon.worldBossEntrance_1";
        break;
      case HallIconType.WANTSTRONG:
        iconString = "assets.hallIcon.devilTurnIcon";
        break;
      case HallIconType.WORLDBOSSENTRANCE4:
        iconString = "assets.hallIcon.worldBossEntrance_4";
        break;
      case HallIconType.CHICKACTIVATION:
        iconString = "assets.hallIcon.chickActivationIcon";
        break;
      case HallIconType.LUCKSTAR:
        iconString = "assets.hallIcon.luckyStarIcon";
        break;
      case HallIconType.GUILDMEMBERWEEK:
        iconString = "assets.hallIcon.guildmemberweekIcon";
        break;
    }
    return new HallIcon(iconString, $iconInfo);
  }

  getIconByType($hallType: number, $iconType: string): DisplayObject {
    $hallType |= 0;
    if ($hallType == HallIcon.WONDERFULPLAY && this._wonderFulPlay) {
      return this._wonderFulPlay.getIconByType($iconType);
    }
    if ($hallType == HallIcon.ACTIVITY && this._activity) {
      return this._activity.getIconByType($iconType);
    }
    return null;
  }

  topIndex(): void {
    if (this.parent && this.parent.numChildren > 1) {
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
    }
  }

  checkNoneActivity($count: number): void {
    $count |= 0;
    if ($count <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.calendar.NoneActivity"));
    }
  }

  __checkHallIconExperienceOpenHandler(evt: HallIconEvent): void {
    this.updateRightIconTaskArrow();
  }

  updateRightIconTaskArrow(): void {
    var step: number = 0;
    var posId: number = 0;
    var cacheRightIconTask: any = HallIconManager.instance.model.cacheRightIconTask;
    if (cacheRightIconTask && !cacheRightIconTask.isCompleted && SharedManager.Instance.halliconExperienceStep < 2) {
      step = SharedManager.Instance.halliconExperienceStep;
      posId = 1;
      if (this._iconBox.numChildren == 3) {
        posId = 2;
      }
      else if (this._iconBox.numChildren == 4) {
        posId = 3;
      }
      else if (this._iconBox.numChildren == 5) {
        posId = 4;
      }
      if (step == 1) {
        posId += 1;
      }
      NewHandContainer.Instance.showArrow(ArrowType.HALLICON_EXPERIENCE, -90, "hallIcon.hallIconExperiencePos" + posId, "assets.hallIcon.experienceClickTxt", "hallIcon.hallIconExperienceTxt" + posId, this._showArrowSp, 0, true);
    }
    else if (NewHandContainer.Instance.hasArrow(ArrowType.HALLICON_EXPERIENCE)) {
      NewHandContainer.Instance.clearArrowByID(ArrowType.HALLICON_EXPERIENCE);
    }
  }

  checkRightIconTaskClickHandler($halltype: number): void {
    $halltype |= 0;
    if (!HallIconManager.instance.model.cacheRightIconTask) {
      return;
    }
    if ($halltype == HallIcon.WONDERFULPLAY && SharedManager.Instance.halliconExperienceStep == 0) {
      SharedManager.Instance.halliconExperienceStep = 1;
      this.updateRightIconTaskArrow();
      SharedManager.Instance.save();
    }
    else if ($halltype == HallIcon.ACTIVITY && SharedManager.Instance.halliconExperienceStep == 1) {
      SharedManager.Instance.halliconExperienceStep = 2;
      this.updateRightIconTaskArrow();
      SharedManager.Instance.halliconExperienceStep = 0;
      SharedManager.Instance.save();
    }
  }

  removeEvent(): void {
    HallIconManager.instance.model.removeEventListener(HallIconEvent.UPDATE_RIGHTICON_VIEW, $m(this, "__updateIconViewHandler"));
    HallIconManager.instance.model.removeEventListener(HallIconEvent.UPDATE_BATCH_RIGHTICON_VIEW, $m(this, "__updateBatchIconViewHandler"));
    HallIconManager.instance.removeEventListener(HallIconEvent.CHECK_HALLICONEXPERIENCEOPEN, $m(this, "__checkHallIconExperienceOpenHandler"));
  }

  removeWonderfulPlayIcon(): void {
    if (this._wonderFulPlay) {
      this._wonderFulPlay.removeEventListener(MouseEvent.CLICK, $m(this, "__wonderFulPlayClickHandler"));
      ObjectUtils.disposeObject(this._wonderFulPlay);
      this._wonderFulPlay = null;
    }
  }

  removeActivityIcon(): void {
    if (this._activity) {
      this._activity.removeEventListener(MouseEvent.CLICK, $m(this, "__activityClickHandler"));
      ObjectUtils.disposeObject(this._activity);
      this._activity = null;
    }
  }

  removeBossBox(): void {
    if (this._boxButton) {
      ObjectUtils.disposeAllChildren(this._boxButton);
      ObjectUtils.disposeObject(this._boxButton);
      this._boxButton = null;
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeWonderfulPlayIcon();
    this.removeActivityIcon();
    this.removeBossBox();
    if (NewHandContainer.Instance.hasArrow(ArrowType.HALLICON_EXPERIENCE)) {
      NewHandContainer.Instance.clearArrowByID(ArrowType.HALLICON_EXPERIENCE);
    }
    if (this._showArrowSp) {
      ObjectUtils.disposeAllChildren(this._showArrowSp);
      ObjectUtils.disposeObject(this._showArrowSp);
      this._showArrowSp = null;
    }
    if (this._iconBox) {
      ObjectUtils.disposeAllChildren(this._iconBox);
      ObjectUtils.disposeObject(this._iconBox);
      this._iconBox = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HallRightIconView, "hallIcon.view.HallRightIconView", {
  implements: [Disposeable],
  fields(this: HallRightIconView) {
    this._iconBox ??= null;
    this._boxButton ??= null;
    this._wonderFulPlay ??= null;
    this._activity ??= null;
    this._lastCreatTime ??= NaN;
    this._showArrowSp ??= null;
  },
});
