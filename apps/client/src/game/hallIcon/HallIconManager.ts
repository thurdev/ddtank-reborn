// Gerado de `hallIcon/HallIconManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { HallIconModel } from "./model/HallIconModel";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { HallIconEvent } from "./event/HallIconEvent";
import { HallIconType } from "./HallIconType";
import { HallIconInfo } from "./info/HallIconInfo";
import { HallIcon } from "./view/HallIcon";
import { WorldBossManager } from "../worldboss/WorldBossManager";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class HallIconManager extends EventDispatcher {
  declare model: HallIconModel;

  static _instance: HallIconManager = null;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
  }

  static get instance(): HallIconManager {
    if (HallIconManager._instance == null) {
      HallIconManager._instance = new HallIconManager();
    }
    return HallIconManager._instance;
  }

  setup(): void {
    this.model = new HallIconModel();
    this.initEvent();
  }

  checkDefaultIconShow(): void {
    this.model.expblessedIsOpen = true;
    if (PlayerManager.Instance.Self.Grade < 30 && !PlayerManager.Instance.Self.IsVIP) {
      this.model.vipLvlIsOpen = true;
    }
    this.model.wonderFulPlayIsOpen = true;
    this.model.activityIsOpen = true;
  }

  initEvent(): void {
    PlayerManager.Instance.addEventListener(PlayerManager.VIP_STATE_CHANGE, $m(this, "__vipLvlIsOpenHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPlayerPropertyChange"));
  }

  __vipLvlIsOpenHandler(evt: Event): void {
    if (PlayerManager.Instance.Self.Grade < 30 && !PlayerManager.Instance.Self.IsVIP) {
      this.model.vipLvlIsOpen = true;
    }
    else {
      this.model.vipLvlIsOpen = false;
    }
    this.model.dataChange(HallIconEvent.UPDATE_LEFTICON_VIEW, new HallIconInfo(HallIconType.VIPLVL));
  }

  cacheRightIcon($icontype: string, $iconInfo: HallIconInfo): void {
    if ($iconInfo.isopen) {
      this.model.cacheRightIconDic.set($icontype, $iconInfo);
    }
    else if (this.model.cacheRightIconDic.get($icontype)) {
      this.model.cacheRightIconDic.delete($icontype);
    }
  }

  checkCacheRightIconShow(): void {
    this.model.dispatchEvent(new HallIconEvent(HallIconEvent.UPDATE_BATCH_RIGHTICON_VIEW));
  }

  executeCacheRightIconLevelLimit($icontype: string, $isCache: boolean, $level: number = 0): void {
    $level |= 0;
    if ($isCache) {
      this.model.cacheRightIconLevelLimit.set($icontype, $level);
    }
    else if (this.model.cacheRightIconLevelLimit.get($icontype)) {
      this.model.cacheRightIconLevelLimit.delete($icontype);
    }
  }

  __onPlayerPropertyChange(event: PlayerPropertyEvent): void {
    var tempKey: any = null;
    var tempValue: number = 0;
    if (event.changedProperties.get("Grade") && PlayerManager.Instance.Self.IsUpGrade) {
      for (tempKey of $keys(this.model.cacheRightIconLevelLimit)) {
        tempValue = int(this.model.cacheRightIconLevelLimit.get(tempKey));
        if (PlayerManager.Instance.Self.Grade >= tempValue) {
          this.updateSwitchHandler(tempKey, true);
          this.model.cacheRightIconLevelLimit.delete(tempKey);
        }
      }
    }
  }

  updateSwitchHandler($icontype: string, $isopen: boolean, $timemsg: string = null, $num: number = -1): void {
    $num |= 0;
    var iconInfo: HallIconInfo = this.convertIconInfo($icontype, $isopen, $timemsg, $num);
    this.cacheRightIcon($icontype, iconInfo);
    this.model.dispatchEvent(new HallIconEvent(HallIconEvent.UPDATE_RIGHTICON_VIEW, iconInfo));
  }

  convertIconInfo($icontype: string, $isopen: boolean, $timemsg: string, $num: number): HallIconInfo {
    $num |= 0;
    var halltype: number = 0;
    var orderid: number = 99;
    var fightover: boolean = false;
    switch ($icontype) {
      case HallIconType.RINGSTATION:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 3;
        break;
      case HallIconType.LEAGUE:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 4;
        break;
      case HallIconType.BATTLE:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 5;
        break;
      case HallIconType.TRANSNATIONAL:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 6;
        break;
      case HallIconType.CONSORTIABATTLE:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 7;
        break;
      case HallIconType.CAMP:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 8;
        break;
      case HallIconType.FIGHTFOOTBALLTIME:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 9;
        break;
      case HallIconType.SEVENDOUBLE:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 10;
        break;
      case HallIconType.LITTLEGAMENOTE:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 11;
        break;
      case HallIconType.FLOWERGIVING:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 12;
        break;
      case HallIconType.ESCORT:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 13;
        break;
      case HallIconType.BURIED:
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 14;
        break;
      case HallIconType.WORLDBOSSENTRANCE1:
        if (WorldBossManager.Instance.bossInfo) {
          fightover = WorldBossManager.Instance.bossInfo.fightOver;
        }
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 15;
        break;
      case HallIconType.WANTSTRONG:
        if (WorldBossManager.Instance.bossInfo) {
          fightover = WorldBossManager.Instance.bossInfo.fightOver;
        }
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 16;
        break;
      case HallIconType.WORLDBOSSENTRANCE4:
        if (WorldBossManager.Instance.bossInfo) {
          fightover = WorldBossManager.Instance.bossInfo.fightOver;
        }
        halltype = HallIcon.WONDERFULPLAY;
        orderid = 17;
        break;
      case HallIconType.ACCUMULATIVE_LOGIN:
        halltype = HallIcon.ACTIVITY;
        orderid = 1;
        break;
      case HallIconType.SEVENDAYTARGET:
        halltype = HallIcon.ACTIVITY;
        orderid = 2;
        break;
      case HallIconType.GODSROADS:
        halltype = HallIcon.ACTIVITY;
        orderid = 3;
        break;
      case HallIconType.LIMITACTIVITY:
        halltype = HallIcon.ACTIVITY;
        orderid = 4;
        break;
      case HallIconType.OLDPLAYERREGRESS:
        halltype = HallIcon.ACTIVITY;
        orderid = 5;
        break;
      case HallIconType.GROWTHPACKAGE:
        halltype = HallIcon.ACTIVITY;
        orderid = 6;
        break;
      case HallIconType.LEFTGUNROULETTE:
        halltype = HallIcon.ACTIVITY;
        orderid = 7;
        break;
      case HallIconType.GROUPPURCHASE:
        halltype = HallIcon.ACTIVITY;
        orderid = 8;
        break;
      case HallIconType.NEWCHICKENBOX:
        halltype = HallIcon.ACTIVITY;
        orderid = 9;
        break;
      case HallIconType.SUPERWINNER:
        halltype = HallIcon.ACTIVITY;
        orderid = 10;
        break;
      case HallIconType.LUCKSTAR:
        halltype = HallIcon.ACTIVITY;
        orderid = 11;
        break;
      case HallIconType.DICE:
        halltype = HallIcon.ACTIVITY;
        orderid = 12;
        break;
      case HallIconType.TREASUREHUNTING:
        halltype = HallIcon.ACTIVITY;
        orderid = 13;
        break;
      case HallIconType.GUILDMEMBERWEEK:
        halltype = HallIcon.ACTIVITY;
        orderid = 14;
        break;
      case HallIconType.PYRAMID:
        halltype = HallIcon.ACTIVITY;
        orderid = 15;
        break;
      case HallIconType.SYAH:
        halltype = HallIcon.ACTIVITY;
        orderid = 16;
        break;
      case HallIconType.MYSTERIOUROULETTE:
        halltype = HallIcon.ACTIVITY;
        orderid = 17;
        break;
      case HallIconType.CATCHBEAST:
        halltype = HallIcon.ACTIVITY;
        orderid = 18;
        break;
      case HallIconType.LANTERNRIDDLES:
        halltype = HallIcon.ACTIVITY;
        orderid = 19;
        break;
      case HallIconType.CHRISTMAS:
        halltype = HallIcon.ACTIVITY;
        orderid = 20;
        break;
      case HallIconType.LUCKSTONE:
        halltype = HallIcon.ACTIVITY;
        orderid = 21;
        break;
      case HallIconType.LIGHTROAD:
        halltype = HallIcon.ACTIVITY;
        orderid = 22;
        break;
      case HallIconType.ENTERTAINMENT:
        halltype = HallIcon.ACTIVITY;
        orderid = 23;
        break;
      case HallIconType.SALESHOP:
        halltype = HallIcon.ACTIVITY;
        orderid = 24;
        break;
      case HallIconType.KINGDIVISION:
        halltype = HallIcon.ACTIVITY;
        orderid = 25;
        break;
      case HallIconType.CHICKACTIVATION:
        halltype = HallIcon.ACTIVITY;
        orderid = 26;
        break;
      case HallIconType.DDPLAY:
        halltype = HallIcon.ACTIVITY;
        orderid = 27;
        break;
      case HallIconType.BOGUADVENTURE:
        halltype = HallIcon.ACTIVITY;
        orderid = 28;
      case HallIconType.HALLOWEEN:
        halltype = HallIcon.ACTIVITY;
        orderid = 29;
        break;
      case HallIconType.WITCHBLESSING:
        halltype = HallIcon.ACTIVITY;
        orderid = 29;
        break;
      case HallIconType.TREASUREPUZZLE:
        halltype = HallIcon.ACTIVITY;
        orderid = 29;
        break;
      case HallIconType.WORSHIPTHEMOON:
        halltype = HallIcon.ACTIVITY;
        orderid = 30;
        break;
      case HallIconType.FOODACTIVITY:
        halltype = 3;
        orderid = 31;
        break;
      case HallIconType.RESCUE:
        halltype = HallIcon.ACTIVITY;
        orderid = 32;
        break;
      case HallIconType.CATCHINSECT:
        halltype = HallIcon.ACTIVITY;
        orderid = 33;
        break;
      case HallIconType.MAGPIEBRIDGE:
        halltype = HallIcon.ACTIVITY;
        orderid = 34;
        break;
      case HallIconType.CLOUDBUYLOTTERY:
        halltype = HallIcon.ACTIVITY;
        orderid = 35;
        break;
      case HallIconType.TREASURELOST:
        halltype = HallIcon.ACTIVITY;
        orderid = 32;
        break;
    }
    var iconInfo: HallIconInfo = new HallIconInfo();
    iconInfo.halltype = halltype;
    iconInfo.icontype = $icontype;
    iconInfo.isopen = $isopen;
    iconInfo.timemsg = $timemsg;
    iconInfo.fightover = fightover;
    iconInfo.orderid = orderid;
    iconInfo.num = $num;
    return iconInfo;
  }

  showCommonFrame($content: DisplayObject, $titleLink: string = "", $width: number = 530, $height: number = 545): Frame {
    $width = +$width; $height = +$height;
    var _frame: Frame = ComponentFactory.Instance.creatCustomObject("hallIcon.commonFrame");
    _frame.titleText = LanguageMgr.GetTranslation($titleLink);
    _frame.width = $width;
    _frame.height = $height;
    _frame.addToContent($content);
    _frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__commonFrameResponse"));
    LayerManager.Instance.addToLayer(_frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
    return _frame;
  }

  __commonFrameResponse(evt: FrameEvent): void {
    var _frame: Frame = $as(evt.currentTarget, Frame);
    if (_frame) {
      _frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__commonFrameResponse"));
      ObjectUtils.disposeAllChildren(_frame);
      ObjectUtils.disposeObject(_frame);
      _frame = null;
    }
  }

  checkHallIconExperienceTask($isCompleted: boolean = true): void {
    if ($isCompleted) {
      this.model.cacheRightIconTask = null;
    }
    else {
      this.model.cacheRightIconTask = { "isCompleted": $isCompleted };
    }
    this.dispatchEvent(new HallIconEvent(HallIconEvent.CHECK_HALLICONEXPERIENCEOPEN));
  }

  checkCacheRightIconTask(): void {
    if (this.model.cacheRightIconTask) {
      this.dispatchEvent(new HallIconEvent(HallIconEvent.CHECK_HALLICONEXPERIENCEOPEN, this.model.cacheRightIconTask.isCompleted));
    }
  }

}
$class(HallIconManager, "hallIcon.HallIconManager", {
  fields(this: HallIconManager) {
    this.model ??= null;
  },
  describe: "v:model:hallIcon.model::HallIconModel",
});
