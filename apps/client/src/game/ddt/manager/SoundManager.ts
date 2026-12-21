// Gerado de `ddt/manager/SoundManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { NetConnection } from "@ddt/flash/net/NetConnection";
import { NetStream } from "@ddt/flash/net/NetStream";
import { NetStatusEvent } from "@ddt/flash/events/NetStatusEvent";
import { SoundTransform } from "@ddt/flash/media/SoundTransform";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { SoundChannel } from "@ddt/flash/media/SoundChannel";
import { Event } from "@ddt/flash/events/Event";
import { randRange } from "../../road7th/math/randRange";
import type { Sound } from "@ddt/flash/media/Sound";

export class SoundManager {
  declare currentMusicTry: number;
  declare _dic: Dictionary;
  declare _music: any[];
  declare _allowSound: boolean;
  declare _currentSound: Dictionary;
  declare _allowMusic: boolean;
  declare _currentMusic: string;
  declare _musicLoop: boolean;
  declare _isMusicPlaying: boolean;
  declare _musicPlayList: any[];
  declare _musicVolume: number;
  declare soundVolumn: number;
  declare _nc: NetConnection;
  declare _ns: NetStream;

  static readonly MusicFailedTryTime: number = 3;
  static _instance: SoundManager = null;
  static SITE_MAIN: string = "";

  constructor() {
    $init(this);
    this._dic = new Dictionary();
    this._currentSound = new Dictionary(true);
    this._isMusicPlaying = false;
    this._musicLoop = false;
    this._allowMusic = true;
    this._allowSound = true;
    this._nc = new NetConnection();
    this._nc.connect(null);
    this._ns = new NetStream(this._nc);
    this._ns.bufferTime = 0.3;
    this._ns.client = this;
    this._ns.addEventListener(NetStatusEvent.NET_STATUS, $m(this, "__netStatus"));
    this._musicPlayList = [];
  }

  static get instance(): SoundManager {
    if (SoundManager._instance == null) {
      SoundManager._instance = new SoundManager();
    }
    return SoundManager._instance;
  }

  get allowSound(): boolean {
    return this._allowSound;
  }

  set allowSound(param1: boolean) {
    if (this._allowSound == param1) {
      return;
    }
    this._allowSound = param1;
    if (!this._allowSound) {
      this.stopAllSound();
    }
  }

  get allowMusic(): boolean {
    return this._allowMusic;
  }

  set allowMusic(param1: boolean) {
    if (this._allowMusic == param1) {
      return;
    }
    this._allowMusic = param1;
    if (this._allowMusic) {
      this.resumeMusic();
    }
    else {
      this.pauseMusic();
    }
  }

  onPlayStatus(param1: any): void {
  }

  setup(param1: any[], param2: string): void {
    this._music = !!Boolean(param1) ? param1 : [];
    SoundManager.SITE_MAIN = param2;
  }

  setConfig(param1: boolean, param2: boolean, param3: number, param4: number): void {
    param3 = +param3; param4 = +param4;
    this.allowMusic = param1;
    this.allowSound = param2;
    this._musicVolume = param3;
    if (this.allowMusic) {
      this._ns.soundTransform = new SoundTransform(param3 / 100);
    }
    this.soundVolumn = param4;
  }

  setupAudioResource(): void {
    this.init();
  }

