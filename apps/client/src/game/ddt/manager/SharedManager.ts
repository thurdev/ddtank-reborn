// Gerado de `ddt/manager/SharedManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $keys, $statics, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerManager } from "./PlayerManager";
import { FightPropMode } from "../data/FightPropMode";
import { SharedObject } from "@ddt/flash/net/SharedObject";
import { SoundManager } from "./SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { SharedEvent } from "../events/SharedEvent";

export class SharedManager extends EventDispatcher {
  declare allowMusic: boolean;
  declare allowSound: boolean;
  declare showTopMessageBar: boolean;
  declare _showInvateWindow: boolean;
  declare showParticle: boolean;
  declare showOL: boolean;
  declare lastBuyCount: number;
  declare showCI: boolean;
  declare showHat: boolean;
  declare showGlass: boolean;
  declare showSuit: boolean;
  declare fastReplys: any;
  declare musicVolumn: number;
  declare soundVolumn: number;
  declare StrengthMoney: number;
  declare ComposeMoney: number;
  declare FusionMoney: number;
  declare TransferMoney: number;
  declare KeyAutoSnap: boolean;
  declare ShowBattleGuide: boolean;
  declare isHintPropExpire: boolean;
  declare AutoReady: boolean;
  declare GameKeySets: any;
  declare AuctionInfos: any;
  declare AuctionIDs: any;
  declare setBagLocked: boolean;
  declare hasStrength3: any;
  declare recentContactsID: any;
  declare StoreBuyInfo: any;
  declare deadtip: number;
  declare hasCheckedOverFrameRate: boolean;
  declare hasEnteredFightLib: any;
  declare isAffirm: boolean;
  declare recommendNum: number;
  declare isRecommend: boolean;
  declare isSetingMovieClip: boolean;
  declare voteData: Dictionary;
  declare giftFirstShow: boolean;
  declare cardSystemShow: boolean;
  declare texpSystemShow: boolean;
  declare divorceBoolean: boolean;
  declare friendBrithdayName: string;
  declare _autoSnsSend: boolean;
  declare spacialReadedMail: Dictionary;
  declare deleteMail: Dictionary;
  declare privateChatRecord: Dictionary;
  declare autoWish: boolean;
  declare _allowSnsSend: boolean;
  declare _autoCaddy: boolean;
  declare _autoOfferPack: boolean;
  declare _autoBead: boolean;
  declare _autoWishBead: boolean;
  declare _edictumVersion: string;
  declare _propLayerMode: number;
  declare _isCommunity: boolean;
  declare awayAutoReply: any;
  declare busyAutoReply: any;
  declare noDistrubAutoReply: any;
  declare shoppingAutoReply: any;
  declare isRefreshPet: boolean;
  declare isRefreshSkill: boolean;
  declare isRefreshBand: boolean;
  declare _propTransparent: boolean;
  declare boxType: number;
  declare stoneFriend: boolean;
  declare halliconExperienceStep: number;
  declare isBuyInteger: boolean;
  declare isBuyIntegerBind: boolean;
  declare isBuyHit: boolean;
  declare isBuyHitBind: boolean;

