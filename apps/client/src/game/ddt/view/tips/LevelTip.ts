// Gerado de `ddt/view/tips/LevelTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, int } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { Repute } from "./Repute";
import { WinRate } from "./WinRate";
import { Battle } from "./Battle";
import { Exploit } from "./Exploit";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { LevelTipInfo } from "./LevelTipInfo";
import { StateManager } from "../../manager/StateManager";
import { StateType } from "../../states/StateType";
import { GameManager } from "../../../game/GameManager";
import { LevelPicCreater } from "./LevelPicCreater";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LevelTip extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare _lv: Bitmap;
  declare _repute: Repute;
  declare _winRate: WinRate;
  declare _battle: Battle;
  declare _exploit: Exploit;
  declare _tipContainer: Sprite;
  declare _level: number;
  declare _reputeCount: number;
  declare _win: number;
  declare _total: number;
  declare _enableTip: boolean;
  declare _tip: Sprite;
  declare _tipInfo: any;
  declare _battleNum: number;
  declare _exploitValue: number;
  declare _bgH: number;

  static _instance: LevelTip = null;

  constructor() {
    super();
    if (!LevelTip._instance) {
      super();
      LevelTip._instance = this;
    }
  }

  static get instance(): LevelTip {
    if (!LevelTip.instance) {
      LevelTip._instance = new LevelTip();
    }
    return LevelTip._instance;
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._tipbackgound = this._bg;
    this._lv = ComponentFactory.Instance.creatBitmap("asset.core.leveltip.LevelTipLv");
    this.createLevelTip();
    super.init();
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._lv);
    this.addChild(this._tipContainer);
    this.updateWH();
  }

  get txtPos(): Point {
    var _loc1_: Point = new Point();
    if (this._lv) {
      _loc1_.x = this._lv.x + this._lv.width + 3;
      _loc1_.y = this._lv.y + 4;
    }
    return _loc1_;
  }

  get tipData(): any {
    return this._tipInfo;
  }

  set tipData(param1: any) {
    if ($is(param1, LevelTipInfo)) {
      this.visible = true;
      this.makeTip(param1);
    }
    else {
      this.visible = false;
    }
    this._tipInfo = param1;
  }

  updateWH(): void {
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  createLevelTip(): void {
    this._tipContainer = new Sprite();
    this._repute = new Repute(this._reputeCount, this._level);
    this._repute.align = Repute.LEFT;
    this._winRate = new WinRate(this._win, this._total);
    this._battle = new Battle(this._battleNum);
    this._exploit = new Exploit(this._exploitValue);
    this._repute.x = this._winRate.x = this._battle.x = this._exploit.x = 10;
    this._repute.y = 27;
    this._winRate.y = 52;
    this._battle.y = 77;
    this._exploit.y = 102;
    this._tipContainer.addChild(this._repute);
    this._tipContainer.addChild(this._winRate);
    this._tipContainer.addChild(this._battle);
    this._tipContainer.addChild(this._exploit);
  }

  makeTip(param1: any): void {
    if (param1) {
      this.resetLevelTip(param1.Level, param1.Repute, param1.Win, param1.Total, param1.Battle, param1.exploit, param1.enableTip, param1.team);
    }
  }

  resetLevelTip(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: boolean = true, param8: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param8 |= 0;
    this._level = param1;
    this._reputeCount = param2;
    this._win = param3;
    this._total = param4;
    this._exploitValue = param6;
    this._enableTip = param7;
    this.visible = this._enableTip;
    if (!this._enableTip) {
      return;
    }
    this.setRepute(this._level, this._reputeCount);
    this.setRate(param3, param4);
    this.setBattle(param5);
    this.setExploit(this._exploitValue);
    if (this._bgH == 0) {
      this._bgH = int(this._bg.height);
    }
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW || StateManager.currentStateType == StateType.GAME_LOADING) {
      if (param8 != GameManager.Instance.Current.selfGamePlayer.team) {
        this._battle.visible = false;
        this._exploit.y = 77;
        this._bg.height = this._bgH - 20;
      }
      else {
        this._battle.visible = true;
        this._exploit.y = 102;
        this._bg.height = this._bgH;
      }
    }
    else {
      this._battle.visible = true;
      this._exploit.y = 102;
      this._bg.height = this._bgH;
    }
    this.updateTip();
  }

  setRepute(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._repute.level = param1;
    this._repute.setRepute(param2);
  }

  setRate(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._winRate.setRate(param1, param2);
  }

  setBattle(param1: number): void {
    param1 |= 0;
    this._battle.BattleNum = param1;
  }

  setExploit(param1: number): void {
    param1 |= 0;
    this._exploit.exploitNum = param1;
  }

  updateTip(): void {
    if (this._tip) {
      this.removeChild(this._tip);
    }
    this._tip = new Sprite();
    LevelPicCreater.creatLevelPicInContainer(this._tip, this._level, int(this.txtPos.x), int(this.txtPos.y));
    this.addChild(this._tip);
    this._bg.width = this._tipContainer.width + 15;
    this.updateWH();
  }

  dispose(): void {
    if (this._tip) {
      if (this._tip.parent) {
        this._tip.parent.removeChild(this._tip);
      }
    }
    this._tip = null;
    if (this._tipContainer) {
      if (this._tipContainer.parent) {
        this._tipContainer.parent.removeChild(this._tipContainer);
      }
    }
    this._tipContainer = null;
    ObjectUtils.disposeObject(this._repute);
    this._repute = null;
    ObjectUtils.disposeObject(this._winRate);
    this._winRate = null;
    ObjectUtils.disposeObject(this._battle);
    this._battle = null;
    ObjectUtils.disposeObject(this._exploit);
    this._exploit = null;
    if (this._lv) {
      ObjectUtils.disposeObject(this._lv);
    }
    this._lv = null;
    ObjectUtils.disposeObject(this);
    LevelTip._instance = null;
    super.dispose();
  }

}
$class(LevelTip, "ddt.view.tips.LevelTip", {
  implements: [ITip],
  fields(this: LevelTip) {
    this._bg ??= null;
    this._lv ??= null;
    this._repute ??= null;
    this._winRate ??= null;
    this._battle ??= null;
    this._exploit ??= null;
    this._tipContainer ??= null;
    this._level ??= 0;
    this._reputeCount ??= 0;
    this._win ??= 0;
    this._total ??= 0;
    this._enableTip ??= false;
    this._tip ??= null;
    this._tipInfo ??= null;
    this._battleNum ??= 0;
    this._exploitValue ??= 0;
    this._bgH ??= 0;
  },
  describe: "a:txtPos:flash.geom::Point:readonly;a:tipData:Object:readwrite",
});
