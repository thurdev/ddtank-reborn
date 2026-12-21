// Gerado de `ddt/manager/GameSocketOut.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { randRange } from "../../road7th/math/randRange";
import { CrytoUtils } from "../utils/CrytoUtils";
import { PackageOut } from "../../road7th/comm/PackageOut";
import { ePackageType } from "../data/socket/ePackageType";
import { Version } from "../Version";
import { DesktopManager } from "./DesktopManager";
import { GameRoomPackageType } from "../data/socket/GameRoomPackageType";
import { MailManager } from "../../email/manager/MailManager";
import { CrazyTankPackageType } from "../data/socket/CrazyTankPackageType";
import { PlayerManager } from "./PlayerManager";
import { IMPackageType } from "../data/socket/IMPackageType";
import { BagLockedController } from "../../baglocked/BagLockedController";
import { ConsortiaPackageType } from "../data/socket/ConsortiaPackageType";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { ChurchPackageType } from "../data/socket/ChurchPackageType";
import { HotSpringPackageType } from "../data/socket/HotSpringPackageType";
import { AcademyPackageType } from "../data/socket/AcademyPackageType";
import { CardModel } from "../../cardSystem/model/CardModel";
import { EliteGamePackageType } from "../data/socket/EliteGamePackageType";
import { InviteFriendPackageType } from "../../inviteFriends/data/InviteFriendPackageType";
import { LabyrinthPackageType } from "../../labyrinth/data/LabyrinthPackageType";
import { FarmPackageType } from "../data/socket/FarmPackageType";
import { NewChickenBoxPackageType } from "../../newChickenBox/model/NewChickenBoxPackageType";
import { WorldBossGamePackageType } from "../../worldboss/model/WorldBossGamePackageType";
import { LanternriddlesPackageType } from "../../lanternriddles/data/LanternriddlesPackageType";
import { ChickActivationType } from "../../chickActivation/ChickActivationType";
import { FightSpiritPackageType } from "../data/socket/FightSpiritPackageType";
import { AvatarCollectionPackageType } from "../../AvatarCollection/AvatarCollectionPackageType";
import { LightRoadPackageType } from "../../lightRoad/data/LightRoadPackageType";
import { GuildMemberWeekPackageType } from "../../guildMemberWeek/data/GuildMemberWeekPackageType";
import { FineStorePackageType } from "../../store/fineStore/data/FineStorePackageType";
import type { ByteSocket } from "../../road7th/comm/ByteSocket";
import type { AccountInfo } from "../data/AccountInfo";
import type { FriendListPlayer } from "../data/player/FriendListPlayer";
import type { SendGoodsExchangeInfo } from "../../calendar/view/goodsExchange/SendGoodsExchangeInfo";
import type { NewChickenBoxItem } from "../../newChickenBox/view/NewChickenBoxItem";
import type { Point } from "@ddt/flash/geom/Point";
import type { GemstnoeSendInfo } from "../../gemstone/info/GemstnoeSendInfo";

export class GameSocketOut {
  declare _socket: ByteSocket;

  constructor(param1: ByteSocket) {
    $init(this);
    this._socket = param1;
  }