  static RIGHT_PROP: any[] = [10001, 10003, 10002, 10004, 10005, 10006, 10007];
  static readonly KEY_SET_ABLE: any[] = [10001, 10003, 10002, 10004, 10005, 10006, 10007, 10008];
  declare static instance: SharedManager;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): SharedManager {
    return SharedManager.instance;
  }

  get autoSnsSend(): boolean {
    return this._autoSnsSend;
  }

  set autoSnsSend(param1: boolean) {
    if (this._autoSnsSend == param1) {
      return;
    }
    this._autoSnsSend = param1;
    this.save();
  }

  get allowSnsSend(): boolean {
    return this._allowSnsSend;
  }

  get autoCaddy(): boolean {
    return this._autoCaddy;
  }

  set autoCaddy(param1: boolean) {
    if (this._autoCaddy != param1) {
      this._autoCaddy = param1;
      this.save();
    }
  }

  get autoOfferPack(): boolean {
    return this._autoOfferPack;
  }

  set autoOfferPack(param1: boolean) {
    if (this._autoOfferPack != param1) {
      this._autoOfferPack = param1;
      this.save();
    }
  }

  get autoBead(): boolean {
    return this._autoBead;
  }

  set autoWishBead(param1: boolean) {
    if (this._autoWishBead != param1) {
      this._autoWishBead = param1;
      this.save();
    }
  }

  get autoWishBead(): boolean {
    return this._autoWishBead;
  }

  set autoBead(param1: boolean) {
    if (this._autoBead != param1) {
      this._autoBead = param1;
      this.save();
    }
  }

  get edictumVersion(): string {
    return this._edictumVersion;
  }

  set edictumVersion(param1: string) {
    if (this._edictumVersion != param1) {
      this._edictumVersion = param1;
      this.save();
    }
  }

  get propLayerMode(): number {
    if (PlayerManager.Instance.Self.Grade < 4) {
      return FightPropMode.VERTICAL;
    }
    return this._propLayerMode;
  }

  set propLayerMode(param1: number) {
    param1 |= 0;
    if (this._propLayerMode != param1) {
      this._propLayerMode = param1;
      this.save();
    }
  }

  set allowSnsSend(param1: boolean) {
    if (this._allowSnsSend == param1) {
      return;
    }
    this._allowSnsSend = param1;
    this.save();
  }

  get showInvateWindow(): boolean {
    return this._showInvateWindow;
  }

  set showInvateWindow(param1: boolean) {
    this._showInvateWindow = param1;
  }

  get isCommunity(): boolean {
    return this._isCommunity;
  }

  set isCommunity(param1: boolean) {
    this._isCommunity = param1;
  }

  setup(): void {
    this.load();
  }

  reset(): void {
    var _loc1_: SharedObject = SharedObject.getLocal("road");
    _loc1_.clear();
    _loc1_.flush(20 * 1024 * 1024);
  }

  load(): void {
    var so: SharedObject = null;
    var key: string = null;
    var keyII: string = null;
    var keyIII: string = null;
    var keyIV: string = null;
    var keyV: string = null;
    var keyP: string = null;
    var i: number = 0;
    var j: number = 0;
    var k: string = null;
    var id: string = null;
    var key1: string = null;
    var key2: string = null;
    var key3: string = null;
    var key4: string = null;
    var key5: string = null;
    var key6: string = null;
    var key7: string = null;
    try {
      so = SharedObject.getLocal("road");
      this.AuctionInfos = new Object();
      if (so && so.data) {
        if (so.data["allowMusic"] != undefined) {
          this.allowMusic = so.data["allowMusic"];
        }
        if (so.data["allowSound"] != undefined) {
          this.allowSound = so.data["allowSound"];
        }
        if (so.data["showTopMessageBar"] != undefined) {
          this.showTopMessageBar = so.data["showTopMessageBar"];
        }
        if (so.data["showInvateWindow"] != undefined) {
          this.showInvateWindow = so.data["showInvateWindow"];
        }
        if (so.data["showParticle"] != undefined) {
          this.showParticle = so.data["showParticle"];
        }
        if (so.data["showOL"] != undefined) {
          this.showOL = so.data["showOL"];
        }
        if (so.data["showCI"] != undefined) {
          this.showCI = so.data["showCI"];
        }
        if (so.data["showHat"] != undefined) {
          this.showHat = so.data["showHat"];
        }
        if (so.data["showGlass"] != undefined) {
          this.showGlass = so.data["showGlass"];
        }
        if (so.data["showSuit"] != undefined) {
          this.showSuit = so.data["showSuit"];
        }
        if (so.data["musicVolumn"] != undefined) {
          this.musicVolumn = int(so.data["musicVolumn"]);
        }
        if (so.data["soundVolumn"] != undefined) {
          this.soundVolumn = int(so.data["soundVolumn"]);
        }
        if (so.data["KeyAutoSnap"] != undefined) {
          this.KeyAutoSnap = so.data["KeyAutoSnap"];
        }
        if (so.data["giftFirstShow"] != undefined) {
          this.giftFirstShow = so.data["giftFirstShow"];
        }
        if (so.data["cardSystemShow"] != undefined) {
          this.cardSystemShow = so.data["cardSystemShow"];
        }
        if (so.data["texpSystemShow"] != undefined) {
          this.texpSystemShow = so.data["texpSystemShow"];
        }
        if (so.data["divorceBoolean"] != undefined) {
          this.divorceBoolean = so.data["divorceBoolean"];
        }
        if (so.data["friendBrithdayName"] != undefined) {
          this.friendBrithdayName = so.data["friendBrithdayName"];
        }
        if (so.data["AutoReady"] != undefined) {
          this.AutoReady = so.data["AutoReady"];
        }
        if (so.data["ShowBattleGuide"] != undefined) {
          this.ShowBattleGuide = so.data["ShowBattleGuide"];
        }
        if (so.data["isHintPropExpire"] != undefined) {
          this.isHintPropExpire = so.data["isHintPropExpire"];
        }
        if (so.data["hasCheckedOverFrameRate"] != undefined) {
          this.hasCheckedOverFrameRate = so.data["hasCheckedOverFrameRate"];
        }
        if (so.data["isRecommend"] != undefined) {
          this.isRecommend = so.data["isRecommend"];
        }
        if (so.data["recommendNum"] != undefined) {
          this.recommendNum = int(so.data["recommendNum"]);
        }
        if (so.data["isSetingMovieClip"] != undefined) {
          this.isSetingMovieClip = so.data["isSetingMovieClip"];
        }
        if (so.data["propLayerMode"] != undefined) {
          this._propLayerMode = int(so.data["propLayerMode"]);
        }
        if (so.data["autoCaddy"] != undefined) {
          this._autoCaddy = so.data["autoCaddy"];
        }
        if (so.data["autoOfferPack"] != undefined) {
          this._autoOfferPack = so.data["autoOfferPack"];
        }
        if (so.data["autoBead"] != undefined) {
          this._autoBead = so.data["autoBead"];
        }
        if (so.data["edictumVersion"] != undefined) {
          this._edictumVersion = so.data["edictumVersion"];
        }
        if (so.data["stoneFriend"] != undefined) {
          this.stoneFriend = so.data["stoneFriend"];
        }
        if (so.data["hasStrength3"] != undefined) {
          for (key of $keys(so.data["hasStrength3"])) {
            $dset(this.hasStrength3, key, so.data["hasStrength3"][key]);
          }
        }
        if (so.data["recentContactsID"] != undefined) {
          for (keyII of $keys(so.data["recentContactsID"])) {
            $dset(this.recentContactsID, keyII, so.data["recentContactsID"][keyII]);
          }
        }
        if (so.data["voteData"] != undefined) {
          for (keyIII of $keys(so.data["voteData"])) {
            this.voteData.set(keyIII, so.data["voteData"][keyIII]);
          }
        }
        if (so.data["spacialReadedMail"] != undefined) {
          for (keyIV of $keys(so.data["spacialReadedMail"])) {
            this.spacialReadedMail.set(keyIV, so.data["spacialReadedMail"][keyIV]);
          }
        }
        if (so.data["deleteMail"] != undefined) {
          for (keyV of $keys(so.data["deleteMail"])) {
            this.deleteMail.set(keyV, so.data["deleteMail"][keyV]);
          }
        }
        if (so.data["privateChatRecord"] != undefined) {
          for (keyP of $keys(so.data["privateChatRecord"])) {
            this.privateChatRecord.set(keyP, so.data["privateChatRecord"][keyP]);
          }
        }
        if (so.data["GameKeySets"] != undefined) {
          i = 1;
          while (i < SharedManager.KEY_SET_ABLE.length + 1) {
            $dset(this.GameKeySets, String(i), so.data["GameKeySets"][String(i)]);
            i++;
          }
        }
        else {
          j = 0;
          while (j < SharedManager.KEY_SET_ABLE.length) {
            $dset(this.GameKeySets, String(j + 1), SharedManager.KEY_SET_ABLE[j]);
            j++;
          }
        }
        if (so.data["AuctionInfos"] != undefined) {
          for (k of $keys(so.data["AuctionInfos"])) {
            $dset(this.AuctionInfos, k, so.data["AuctionInfos"][k]);
          }
        }
        if (so.data["AuctionIDs"] != undefined) {
          this.AuctionIDs = so.data["AuctionIDs"];
          for (id of $keys(so.data["AuctionInfos"])) {
            $dset(this.AuctionIDs, id, so.data["AuctionInfos"][id]);
          }
        }
        if (so.data["setBagLocked" + PlayerManager.Instance.Self.ID] != undefined) {
          this.setBagLocked = so.data["setBagLocked"];
        }
        if (so.data["deadtip"] != undefined) {
          this.deadtip = int(so.data["deadtip"]);
        }
        if (so.data["StoreBuyInfo"] != undefined) {
          for (key1 of $keys(so.data["StoreBuyInfo"])) {
            $dset(this.StoreBuyInfo, key1, so.data["StoreBuyInfo"][key1]);
          }
        }
        if (so.data["hasEnteredFightLib"] != undefined) {
          for (key2 of $keys(so.data["hasEnteredFightLib"])) {
            $dset(this.hasEnteredFightLib, key2, so.data["hasEnteredFightLib"][key2]);
          }
        }
        if (so.data["isAffirm"] != this.isAffirm) {
          this.isAffirm = so.data["isAffirm"];
        }
        if (so.data["fastReplys"] != undefined) {
          for (key3 of $keys(so.data["fastReplys"])) {
            $dset(this.fastReplys, key3, so.data["fastReplys"][key3]);
          }
        }
        if (so.data["autoSnsSend"] != undefined) {
          this._autoSnsSend = so.data["autoSnsSend"];
        }
        if (so.data["allowSnsSend"] != undefined) {
          this._allowSnsSend = so.data["allowSnsSend"];
        }
        if (so.data["AwayAutoReply"] != undefined) {
          for (key4 of $keys(so.data["AwayAutoReply"])) {
            $dset(this.awayAutoReply, key4, so.data["AwayAutoReply"][key4]);
          }
        }
        if (so.data["BusyAutoReply"] != undefined) {
          for (key5 of $keys(so.data["BusyAutoReply"])) {
            $dset(this.busyAutoReply, key5, so.data["BusyAutoReply"][key5]);
          }
        }
        if (so.data["NoDistrubAutoReply"] != undefined) {
          for (key6 of $keys(so.data["NoDistrubAutoReply"])) {
            $dset(this.noDistrubAutoReply, key6, so.data["NoDistrubAutoReply"][key6]);
          }
        }
        if (so.data["ShoppingAutoReply"] != undefined) {
          for (key7 of $keys(so.data["ShoppingAutoReply"])) {
            $dset(this.shoppingAutoReply, key7, so.data["ShoppingAutoReply"][key7]);
          }
        }
        if (so.data["isCommunity"] != undefined) {
          this.isCommunity = so.data["isCommunity"];
        }
        if (so.data["autoWish"] != undefined) {
          this.autoWish = so.data["autoWish"];
        }
        if (so.data["halliconExperienceStep"] != undefined) {
          this.halliconExperienceStep = int(so.data["halliconExperienceStep"]);
        }
      }
      return;
    } catch (e: any) {
      return;
    } finally {
      this.changed();
    }
  }

  save(): void {
    var _loc1_: SharedObject = null;
    var _loc2_: any = null;
    var _loc3_: any = null;
    try {
      _loc1_ = SharedObject.getLocal("road");
      $dset(_loc1_.data, "allowMusic", this.allowMusic);
      $dset(_loc1_.data, "allowSound", this.allowSound);
      $dset(_loc1_.data, "showTopMessageBar", this.showTopMessageBar);
      $dset(_loc1_.data, "showInvateWindow", this.showInvateWindow);
      $dset(_loc1_.data, "showParticle", this.showParticle);
      $dset(_loc1_.data, "showOL", this.showOL);
      $dset(_loc1_.data, "showCI", this.showCI);
      $dset(_loc1_.data, "showHat", this.showHat);
      $dset(_loc1_.data, "showGlass", this.showGlass);
      $dset(_loc1_.data, "showSuit", this.showSuit);
      $dset(_loc1_.data, "musicVolumn", this.musicVolumn);
      $dset(_loc1_.data, "soundVolumn", this.soundVolumn);
      $dset(_loc1_.data, "KeyAutoSnap", this.KeyAutoSnap);
      $dset(_loc1_.data, "giftFirstShow", this.giftFirstShow);
      $dset(_loc1_.data, "cardSystemShow", this.cardSystemShow);
      $dset(_loc1_.data, "texpSystemShow", this.texpSystemShow);
      $dset(_loc1_.data, "divorceBoolean", this.divorceBoolean);
      $dset(_loc1_.data, "friendBrithdayName", this.friendBrithdayName);
      $dset(_loc1_.data, "AutoReady", this.AutoReady);
      $dset(_loc1_.data, "ShowBattleGuide", this.ShowBattleGuide);
      $dset(_loc1_.data, "isHintPropExpire", this.isHintPropExpire);
      $dset(_loc1_.data, "hasCheckedOverFrameRate", this.hasCheckedOverFrameRate);
      $dset(_loc1_.data, "isAffirm", this.isAffirm);
      $dset(_loc1_.data, "isRecommend", this.isRecommend);
      $dset(_loc1_.data, "recommendNum", this.recommendNum);
      $dset(_loc1_.data, "isSetingMovieClip", this.isSetingMovieClip);
      $dset(_loc1_.data, "propLayerMode", this.propLayerMode);
      $dset(_loc1_.data, "autoCaddy", this._autoCaddy);
      $dset(_loc1_.data, "autoOfferPack", this._autoOfferPack);
      $dset(_loc1_.data, "autoBead", this._autoBead);
      $dset(_loc1_.data, "edictumVersion", this._edictumVersion);
      $dset(_loc1_.data, "stoneFriend", this.stoneFriend);
      _loc2_ = {};
      for (_loc3_ of $keys(this.GameKeySets)) {
        $dset(_loc2_, _loc3_, this.GameKeySets[_loc3_]);
      }
      $dset(_loc1_.data, "GameKeySets", _loc2_);
      if (this.AuctionInfos) {
        $dset(_loc1_.data, "AuctionInfos", this.AuctionInfos);
      }
      if (this.hasStrength3) {
        $dset(_loc1_.data, "hasStrength3", this.hasStrength3);
      }
      if (this.recentContactsID) {
        $dset(_loc1_.data, "recentContactsID", this.recentContactsID);
      }
      if (this.voteData) {
        $dset(_loc1_.data, "voteData", this.voteData);
      }
      if (this.spacialReadedMail) {
        $dset(_loc1_.data, "spacialReadedMail", this.spacialReadedMail);
      }
      if (this.deleteMail) {
        $dset(_loc1_.data, "deleteMail", this.deleteMail);
      }
      if (this.privateChatRecord) {
        $dset(_loc1_.data, "privateChatRecord", this.privateChatRecord);
      }
      if (this.hasEnteredFightLib) {
        $dset(_loc1_.data, "hasEnteredFightLib", this.hasEnteredFightLib);
      }
      if (this.fastReplys) {
        $dset(_loc1_.data, "fastReplys", this.fastReplys);
      }
      if (this.autoWish) {
        $dset(_loc1_.data, "autoWish", this.autoWish);
      }
      $dset(_loc1_.data, "AuctionIDs", this.AuctionIDs);
      $dset(_loc1_.data, "setBagLocked", this.setBagLocked);
      $dset(_loc1_.data, "deadtip", this.deadtip);
      $dset(_loc1_.data, "StoreBuyInfo", this.StoreBuyInfo);
      $dset(_loc1_.data, "autoSnsSend", this._autoSnsSend);
      $dset(_loc1_.data, "allowSnsSend", this._allowSnsSend);
      $dset(_loc1_.data, "AwayAutoReply", this.awayAutoReply);
      $dset(_loc1_.data, "BusyAutoReply", this.busyAutoReply);
      $dset(_loc1_.data, "NoDistrubAutoReply", this.noDistrubAutoReply);
      $dset(_loc1_.data, "ShoppingAutoReply", this.shoppingAutoReply);
      $dset(_loc1_.data, "isCommunity", this.isCommunity);
      $dset(_loc1_.data, "halliconExperienceStep", this.halliconExperienceStep);
      _loc1_.flush(20 * 1024 * 1024);
    } catch (e: any) {
    }
    this.changed();
  }

  changed(): void {
    var _loc1_: any = null;
    SoundManager.instance.setConfig(this.allowMusic, this.allowSound, this.musicVolumn, this.soundVolumn);
    for (_loc1_ of $keys(this.GameKeySets)) {
      if (SharedManager.RIGHT_PROP[int(int(_loc1_) - 1)]) {
        SharedManager.RIGHT_PROP[int(int(_loc1_) - 1)] = this.GameKeySets[_loc1_];
      }
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  set propTransparent(param1: boolean) {
    if (this._propTransparent != param1) {
      this._propTransparent = param1;
      this.dispatchEvent(new SharedEvent(SharedEvent.TRANSPARENTCHANGED));
    }
  }

  get propTransparent(): boolean {
    return this._propTransparent;
  }

}
$class(SharedManager, "ddt.manager.SharedManager", {
  fields(this: SharedManager) {
    this.allowMusic = true;
    this.allowSound = true;
    this.showTopMessageBar = true;
    this._showInvateWindow = true;
    this.showParticle = true;
    this.showOL = true;
    this.lastBuyCount ??= 0;
    this.showCI = true;
    this.showHat = true;
    this.showGlass = true;
    this.showSuit = true;
    this.fastReplys ??= null;
    this.musicVolumn = 50;
    this.soundVolumn = 50;
    this.StrengthMoney = 1000;
    this.ComposeMoney = 1000;
    this.FusionMoney = 1000;
    this.TransferMoney = 1000;
    this.KeyAutoSnap = true;
    this.ShowBattleGuide = true;
    this.isHintPropExpire = true;
    this.AutoReady = true;
    this.GameKeySets ??= null;
    this.AuctionInfos ??= null;
    this.AuctionIDs ??= null;
    this.setBagLocked = false;
    this.hasStrength3 ??= null;
    this.recentContactsID ??= null;
    this.StoreBuyInfo ??= null;
    this.deadtip = 0;
    this.hasCheckedOverFrameRate = false;
    this.hasEnteredFightLib ??= null;
    this.isAffirm = true;
    this.recommendNum = 0;
    this.isRecommend = false;
    this.isSetingMovieClip = true;
    this.voteData ??= null;
    this.giftFirstShow = true;
    this.cardSystemShow = true;
    this.texpSystemShow = true;
    this.divorceBoolean = true;
    this.friendBrithdayName = "";
    this._autoSnsSend = false;
    this.spacialReadedMail ??= null;
    this.deleteMail ??= null;
    this.privateChatRecord ??= null;
    this.autoWish = false;
    this._allowSnsSend = false;
    this._autoCaddy = false;
    this._autoOfferPack = false;
    this._autoBead = false;
    this._autoWishBead = false;
    this._edictumVersion = "";
    this._propLayerMode = 2;
    this._isCommunity = true;
    this.awayAutoReply ??= null;
    this.busyAutoReply ??= null;
    this.noDistrubAutoReply ??= null;
    this.shoppingAutoReply ??= null;
    this.isRefreshPet = false;
    this.isRefreshSkill = false;
    this.isRefreshBand = false;
    this._propTransparent = false;
    this.boxType = 1;
    this.stoneFriend = true;
    this.halliconExperienceStep = 0;
    this.isBuyInteger = false;
    this.isBuyIntegerBind = true;
    this.isBuyHit = false;
    this.isBuyHitBind = true;
    this.fastReplys = new Object();
    this.GameKeySets = new Object();
    this.AuctionInfos = new Object();
    this.AuctionIDs = new Object();
    this.hasStrength3 = new Object();
    this.recentContactsID = new Object();
    this.StoreBuyInfo = new Object();
    this.hasEnteredFightLib = new Object();
    this.voteData = new Dictionary();
    this.spacialReadedMail = new Dictionary();
    this.deleteMail = new Dictionary();
    this.privateChatRecord = new Dictionary();
    this.awayAutoReply = new Object();
    this.busyAutoReply = new Object();
    this.noDistrubAutoReply = new Object();
    this.shoppingAutoReply = new Object();
  },
  describe: "v:allowMusic:Boolean;v:allowSound:Boolean;v:showTopMessageBar:Boolean;v:showParticle:Boolean;v:showOL:Boolean;v:lastBuyCount:int;v:showCI:Boolean;v:showHat:Boolean;v:showGlass:Boolean;v:showSuit:Boolean;v:fastReplys:Object;v:musicVolumn:int;v:soundVolumn:int;v:StrengthMoney:int;v:ComposeMoney:int;v:FusionMoney:int;v:TransferMoney:int;v:KeyAutoSnap:Boolean;v:ShowBattleGuide:Boolean;v:isHintPropExpire:Boolean;v:AutoReady:Boolean;v:GameKeySets:Object;v:AuctionInfos:Object;v:AuctionIDs:Object;v:setBagLocked:Boolean;v:hasStrength3:Object;v:recentContactsID:Object;v:StoreBuyInfo:Object;v:deadtip:int;v:hasCheckedOverFrameRate:Boolean;v:hasEnteredFightLib:Object;v:isAffirm:Boolean;v:recommendNum:int;v:isRecommend:Boolean;v:isSetingMovieClip:Boolean;v:voteData:flash.utils::Dictionary;v:giftFirstShow:Boolean;v:cardSystemShow:Boolean;v:texpSystemShow:Boolean;v:divorceBoolean:Boolean;v:friendBrithdayName:String;v:spacialReadedMail:flash.utils::Dictionary;v:deleteMail:flash.utils::Dictionary;v:privateChatRecord:flash.utils::Dictionary;v:autoWish:Boolean;v:awayAutoReply:Object;v:busyAutoReply:Object;v:noDistrubAutoReply:Object;v:shoppingAutoReply:Object;v:isRefreshPet:Boolean;v:isRefreshSkill:Boolean;v:isRefreshBand:Boolean;v:boxType:int;v:stoneFriend:Boolean;v:halliconExperienceStep:int;v:isBuyInteger:Boolean;v:isBuyIntegerBind:Boolean;v:isBuyHit:Boolean;v:isBuyHitBind:Boolean;a:autoSnsSend:Boolean:readwrite;a:allowSnsSend:Boolean:readwrite;a:autoCaddy:Boolean:readwrite;a:autoOfferPack:Boolean:readwrite;a:autoBead:Boolean:readwrite;a:autoWishBead:Boolean:readwrite;a:edictumVersion:String:readwrite;a:propLayerMode:int:readwrite;a:showInvateWindow:Boolean:readwrite;a:isCommunity:Boolean:readwrite;a:propTransparent:Boolean:readwrite",
});
$statics(SharedManager, ["instance"], () => {
  SharedManager.instance = new SharedManager();
});
