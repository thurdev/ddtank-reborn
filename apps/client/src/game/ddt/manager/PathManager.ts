// Gerado de `ddt/manager/PathManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PathInfo } from "../data/PathInfo";
import { PlayerManager } from "./PlayerManager";
import { EquipType } from "../data/EquipType";

export class PathManager {
  static info: PathInfo = null;
  static SITE_MAIN: string = "";
  static SITE_WEEKLY: string = "";

  constructor() {
    $init(this);
  }

  static setup(param1: PathInfo): void {
    PathManager.info = param1;
    PathManager.SITE_MAIN = PathManager.info.SITE;
    PathManager.SITE_WEEKLY = PathManager.info.WEEKLY_SITE;
  }

  static solvePhpPath(): string {
    return PathManager.info.PHP_PATH;
  }

  static solveOfficialSitePath(): string {
    PathManager.info.OFFICIAL_SITE = PathManager.info.OFFICIAL_SITE.replace("{uid}", String(PlayerManager.Instance.Self.ID));
    return PathManager.info.OFFICIAL_SITE;
  }

  static solveGameForum(): string {
    PathManager.info.GAME_FORUM = PathManager.info.GAME_FORUM.replace("{uid}", String(PlayerManager.Instance.Self.ID));
    return PathManager.info.GAME_FORUM;
  }

  static get solveCommunityFriend(): string {
    return PathManager.info.COMMUNITY_FRIEND_PATH;
  }

  static solveClientDownloadPath(): string {
    return PathManager.info.CLIENT_DOWNLOAD;
  }

  static solveWebPlayerInfoPath(param1: string, param2: string = "", param3: string = ""): string {
    var _loc4_: string = PathManager.info.WEB_PLAYER_INFO_PATH.replace("{uid}", param1);
    _loc4_ = _loc4_.replace("{code}", param2);
    return _loc4_.replace("{key}", param3);
  }

  static solveFlvSound(param1: string): string {
    return PathManager.info.SITE + "sound/" + param1 + ".flv";
  }

  static solveFirstPage(): string {
    return PathManager.info.FIRSTPAGE;
  }

  static solveRegister(): string {
    return PathManager.info.REGISTER;
  }

  static solveLogin(): string {
    PathManager.info.LOGIN_PATH = PathManager.info.LOGIN_PATH.replace("{nickName}", PlayerManager.Instance.Self.NickName);
    PathManager.info.LOGIN_PATH = PathManager.info.LOGIN_PATH.replace("{uid}", String(PlayerManager.Instance.Self.ID));
    return PathManager.info.LOGIN_PATH;
  }

  static solveConfigSite(): string {
    return PathManager.info.SITEII;
  }

  static solveFillPage(): string {
    PathManager.info.FILL_PATH = PathManager.info.FILL_PATH.replace("{nickName}", PlayerManager.Instance.Self.NickName);
    PathManager.info.FILL_PATH = PathManager.info.FILL_PATH.replace("{uid}", String(PlayerManager.Instance.Self.ID));
    return PathManager.info.FILL_PATH;
  }

  static solveLoginPHP(param1: string): string {
    return PathManager.info.PHP_PATH.replace("{id}", param1);
  }

  static checkOpenPHP(): boolean {
    return PathManager.info.PHP_IMAGE_LINK;
  }

  static solveTrainerPage(): string {
    return PathManager.info.TRAINER_PATH;
  }

  static solveWeeklyPath(param1: string): string {
    return PathManager.info.WEEKLY_SITE + "weekly/" + param1;
  }