  init(): void {
    this._dic.set("001", ModuleLoader.getDefinition("Sound001"));
    this._dic.set("003", ModuleLoader.getDefinition("Sound003"));
    this._dic.set("006", ModuleLoader.getDefinition("Sound006"));
    this._dic.set("007", ModuleLoader.getDefinition("Sound007"));
    this._dic.set("008", ModuleLoader.getDefinition("Sound008"));
    this._dic.set("009", ModuleLoader.getDefinition("Sound009"));
    this._dic.set("010", ModuleLoader.getDefinition("Sound010"));
    this._dic.set("012", ModuleLoader.getDefinition("Sound012"));
    this._dic.set("013", ModuleLoader.getDefinition("Sound013"));
    this._dic.set("014", ModuleLoader.getDefinition("Sound014"));
    this._dic.set("015", ModuleLoader.getDefinition("Sound015"));
    this._dic.set("016", ModuleLoader.getDefinition("Sound016"));
    this._dic.set("017", ModuleLoader.getDefinition("Sound017"));
    this._dic.set("018", ModuleLoader.getDefinition("Sound018"));
    this._dic.set("019", ModuleLoader.getDefinition("Sound019"));
    this._dic.set("020", ModuleLoader.getDefinition("Sound020"));
    this._dic.set("021", ModuleLoader.getDefinition("Sound021"));
    this._dic.set("023", ModuleLoader.getDefinition("Sound023"));
    this._dic.set("025", ModuleLoader.getDefinition("Sound025"));
    this._dic.set("027", ModuleLoader.getDefinition("Sound027"));
    this._dic.set("029", ModuleLoader.getDefinition("Sound029"));
    this._dic.set("031", ModuleLoader.getDefinition("Sound031"));
    this._dic.set("033", ModuleLoader.getDefinition("Sound033"));
    this._dic.set("035", ModuleLoader.getDefinition("Sound035"));
    this._dic.set("038", ModuleLoader.getDefinition("Sound038"));
    this._dic.set("039", ModuleLoader.getDefinition("Sound039"));
    this._dic.set("040", ModuleLoader.getDefinition("Sound040"));
    this._dic.set("041", ModuleLoader.getDefinition("Sound041"));
    this._dic.set("042", ModuleLoader.getDefinition("Sound042"));
    this._dic.set("043", ModuleLoader.getDefinition("Sound043"));
    this._dic.set("044", ModuleLoader.getDefinition("Sound044"));
    this._dic.set("045", ModuleLoader.getDefinition("Sound045"));
    this._dic.set("047", ModuleLoader.getDefinition("Sound047"));
    this._dic.set("048", ModuleLoader.getDefinition("Sound048"));
    this._dic.set("049", ModuleLoader.getDefinition("Sound049"));
    this._dic.set("050", ModuleLoader.getDefinition("Sound050"));
    this._dic.set("057", ModuleLoader.getDefinition("Sound057"));
    this._dic.set("058", ModuleLoader.getDefinition("Sound058"));
    this._dic.set("063", ModuleLoader.getDefinition("Sound063"));
    this._dic.set("064", ModuleLoader.getDefinition("Sound064"));
    this._dic.set("067", ModuleLoader.getDefinition("Sound067"));
    this._dic.set("069", ModuleLoader.getDefinition("Sound069"));
    this._dic.set("071", ModuleLoader.getDefinition("Sound071"));
    this._dic.set("073", ModuleLoader.getDefinition("Sound073"));
    this._dic.set("075", ModuleLoader.getDefinition("Sound075"));
    this._dic.set("078", ModuleLoader.getDefinition("Sound078"));
    this._dic.set("079", ModuleLoader.getDefinition("Sound079"));
    this._dic.set("081", ModuleLoader.getDefinition("Sound081"));
    this._dic.set("083", ModuleLoader.getDefinition("Sound083"));
    this._dic.set("087", ModuleLoader.getDefinition("Sound087"));
    this._dic.set("088", ModuleLoader.getDefinition("Sound088"));
    this._dic.set("089", ModuleLoader.getDefinition("Sound089"));
    this._dic.set("090", ModuleLoader.getDefinition("Sound090"));
    this._dic.set("091", ModuleLoader.getDefinition("Sound091"));
    this._dic.set("092", ModuleLoader.getDefinition("Sound092"));
    this._dic.set("093", ModuleLoader.getDefinition("Sound093"));
    this._dic.set("094", ModuleLoader.getDefinition("Sound094"));
    this._dic.set("095", ModuleLoader.getDefinition("Sound095"));
    this._dic.set("096", ModuleLoader.getDefinition("Sound096"));
    this._dic.set("097", ModuleLoader.getDefinition("Sound097"));
    this._dic.set("098", ModuleLoader.getDefinition("Sound098"));
    this._dic.set("099", ModuleLoader.getDefinition("Sound099"));
    this._dic.set("100", ModuleLoader.getDefinition("Sound100"));
    this._dic.set("101", ModuleLoader.getDefinition("Sound101"));
    this._dic.set("102", ModuleLoader.getDefinition("Sound102"));
    this._dic.set("103", ModuleLoader.getDefinition("Sound103"));
    this._dic.set("104", ModuleLoader.getDefinition("Sound104"));
    this._dic.set("105", ModuleLoader.getDefinition("Sound105"));
    this._dic.set("106", ModuleLoader.getDefinition("Sound106"));
    this._dic.set("107", ModuleLoader.getDefinition("Sound107"));
    this._dic.set("108", ModuleLoader.getDefinition("Sound108"));
    this._dic.set("109", ModuleLoader.getDefinition("Sound109"));
    this._dic.set("110", ModuleLoader.getDefinition("Sound110"));
    this._dic.set("111", ModuleLoader.getDefinition("Sound111"));
    this._dic.set("112", ModuleLoader.getDefinition("Sound112"));
    this._dic.set("113", ModuleLoader.getDefinition("Sound113"));
    this._dic.set("114", ModuleLoader.getDefinition("Sound114"));
    this._dic.set("115", ModuleLoader.getDefinition("Sound115"));
    this._dic.set("116", ModuleLoader.getDefinition("Sound116"));
    this._dic.set("117", ModuleLoader.getDefinition("Sound117"));
    this._dic.set("118", ModuleLoader.getDefinition("Sound118"));
    this._dic.set("119", ModuleLoader.getDefinition("Sound119"));
    this._dic.set("120", ModuleLoader.getDefinition("Sound120"));
    this._dic.set("121", ModuleLoader.getDefinition("Sound121"));
    this._dic.set("122", ModuleLoader.getDefinition("Sound122"));
    this._dic.set("123", ModuleLoader.getDefinition("Sound123"));
    this._dic.set("124", ModuleLoader.getDefinition("Sound124"));
    this._dic.set("125", ModuleLoader.getDefinition("Sound125"));
    this._dic.set("126", ModuleLoader.getDefinition("Sound126"));
    this._dic.set("127", ModuleLoader.getDefinition("Sound127"));
    this._dic.set("128", ModuleLoader.getDefinition("Sound128"));
    this._dic.set("129", ModuleLoader.getDefinition("Sound129"));
    this._dic.set("130", ModuleLoader.getDefinition("Sound130"));
    this._dic.set("131", ModuleLoader.getDefinition("Sound131"));
    this._dic.set("132", ModuleLoader.getDefinition("Sound132"));
    this._dic.set("133", ModuleLoader.getDefinition("Sound133"));
    this._dic.set("134", ModuleLoader.getDefinition("Sound134"));
    this._dic.set("135", ModuleLoader.getDefinition("Sound135"));
    this._dic.set("136", ModuleLoader.getDefinition("Sound136"));
    this._dic.set("137", ModuleLoader.getDefinition("Sound137"));
    this._dic.set("138", ModuleLoader.getDefinition("Sound138"));
    this._dic.set("139", ModuleLoader.getDefinition("Sound139"));
    this._dic.set("141", ModuleLoader.getDefinition("Sound141"));
    this._dic.set("142", ModuleLoader.getDefinition("Sound142"));
    this._dic.set("143", ModuleLoader.getDefinition("Sound143"));
    this._dic.set("144", ModuleLoader.getDefinition("Sound144"));
    this._dic.set("145", ModuleLoader.getDefinition("Sound145"));
    this._dic.set("146", ModuleLoader.getDefinition("Sound146"));
    this._dic.set("147", ModuleLoader.getDefinition("Sound147"));
    this._dic.set("148", ModuleLoader.getDefinition("Sound148"));
    this._dic.set("149", ModuleLoader.getDefinition("Sound149"));
    this._dic.set("150", ModuleLoader.getDefinition("Sound150"));
    this._dic.set("151", ModuleLoader.getDefinition("Sound151"));
    this._dic.set("152", ModuleLoader.getDefinition("Sound152"));
    this._dic.set("153", ModuleLoader.getDefinition("Sound153"));
    this._dic.set("155", ModuleLoader.getDefinition("Sound155"));
    this._dic.set("156", ModuleLoader.getDefinition("Sound156"));
    this._dic.set("157", ModuleLoader.getDefinition("Sound157"));
    this._dic.set("158", ModuleLoader.getDefinition("Sound158"));
    this._dic.set("159", ModuleLoader.getDefinition("Sound159"));
    this._dic.set("160", ModuleLoader.getDefinition("Sound160"));
    this._dic.set("161", ModuleLoader.getDefinition("Sound161"));
    this._dic.set("162", ModuleLoader.getDefinition("Sound162"));
    this._dic.set("163", ModuleLoader.getDefinition("Sound163"));
    this._dic.set("164", ModuleLoader.getDefinition("Sound164"));
    this._dic.set("165", ModuleLoader.getDefinition("Sound165"));
    this._dic.set("1001", ModuleLoader.getDefinition("Sound1001"));
  }

