// Gerado de `ddt/data/ConfigParaser.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, XML, XMLList, int } from "@ddt/flash/as3";
import { PathInfo } from "./PathInfo";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { StatisticManager } from "../manager/StatisticManager";
import { PlayerManager } from "../manager/PlayerManager";
import { Security } from "@ddt/flash/system/Security";
import { GameManager } from "../../game/GameManager";
import { PathManager } from "../manager/PathManager";
import type { LoaderInfo } from "@ddt/flash/display/LoaderInfo";

export class ConfigParaser {
  constructor() {
    $init(this);
  }

  static paras(param1: XML, param2: LoaderInfo, param3: string): void {
    var _loc8_: XML = null;
    var _loc4_: PathInfo = new PathInfo();
    _loc4_.SITEII = String(param2.parameters["site"]);
    if (_loc4_.SITEII == "undefined") {
      _loc4_.SITEII = "";
    }
    _loc4_.SITE = String(param1.child("SITE").attribute("value"));
    _loc4_.WEEKLY_SITE = String(param1.child("WEEKLYSITE").attribute("value"));
    _loc4_.BACKUP_FLASHSITE = String(param1.child("BACKUP_FLASHSITE").attribute("value"));
    _loc4_.FLASHSITE = String(param1.child("FLASHSITE").attribute("value"));
    _loc4_.COMMUNITY_FRIEND_PATH = String(param1.child("COMMUNITY_FRIEND_PATH").attribute("value"));
    _loc4_.CROSSBUGGlLEBTN_ENABLE = StringUtils.converBoolean(String(param1.child("CROSSBUGGlLEBTN").attribute("enable")));
    if (param1.child("COMMUNITY_MICROBLOG").hasOwnProperty("@value")) {
      _loc4_.COMMUNITY_MICROBLOG = StringUtils.converBoolean(String(param1.child("COMMUNITY_MICROBLOG").attribute("value")));
    }
    if (param1.child("COMMUNITY_SINA_SECOND_MICROBLOG").hasOwnProperty("@value")) {
      _loc4_.COMMUNITY_SINA_SECOND_MICROBLOG = StringUtils.converBoolean(String(param1.child("COMMUNITY_SINA_SECOND_MICROBLOG").attribute("value")));
    }
    if (param1.child("COMMUNITY_FRIEND_PATH").hasOwnProperty("@isUser")) {
      PathInfo.isUserAddFriend = StringUtils.converBoolean(String(param1.child("COMMUNITY_FRIEND_PATH").attribute("isUser")));
    }
    if (param1.child("LOTTERY").hasOwnProperty("@enable")) {
      _loc4_.LOTTERY_ENABLE = param1.child("LOTTERY").attribute("enable").toString() != "false";
    }
    if (param1.child("SHORTCUT")) {
      if (param1.child("SHORTCUT").hasOwnProperty("@enable")) {
        _loc4_.SHORTCUT_ENABLE = String(param1.child("SHORTCUT").attribute("enable")) == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
      }
    }
    _loc4_.LUCKY_NUMBER_ENABLE = StringUtils.converBoolean(String(param1.child("LUCKY_NUMBER").attribute("enable")));
    _loc4_.STYLE_PATH = String(param1.child("STYLE_PATH").attribute("value"));
    _loc4_.FIRSTPAGE = String(param1.child("FIRSTPAGE").attribute("value"));
    _loc4_.REGISTER = String(param1.child("REGISTER").attribute("value"));
    _loc4_.REQUEST_PATH = String(param1.child("REQUEST_PATH").attribute("value"));
    _loc4_.FILL_PATH = String(param1.child("FILL_PATH").attribute("value")).replace("{user}", param3);
    _loc4_.FILL_PATH = _loc4_.FILL_PATH.replace("{site}", _loc4_.SITEII);
    _loc4_.LOGIN_PATH = String(param1.child("LOGIN_PATH").attribute("value")).replace("{user}", param3);
    _loc4_.LOGIN_PATH = _loc4_.LOGIN_PATH.replace("{site}", _loc4_.SITEII);
    _loc4_.OFFICIAL_SITE = String(param1.child("OFFICIAL_SITE").attribute("value"));
    _loc4_.GAME_FORUM = String(param1.child("GAME_FORUM").attribute("value"));
    _loc4_.DISABLE_TASK_ID = String(param1.child("DISABLE_TASK_ID").attribute("value"));
    _loc4_.LITTLEGAMEMINLV = int(param1.child("LITTLEGAMEMINLV").attribute("value"));
    if (param1.child("LOGIN_PATH").hasOwnProperty("@siteName")) {
      StatisticManager.siteName = String(param1.child("LOGIN_PATH").attribute("siteName"));
    }
    _loc4_.TRAINER_STANDALONE = String(param1.child("TRAINER_STANDALONE").attribute("value")) == "false" ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    _loc4_.TRAINER_PATH = String(param1.child("TRAINER_PATH").attribute("value"));
    _loc4_.COUNT_PATH = String(param1.child("COUNT_PATH").attribute("value"));
    _loc4_.PARTER_ID = String(param1.child("PARTER_ID").attribute("value"));
    _loc4_.CLIENT_DOWNLOAD = String(param1.child("CLIENT_DOWNLOAD").attribute("value"));
    if (param1.child("STATISTIC").hasOwnProperty("@value")) {}
    var _loc5_: number = int(param1.child("SUCIDE_TIME").attribute("value"));
    if (_loc5_ > 0) {
      PathInfo.SUCIDE_TIME = _loc5_ * 1000;
    }
    var _loc6_: number = int(param1.child("BOX_STYLE").attribute("value"));
    if (_loc6_ != 0) {}
    _loc4_.PHP_PATH = String(param1.child("PHP").attribute("site"));
    if (param1.child("PHP").hasOwnProperty("@link")) {
      _loc4_.PHP_IMAGE_LINK = StringUtils.converBoolean(String(param1.child("PHP").attribute("link")));
    }
    _loc4_.WEB_PLAYER_INFO_PATH = String(param1.child("PHP").attribute("infoPath"));
    if (param1.child("PHP").hasOwnProperty("@isShow")) {
      PlayerManager.isShowPHP = StringUtils.converBoolean(String(param1.child("PHP").attribute("isShow")));
    }
    if (param1.child("PHP").hasOwnProperty("@link")) {
      _loc4_.PHP_IMAGE_LINK = StringUtils.converBoolean(String(param1.child("PHP").attribute("link")));
    }
    PathInfo.MUSIC_LIST = String(param1.child("MUSIC_LIST").attribute("value")).split(",");
    PathInfo.LANGUAGE = String(param1.child("LANGUAGE").attribute("value"));
    var _loc7_: XMLList = param1.child("POLICY_FILES").child("file");
    for (_loc8_ of $each(_loc7_)) {
      Security.loadPolicyFile(String(_loc8_.attribute("value")));
    }
    if (param1.child("GAME_BOXPIC").hasOwnProperty("@value")) {
      PathInfo.GAME_BOXPIC = int(param1.child("GAME_BOXPIC").attribute("value"));
    }
    if (param1.child("ISTOPDERIICT").hasOwnProperty("@value")) {
      PathInfo.ISTOPDERIICT = StringUtils.converBoolean(String(param1.child("ISTOPDERIICT").attribute("value")));
    }
    _loc4_.COMMUNITY_INVITE_PATH = String(param1.child("COMMUNITY_INVITE_PATH").attribute("value"));
    _loc4_.COMMUNITY_FRIEND_LIST_PATH = String(param1.child("COMMUNITY_FRIEND_LIST_PATH").attribute("value"));
    _loc4_.SNS_PATH = String(param1.child("COMMUNITY_FRIEND_LIST_PATH").attribute("snsPath"));
    _loc4_.MICROCOBOL_PATH = String(param1.child("COMMUNITY_FRIEND_LIST_PATH").attribute("microcobolPath"));
    if (param1.child("COMMUNITY_FRIEND_LIST_PATH").hasOwnProperty("@isexist")) {
      _loc4_.COMMUNITY_EXIST = StringUtils.converBoolean(String(param1.child("COMMUNITY_FRIEND_LIST_PATH").attribute("isexist")));
    }
    if (param1.child("COMMUNITY_FRIEND_INVITED_SWITCH").hasOwnProperty("@value")) {
      _loc4_.COMMUNITY_FRIEND_INVITED_SWITCH = StringUtils.converBoolean(String(param1.child("COMMUNITY_FRIEND_INVITED_SWITCH").attribute("value")));
    }
    if (param1.child("COMMUNITY_FRIEND_INVITED_SWITCH").hasOwnProperty("@invitedOnline")) {
      _loc4_.COMMUNITY_FRIEND_INVITED_ONLINE_SWITCH = StringUtils.converBoolean(String(param1.child("COMMUNITY_FRIEND_INVITED_SWITCH").attribute("invitedOnline")));
    }
    if (param1.child("COMMUNITY_FRIEND_LIST_PATH").hasOwnProperty("@isexistBtnVisble")) {
      _loc4_.IS_VISIBLE_EXISTBTN = StringUtils.converBoolean(String(param1.child("COMMUNITY_FRIEND_LIST_PATH").attribute("isexistBtnVisble")));
    }
    _loc4_.ALLOW_POPUP_FAVORITE = String(param1.child("ALLOW_POPUP_FAVORITE").attribute("value")) == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    if (param1.child("FILL_JS_COMMAND").hasOwnProperty("@enable")) {
      _loc4_.FILL_JS_COMMAND_ENABLE = StringUtils.converBoolean(String(param1.child("FILL_JS_COMMAND").attribute("enable")));
    }
    if (param1.child("FILL_JS_COMMAND").hasOwnProperty("@value")) {
      _loc4_.FILL_JS_COMMAND_VALUE = String(param1.child("FILL_JS_COMMAND").attribute("value"));
    }
    if (param1.child("MINLEVELDUPLICATE").hasOwnProperty("@value")) {
      GameManager.MinLevelDuplicate = int(param1.child("MINLEVELDUPLICATE").attribute("value"));
    }
    _loc4_.FIGHTLIB_ENABLE = StringUtils.converBoolean(String(param1.child("FIGHTLIB").attribute("value")));
    if (param1.child("FEEDBACK")) {
      if (param1.child("FEEDBACK").hasOwnProperty("@enable")) {
        _loc4_.FEEDBACK_ENABLE = String(param1.child("FEEDBACK").attribute("enable")) == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
        _loc4_.FEEDBACK_TEL_NUMBER = String(param1.child("FEEDBACK").attribute("telNumber"));
      }
    }
    if (param1.child("MODULE") != null && param1.child("MODULE").child("SPA") != null && param1.child("MODULE").child("SPA").hasOwnProperty("@enable")) {
      _loc4_.SPA_ENABLE = param1.child("MODULE").child("SPA").attribute("enable").toString() != "false";
    }
    if (param1.child("MODULE") != null && param1.child("MODULE").child("CIVIL") != null && param1.child("MODULE").child("CIVIL").hasOwnProperty("@enable")) {
      _loc4_.CIVIL_ENABLE = param1.child("MODULE").child("CIVIL").attribute("enable").toString() != "false";
    }
    if (param1.child("MODULE") != null && param1.child("MODULE").child("CHURCH") != null && param1.child("MODULE").child("CHURCH").hasOwnProperty("@enable")) {
      _loc4_.CHURCH_ENABLE = param1.child("MODULE").child("CHURCH").attribute("enable").toString() != "false";
    }
    if (param1.child("MODULE") != null && param1.child("MODULE").child("WEEKLY") != null && param1.child("MODULE").child("WEEKLY").hasOwnProperty("@enable")) {
      _loc4_.WEEKLY_ENABLE = param1.child("MODULE").child("WEEKLY").attribute("enable").toString() != "false";
    }
    if (param1.child("FORTH_ENABLE").hasOwnProperty("@value")) {
      _loc4_.FORTH_ENABLE = param1.child("FORTH_ENABLE").attribute("value").toString() != "false";
    }
    if (param1.child("STHRENTH_MAX").hasOwnProperty("@value")) {
      _loc4_.STHRENTH_MAX = int(param1.child("STHRENTH_MAX").attribute("value"));
    }
    if (param1.child("USER_GUILD_ENABLE").hasOwnProperty("@value")) {
      _loc4_.USER_GUILD_ENABLE = StringUtils.converBoolean(String(param1.child("USER_GUILD_ENABLE").attribute("value")));
    }
    if (param1.child("ACHIEVE_ENABLE").hasOwnProperty("@value")) {
      _loc4_.ACHIEVE_ENABLE = param1.child("ACHIEVE_ENABLE").attribute("value").toString() != "false";
    }
    if (param1.child("CHAT_FACE") != null && param1.child("CHAT_FACE").child("DISABLED_LIST") != null && param1.child("CHAT_FACE").child("DISABLED_LIST").hasOwnProperty("@list")) {
      _loc4_.CHAT_FACE_DISABLED_LIST = String(param1.child("CHAT_FACE").child("DISABLED_LIST").attribute("list")).split(",");
    }
    if (param1.child("STATISTICS").hasOwnProperty("@enable")) {
      _loc4_.STATISTICS = param1.child("STATISTICS").attribute("enable").toString() != "false";
    }
    if (param1.child("USER_GUIDE").hasOwnProperty("@value") || true) {}
    if (param1.child("GAME_FRAME_CONFIG") != null && param1.child("GAME_FRAME_CONFIG").child("FRAME_TIME_OVER_TAG") != null && param1.child("GAME_FRAME_CONFIG").child("FRAME_TIME_OVER_TAG").hasOwnProperty("@value")) {
      _loc4_.FRAME_TIME_OVER_TAG = int(param1.child("GAME_FRAME_CONFIG").child("FRAME_TIME_OVER_TAG").attribute("value"));
    }
    if (param1.child("GAME_FRAME_CONFIG") != null && param1.child("GAME_FRAME_CONFIG").child("FRAME_OVER_COUNT_TAG") != null && param1.child("GAME_FRAME_CONFIG").child("FRAME_OVER_COUNT_TAG").hasOwnProperty("@value")) {
      _loc4_.FRAME_OVER_COUNT_TAG = int(param1.child("GAME_FRAME_CONFIG").child("FRAME_OVER_COUNT_TAG").attribute("value"));
    }
    if (param1.child("EXTERNAL_INTERFACE_360") != null && param1.child("EXTERNAL_INTERFACE_360").hasOwnProperty("@value")) {
      _loc4_.EXTERNAL_INTERFACE_PATH_360 = String(param1.child("EXTERNAL_INTERFACE_360").attribute("value"));
    }
    if (param1.child("EXTERNAL_INTERFACE_360") != null && param1.child("EXTERNAL_INTERFACE_360").hasOwnProperty("@enable")) {
      _loc4_.EXTERNAL_INTERFACE_ENABLE_360 = param1.child("EXTERNAL_INTERFACE_360").attribute("enable").toString() != "false";
    }
    if (param1.child("FACEBOOK").hasOwnProperty("@enable")) {
      _loc4_.FACEBOOK_ENABLE = param1.child("FACEBOOK").attribute("enable").toString() == "true";
      _loc4_.FACEBOOK_FEEDPAGE_LINK = String(param1.child("FACEBOOK").attribute("feedPageLink"));
    }
    if (param1.child("PETS_EAT") != null && param1.child("PETS_EAT").hasOwnProperty("@enable")) {
      _loc4_.PETS_EAT = param1.child("PETS_EAT").attribute("enable").toString() == "true";
    }
    if (param1.child("DUNGEON_OPEN") && param1.child("DUNGEON_OPEN").hasOwnProperty("@value")) {
      _loc4_.DUNGEON_OPEN = String(param1.child("DUNGEON_OPEN").attribute("value")).split(",");
    }
    if (param1.child("SUIT").hasOwnProperty("@enable")) {
      _loc4_.SUIT_ENABLE = param1.child("SUIT").attribute("enable").toString() != "false";
    }
    if (param1.child("HOTSPRING_CONTINUE").hasOwnProperty("@value")) {
      _loc4_.HOTSPRING_CONTINUE = param1.child("HOTSPRING_CONTINUE").attribute("value").toString() != "false";
    }
    if (param1.child("GEMSTONE").hasOwnProperty("@enable")) {
      _loc4_.GEMSTONE_ENABLE = param1.child("GEMSTONE").attribute("enable").toString() != "false";
    }
    if (param1.child("TOTEM").hasOwnProperty("@enable")) {
      _loc4_.TOTEM_ENABLE = param1.child("TOTEM").attribute("enable").toString() == "true";
    }
    if (param1.child("NECKLACE").hasOwnProperty("@enable")) {
      _loc4_.NECKLACE_ENABLE = param1.child("NECKLACE").attribute("enable").toString() == "true";
    }
    PathManager.setup(_loc4_);
  }

}
$class(ConfigParaser, "ddt.data.ConfigParaser");
