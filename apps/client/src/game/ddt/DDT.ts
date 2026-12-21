// Gerado de `ddt/DDT.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m, XML } from "@ddt/flash/as3";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { DesktopManager } from "./manager/DesktopManager";
import { PlayerManager } from "./manager/PlayerManager";
import { ConfigParaser } from "./data/ConfigParaser";
import { StartupResourceLoader } from "./loader/StartupResourceLoader";
import { StartupEvent } from "./events/StartupEvent";
import { ChatManager } from "./manager/ChatManager";
import { ChatBugleView } from "./view/chat/ChatBugleView";
import { StageFocusManager } from "./manager/StageFocusManager";
import { BackgoundView } from "./view/BackgoundView";
import { StateManager } from "./manager/StateManager";
import { StateType } from "./states/StateType";
import { FightLibManager } from "./manager/FightLibManager";
import { PlayerStateManager } from "./manager/PlayerStateManager";
import { WeakGuildManager } from "../trainer/controller/WeakGuildManager";
import { AccumulativeManager } from "../accumulativeLogin/AccumulativeManager";
import { AccountInfo } from "./data/AccountInfo";
import { StringUtils } from "../com/pickgliss/utils/StringUtils";
import { LeavePageManager } from "./manager/LeavePageManager";
import { CrytoUtils } from "./utils/CrytoUtils";
import { ShowTipManager } from "../com/pickgliss/ui/ShowTipManager";
import { QueueManager } from "./manager/QueueManager";
import { TimeManager } from "./manager/TimeManager";
import { SoundManager } from "./manager/SoundManager";
import { PathInfo } from "./data/PathInfo";
import { PathManager } from "./manager/PathManager";
import { IMController } from "../im/IMController";
import { SharedManager } from "./manager/SharedManager";
import { LittleGameManager } from "../littleGame/LittleGameManager";
import { CalendarManager } from "../calendar/CalendarManager";
import { RoomManager } from "../room/RoomManager";
import { EliteGameController } from "../eliteGame/EliteGameController";
import { GameManager } from "../game/GameManager";
import { KeyboardManager } from "../org/aswing/KeyboardManager";
import { ChurchManager } from "./manager/ChurchManager";
import { GradeExaltClewManager } from "./manager/GradeExaltClewManager";
import { HotSpringManager } from "./manager/HotSpringManager";
import { VipLevelUpManager } from "./manager/VipLevelUpManager";
import { RouletteManager } from "./manager/RouletteManager";
import { AcademyManager } from "./manager/AcademyManager";
import { ColorEnum } from "./data/ColorEnum";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { StateCreater } from "./states/StateCreater";
import { EnthrallManager } from "./manager/EnthrallManager";
import { ExitPromptManager } from "../exitPrompt/ExitPromptManager";
import { CityWideManager } from "../cityWide/CityWideManager";
import { WindPowerManager } from "../game/view/WindPowerManager";
import { LevelRewardManager } from "../trainer/controller/LevelRewardManager";
import { QQtipsManager } from "./manager/QQtipsManager";
import { LittleGameCharacter } from "../littleGame/character/LittleGameCharacter";
import { EdictumManager } from "./manager/EdictumManager";
import { LeftGunRouletteManager } from "../roulette/LeftGunRouletteManager";
import { FarmModelController } from "../farm/FarmModelController";
import { PetBagController } from "../petsBag/controller/PetBagController";
import { DynamicManager } from "./manager/DynamicManager";
import { InviteFriendsManager } from "../inviteFriends/InviteFriendsManager";
import { BagAndInfoManager } from "../bagAndInfo/BagAndInfoManager";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { NewChickenBoxManager } from "../newChickenBox/controller/NewChickenBoxManager";
import { NewTitleManager } from "../newTitle/NewTitleManager";
import { NewTitleControl } from "../newTitle/NewTitleControl";
import { WorldBossManager } from "../worldboss/WorldBossManager";
import { ChickActivationManager } from "../chickActivation/ChickActivationManager";
import { LuckStarManager } from "../luckStar/manager/LuckStarManager";
import { LatentEnergyManager } from "../latentEnergy/LatentEnergyManager";
import { GemstoneManager } from "../gemstone/GemstoneManager";
import { AvatarCollectionManager } from "../AvatarCollection/AvatarCollectionManager";
import { GuildMemberWeekManager } from "../guildMemberWeek/manager/GuildMemberWeekManager";
import { LeagueManager } from "../league/manager/LeagueManager";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { SocketManager } from "./manager/SocketManager";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DDT {
  declare _alerLayer: Sprite;
  declare _allowMulti: boolean;
  declare _gameLayer: Sprite;
  declare _musicList: any[];
  declare _pass: string;
  declare _user: string;
  declare _rid: string;
  declare numCh: number;
  declare _loaded: boolean;

  static SERVER_ID: number = -1;
  static IsFBLoader: boolean = false;

  constructor() {
    $init(this);
  }

  onClick(param1: MouseEvent): void {
    var _loc3_: DisplayObject = null;
    _loc3_ = null;
    this.numCh = 0;
    var _loc2_: number = 0;
    while (_loc2_ < StageReferance.stage.numChildren) {
      _loc3_ = StageReferance.stage.getChildAt(_loc2_);
      _loc3_.visible = true;
      ++this.numCh;
      if ($is(_loc3_, DisplayObjectContainer)) {
        this.show((_loc3_ as DisplayObjectContainer));
      }
      _loc2_++;
    }
  }

  show(param1: DisplayObjectContainer): void {
    var _loc3_: DisplayObject = null;
    _loc3_ = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.numChildren) {
      _loc3_ = param1.getChildAt(_loc2_);
      _loc3_.visible = true;
      ++this.numCh;
      if ($is(_loc3_, DisplayObjectContainer)) {
        this.show((_loc3_ as DisplayObjectContainer));
      }
      _loc2_++;
    }
  }

  lunch(param1: XML, param2: string, param3: string, param4: number, param5: string = "", param6: string = "", param7: string = ""): void {
    param4 |= 0;
    DesktopManager.Instance.checkIsDesktop();
    PlayerManager.Instance.Self.baiduEnterCode = param6;
    if (!this._loaded) {
      if (param7 == "4") {
        DesktopManager.Instance.SetIsDesktop();
      }
      else if (param7 == "3") {
        DDT.IsFBLoader = true;
      }
      else {
        DDT.IsFBLoader = false;
      }
      this._user = param2;
      this._pass = param3;
      this._rid = param5;
      PlayerManager.Instance.Self.rid = this._rid;
      ConfigParaser.paras(param1, StageReferance.stage.loaderInfo, this._user);
      this.setup();
      StartupResourceLoader.Instance.addEventListener(StartupEvent.CORE_SETUP_COMPLETE, $m(this, "__onCoreSetupLoadComplete"));
      StartupResourceLoader.Instance.start(param4);
    }
    else if (StartupResourceLoader.Instance._queueIsComplete) {
      this.__onCoreSetupLoadComplete(null);
    }
    else {
      StartupResourceLoader.Instance.addEventListener(StartupEvent.CORE_SETUP_COMPLETE, $m(this, "__onCoreSetupLoadComplete"));
    }
  }

  startLoad(param1: XML, param2: string, param3: string, param4: number, param5: string = ""): void {
    param4 |= 0;
    this._loaded = true;
    this._user = param2;
    this._pass = param3;
    this._rid = param5;
    PlayerManager.Instance.Self.rid = this._rid;
    ConfigParaser.paras(param1, StageReferance.stage.loaderInfo, this._user);
    this.setup();
    StartupResourceLoader.Instance.start(param4);
  }

  __onCoreSetupLoadComplete(param1: StartupEvent): void {
    StartupResourceLoader.Instance.removeEventListener(StartupEvent.CORE_SETUP_COMPLETE, $m(this, "__onCoreSetupLoadComplete"));
    ChatManager.Instance.setup();
    ChatBugleView.instance.setup();
    StageFocusManager.getInstance().setup(StageReferance.stage);
    BackgoundView.Instance.show();
    StateManager.setState(StateType.LOGIN);
    FightLibManager.Instance.setup();
    PlayerStateManager.Instance.setup();
    WeakGuildManager.Instance.setup();
    AccumulativeManager.instance.setup();
  }

  setup(): void {
    var _loc1_: string = null;
    var _loc2_: string = null;
    var _loc3_: AccountInfo = null;
    if (StringUtils.isEmpty(this._user)) {
      LeavePageManager.leaveToLoginPath();
    }
    else {
      this.setupComponent();
      _loc1_ = "zRSdzFcnZjOCxDMkWUbuRgiOZIQlk7frZMhElQ0a7VqZI9VgU3+lwo0ghZLU3Gg63kOY2UyJ5vFpQdwJUQydsF337ZAUJz4rwGRt/MNL70wm71nGfmdPv4ING+DyJ3ZxFawwE1zSMjMOqQtY4IV8his/HlgXuUfIHVDK87nMNLc=";
      _loc2_ = "AQAB";
      _loc3_ = new AccountInfo();
      _loc3_.Account = this._user;
      _loc3_.Password = this._pass;
      _loc3_.Key = CrytoUtils.generateRsaKey(_loc1_, _loc2_);
      PlayerManager.Instance.setup(_loc3_);
      ShowTipManager.Instance.setup();
      QueueManager.setup(StageReferance.stage);
      TimeManager.Instance.setup();
      SoundManager.instance.setup(PathInfo.MUSIC_LIST, PathManager.SITE_MAIN);
      IMController.Instance.setup();
      SharedManager.Instance.setup();
      LittleGameManager.Instance.initialize();
      CalendarManager.getInstance().initialize();
      RoomManager.Instance.setup();
      EliteGameController.Instance.setup();
      GameManager.Instance.setup();
      KeyboardManager.getInstance().init(StageReferance.stage);
      ChurchManager.instance.setup();
      GradeExaltClewManager.getInstance().setup();
      HotSpringManager.instance.setup();
      VipLevelUpManager.instance.initVIPLevelUpEvent();
      RouletteManager.instance.setup();
      AcademyManager.Instance.setup();
      ColorEnum.initColor();
      StateManager.setup(LayerManager.Instance.getLayerByType(LayerManager.GAME_BASE_LAYER), new StateCreater());
      EnthrallManager.getInstance().setup();
      ExitPromptManager.Instance.init();
      CityWideManager.Instance.init();
      WindPowerManager.Instance.init();
      LevelRewardManager.Instance.setup();
      QQtipsManager.instance.setup();
      LittleGameCharacter.setup();
      EdictumManager.Instance.setup();
      LeftGunRouletteManager.instance.init();
      FarmModelController.instance.setup();
      PetBagController.instance().setup();
      if (PathManager.CommunityExist()) {
        DynamicManager.Instance.initialize();
      }
      InviteFriendsManager.Instance.setup();
      BagAndInfoManager.Instance.setup();
      HallIconManager.instance.setup();
      NewChickenBoxManager.instance.setup();
      NewTitleManager.instance.setup();
      NewTitleControl.instance.setup();
      WorldBossManager.Instance.setup();
      ChickActivationManager.instance.setup();
      LuckStarManager.Instance.setup();
      LatentEnergyManager.instance.setup();
      GemstoneManager.Instance.initEvent();
      GemstoneManager.Instance.loaderData();
      AvatarCollectionManager.instance.setup();
      GuildMemberWeekManager.instance.setup();
      LeagueManager.instance.initLeagueStartNoticeEvent();
    }
  }

  setupComponent(): void {
    ComponentSetting.COMBOX_LIST_LAYER = LayerManager.Instance.getLayerByType(LayerManager.STAGE_DYANMIC_LAYER);
    ComponentSetting.PLAY_SOUND_FUNC = $m(SoundManager.instance, "play");
    ComponentSetting.SEND_USELOG_ID = $m(SocketManager.Instance.out, "sendUseLog");
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.mutiline = true;
    _loc1_.buttonGape = 15;
    _loc1_.autoDispose = true;
    _loc1_.sound = "008";
    AlertManager.Instance.setup(LayerManager.STAGE_DYANMIC_LAYER, _loc1_);
  }

  soundPlay(): void {
    SoundManager.instance.play("008");
  }

}
$class(DDT, "ddt.DDT", {
  fields(this: DDT) {
    this._alerLayer ??= null;
    this._allowMulti ??= false;
    this._gameLayer ??= null;
    this._musicList ??= null;
    this._pass ??= null;
    this._user ??= null;
    this._rid ??= null;
    this.numCh ??= NaN;
    this._loaded = false;
  },
});