  sendLogin(param1: AccountInfo): void {
    this._socket.resetKey();
    var _loc2_: Date = new Date();
    var _loc3_: ByteArray = new ByteArray();
    var _loc4_: number = int(randRange(100, 10000));
    _loc3_.writeShort(_loc2_.fullYearUTC);
    _loc3_.writeByte(_loc2_.monthUTC + 1);
    _loc3_.writeByte(_loc2_.dateUTC);
    _loc3_.writeByte(_loc2_.hoursUTC);
    _loc3_.writeByte(_loc2_.minutesUTC);
    _loc3_.writeByte(_loc2_.secondsUTC);
    var _loc5_: any[] = [Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255), Math.ceil(Math.random() * 255)];
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_.length) {
      _loc3_.writeByte(_loc5_[_loc6_]);
      _loc6_++;
    }
    _loc3_.writeUTFBytes(param1.Account + "," + param1.Password);
    _loc3_ = CrytoUtils.rsaEncry5(param1.Key, _loc3_);
    _loc3_.position = 0;
    var _loc7_: PackageOut = new PackageOut(ePackageType.LOGIN);
    _loc7_.writeInt(Version.Build);
    _loc7_.writeInt(DesktopManager.Instance.desktopType);
    _loc7_.writeBytes(_loc3_);
    this.sendPackage(_loc7_);
    this._socket.setKey(_loc5_);
  }

  sendWeeklyClick(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.WEEKLY_CLICK_CNT);
    this.sendPackage(_loc1_);
  }

  sendGameLogin(param1: number, param2: number, param3: number = -1, param4: string = "", param5: boolean = false): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc6_.writeInt(GameRoomPackageType.GAME_ROOM_LOGIN);
    _loc6_.writeBoolean(param5);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    if (param2 == -1) {
      _loc6_.writeInt(param3);
      _loc6_.writeUTF(param4);
    }
    this.sendPackage(_loc6_);
  }

  sendSceneLogin(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SCENE_LOGIN);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGameStyle(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_PICKUP_STYLE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendDailyAward(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.DAILY_AWARD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendSignAward(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GET_SIGNAWARD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBuyGoods(param1: any[], param2: any[], param3: any[], param4: any[], param5: any[], param6: any[] = null, param7: number = 0, param8: any[] = null, param9: any[] = null): void {
    param7 |= 0;
    var _loc13_: any[] = null;
    if (param1.length > 50) {
      if (param9 && param9.length > 50) {
        _loc13_ = param9.splice(0, 50);
      }
      else {
        _loc13_ = param9;
      }
      this.sendBuyGoods(param1.splice(0, 50), param2.splice(0, 50), param3.splice(0, 50), param4.splice(0, 50), param5.splice(0, 50), param6.splice(0, 50), param7, param8, _loc13_);
      this.sendBuyGoods(param1, param2, param3, param4, param5, param6, param7, param8, param9);
      return;
    }
    var _loc10_: PackageOut = new PackageOut(ePackageType.BUY_GOODS);
    var _loc11_: number = param1.length;
    _loc10_.writeInt(_loc11_);
    var _loc12_: number = 0;
    while (_loc12_ < _loc11_) {
      _loc10_.writeInt(param1[_loc12_]);
      _loc10_.writeInt(param2[_loc12_]);
      _loc10_.writeUTF(param3[_loc12_]);
      _loc10_.writeBoolean(param5[_loc12_]);
      if (param6 == null) {
        _loc10_.writeUTF("");
      }
      else {
        _loc10_.writeUTF(param6[_loc12_]);
      }
      _loc10_.writeInt(param4[_loc12_]);
      _loc12_++;
    }
    _loc10_.writeInt(param7);
    this.sendPackage(_loc10_);
  }

  sendBuyProp(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.PROP_BUY);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendSellProp(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PROP_SELL);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendQuickBuyGoldBox(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.BUY_QUICK_GOLDBOX);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBuyGiftBag(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.BUY_GIFTBAG);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPresentGoods(param1: any[], param2: any[], param3: any[], param4: string, param5: string, param6: any[] = null): void {
    var _loc7_: PackageOut = new PackageOut(ePackageType.GOODS_PRESENT);
    var _loc8_: number = param1.length;
    _loc7_.writeUTF(param4);
    _loc7_.writeUTF(param5);
    _loc7_.writeInt(_loc8_);
    var _loc9_: number = 0;
    while (_loc9_ < _loc8_) {
      _loc7_.writeInt(param1[_loc9_]);
      _loc7_.writeInt(param2[_loc9_]);
      _loc7_.writeUTF(param3[_loc9_]);
      if (param6 == null) {
        _loc7_.writeUTF("");
      }
      else {
        _loc7_.writeUTF(param6[_loc9_]);
      }
      _loc9_++;
    }
    this.sendPackage(_loc7_);
  }

  sendGoodsContinue(param1: any[]): void {
    var _loc2_: number = param1.length;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_CONTINUE);
    _loc3_.writeInt(_loc2_);
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc3_.writeByte(param1[_loc4_][0]);
      _loc3_.writeInt(param1[_loc4_][1]);
      _loc3_.writeInt(param1[_loc4_][2]);
      _loc3_.writeByte(param1[_loc4_][3]);
      _loc3_.writeBoolean(param1[_loc4_][4]);
      _loc4_++;
    }
    this.sendPackage(_loc3_);
  }

  sendSellGoods(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SEll_GOODS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendUpdateGoodsCount(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GOODS_COUNT);
    this.sendPackage(_loc1_);
  }

  sendEmail(param1: any): void {
    var _loc3_: number = 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SEND_MAIL);
    _loc2_.writeUTF(param1.NickName);
    _loc2_.writeUTF(param1.Title);
    _loc2_.writeUTF(param1.Content);
    _loc2_.writeBoolean(param1.isPay);
    _loc2_.writeInt(param1.hours);
    _loc2_.writeInt(param1.SendedMoney);
    while (_loc3_ < MailManager.Instance.NUM_OF_WRITING_DIAMONDS) {
      if (param1["Annex" + _loc3_]) {
        _loc2_.writeByte(param1["Annex" + _loc3_].split(",")[0]);
        _loc2_.writeInt(param1["Annex" + _loc3_].split(",")[1]);
      }
      else {
        _loc2_.writeByte(0);
        _loc2_.writeInt(-1);
      }
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  sendUpdateMail(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.UPDATE_MAIL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendDeleteMail(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.DELETE_MAIL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  untreadEmail(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MAIL_CANCEL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGetMail(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GET_MAIL_ATTACHMENT);
    _loc3_.writeInt(param1);
    _loc3_.writeByte(param2);
    this.sendPackage(_loc3_);
  }

  sendPint(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.PING);
    this.sendPackage(_loc1_);
  }

  sendSuicide(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.SUICIDE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendKillSelf(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.KILLSELF);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendItemCompose(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.ITEM_COMPOSE);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendItemTransfer(param1: boolean = true, param2: boolean = true): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_TRANSFER);
    _loc3_.writeBoolean(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendItemStrength(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.ITEM_STRENGTHEN);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendItemLianhua(param1: number, param2: number, param3: any[], param4: number, param5: number, param6: number, param7: number): void {
    param1 |= 0; param2 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param7 |= 0;
    var _loc8_: PackageOut = new PackageOut(ePackageType.ITEM_REFINERY);
    _loc8_.writeInt(param1);
    _loc8_.writeInt(param2);
    var _loc9_: number = 0;
    while (_loc9_ < param3.length) {
      _loc8_.writeInt(param3[_loc9_]);
      _loc9_++;
    }
    _loc8_.writeInt(param4);
    _loc8_.writeInt(param5);
    _loc8_.writeInt(param6);
    _loc8_.writeInt(param7);
    this.sendPackage(_loc8_);
  }

  sendItemEmbed(param1: number, param2: number, param3: number, param4: number, param5: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.ITEM_INLAY);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3);
    _loc6_.writeInt(param4);
    _loc6_.writeInt(param5);
    this.sendPackage(_loc6_);
  }

  sendItemEmbedBackout(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_EMBED_BACKOUT);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendItemOpenFiveSixHole(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.OPEN_FIVE_SIX_HOLE);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendItemTrend(param1: number, param2: number, param3: number, param4: number, param5: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.ITEM_TREND);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3);
    _loc6_.writeInt(param4);
    _loc6_.writeInt(param5);
    this.sendPackage(_loc6_);
  }

  sendClearStoreBag(): void {
    PlayerManager.Instance.Self.StoreBag.items.clear();
    var _loc1_: PackageOut = new PackageOut(ePackageType.CLEAR_STORE_BAG);
    this.sendPackage(_loc1_);
  }

  sendCheckCode(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CHECK_CODE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendEquipRetrieve(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.EQUIP_RECYCLE_ITEM);
    this.sendPackage(_loc1_);
  }

  sendItemFusion(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.ITEM_FUSION);
    _loc2_.writeByte(param1);
    this.sendPackage(_loc2_);
  }

  sendSBugle(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.S_BUGLE);
    _loc2_.writeInt(PlayerManager.Instance.Self.ID);
    _loc2_.writeUTF(PlayerManager.Instance.Self.NickName);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendBBugle(param1: string, param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.B_BUGLE);
    _loc3_.writeInt(param2);
    _loc3_.writeInt(PlayerManager.Instance.Self.ID);
    _loc3_.writeUTF(PlayerManager.Instance.Self.NickName);
    _loc3_.writeUTF(param1);
    this.sendPackage(_loc3_);
  }

  sendCBugle(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.C_BUGLE);
    _loc2_.writeInt(PlayerManager.Instance.Self.ID);
    _loc2_.writeUTF(PlayerManager.Instance.Self.NickName);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendDefyAffiche(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.DEFY_AFFICHE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendGameMode(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_PICKUP_STYLE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendAddFriend(param1: string, param2: number, param3: boolean = false, param4: boolean = false): void {
    param2 |= 0;
    if (param1 == "") {
      return;
    }
    var _loc5_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc5_.writeByte(IMPackageType.FRIEND_ADD);
    _loc5_.writeUTF(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeBoolean(param3);
    _loc5_.writeBoolean(param4);
    this.sendPackage(_loc5_);
  }

  sendDelFriend(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc2_.writeByte(IMPackageType.FRIEND_REMOVE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendFriendState(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc2_.writeByte(IMPackageType.FRIEND_STATE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBagLocked(param1: string, param2: number, param3: string = "", param4: string = "", param5: string = "", param6: string = "", param7: string = ""): void {
    param2 |= 0;
    var _loc8_: PackageOut = new PackageOut(ePackageType.BAG_LOCKED);
    BagLockedController.TEMP_PWD = param3 != "" ? param3 : param1;
    _loc8_.writeUTF(param1);
    _loc8_.writeUTF(param3);
    _loc8_.writeInt(param2);
    _loc8_.writeUTF(param4);
    _loc8_.writeUTF(param5);
    _loc8_.writeUTF(param6);
    _loc8_.writeUTF(param7);
    this.sendPackage(_loc8_);
  }

  sendBagLockedII(param1: string, param2: string, param3: string, param4: string, param5: string): void {
  }

  sendConsortiaEquipConstrol(param1: any[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_EQUIP_CONTROL);
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeInt(param1[_loc3_]);
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  sendErrorMsg(param1: string): void {
    var _loc2_: PackageOut = null;
    if (param1.length < 1000) {
      _loc2_ = new PackageOut(ePackageType.CLIENT_LOG);
      _loc2_.writeUTF(param1);
      this.sendPackage(_loc2_);
    }
  }

  sendItemOverDue(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_OVERDUE);
    _loc3_.writeByte(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendHideLayer(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_HIDE);
    _loc3_.writeBoolean(param2);
    _loc3_.writeInt(param1);
    this.sendPackage(_loc3_);
  }

  sendQuestAdd(param1: any[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.QUEST_ADD);
    _loc2_.writeInt(param1.length);
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeInt(param1[_loc3_]);
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  sendQuestRemove(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.QUEST_REMOVE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendQuestFinish(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.QUEST_FINISH);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendQuestCheck(param1: number, param2: number, param3: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.QUEST_CHECK);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendItemOpenUp(param1: number, param2: number, param3: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_OPENUP);
    _loc3_.writeByte(param1);
    _loc3_.writeInt(param2);
    _loc3_.writeInt(param3);
    this.sendPackage(_loc3_);
  }

  sendItemEquip(param1: any, param2: boolean = false): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.ITEM_EQUIP);
    if (!param2) {
      _loc3_.writeBoolean(true);
      _loc3_.writeInt(param1);
    }
    else if (param2) {
      _loc3_.writeBoolean(false);
      _loc3_.writeUTF(param1);
    }
    this.sendPackage(_loc3_);
  }

  sendMateTime(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MATE_ONLINE_TIME);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPlayerGift(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.USER_GET_GIFTS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendActivePullDown(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ACTIVE_PULLDOWN);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  auctionGood(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param7 |= 0;
    var _loc8_: PackageOut = new PackageOut(ePackageType.AUCTION_ADD);
    _loc8_.writeByte(param1);
    _loc8_.writeInt(param2);
    _loc8_.writeByte(param3);
    _loc8_.writeInt(param4);
    _loc8_.writeInt(param5);
    _loc8_.writeInt(param6);
    _loc8_.writeInt(param7);
    this.sendPackage(_loc8_);
  }

  auctionCancelSell(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.AUCTION_DELETE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  auctionBid(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.AUCTION_UPDATE);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  syncStep(param1: number, param2: boolean = true): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.USER_ANSWER);
    _loc3_.writeByte(1);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  syncWeakStep(param1: number): void {
    param1 |= 0;
    WeakGuildManager.Instance.setStepFinish(param1);
    var _loc2_: PackageOut = new PackageOut(ePackageType.USER_ANSWER);
    _loc2_.writeByte(2);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendCreateConsortia(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_CREATE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaTryIn(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_TRYIN);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaCancelTryIn(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc1_.writeInt(ConsortiaPackageType.CONSORTIA_TRYIN);
    _loc1_.writeInt(0);
    this.sendPackage(_loc1_);
  }

  sendConsortiaInvate(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_INVITE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendReleaseConsortiaTask(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_TASK_RELEASE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaInvatePass(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_INVITE_PASS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaInvateDelete(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_INVITE_DELETE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaUpdateDescription(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_DESCRIPTION_UPDATE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaUpdatePlacard(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_PLACARD_UPDATE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaUpdateDuty(param1: number, param2: string, param3: number): void {
    param1 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc4_.writeInt(ConsortiaPackageType.CONSORTIA_DUTY_UPDATE);
    _loc4_.writeInt(param1);
    _loc4_.writeByte(param1 == -1 ? int(int(1)) : int(int(2)));
    _loc4_.writeUTF(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendConsortiaUpgradeDuty(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.CONSORTIA_DUTY_UPDATE);
    _loc3_.writeInt(param1);
    _loc3_.writeByte(param2);
    this.sendPackage(_loc3_);
  }

  sendConsoritaApplyStatusOut(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_APPLY_STATE);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaOut(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_RENEGADE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaMemberGrade(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.CONSORTIA_USER_GRADE_UPDATE);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendConsortiaUserRemarkUpdate(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.CONSORTIA_USER_REMARK_UPDATE);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendConsortiaDutyDelete(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_DUTY_DELETE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaTryinPass(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_TRYIN_PASS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaTryinDelete(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_TRYIN_DEL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendForbidSpeak(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.CONSORTIA_BANCHAT_UPDATE);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendConsortiaDismiss(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc1_.writeInt(ConsortiaPackageType.CONSORTIA_DISBAND);
    this.sendPackage(_loc1_);
  }

  sendConsortiaChangeChairman(param1: string = ""): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_CHAIRMAN_CHAHGE);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortiaRichOffer(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_RICHES_OFFER);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendDonate(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.DONATE);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendConsortiaLevelUp(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.CONSORTIA_LEVEL_UP);
    _loc2_.writeByte(param1);
    this.sendPackage(_loc2_);
  }

  sendAirPlane(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.AIRPLANE);
    this.sendPackage(_loc1_);
  }

  useDeputyWeapon(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.USE_DEPUTY_WEAPON);
    this.sendPackage(_loc1_);
  }

  sendGamePick(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.PICK);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPackage(param1: PackageOut): void {
    this._socket.send(param1);
  }

  sendMoveGoods(param1: number, param2: number, param3: number, param4: number, param5: number = 1, param6: boolean = false): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc7_: PackageOut = new PackageOut(ePackageType.CHANGE_PLACE_GOODS);
    _loc7_.writeByte(param1);
    _loc7_.writeInt(param2);
    _loc7_.writeByte(param3);
    _loc7_.writeInt(param4);
    _loc7_.writeInt(param5);
    _loc7_.writeBoolean(param6);
    this.sendPackage(_loc7_);
  }

  reclaimGoods(param1: number, param2: number, param3: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.REClAIM_GOODS);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendMoveGoodsAll(param1: number, param2: any[], param3: number, param4: boolean = false): void {
    param1 |= 0; param3 |= 0;
    if (param2.length <= 0) {
      return;
    }
    var _loc5_: number = param2.length;
    var _loc6_: PackageOut = new PackageOut(ePackageType.CHANGE_PLACE_GOODS_ALL);
    _loc6_.writeBoolean(param4);
    _loc6_.writeInt(_loc5_);
    _loc6_.writeInt(param1);
    var _loc7_: number = 0;
    while (_loc7_ < _loc5_) {
      _loc6_.writeInt(param2[_loc7_].Place);
      _loc6_.writeInt(_loc7_ + param3);
      _loc7_++;
    }
    this.sendPackage(_loc6_);
  }

  sendForSwitch(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ENTHRALL_SWITCH);
    this.sendPackage(_loc1_);
  }

  sendCIDCheck(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CID_CHECK);
    this.sendPackage(_loc1_);
  }

  sendCIDInfo(param1: string, param2: string): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.CID_CHECK);
    _loc3_.writeBoolean(false);
    _loc3_.writeUTF(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendChangeColor(param1: number, param2: number, param3: number, param4: number, param5: string, param6: string, param7: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param7 |= 0;
    var _loc8_: PackageOut = new PackageOut(ePackageType.USE_COLOR_CARD);
    _loc8_.writeInt(param1);
    _loc8_.writeInt(param2);
    _loc8_.writeInt(param3);
    _loc8_.writeInt(param4);
    _loc8_.writeUTF(param5);
    _loc8_.writeUTF(param6);
    _loc8_.writeInt(param7);
    this.sendPackage(_loc8_);
  }

  sendUseCard(param1: number, param2: number, param3: any[], param4: number, param5: boolean = false): void {
    param1 |= 0; param2 |= 0; param4 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.CARD_USE);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3.length);
    var _loc7_: number = param3.length;
    var _loc8_: number = 0;
    while (_loc8_ < _loc7_) {
      _loc6_.writeInt(param3[_loc8_]);
      _loc8_++;
    }
    _loc6_.writeInt(param4);
    _loc6_.writeBoolean(param5);
    this.sendPackage(_loc6_);
  }

  sendUseProp(param1: number, param2: number, param3: any[], param4: number, param5: boolean = false): void {
    param1 |= 0; param2 |= 0; param4 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.PROP_USE);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3.length);
    var _loc7_: number = param3.length;
    var _loc8_: number = 0;
    while (_loc8_ < _loc7_) {
      _loc6_.writeInt(param3[_loc8_]);
      _loc8_++;
    }
    _loc6_.writeInt(param4);
    _loc6_.writeBoolean(param5);
    this.sendPackage(_loc6_);
  }

  sendUseChangeColorShell(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.USE_CHANGE_COLOR_SHELL);
    _loc3_.writeByte(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendChangeColorShellTimeOver(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CHANGE_COLOR_OVER_DUE);
    _loc3_.writeByte(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendRouletteBox(param1: number, param2: number, param3: number = -1): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.LOTTERY_OPEN_BOX);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendStartTurn(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LOTTERY_RANDOM_SELECT);
    this.sendPackage(_loc1_);
  }

  sendFinishRoulette(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LOTTERY_FINISH);
    this.sendPackage(_loc1_);
  }

  sendSellAll(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CADDY_SELL_ALL_GOODS);
    this.sendPackage(_loc1_);
  }

  sendOpenAll(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.OPEN_ALL_CARDBOX);
    this.sendPackage(_loc1_);
  }

  sendOpenDead(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.LOTTERY_OPEN_BOX);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendRequestAwards(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CADDY_GET_AWARDS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendQequestBadLuck(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CADDY_GET_BADLUCK);
    this.sendPackage(_loc1_);
  }

  sendUseReworkName(param1: number, param2: number, param3: string): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.USE_REWORK_NAME);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeUTF(param3);
    this.sendPackage(_loc4_);
  }

  sendUseConsortiaReworkName(param1: number, param2: number, param3: number, param4: string): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.USE_CONSORTIA_REWORK_NAME);
    _loc5_.writeInt(param1);
    _loc5_.writeByte(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeUTF(param4);
    this.sendPackage(_loc5_);
  }

  sendValidateMarry(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_STATUS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPropose(param1: number, param2: string, param3: boolean): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.MARRY_APPLY);
    _loc4_.writeInt(param1);
    _loc4_.writeUTF(param2);
    _loc4_.writeBoolean(param3);
    this.sendPackage(_loc4_);
  }

  sendProposeRespose(param1: boolean, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.MARRY_APPLY_REPLY);
    _loc4_.writeBoolean(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendUnmarry(param1: boolean = false): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.DIVORCE_APPLY);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendMarryRoomLogin(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.MARRY_SCENE_LOGIN);
    this.sendPackage(_loc1_);
  }

  sendExitMarryRoom(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.SCENE_REMOVE_USER);
    this.sendPackage(_loc1_);
  }

  sendCreateRoom(param1: string, param2: string, param3: number, param4: number, param5: boolean, param6: string): void {
    param3 |= 0; param4 |= 0;
    var _loc7_: PackageOut = new PackageOut(ePackageType.MARRY_ROOM_CREATE);
    _loc7_.writeUTF(param1);
    _loc7_.writeUTF(param2);
    _loc7_.writeInt(param3);
    _loc7_.writeInt(param4);
    _loc7_.writeInt(100);
    _loc7_.writeBoolean(param5);
    _loc7_.writeUTF(param6);
    this.sendPackage(_loc7_);
  }

  sendEnterRoom(param1: number, param2: string, param3: number = 1): void {
    param1 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.MARRY_ROOM_LOGIN);
    _loc4_.writeInt(param1);
    _loc4_.writeUTF(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendExitRoom(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.PLAYER_EXIT_MARRY_ROOM);
    this.sendPackage(_loc1_);
  }

  sendCurrentState(param1: number): void {
    param1 >>>= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SCENE_STATE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendUpdateRoomList(param1: number, param2: number, param3: number = 10000, param4: number = 1011): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc5_.writeInt(GameRoomPackageType.ROOMLIST_UPDATE);
    _loc5_.writeInt(param1);
    _loc5_.writeInt(param2);
    if (param1 == 2 && param2 == -2) {
      _loc5_.writeInt(param3);
      _loc5_.writeInt(param4);
    }
    this.sendPackage(_loc5_);
  }

  sendChurchMove(param1: number, param2: number, param3: string): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc4_.writeByte(ChurchPackageType.MOVE);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeUTF(param3);
    this.sendPackage(_loc4_);
  }

  sendStartWedding(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc1_.writeByte(ChurchPackageType.HYMENEAL);
    this.sendPackage(_loc1_);
  }

  sendChurchContinuation(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc2_.writeByte(ChurchPackageType.CONTINUATION);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendChurchInvite(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc2_.writeByte(ChurchPackageType.INVITE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendChurchLargess(param1: number): void {
    param1 >>>= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc2_.writeByte(ChurchPackageType.LARGESS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  refund(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc1_.writeByte(ChurchPackageType.MARRYROOMSENDGIFT);
    _loc1_.writeByte(ChurchPackageType.CLIENTCONFIRM);
    this.sendPackage(_loc1_);
  }

  requestRefund(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc1_.writeByte(ChurchPackageType.MARRYROOMSENDGIFT);
    _loc1_.writeByte(ChurchPackageType.BEGINSENDGIFT);
    this.sendPackage(_loc1_);
  }

  sendUseFire(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc3_.writeByte(ChurchPackageType.USEFIRECRACKERS);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendChurchKick(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc2_.writeByte(ChurchPackageType.KICK);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendChurchMovieOver(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CHURCH_MOVIE_OVER);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendChurchForbid(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc2_.writeByte(ChurchPackageType.FORBID);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPosition(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    var _loc3_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc3_.writeByte(ChurchPackageType.POSITION);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendModifyChurchDiscription(param1: string, param2: boolean, param3: string, param4: string): void {
    var _loc5_: PackageOut = new PackageOut(ePackageType.MARRY_ROOM_INFO_UPDATE);
    _loc5_.writeUTF(param1);
    _loc5_.writeBoolean(param2);
    _loc5_.writeUTF(param3);
    _loc5_.writeUTF(param4);
    this.sendPackage(_loc5_);
  }

  sendSceneChange(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRY_SCENE_CHANGE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGunSalute(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.MARRY_CMD);
    _loc3_.writeByte(ChurchPackageType.GUNSALUTE);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendRegisterInfo(param1: number, param2: boolean, param3: string = null): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.MARRYINFO_ADD);
    _loc4_.writeBoolean(param2);
    _loc4_.writeUTF(param3);
    _loc4_.writeInt(param1);
    this.sendPackage(_loc4_);
  }

  sendModifyInfo(param1: boolean, param2: string = null): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.MARRYINFO_UPDATE);
    _loc3_.writeBoolean(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendForMarryInfo(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.MARRYINFO_GET);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGetLinkGoodsInfo(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.LINKREQUEST_GOODS);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendGetTropToBag(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_TAKE_TEMP);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  createUserGuide(param1: number = 10): void {
    param1 |= 0;
    var _loc2_: string = String(Math.random());
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc3_.writeInt(GameRoomPackageType.GAME_ROOM_CREATE);
    _loc3_.writeByte(param1);
    _loc3_.writeByte(3);
    _loc3_.writeUTF("");
    _loc3_.writeUTF(_loc2_);
    this.sendPackage(_loc3_);
  }

  enterUserGuide(param1: number, param2: number = 10): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: string = String(Math.random());
    var _loc4_: number = PlayerManager.Instance.Self.Grade < 5 ? int(int(4)) : int(int(3));
    var _loc5_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc5_.writeInt(GameRoomPackageType.GAME_ROOM_SETUP_CHANGE);
    _loc5_.writeInt(param1);
    _loc5_.writeByte(param2);
    _loc5_.writeUTF(_loc3_);
    _loc5_.writeUTF("");
    _loc5_.writeByte(_loc4_);
    _loc5_.writeByte(0);
    _loc5_.writeInt(0);
    _loc5_.writeBoolean(false);
    this.sendPackage(_loc5_);
  }

  userGuideStart(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc1_.writeInt(GameRoomPackageType.GAME_START);
    this.sendPackage(_loc1_);
  }

  sendSaveDB(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.SAVE_DB);
    this.sendPackage(_loc1_);
  }

  createMonster(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc1_.writeInt(0);
    this.sendPackage(_loc1_);
  }

  deleteMonster(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc1_.writeInt(1);
    this.sendPackage(_loc1_);
  }

  sendHotSpringEnter(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ENTER);
    this.sendPackage(_loc1_);
  }

  sendHotSpringRoomCreate(param1: any): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_CREATE);
    _loc2_.writeUTF(param1.roomName);
    _loc2_.writeUTF(param1.roomPassword);
    _loc2_.writeUTF(param1.roomIntroduction);
    _loc2_.writeInt(param1.maxCount);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomEdit(param1: any): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.HOTSPRING_ROOM_EDIT);
    _loc2_.writeUTF(param1.roomName);
    _loc2_.writeUTF(param1.roomPassword);
    _loc2_.writeUTF(param1.roomIntroduction);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomQuickEnter(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_QUICK_ENTER);
    this.sendPackage(_loc1_);
  }

  sendHotSpringRoomEnterConfirm(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_ENTER_CONFIRM);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomEnter(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_ENTER);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendHotSpringRoomEnterView(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_ENTER_VIEW);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomPlayerRemove(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.HOTSPRING_ROOM_PLAYER_REMOVE);
    this.sendPackage(_loc1_);
  }

  sendHotAddTime(): void {
    var pkg: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD_B);
    pkg.writeByte(HotSpringPackageType.CONTINU_BY_MONEY);
    this.sendPackage(pkg);
  }

  sendHotSpringRoomPlayerTargetPoint(param1: any): void {
    var _loc5_: number = 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.TARGET_POINT);
    var _loc3_: any[] = param1.walkPath.concat();
    var _loc4_: any[] = [];
    while (_loc5_ < _loc3_.length) {
      _loc4_.push(int(_loc3_[_loc5_].x), int(_loc3_[_loc5_].y));
      _loc5_++;
    }
    var _loc6_: string = _loc4_.toString();
    _loc2_.writeUTF(_loc6_);
    _loc2_.writeInt(param1.playerInfo.ID);
    _loc2_.writeInt(param1.currentWalkStartPoint.x);
    _loc2_.writeInt(param1.currentWalkStartPoint.y);
    _loc2_.writeInt(1);
    _loc2_.writeInt(param1.playerDirection);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomRenewalFee(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.HOTSPRING_ROOM_RENEWAL_FEE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomInvite(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.HOTSPRING_ROOM_INVITE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomAdminRemovePlayer(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.HOTSPRING_ROOM_ADMIN_REMOVE_PLAYER);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendHotSpringRoomPlayerContinue(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.HOTSPRING_CMD);
    _loc2_.writeByte(HotSpringPackageType.HOTSPRING_ROOM_PLAYER_CONTINUE);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendGetTimeBox(param1: number, param2: number, param3: number = -1, param4: number = -1): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.GET_TIME_BOX);
    _loc5_.writeInt(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeInt(param4);
    this.sendPackage(_loc5_);
  }

  sendAchievementFinish(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.ACHIEVEMENT_FINISH);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendReworkRank(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.USER_CHANGE_RANK);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendLookupEffort(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.LOOKUP_EFFORT);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBeginFightNpc(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.FIGHT_NPC);
    this.sendPackage(_loc1_);
  }

  sendRequestUpdate(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.REQUEST_UPDATE);
    this.sendPackage(_loc1_);
  }

  sendQuestionReply(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.QUESTION_REPLY);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendOpenVip(param1: string, param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.VIP_RENEWAL);
    _loc3_.writeUTF(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendAcademyRegister(param1: number, param2: boolean, param3: string = null, param4: boolean = false): void {
    param1 |= 0;
    var _loc5_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc5_.writeByte(AcademyPackageType.ACADEMY_REGISTER);
    _loc5_.writeInt(param1);
    _loc5_.writeBoolean(param2);
    _loc5_.writeUTF(param3);
    _loc5_.writeBoolean(param4);
    this.sendPackage(_loc5_);
  }

  sendAcademyRemoveRegister(): void {
    var _loc1_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc1_.writeByte(AcademyPackageType.ACADEMY_REMOVE);
    this.sendPackage(_loc1_);
  }

  sendAcademyApprentice(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc3_.writeByte(AcademyPackageType.ACADEMY_FOR_APPRENTICE);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendAcademyMaster(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc3_.writeByte(AcademyPackageType.ACADEMY_FOR_MASTER);
    _loc3_.writeInt(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendAcademyMasterConfirm(param1: boolean, param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    if (param1) {
      _loc3_.writeByte(AcademyPackageType.MASTER_CONFIRM);
    }
    else {
      _loc3_.writeByte(AcademyPackageType.MASTER_REFUSE);
    }
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendAcademyApprenticeConfirm(param1: boolean, param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    if (param1) {
      _loc3_.writeByte(AcademyPackageType.APPRENTICE_CONFIRM);
    }
    else {
      _loc3_.writeByte(AcademyPackageType.APPRENTICE_REFUSE);
    }
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendAcademyFireMaster(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc2_.writeByte(AcademyPackageType.FIRE_MASTER);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendAcademyFireApprentice(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(AcademyPackageType.ACADEMY_FATHER);
    _loc2_.writeByte(AcademyPackageType.FIRE_APPRENTICE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendUseLog(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.USE_LOG);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBuyGift(param1: string, param2: number, param3: number, param4: number): void {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.USER_SEND_GIFTS);
    _loc5_.writeUTF(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeInt(param4);
    this.sendPackage(_loc5_);
  }

  sendReloadGift(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.USER_RELOAD_GIFT);
    this.sendPackage(_loc1_);
  }

  sendSnsMsg(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SNS_MSG_RECEIVE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  getPlayerCardInfo(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GET_PLAYER_CARD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendMoveCards(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc3_.writeInt(0);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendOpenViceCard(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc2_.writeInt(1);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendOpenCardBox(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc3_.writeInt(2);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendUpGradeCard(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc2_.writeInt(3);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendCardReset(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARD_RESET);
    _loc2_.writeInt(0);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendReplaceCardProp(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARD_RESET);
    _loc2_.writeInt(1);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendSortCards(param1: number[]): void {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc2_.writeInt(4);
    var _loc3_: number = param1.length;
    _loc2_.writeInt(_loc3_);
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = param1[_loc4_];
      _loc6_ = _loc4_ + CardModel.EQUIP_CELLS_SUM;
      _loc2_.writeInt(_loc5_);
      _loc2_.writeInt(_loc6_);
      _loc4_++;
    }
    this.sendPackage(_loc2_);
  }

  sendFirstGetCards(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.CARDS_DATA);
    _loc1_.writeInt(5);
    this.sendPackage(_loc1_);
  }

  sendFace(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SCENE_FACE);
    _loc2_.writeInt(param1);
    _loc2_.writeInt(0);
    this.sendPackage(_loc2_);
  }

  sendOpition(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.OPTION_UPDATE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortionMail(param1: string, param2: string): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc3_.writeInt(ConsortiaPackageType.CONSORTION_MAIL);
    _loc3_.writeUTF(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendConsortionPoll(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.POLL_CANDIDATE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendConsortionSkill(param1: boolean, param2: number, param3: number, param4: number = 1): void {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc5_.writeInt(ConsortiaPackageType.SKILL_SOCKET);
    _loc5_.writeBoolean(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeInt(param4);
    this.sendPackage(_loc5_);
  }

  sendOns(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc1_.writeByte(IMPackageType.ONS_EQUIP);
    this.sendPackage(_loc1_);
  }

  sendWithBrithday(param1: FriendListPlayer[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.FRIEND_BRITHDAY);
    _loc2_.writeInt(param1.length);
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeInt(param1[_loc3_].ID);
      _loc2_.writeUTF(param1[_loc3_].NickName);
      _loc2_.writeDate(param1[_loc3_].BirthdayDate);
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  sendChangeDesignation(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.USER_RANK);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  sendDailyRecord(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.DAILYRECORD);
    this.sendPackage(_loc1_);
  }

  sendCollectInfoValidate(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.COLLECTINFO);
    _loc3_.writeByte(param1);
    _loc3_.writeUTF(param2);
    this.sendPackage(_loc3_);
  }

  sendGoodsExchange(param1: SendGoodsExchangeInfo[], param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GOODS_EXCHANGE);
    _loc3_.writeInt(param2);
    _loc3_.writeInt(param1.length);
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      _loc3_.writeInt(param1[_loc4_].id);
      _loc3_.writeInt(param1[_loc4_].place);
      _loc3_.writeInt(param1[_loc4_].bagType);
      _loc4_++;
    }
    this.sendPackage(_loc3_);
  }

  sendTexp(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.TEXP);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendCustomFriends(param1: number, param2: number, param3: string): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc4_.writeByte(IMPackageType.ADD_CUSTOM_FRIENDS);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeUTF(param3);
    this.sendPackage(_loc4_);
  }

  sendOneOnOneTalk(param1: number, param2: string, param3: boolean = false): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.IM_CMD);
    _loc4_.writeByte(IMPackageType.ONE_ON_ONE_TALK);
    _loc4_.writeInt(param1);
    _loc4_.writeUTF(param2);
    _loc4_.writeBoolean(param3);
    this.sendPackage(_loc4_);
  }

  sendUserLuckyNum(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.USER_LUCKYNUM);
    _loc3_.writeBoolean(param2);
    _loc3_.writeInt(param1);
    this.sendPackage(_loc3_);
  }

  sendPicc(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PICC);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendBuyBadge(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.CONSORTIA_CMD);
    _loc2_.writeInt(ConsortiaPackageType.BUY_BADGE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGetEliteGameState(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ELITEGAME);
    _loc1_.writeByte(EliteGamePackageType.ELITE_MATCH_TYPE);
    this.sendPackage(_loc1_);
  }

  sendGetSelfRankSroce(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ELITEGAME);
    _loc1_.writeByte(EliteGamePackageType.ELITE_MATCH_PLAYER_RANK);
    this.sendPackage(_loc1_);
  }

  sendGetPaarungDetail(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.ELITEGAME);
    _loc2_.writeByte(EliteGamePackageType.ELITE_MATCH_RANK_DETAIL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendEliteGameStart(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ELITEGAME);
    _loc1_.writeByte(EliteGamePackageType.ELITE_MATCH_RANK_START);
    this.sendPackage(_loc1_);
  }

  sendStartTurn_LeftGun(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LEFT_GUN_ROULETTE_SOCKET);
    _loc1_.writeInt(1);
    this.sendPackage(_loc1_);
  }

  sendEndTurn_LeftGun(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LEFT_GUN_ROULETTE_COMPLETTE);
    _loc1_.writeInt(1);
    this.sendPackage(_loc1_);
  }

  sendWishBeadEquip(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0;
    var _loc7_: PackageOut = new PackageOut(ePackageType.WISHBEADEQUIP);
    _loc7_.writeInt(param1);
    _loc7_.writeInt(param2);
    _loc7_.writeInt(param3);
    _loc7_.writeInt(param4);
    _loc7_.writeInt(param5);
    _loc7_.writeInt(param6);
    this.sendPackage(_loc7_);
  }

  gotoCardLottery(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GOTO_CARD_LOTTERY);
    this.sendPackage(_loc1_);
  }

  sendCardLotteryIds(param1: any[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.CARD_LOTTERY);
    _loc2_.writeInt(param1.length);
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeInt(param1[_loc3_]);
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  sendLuckLottery(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LUCK_LOTTERY);
    this.sendPackage(_loc1_);
  }

  enterInviteFriendView(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.INVITE_FRIEND);
    _loc1_.writeInt(InviteFriendPackageType.INVITE_FRIEND_OPENVIEW);
    this.sendPackage(_loc1_);
  }

  inviteFriendOkClick(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.INVITE_FRIEND);
    _loc2_.writeInt(InviteFriendPackageType.INVITE_FRIEND_FRIENDREWARD);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  inviteFriendRewardBntClick(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.INVITE_FRIEND);
    _loc2_.writeInt(InviteFriendPackageType.INVITE_FRIEND_GETREWARD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  inviteFriendFBBntClick(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.INVITE_FRIEND);
    _loc1_.writeInt(InviteFriendPackageType.INVITE_FRIEND_FBCLICK);
    this.sendPackage(_loc1_);
  }

  sendEquipPetSkill(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.EQUIP_PET_SKILL);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendRefreshPet(param1: boolean = false, param2: boolean = false): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.REFRESH_PET);
    _loc3_.writeBoolean(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendAdoptPet(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.PET);
    _loc2_.writeByte(CrazyTankPackageType.ADOPT_PET);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPetFollowOrCall(param1: boolean, param2: number): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.PET_FOLLOW);
    _loc3_.writeBoolean(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendPetWake(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.PET);
    _loc2_.writeByte(CrazyTankPackageType.PET_WAKE);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendPetFormInfo(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.PET);
    _loc1_.writeByte(CrazyTankPackageType.PET_FORMINFO);
    this.sendPackage(_loc1_);
  }

  delPetEquip(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.DEL_PET_EQUIP);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendPaySkill(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.PET);
    _loc2_.writeByte(CrazyTankPackageType.PAY_SKILL);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  eatPetsHandler(param1: number, param2: number, param3: number, param4: any[]): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc6_: number = 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.PET);
    _loc5_.writeByte(CrazyTankPackageType.EAT_PETS);
    _loc5_.writeInt(param1);
    _loc5_.writeInt(param2);
    if (param2 == 1) {
      _loc5_.writeInt(param4.length);
      _loc6_ = 0;
      while (_loc6_ < param4.length) {
        _loc5_.writeInt(param4[_loc6_][0]);
        _loc5_.writeInt(param4[_loc6_][1].TemplateID);
        _loc6_++;
      }
    }
    else {
      _loc5_.writeInt(param3);
    }
    this.sendPackage(_loc5_);
  }

  sendPetFightUnFight(param1: number, param2: boolean = true): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.FIGHT_PET);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendPetRisingStar(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.PET_RISINGSTAR);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendPetEvolution(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.PET_EVOLUTION);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendPetFeed(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.FEED_PET);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendPetRename(param1: number, param2: string, param3: boolean): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.RENAME_PET);
    _loc4_.writeInt(param1);
    _loc4_.writeUTF(param2);
    _loc4_.writeBoolean(param3);
    this.sendPackage(_loc4_);
  }

  sendReleasePet(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.RELEASE_PET);
    _loc4_.writeInt(param1);
    _loc4_.writeBoolean(param2);
    _loc4_.writeBoolean(param3);
    this.sendPackage(_loc4_);
  }

  sendRevertPet(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.REVER_PET);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendItemExalt(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ITEM_ADVANCE);
    this.sendPackage(_loc1_);
  }

  labyrinthCleanOutTimerComplete(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc1_.writeInt(LabyrinthPackageType.CLEAN_OUT_COMPLETE);
    this.sendPackage(_loc1_);
  }

  labyrinthDouble(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc2_.writeInt(LabyrinthPackageType.DOUBLE_REWARD);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  labyrinthReset(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc1_.writeInt(LabyrinthPackageType.RESET_LABYRINTH);
    this.sendPackage(_loc1_);
  }

  labyrinthTryAgain(param1: boolean, param2: boolean): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc3_.writeInt(LabyrinthPackageType.TRY_AGAIN);
    _loc3_.writeBoolean(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  labyrinthRequestUpdate(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc1_.writeInt(LabyrinthPackageType.REQUEST_UPDATE);
    this.sendPackage(_loc1_);
  }

  labyrinthCleanOut(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc1_.writeInt(LabyrinthPackageType.CLEAN_OUT);
    this.sendPackage(_loc1_);
  }

  labyrinthSpeededUpCleanOut(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc2_.writeInt(LabyrinthPackageType.SPEEDED_UP_CLEAN_OUT);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  labyrinthStopCleanOut(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LABYRINTH);
    _loc1_.writeInt(LabyrinthPackageType.STOP_CLEAN_OUT);
    this.sendPackage(_loc1_);
  }

  addPetEquip(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.PET);
    _loc4_.writeByte(CrazyTankPackageType.ADD_PET_EQUIP);
    _loc4_.writeInt(param3);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    this.sendPackage(_loc4_);
  }

  sendPetSkill(param1: number, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc3_.writeByte(CrazyTankPackageType.PET_SKILL);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendAddPet(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PET);
    _loc3_.writeByte(CrazyTankPackageType.ADD_PET);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendChangeSex(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.USE_CHANGE_SEX);
    _loc3_.writeByte(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  sendNewTitleCard(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.NEWTITLE_CARD);
    _loc3_.writeByte(param2);
    _loc3_.writeInt(param1);
    this.sendPackage(_loc3_);
  }

  fastForwardGrop(param1: boolean, param2: boolean, param3: number): void {
    param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc4_.writeByte(FarmPackageType.FRAM_GROP_FASTFORWARD);
    _loc4_.writeBoolean(param1);
    _loc4_.writeBoolean(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendCompose(param1: number, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc3_.writeByte(FarmPackageType.COMPOSE_FOOD);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  seeding(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc3_.writeByte(FarmPackageType.GROW_FIELD);
    _loc3_.writeByte(13);
    _loc3_.writeInt(param2);
    _loc3_.writeInt(param1);
    this.sendPackage(_loc3_);
  }

  enterFarm(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc2_.writeByte(FarmPackageType.ENTER_FARM);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  arrange(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(135);
    _loc2_.writeInt(1);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  doMature(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc4_.writeByte(FarmPackageType.ACCELERATE_FIELD);
    _loc4_.writeByte(13);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param3);
    _loc4_.writeInt(param2);
    this.sendPackage(_loc4_);
  }

  toGather(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc3_.writeByte(FarmPackageType.GAIN_FIELD);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  toSpread(param1: any[], param2: number, param3: boolean): void {
    param2 |= 0;
    var _loc5_: number = 0;
    if (!param1 || param1.length == 0) {
      return;
    }
    var _loc4_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc4_.writeByte(FarmPackageType.PAY_FIELD);
    _loc4_.writeInt(param1.length);
    for (_loc5_ of $each(param1)) {
      _loc4_.writeInt(_loc5_);
    }
    _loc4_.writeInt(param2);
    _loc4_.writeBoolean(param3);
    this.sendPackage(_loc4_);
  }

  toKillCrop(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc2_.writeByte(FarmPackageType.KILLCROP_FIELD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  toFarmHelper(param1: any[], param2: boolean): void {
    var _loc5_: any = null;
    var _loc3_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc3_.writeByte(FarmPackageType.HELPER_SWITCH_FIELD);
    _loc3_.writeInt(param1.length);
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      _loc5_ = param1[_loc4_];
      _loc3_.writeInt(_loc5_.currentfindIndex);
      _loc3_.writeInt(_loc5_.currentSeedText);
      _loc3_.writeInt(_loc5_.currentSeedNum);
      _loc3_.writeInt(_loc5_.currentFertilizerText);
      _loc3_.writeInt(_loc5_.autoFertilizerNum);
      _loc3_.writeBoolean(param2);
      _loc4_++;
    }
    this.sendPackage(_loc3_);
  }

  toHelperRenewMoney(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc3_.writeByte(FarmPackageType.HELPER_PAY_FIELD);
    _loc3_.writeInt(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  exitFarm(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc2_.writeByte(FarmPackageType.EXIT_FARM);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendBeginHelper(param1: any[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc2_.writeByte(FarmPackageType.HELPER_SWITCH_FIELD);
    _loc2_.writeBoolean(param1[0]);
    if (param1[0]) {
      _loc2_.writeInt(param1[1]);
      _loc2_.writeInt(param1[2]);
      _loc2_.writeInt(param1[3]);
      _loc2_.writeInt(param1[4]);
      _loc2_.writeInt(param1[5]);
      _loc2_.writeInt(param1[6]);
      _loc2_.writeBoolean(param1[7]);
    }
    this.sendPackage(_loc2_);
  }

  sendBuyPetExpItem(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.PET);
    _loc2_.writeByte(FarmPackageType.BUY_PET_EXP_ITEM);
    _loc2_.writeBoolean(param1);
    this.sendPackage(_loc2_);
  }

  giftPacks(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.FARM);
    _loc2_.writeByte(FarmPackageType.FARM_GIFTPACKS);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendAccumulativeLoginAward(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.ACCUMULATIVELOGIN_AWARD);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendChickenBoxUseEagleEye(param1: NewChickenBoxItem): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc2_.writeInt(NewChickenBoxPackageType.USEEAGLEEYE);
    _loc2_.writeInt(param1.position);
    this.sendPackage(_loc2_);
  }

  sendChickenBoxTakeOverCard(param1: NewChickenBoxItem): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc2_.writeInt(NewChickenBoxPackageType.TAKEOVERCARD);
    _loc2_.writeInt(param1.info.Position);
    this.sendPackage(_loc2_);
  }

  sendOverShowItems(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.AllITEMSHOW);
    this.sendPackage(_loc1_);
  }

  sendFlushNewChickenBox(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.FLUSHCHICKENVIEW);
    this.sendPackage(_loc1_);
  }

  sendClickStartBntNewChickenBox(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.CLICKSTARTBNT);
    this.sendPackage(_loc1_);
  }

  sendNewChickenBox(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.ENTERCHICKENVIEW);
    this.sendPackage(_loc1_);
  }

  showHideTitleState(flag: boolean): void {
    var _loc2_: PackageOut = new PackageOut(279);
    _loc2_.writeBoolean(flag);
    this.sendPackage(_loc2_);
  }

  sendpkgCheckHack(): void {
    //ConsoleLog.write("send");
    var pkg: PackageOut = new PackageOut(300);
    pkg.writeInt(0);
    this.sendPackage(pkg);
  }

  enterWorldBossRoom(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc1_.writeByte(WorldBossGamePackageType.ENTER_WORLDBOSSROOM);
    this.sendPackage(_loc1_);
  }

  sendAddPlayer(param1: Point): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc2_.writeByte(WorldBossGamePackageType.ADDPLAYERS);
    _loc2_.writeInt(param1.x);
    _loc2_.writeInt(param1.y);
    this.sendPackage(_loc2_);
  }

  sendWorldBossRoomMove(param1: number, param2: number, param3: string): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc4_.writeByte(WorldBossGamePackageType.MOVE);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeUTF(param3);
    this.sendPackage(_loc4_);
  }

  sendWorldBossRoomStauts(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc2_.writeByte(WorldBossGamePackageType.STAUTS);
    _loc2_.writeByte(param1);
    this.sendPackage(_loc2_);
  }

  sendLeaveBossRoom(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc1_.writeByte(WorldBossGamePackageType.LEAVE_ROOM);
    this.sendPackage(_loc1_);
  }

  sendBuyWorldBossBuff(param1: any[]): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.WORLDBOSS_CMD);
    _loc2_.writeByte(WorldBossGamePackageType.BUFF_BUY);
    _loc2_.writeInt(param1.length);
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc2_.writeInt(param1[_loc3_]);
      _loc3_++;
    }
    this.sendPackage(_loc2_);
  }

  //worldboss end
  //Lanternriddles Begin
  sendLanternRiddlesQuestion(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ACTIVITY_SYSTEM);
    _loc1_.writeByte(LanternriddlesPackageType.LANTERNRIDDLES_QUESTION);
    this.sendPackage(_loc1_);
  }

  sendLanternRiddlesAnswer(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.ACTIVITY_SYSTEM);
    _loc4_.writeByte(LanternriddlesPackageType.LANTERNRIDDLES_ANSWER);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    this.sendPackage(_loc4_);
  }

  sendLanternRiddlesUseSkill(param1: number, param2: number, param3: number, param4: boolean = true): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.ACTIVITY_SYSTEM);
    _loc5_.writeByte(LanternriddlesPackageType.LANTERNRIDDLES_SKILL);
    _loc5_.writeInt(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeBoolean(false);
    this.sendPackage(_loc5_);
  }

  sendLanternRiddlesRankInfo(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ACTIVITY_SYSTEM);
    _loc1_.writeByte(LanternriddlesPackageType.LANTERNRIDDLES_RANKINFO);
    this.sendPackage(_loc1_);
  }

  //Lanternriddles End
  //Code ga hanh
  sendChickActivationQuery(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.ACTIVITY_PACKAGE);
    _loc1_.writeInt(ChickActivationType.CHICKACTIVATION);
    _loc1_.writeInt(ChickActivationType.CHICKACTIVATION_QUERY);
    this.sendPackage(_loc1_);
  }

  sendChickActivationOpenKey(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.ACTIVITY_PACKAGE);
    _loc2_.writeInt(ChickActivationType.CHICKACTIVATION);
    _loc2_.writeInt(ChickActivationType.CHICKACTIVATION_OPENKEY);
    _loc2_.writeUTF(param1);
    this.sendPackage(_loc2_);
  }

  sendChickActivationGetAward(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.ACTIVITY_PACKAGE);
    _loc3_.writeInt(ChickActivationType.CHICKACTIVATION);
    _loc3_.writeInt(ChickActivationType.CHICKACTIVATION_GETAWARD);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    this.sendPackage(_loc3_);
  }

  //
  //Ngoi sao may man
  sendLuckyStarEnter(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.ENTER_GAME);
    this.sendPackage(_loc1_);
  }

  sendLuckyStarClose(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.CLOSE_GAME);
    this.sendPackage(_loc1_);
  }

  sendLuckyStarTurn(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.START_TURN);
    this.sendPackage(_loc1_);
  }

  sendLuckyStarTurnComplete(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.NEWCHICKENBOX_SYS);
    _loc1_.writeInt(NewChickenBoxPackageType.TURN_COMPLETE);
    this.sendPackage(_loc1_);
  }

  //
  //LatentEnergy
  sendLatentEnergy(param1: number, param2: number, param3: number, param4: number = -1, param5: number = -1): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.LATENT_ENERGY);
    _loc6_.writeByte(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3);
    if (param1 == 1) {
      _loc6_.writeInt(param4);
      _loc6_.writeInt(param5);
    }
    this.sendPackage(_loc6_);
  }

  //
  //GemStone
  fightSpiritRequest(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.FIGHT_SPIRIT);
    _loc1_.writeByte(FightSpiritPackageType.FIGHT_SPIRIT_INIT);
    this.sendPackage(_loc1_);
  }

  figSpiritUpGrade(param1: GemstnoeSendInfo): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.FIGHT_SPIRIT);
    _loc2_.writeByte(FightSpiritPackageType.FIGHT_SPIRIT_LEVELUP);
    _loc2_.writeInt(param1.autoBuyId);
    _loc2_.writeInt(param1.goodsId);
    _loc2_.writeInt(param1.type);
    _loc2_.writeInt(param1.templeteId);
    _loc2_.writeInt(param1.fightSpiritId);
    _loc2_.writeInt(param1.equipPlayce);
    _loc2_.writeInt(param1.place);
    _loc2_.writeInt(param1.pointXY);
    this.sendPackage(_loc2_);
  }

  //
  //Avatar
  sendAvatarCollectionActive(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var loc4: PackageOut = new PackageOut(ePackageType.AVATAR_COLLECTION);
    loc4.writeByte(AvatarCollectionPackageType.ACTIVE);
    loc4.writeInt(param1);
    loc4.writeInt(param2);
    loc4.writeInt(param3);
    this.sendPackage(loc4);
  }

  sendAvatarCollectionDelayTime(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var loc3: PackageOut = new PackageOut(ePackageType.AVATAR_COLLECTION);
    loc3.writeByte(AvatarCollectionPackageType.DELAY_TIME);
    loc3.writeInt(param1);
    loc3.writeInt(param2);
    this.sendPackage(loc3);
  }

  //
  sendLightRoadStarEnter(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.LIGHTROAD_SYSTEM);
    _loc1_.writeByte(LightRoadPackageType.ENTER_GAME);
    this.sendPackage(_loc1_);
  }

  lightRoadPointWork(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.LIGHTROAD_SYSTEM);
    _loc2_.writeByte(LightRoadPackageType.BECHOOSE_POINT);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

  sendGuildMemberWeekAddRanking(param1: any[]): void {
    var _loc2_: number = param1.length;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GUILDMEMBERWEEK_SYSTEM);
    _loc3_.writeByte(GuildMemberWeekPackageType.SEND_ADDRUNKING);
    _loc3_.writeInt(_loc2_);
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      _loc3_.writeInt(param1[_loc4_]);
      _loc4_++;
    }
    this.sendPackage(_loc3_);
  }

  sendGuildMemberWeekStarEnter(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GUILDMEMBERWEEK_SYSTEM);
    _loc1_.writeByte(GuildMemberWeekPackageType.ENTER_GAME);
    this.sendPackage(_loc1_);
  }

  sendGuildMemberWeekStarClose(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GUILDMEMBERWEEK_SYSTEM);
    _loc1_.writeByte(GuildMemberWeekPackageType.CLOSE);
    this.sendPackage(_loc1_);
  }

  sendHonorUp(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.HONOR_UP_COUNT);
    _loc3_.writeByte(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  sendOpenOneTotem(param1: boolean, param2: boolean): void {
    var _loc3_: PackageOut = new PackageOut(ePackageType.TOTEM);
    _loc3_.writeBoolean(param1);
    _loc3_.writeBoolean(param2);
    this.sendPackage(_loc3_);
  }

  necklaceStrength(param1: number, param2: number, param3: number = 2): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.NECKLACE_STRENGTH);
    _loc4_.writeByte(param3);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param1);
    this.sendPackage(_loc4_);
  }

  sendEquipGhost(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.EQUIP_GHOST);
    this.sendPackage(_loc1_);
  }

  sendForgeSuit(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.STORE_FINE_SUIT);
    _loc2_.writeByte(FineStorePackageType.FORGE_SUIT);
    _loc2_.writeInt(param1);
    this.sendPackage(_loc2_);
  }

}
$class(GameSocketOut, "ddt.manager.GameSocketOut", {
  fields(this: GameSocketOut) {
    this._socket ??= null;
  },
});