  checkHasSound(param1: string): boolean {
    if (this._dic.get(param1) != null) {
      return true;
    }
    return false;
  }

  initSound(param1: string): void {
    if (this.checkHasSound(param1)) {
      return;
    }
    this._dic.set(param1, ModuleLoader.getDefinition("Sound" + param1));
  }

  play(param1: string, param2: boolean = false, param3: boolean = true, param4: number = 0): SoundChannel {
    param4 = +param4;
    if (this._dic.get(param1) == null) {
      return null;
    }
    if (this._allowSound) {
      try {
        if (param2 || param3 || !this.isPlaying(param1)) {
          return this.playSoundImp(param1, param4);
        }
      } catch (e: any) {
      }
    }
    return null;
  }

  playButtonSound(): void {
    this.play("008");
  }

  playSoundImp(param1: string, param2: number): SoundChannel {
    param2 = +param2;
    var _loc3_: Sound = new (this._dic.get(param1))();
    var _loc4_: SoundChannel = _loc3_.play(0, param2, new SoundTransform(this.soundVolumn / 100));
    _loc4_.addEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    this._currentSound.set(param1, _loc4_);
    return _loc4_;
  }

  __soundComplete(param1: Event): void {
    var _loc3_: any = null;
    var _loc2_: SoundChannel = $as(param1.currentTarget, SoundChannel);
    _loc2_.removeEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    _loc2_.stop();
    for (_loc3_ of $keys(this._currentSound)) {
      if (this._currentSound.get(_loc3_) == _loc2_) {
        this._currentSound.set(_loc3_, null);
        return;
      }
    }
  }