  static solveMapPath(param1: number, param2: string, param3: string): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/map/" + param1.toString() + "/" + param2 + "." + param3;
  }

  static solveMapSmallView(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/map/" + param1.toString() + "/small.png";
  }

  static solveRequestPath(param1: string): string {
    return PathManager.info.REQUEST_PATH + param1;
  }

  static solvePropPath(param1: string): string {
    return PathManager.info.SITE + "image/tool/" + param1 + ".png";
  }

  static solveMapIconPath(param1: number, param2: number, param3: string = "show1.jpg"): string {
    param1 |= 0; param2 |= 0;
    var _loc4_: string = "";
    if (param2 == 0) {
      _loc4_ = PathManager.info.SITE + "image/map/" + param1.toString() + "/icon.png";
    }
    else if (param2 == 1) {
      _loc4_ = PathManager.info.SITE + "image/map/" + param1.toString() + "/samll_map.png";
    }
    else if (param2 == 2) {
      _loc4_ = PathManager.info.SITE + "image/map/" + param1.toString() + "/" + param3;
    }
    else if (param2 == 3) {
      _loc4_ = PathManager.info.SITE + "image/map/" + param1.toString() + "/samll_map_s.jpg";
    }
    return _loc4_;
  }

  static solveEffortIconPath(param1: string): string {
    var _loc2_: string = "";
    return PathManager.info.SITE + "image/effort/" + param1 + "/icon.png";
  }

  static solveFieldPlantPath(param1: string, param2: number): string {
    param2 |= 0;
    return PathManager.info.SITE + "image/farm/Crops/" + param1 + "/crop" + param2 + ".png";
  }

  static solveSeedPath(param1: string): string {
    return PathManager.info.SITE + "image/farm/Crops/" + param1 + "/seed.png";
  }

  static solveCountPath(): string {
    return PathManager.info.COUNT_PATH;
  }

  static solveParterId(): string {
    return PathManager.info.PARTER_ID;
  }

  static solveStylePath(param1: boolean, param2: string, param3: string): string {
    return PathManager.info.SITE + PathManager.info.STYLE_PATH + (!!param1 ? "m" : "f") + "/" + param2 + "/" + param3 + ".png";
  }

  static solveArmPath(param1: string, param2: string): string {
    return PathManager.info.SITE + PathManager.info.STYLE_PATH + String(param1) + "/" + param2 + ".png";
  }

  static solveGoodsPath(param1: number, param2: string, param3: boolean = true, param4: string = "show", param5: string = "A", param6: string = "1", param7: number = 1, param8: boolean = false, param9: number = 0, param10: string = ""): string {
    param1 = +param1; param7 |= 0; param9 |= 0;
    var _loc11_: string = "";
    var _loc12_: string = "";
    var _loc13_: string = "";
    var _loc14_: string = "";
    var _loc15_: string = "";
    var _loc16_: string = "";
    var _loc17_: string = "";
    var _loc18_: string = param4 + ".png";
    if (param1 == EquipType.ARM || param1 == EquipType.TEMPWEAPON) {
      _loc17_ = "/" + 1;
      _loc11_ = "arm/";
      if (param4.indexOf("icon") == -1) {
        _loc14_ = !!param8 ? "/1" : "/0";
      }
      return PathManager.info.SITE + "image/arm/" + param2 + _loc17_ + _loc14_ + "/" + _loc18_;
    }
    if (param1 == EquipType.UNFRIGHTPROP) {
      return PathManager.info.SITE + "image/unfrightprop/" + param2 + "/" + _loc18_;
    }
    if (param1 == EquipType.TASK) {
      return PathManager.info.SITE + "image/task/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.CHATBALL) {
      return PathManager.info.SITE + "image/specialprop/chatBall/" + param2 + "/icon.png";
    }
    if (param1 < 10 || param1 == EquipType.SUITS || param1 == EquipType.NECKLACE || param1 == EquipType.TEMPARMLET || param1 == EquipType.TEMPRING) {
      if (param1 == EquipType.HAIR) {
        if (param4.indexOf("icon") == -1) {
          _loc15_ = "/" + param5;
        }
      }
      _loc11_ = "equip/";
      _loc13_ = EquipType.TYPES[param1] + "/";
      _loc12_ = !!param3 ? "m/" : "f/";
      if (param1 != EquipType.ARMLET && param1 != EquipType.RING && param1 != EquipType.NECKLACE && param1 != EquipType.TEMPARMLET && param1 != EquipType.TEMPRING) {
        if (param4 == "icon") {
          param4 = "icon_" + param6;
          param6 = "";
        }
        else {
          _loc16_ = "/" + param6;
        }
      }
      else {
        _loc12_ = "";
      }
      _loc18_ = param4 + param10 + ".png";
      return PathManager.info.SITE + "image/" + _loc11_ + _loc12_ + _loc13_ + param2 + _loc16_ + _loc15_ + _loc17_ + _loc14_ + "/" + _loc18_;
    }
    if (param1 == EquipType.WING) {
      return PathManager.info.SITE + "image/equip/wing/" + param2 + "/" + _loc18_;
    }
    if (param1 == EquipType.OFFHAND || param1 == EquipType.TEMP_OFFHAND) {
      return PathManager.info.SITE + "image/equip/offhand/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.GIFTGOODS) {
      return PathManager.info.SITE + "image/gift/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.CARDEQUIP) {
      return PathManager.info.SITE + "image/card/" + param2 + "/icon.jpg";
    }
    if (param1 == EquipType.CARDBOX) {
      return PathManager.info.SITE + "image/cardbox/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.HEALSTONE) {
      return PathManager.info.SITE + "image/equip/recover/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.TEXP || param1 == EquipType.TEXP_TASK || param1 == EquipType.ACTIVE_TASK || param1 == EquipType.BADGE) {
      return PathManager.info.SITE + "image/unfrightprop/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.SEED || param1 == EquipType.VEGETABLE) {
      return PathManager.info.SITE + "image/farm/Crops/" + param2 + "/seed.png";
    }
    if (param1 == EquipType.MANURE) {
      return PathManager.info.SITE + "image/farm/Fertilizer/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.FOOD || param1 == EquipType.PET_EGG) {
      return PathManager.info.SITE + "image/unfrightprop/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.PET_EQUIP_CLOTH) {
      return PathManager.info.SITE + "image/petequip/cloth/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.PET_EQUIP_ARM) {
      return PathManager.info.SITE + "image/petequip/arm/" + param2 + "/icon.png";
    }
    if (param1 == EquipType.PET_EQUIP_HEAD) {
      return PathManager.info.SITE + "image/petequip/hat/" + param2 + "/icon.png";
    }
    return PathManager.info.SITE + "image/prop/" + param2 + "/" + _loc18_;
  }

  static get eatPetsEnable(): boolean {
    return PathManager.info.PETS_EAT;
  }

  static soloveWingPath(param1: string): string {
    return PathManager.info.SITE + "image/equip/wing/" + param1 + "/wings.swf";
  }

  static soloveSinpleLightPath(param1: string): string {
    return PathManager.info.SITE + "image/equip/sinplelight/" + param1 + ".swf";
  }

  static soloveCircleLightPath(param1: string): string {
    return PathManager.info.SITE + "image/equip/circlelight/" + param1 + ".swf";
  }

  static solveConsortiaIconPath(param1: string): string {
    return PathManager.info.SITE + "image/consortiaicon/" + param1 + ".png";
  }

  static solveConsortiaMapPath(param1: string): string {
    return PathManager.info.SITE + "image/consortiamap/" + param1 + ".png";
  }

  static solveSceneCharacterLoaderPath(param1: number, param2: string, param3: boolean = true, param4: boolean = true, param5: string = "1", param6: number = 1, param7: string = ""): string {
    param1 = +param1; param6 |= 0;
    var _loc8_: string = null;
    switch (param1) {
      case EquipType.HAIR:
        _loc8_ = "hair";
        return PathManager.info.SITE + "image/virtual/" + (!!param4 ? "M" : "F") + "/" + _loc8_ + "/" + param2 + "/" + param5 + ".png";
      case EquipType.EFF:
        _loc8_ = "eff";
        return PathManager.info.SITE + "image/virtual/" + (!!param4 ? "M" : "F") + "/" + _loc8_ + "/" + param2 + "/" + param5 + ".png";
      case EquipType.FACE:
        _loc8_ = "face";
        return PathManager.info.SITE + "image/virtual/" + (!!param4 ? "M" : "F") + "/" + _loc8_ + "/" + param2 + "/" + param5 + ".png";
      case EquipType.CLOTH:
        _loc8_ = param6 == 1 ? "clothF" : (param6 == 2 ? "cloth" : "clothF");
        param2 = param7;
        if (param7 == "") {
          param2 = "default";
        }
        return PathManager.info.SITE + "image/virtual/" + (!!param3 ? "M" : "F") + "/" + _loc8_ + "/" + param2 + "/" + param5 + ".png";
      default:
        return PathManager.info.SITE + "image/virtual/" + (!!param4 ? "M" : "F") + "/" + _loc8_ + "/" + param2 + "/" + param5 + ".png";
    }
  }

  static solveLitteGameCharacterPath(param1: number, param2: boolean, param3: number, param4: number, param5: string = ""): string {
    param1 = +param1; param3 |= 0; param4 |= 0;
    var _loc7_: string = null;
    var _loc8_: string = null;
    var _loc6_: string = PathManager.info.SITE + "image/world/player/" + param3 + "/";
    switch (param1) {
      case EquipType.EFFECT:
        _loc7_ = "effect";
        _loc8_ = "default";
        break;
      case EquipType.FACE:
        _loc7_ = "face";
        _loc8_ = param5;
        return _loc6_ + (!!param2 ? "M" : "F") + "/" + _loc7_ + "/" + _loc8_ + "/" + param4 + ".png";
      case EquipType.CLOTH:
        _loc7_ = "body";
        _loc8_ = "default";
        return _loc6_ + (!!param2 ? "M" : "F") + "/" + _loc7_ + "/" + _loc8_ + "/" + param4 + ".png";
    }
    return _loc6_ + (!!param2 ? "M" : "F") + "/" + _loc7_ + "/" + _loc8_ + "/" + param4 + ".png";
  }

  static solveBlastPath(param1: string): string {
    return PathManager.info.SITE + "swf/blast.swf";
  }

  static solveStyleFullPath(param1: boolean, param2: string, param3: string, param4: string): string {
    return PathManager.info.SITE + PathManager.info.STYLE_PATH + (!!param1 ? "M" : "F") + "/" + param2 + "/" + param3 + param4 + "/all.png";
  }

  static solveStyleHeadPath(param1: boolean, param2: string, param3: string): string {
    return PathManager.info.SITE + PathManager.info.STYLE_PATH + (!!param1 ? "M" : "F") + "/" + param2 + "/" + param3 + "/head.png";
  }

  static solveStylePreviewPath(param1: boolean, param2: string, param3: string): string {
    return PathManager.info.SITE + PathManager.info.STYLE_PATH + (!!param1 ? "M" : "F") + "/" + param2 + "/" + param3 + "/pre.png";
  }

  static solvePath(param1: string): string {
    return PathManager.info.SITE + param1;
  }

  static solveWeaponSkillSwf(param1: number): string {
    param1 |= 0;
    return PathManager.solveSkillSwf(param1);
  }

  static solveSkillSwf(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/skill/" + param1 + ".swf";
  }

  static solveBlastOut(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/bomb/blastOut/blastOut" + param1 + ".swf";
  }

  static solveBullet(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/bomb/bullet/bullet" + param1 + ".swf";
  }

  static solveParticle(): string {
    return PathManager.info.SITE + "image/bomb/partical.xml";
  }

  static solveShape(): string {
    return PathManager.info.SITE + "image/bome/shape.swf";
  }

  static solveCraterBrink(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/bomb/crater/" + param1 + "/craterBrink.png";
  }

  static solveCrater(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/bomb/crater/" + param1 + "/crater.png";
  }

  static solveBombSwf(param1: number): string {
    param1 |= 0;
    return PathManager.info.FLASHSITE + "bombs/" + param1 + ".swf";
  }

  static solveSoundSwf(): string {
    return PathManager.info.FLASHSITE + "audio.swf";
  }

  static solveParticalXml(): string {
    return PathManager.info.FLASHSITE + "partical.xml";
  }

  static solveShapeSwf(): string {
    return PathManager.info.FLASHSITE + "shape.swf";
  }

  static get solveCatharineSwf(): string {
    return PathManager.info.FLASHSITE + "Catharine.swf";
  }

  static solveChurchSceneSourcePath(param1: string): string {
    return PathManager.info.SITE + "image/church/scene/" + param1 + ".swf";
  }

  static solveGameLivingPath(param1: string): string {
    var _loc2_: string = param1.split(".").join("/");
    return PathManager.info.SITE + "image/" + _loc2_ + ".swf";
  }

  static solveWeeklyImagePath(param1: string): string {
    return PathManager.info.WEEKLY_SITE + "weekly/" + param1;
  }

  static solveNewHandBuild(param1: string): string {
    return PathManager.getUIPath() + "/img/trainer/" + param1.slice(0, param1.length - 3) + ".jpg";
  }

  static CommnuntyMicroBlog(): boolean {
    return PathManager.info.COMMUNITY_MICROBLOG;
  }

  static CommnuntySinaSecondMicroBlog(): boolean {
    return PathManager.info.COMMUNITY_SINA_SECOND_MICROBLOG;
  }

  static CommunityInvite(): string {
    return PathManager.info.COMMUNITY_INVITE_PATH;
  }

  static CommunityFriendList(): string {
    return PathManager.info.COMMUNITY_FRIEND_LIST_PATH;
  }

  static CommunityExist(): boolean {
    return PathManager.info.COMMUNITY_EXIST;
  }

  static CommunityFriendInvitedSwitch(): boolean {
    return PathManager.info.COMMUNITY_FRIEND_INVITED_SWITCH;
  }

  static CommunityFriendInvitedOnlineSwitch(): boolean {
    return PathManager.info.COMMUNITY_FRIEND_INVITED_ONLINE_SWITCH;
  }

  static isVisibleExistBtn(): boolean {
    return PathManager.info.IS_VISIBLE_EXISTBTN;
  }

  static getSnsPath(): string {
    return PathManager.info.SNS_PATH;
  }

  static getMicrocobolPath(): string {
    return PathManager.info.MICROCOBOL_PATH;
  }

  static CommunityIcon(): string {
    return "CMFriendIcon/icon.png";
  }

  static CommunitySinaWeibo(param1: string): string {
    return PathManager.info.SITE + param1;
  }

  static solveAllowPopupFavorite(): boolean {
    return PathManager.info.ALLOW_POPUP_FAVORITE;
  }

  static solveFillJSCommandEnable(): boolean {
    return PathManager.info.FILL_JS_COMMAND_ENABLE;
  }

  static solveFillJSCommandValue(): string {
    return PathManager.info.FILL_JS_COMMAND_VALUE;
  }

  static solveServerListIndex(): number {
    return PathManager.info.SERVERLISTINDEX;
  }

  static solveSPAEnable(): boolean {
    return PathManager.info.SPA_ENABLE;
  }

  static solveCivilEnable(): boolean {
    return PathManager.info.CIVIL_ENABLE;
  }

  static solveChurchEnable(): boolean {
    return PathManager.info.CHURCH_ENABLE;
  }

  static solveWeeklyEnable(): boolean {
    return PathManager.info.WEEKLY_ENABLE;
  }

  static solveAchieveEnable(): boolean {
    return PathManager.info.ACHIEVE_ENABLE;
  }

  static solveForthEnable(): boolean {
    return PathManager.info.FORTH_ENABLE;
  }

  static solveStrengthMax(): number {
    return PathManager.info.STHRENTH_MAX;
  }

  static solveUserGuildEnable(): boolean {
    return PathManager.info.USER_GUILD_ENABLE;
  }

  static solveFrameTimeOverTag(): number {
    return PathManager.info.FRAME_TIME_OVER_TAG;
  }

  static solveFrameOverCount(): number {
    return PathManager.info.FRAME_OVER_COUNT_TAG;
  }

  static solveExternalInterfacePath(): string {
    return PathManager.info.EXTERNAL_INTERFACE_PATH;
  }

  static ExternalInterface360Path(): string {
    return PathManager.info.EXTERNAL_INTERFACE_PATH_360;
  }

  static ExternalInterface360Enabel(): boolean {
    return PathManager.info.EXTERNAL_INTERFACE_ENABLE_360;
  }

  static solveExternalInterfaceEnabel(): boolean {
    return PathManager.info.EXTERNAL_INTERFACE_ENABLE;
  }

  static solveFeedbackEnable(): boolean {
    return PathManager.info.FEEDBACK_ENABLE;
  }

  static solveFeedbackTelNumber(): string {
    return PathManager.info.FEEDBACK_TEL_NUMBER;
  }

  static solveChatFaceDisabledList(): any[] {
    return PathManager.info.CHAT_FACE_DISABLED_LIST;
  }

  static solveASTPath(param1: string): string {
    return PathManager.info.SITE + "image/world/monster/" + param1 + ".png";
  }

  static solveLittleGameConfigPath(id: number): string {
    id |= 0;
    return PathManager.info.SITE + "image/tilemap/" + id + "/map.bin";
  }

  static solveLittleGameResPath(id: number): string {
    id |= 0;
    return PathManager.info.SITE + "image/world/map/" + id + "/scene.swf";
  }

  static solveLittleGameObjectPath(object: string): string {
    return PathManager.info.SITE + "image/world/" + object;
  }

  static solveLittleGameMapPreview(id: number): string {
    id |= 0;
    return PathManager.info.SITE + "image/world/map/" + id + "/preview.jpg";
  }

  static solveBadgePath(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/badge/" + param1 + "/icon.png";
  }

  static solveLeagueRankPath(param1: number): string {
    param1 |= 0;
    return PathManager.info.SITE + "image/leagueRank/" + param1 + "/icon.png";
  }

  static getUIPath(): string {
    return PathManager.info.FLASHSITE + "ui/" + PathInfo.LANGUAGE;
  }

  static getBackUpUIPath(): string {
    return PathManager.info.BACKUP_FLASHSITE;
  }

  static getUIConfigPath(param1: string): string {
    return PathManager.getUIPath() + "/xml/" + param1 + ".xml";
  }

  static getLanguagePath(): string {
    return PathManager.getUIPath() + "/" + "language.txt";
  }

  static getMovingNotificationPath(): string {
    return PathManager.getUIPath() + "/" + "movingNotification.txt";
  }

  static getMornUIPath(param1: string): string {
    return PathManager.getUIPath() + "/morn/ui/" + param1 + ".ui";
  }

  static getLevelRewardPath(): string {
    return PathManager.getUIPath() + "/" + "levelReward.xml";
  }

  static getExpressionPath(): string {
    return PathManager.getUIPath() + "/swf/" + "expression.swf";
  }

  static getSwfPath(param1: string): string {
    return PathManager.getUIPath() + "/swf/" + param1 + ".swf";
  }

  static getZhanPath(): string {
    return PathManager.getUIPath() + "/" + "zhanCode.txt";
  }

  static getCardXMLPath(param1: string): string {
    return param1;
  }

  static getFightAchieveEnable(): boolean {
    return true;
  }

  static getFightLibEanble(): boolean {
    return PathManager.info.FIGHTLIB_ENABLE;
  }

  static getMonsterPath(): string {
    return "monster.swf";
  }

  static get FLASHSITE(): string {
    return PathManager.info != null ? PathManager.info.FLASHSITE : null;
  }

  static get TRAINER_STANDALONE(): boolean {
    return PathManager.info != null && PathManager.info.TRAINER_STANDALONE;
  }

  static get isStatistics(): boolean {
    return PathManager.info.STATISTICS;
  }

  static get DISABLE_TASK_ID(): any[] {
    var _loc1_: any[] = new Array();
    if (PathManager.info == null) {
      return _loc1_;
    }
    return PathManager.info.DISABLE_TASK_ID.split(",");
  }

  static get LittleGameMinLv(): number {
    return PathManager.info.LITTLEGAMEMINLV;
  }

  static getLuckyNumberEnable(): boolean {
    return PathManager.info.LUCKY_NUMBER_ENABLE;
  }

  static solvePetAssetUrl(param1: string): string {
    return PathManager.info.SITE + "image/game/pet/" + param1 + ".swf";
  }

  static solveLotteryEnable(): boolean {
    return PathManager.info.LOTTERY_ENABLE;
  }

  static CROSSBUGGlLEBTNEnable(): boolean {
    return PathManager.info.CROSSBUGGlLEBTN_ENABLE;
  }

  static shortCutEnable(): boolean {
    return PathManager.info.SHORTCUT_ENABLE;
  }

  static userName(): string {
    return PathManager.info.USER_NAME;
  }

  static get facebookEnable(): boolean {
    return PathManager.info.FACEBOOK_ENABLE;
  }

  static get facebookFeedJS(): string {
    return PathManager.info.FACEBOOK_FEEDPAGE_LINK;
  }

  static solvePetGameAssetUrl(param1: string): string {
    return PathManager.info.SITE + "image/gameasset/" + param1 + ".swf";
  }

  static petsFormPath(param1: string, param2: number): string {
    param2 |= 0;
    return PathManager.info.SITE + "image/pet/" + param1 + "/icon" + param2 + ".png";
  }

  static petsAnimationPath(param1: string): string {
    return PathManager.info.SITE + "image/game/living/" + param1 + ".swf";
  }

  static solvePetIconUrl(param1: string): string {
    return PathManager.info.SITE + "image/pet/" + param1 + ".png";
  }

  static solveSkillPicUrl(param1: string): string {
    return PathManager.info.SITE + "image/petskill/" + param1 + "/icon.png";
  }

  static solvePetFarmAssetUrl(param1: string): string {
    return PathManager.info.SITE + "image/" + param1 + ".swf";
  }

  static solvePetSkillEffect(param1: string): string {
    return PathManager.info.SITE + "image/skilleffect/" + param1 + ".swf";
  }

  static solvePetBuff(param1: string): string {
    return PathManager.info.SITE + "image/buff/" + param1 + "/icon.png";
  }

  static solveDungeonOpen(param1: number): boolean {
    param1 |= 0;
    return PathManager.info.DUNGEON_OPEN.length < 1 || PathManager.info.DUNGEON_OPEN.indexOf(param1.toString()) > -1;
  }

  static get suitEnable(): boolean {
    return PathManager.info.SUIT_ENABLE;
  }

  static get hotSpringContinue(): boolean {
    return PathManager.info.HOTSPRING_CONTINUE;
  }

  static solveWorldbossBuffPath(): string {
    return PathManager.info.SITE + "image/worldboss/buff/";
  }

  static solveWorldBossMapSourcePath(param1: string): string {
    return PathManager.getUIPath() + "/" + "Map02.swf";
  }

  static get solveGemstoneSwitch(): boolean {
    return PathManager.info.GEMSTONE_ENABLE;
  }

  static get ToTemEnable(): boolean {
    return PathManager.info.TOTEM_ENABLE;
  }

  static get NecklaceEnable(): boolean {
    return PathManager.info.NECKLACE_ENABLE;
  }

}
$class(PathManager, "ddt.manager.PathManager");
