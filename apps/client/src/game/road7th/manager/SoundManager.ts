// Gerado de `road7th/manager/SoundManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { randRange } from "../math/randRange";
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

  static _instance: SoundManager = null;
  static readonly MusicFailedTryTime: number = 3;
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

  set allowSound(value: boolean) {
    if (this._allowSound == value) {
      return;
    }
    this._allowSound = value;
    if (!this._allowSound) {
      this.stopAllSound();
    }
  }

  get allowMusic(): boolean {
    return this._allowMusic;
  }

  set allowMusic(value: boolean) {
    if (this._allowMusic == value) {
      return;
    }
    this._allowMusic = value;
    if (this._allowMusic) {
      this.resumeMusic();
    }
    else {
      this.pauseMusic();
    }
  }

  setup(music: any[], siteMain: string): void {
    this._music = Boolean(music) ? music : [];
    SoundManager.SITE_MAIN = siteMain;
  }

  setConfig(allowMusic: boolean, allowSound: boolean, musicVolumn: number, soundVolumn: number): void {
    musicVolumn = +musicVolumn; soundVolumn = +soundVolumn;
    this.allowMusic = allowMusic;
    this.allowSound = allowSound;
    this._musicVolume = musicVolumn;
    if (this.allowMusic) {
      this._ns.soundTransform = new SoundTransform(musicVolumn / 100);
    }
    this.soundVolumn = soundVolumn;
  }

  setupAudioResource(): void {
    this.init();
  }

  init(): void {
  }

  checkHasSound(sound: string): boolean {
    if (this._dic.get(sound) != null) {
      return true;
    }
    return false;
  }

  initSound(sound: string): void {
    if (this.checkHasSound(sound)) {
      return;
    }
    this._dic.set(sound, ModuleLoader.getDefinition("Sound" + sound));
  }

  play(id: string, allowMulti: boolean = false, replaceSame: boolean = true, loop: number = 0): void {
    loop = +loop;
    if (this._dic.get(id) == null) {
      return;
    }
    if (this._allowSound) {
      try {
        if (allowMulti || replaceSame || !this.isPlaying(id)) {
          this.playSoundImp(id, loop);
        }
      } catch (e: any) {
      }
    }
  }

  playButtonSound(): void {
    this.play("008");
  }

  playSoundImp(id: string, loop: number): void {
    loop = +loop;
    var ss: Sound = new (this._dic.get(id))();
    var sc: SoundChannel = ss.play(0, loop, new SoundTransform(this.soundVolumn / 100));
    sc.addEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    this._currentSound.set(id, sc);
  }

  __soundComplete(evt: Event): void {
    var i: any = null;
    var c: SoundChannel = $as(evt.currentTarget, SoundChannel);
    c.removeEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    c.stop();
    for (i of $keys(this._currentSound)) {
      if (this._currentSound.get(i) == c) {
        this._currentSound.set(i, null);
        return;
      }
    }
  }

  stop(s: string): void {
    if (Boolean(this._currentSound.get(s))) {
      this._currentSound.get(s).stop();
      this._currentSound.set(s, null);
    }
  }

  stopAllSound(): void {
    var sound: any = null;
    for (sound of $each(this._currentSound)) {
      if (Boolean(sound)) {
        sound.stop();
      }
    }
    this._currentSound = new Dictionary();
  }

  isPlaying(s: string): boolean {
    return this._currentSound.get(s) == null ? false : Boolean(true);
  }

  playMusic(id: string, loops: boolean = true, replaceSame: boolean = false): void {
    this.currentMusicTry = 0;
    if (replaceSame || this._currentMusic != id) {
      if (this._isMusicPlaying) {
        this.stopMusic();
      }
      this.playMusicImp([id], loops);
    }
  }

  playMusicImp(list: any[], loops: boolean): void {
    this._musicLoop = loops;
    this._musicPlayList = list;
    if (list.length > 0) {
      this._currentMusic = list[0];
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

  __onMusicStaus(e: NetStatusEvent): void {
    if (e.info.code == "NetConnection.Connect.Failed" || e.info.code == "NetStream.Play.StreamNotFound") {
      if (this.currentMusicTry < SoundManager.MusicFailedTryTime) {
        ++this.currentMusicTry;
        this._ns.play(SoundManager.SITE_MAIN + "sound/" + this._currentMusic + ".flv");
      }
      else {
        this._ns.removeEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
      }
    }
    else if (e.info.code == "NetStream.Play.Start") {
      this._ns.removeEventListener(NetStatusEvent.NET_STATUS, $m(this, "__onMusicStaus"));
    }
  }

  setMusicVolumeByRatio(ratio: number): void {
    ratio = +ratio;
    if (this.allowMusic) {
      this._musicVolume *= ratio;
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
    if (this._allowMusic && Boolean(this._currentMusic)) {
      this._ns.soundTransform = new SoundTransform(this._musicVolume / 100);
      this._isMusicPlaying = true;
    }
  }

  stopMusic(): void {
    if (Boolean(this._currentMusic)) {
      this._isMusicPlaying = false;
      this._ns.close();
      this._currentMusic = null;
    }
  }

  playGameBackMusic(id: string): void {
    this.playMusicImp([id, id], false);
  }

  __netStatus(event: NetStatusEvent): void {
    var index: number = 0;
    if (event.info.code == "NetStream.Play.Stop") {
      if (this._musicLoop) {
        this.playMusicImp(this._musicPlayList, true);
      }
      else if (this._musicPlayList.length > 0) {
        this.playMusicImp(this._musicPlayList, false);
      }
      else {
        index = int(randRange(0, this._music.length - 1));
        this.playMusicImp([this._music[index]], false);
      }
    }
  }

  onMetaData(info: any): void {
  }

  onXMPData(info: any): void {
  }

  onCuePoint(info: any): void {
  }

}
$class(SoundManager, "road7th.manager.SoundManager", {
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
    this._musicVolume = 100;
    this.soundVolumn = 100;
    this._nc ??= null;
    this._ns ??= null;
  },
  describe: "v:_musicVolume:Number;v:soundVolumn:Number;a:allowSound:Boolean:readwrite;a:allowMusic:Boolean:readwrite",
});