  stop(param1: string): void {
    if (this._currentSound.get(param1)) {
      this._currentSound.get(param1).stop();
      this._currentSound.set(param1, null);
    }
  }

  stopAllSound(): void {
    var _loc1_: SoundChannel = null;
    for (_loc1_ of $each(this._currentSound)) {
      if (_loc1_) {
        _loc1_.stop();
      }
    }
    this._currentSound = new Dictionary();
  }

  isPlaying(param1: string): boolean {
    return this._currentSound.get(param1) == null ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  playMusic(param1: string, param2: boolean = true, param3: boolean = false): void {
    this.currentMusicTry = 0;
    if (param3 || this._currentMusic != param1) {
      if (this._isMusicPlaying) {
        this.stopMusic();
      }
      this.playMusicImp([param1], param2);
    }
  }

  playMusicImp(param1: any[], param2: boolean): void {
    this._musicLoop = param2;
    this._musicPlayList = param1;
    if (param1.length > 0) {
      this._currentMusic = param1[0];
      this._isMusicPlaying = true;
      this._ns.play(SoundManager.SITE_MAIN + "sound/" + this._currentMusic + ".flv");
      this._ns.soundTransform = new SoundTransform(this._musicVolume / 100);
      if (!this._allowMusic) {
        this._ns.removeEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
        this.pauseMusic();
      }
      else {
        this._ns.addEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
      }
    }
  }

  __onMusicStaus(param1: NetStatusEvent): void {
    if (param1.info.code == "NetConnection.Connect.Failed" || param1.info.code == "NetStream.Play.StreamNotFound") {
      if (this.currentMusicTry < SoundManager.MusicFailedTryTime) {
        ++this.currentMusicTry;
        this._ns.play(SoundManager.SITE_MAIN + "sound/" + this._currentMusic + ".flv");
      }
      else {
        this._ns.removeEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
      }
    }
    else if (param1.info.code == "NetStream.Play.Start") {
      this._ns.removeEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
    }
  }

  setMusicVolumeByRatio(param1: number): void {
    param1 = +param1;
    if (this.allowMusic) {
      this._musicVolume *= param1;
      this._ns.soundTransform = new SoundTransform(this._musicVolume / 100);
    }
  }

  pauseMusic(): void {
    if (this._isMusicPlaying) {
      this._ns.soundTransform = new SoundTransform(0);
      this._isMusicPlaying = false;
    }
  }

  resumeMusic(): void {
    if (this._allowMusic && this._currentMusic) {
      this._ns.soundTransform = new SoundTransform(this._musicVolume / 100);
      this._isMusicPlaying = true;
    }
  }

  stopMusic(): void {
    if (this._currentMusic) {
      this._isMusicPlaying = false;
      this._ns.close();
      this._currentMusic = null;
    }
  }

  playGameBackMusic(param1: string): void {
    this.playMusicImp([param1, param1], false);
  }

  __netStatus(param1: NetStatusEvent): void {
    var _loc2_: number = 0;
    if (param1.info.code == "NetStream.Play.Stop") {
      if (this._musicLoop) {
        this.playMusicImp(this._musicPlayList, true);
      }
      else if (this._musicPlayList.length > 0) {
        this.playMusicImp(this._musicPlayList, false);
      }
      else {
        _loc2_ = int(randRange(0, this._music.length - 1));
        this.playMusicImp([this._music[_loc2_]], false);
      }
    }
  }

  onMetaData(param1: any): void {
  }

  onXMPData(param1: any): void {
  }

  onCuePoint(param1: any): void {
  }

}
$class(SoundManager, "ddt.manager.SoundManager", {
  fields(this: SoundManager) {
    this.currentMusicTry = 0;
    this._dic ??= null;
    this._music ??= null;
    this._allowSound ??= false;
    this._currentSound ??= null;
    this._allowMusic ??= false;
    this._currentMusic ??= null;
    this._musicLoop ??= false;
    this._isMusicPlaying ??= false;
    this._musicPlayList ??= null;
    this._musicVolume ??= NaN;
    this.soundVolumn ??= NaN;
    this._nc ??= null;
    this._ns ??= null;
  },
  describe: "a:allowSound:Boolean:readwrite;a:allowMusic:Boolean:readwrite",
});
