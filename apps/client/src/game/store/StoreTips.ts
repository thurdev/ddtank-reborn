// Gerado de `store/StoreTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { TweenMax } from "../com/greensock/TweenMax";
import { EquipType } from "../ddt/data/EquipType";
import { StaticFormula } from "../ddt/utils/StaticFormula";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";

export class StoreTips extends Sprite {
  declare _timer: Timer;
  declare _successBit: Bitmap;
  declare _failBit: Bitmap;
  declare _fiveFailBit: Bitmap;
  declare _changeTxtI: FilterFrameText;
  declare _changeTxtII: FilterFrameText;
  declare _moveSprite: Sprite;
  declare isDisplayerTip: boolean;
  declare _lastTipString: string;

  static readonly TRANSFER: number = 0;
  static readonly EMBED: number = 1;
  static readonly BEGIN_Y: number = 130;
  static readonly SPACING: string = " ";
  static readonly SPACINGII: string = " +";
  static readonly SPACINGIII: string = " ";
  static readonly Shield: number = 31;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._successBit = ComponentFactory.Instance.creatBitmap("store.StoreIISuccessBitAsset");
    this._failBit = ComponentFactory.Instance.creatBitmap("store.StoreIIFailBitAsset");
    this._fiveFailBit = ComponentFactory.Instance.creatBitmap("store.StoreIIFiveFailBitAsset");
    this._changeTxtI = ComponentFactory.Instance.creatComponentByStylename("store.storeTipTxt");
    this._changeTxtII = ComponentFactory.Instance.creatComponentByStylename("store.storeTipTxt");
    this._moveSprite = new Sprite();
    this.addChild(this._moveSprite);
    this._timer = new Timer(7500, 1);
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
  }

  createTween(param1: Function = null, param2: any[] = null): void {
    MessageTipManager.getInstance().kill();
    TweenMax.killTweensOf(this._moveSprite);
    TweenMax.from(this._moveSprite, 0.4, { "y": StoreTips.BEGIN_Y, "alpha": 0 });
    TweenMax.to(this._moveSprite, 0.4, { "delay": 1.4, "y": StoreTips.BEGIN_Y * -1, "alpha": 0, "onComplete": (param1 == null ? $m(this, "removeTips") : param1), "onCompleteParams": param2 });
  }

  showPropertyChange(param1: InventoryItemInfo): string {
    var _loc2_: number = NaN;
    var _loc3_: string = "";
    var _loc4_: string = "";
    if (EquipType.isArm(param1)) {
      _loc2_ = StaticFormula.getHertAddition(int(param1.Property7), param1.StrengthenLevel) - StaticFormula.getHertAddition(int(param1.Property7), param1.StrengthenLevel - 1);
      _loc3_ = LanguageMgr.GetTranslation("store.storeTip.hurt", StoreTips.SPACING, StoreTips.SPACINGII, _loc2_);
      _loc4_ = LanguageMgr.GetTranslation("store.storeTip.chatHurt", _loc2_);
    }
    else if (int(param1.Property3) == 32) {
      _loc2_ = StaticFormula.getRecoverHPAddition(int(param1.Property7), param1.StrengthenLevel) - StaticFormula.getRecoverHPAddition(int(param1.Property7), param1.StrengthenLevel - 1);
      _loc3_ = LanguageMgr.GetTranslation("store.storeTip.AddHP", StoreTips.SPACING, StoreTips.SPACINGII, _loc2_);
      _loc4_ = LanguageMgr.GetTranslation("store.storeTip.chatAddHP", _loc2_);
    }
    else if (int(param1.Property3) == StoreTips.Shield) {
      _loc2_ = StaticFormula.getDefenseAddition(int(param1.Property7), param1.StrengthenLevel) - StaticFormula.getDefenseAddition(int(param1.Property7), param1.StrengthenLevel - 1);
      _loc3_ = LanguageMgr.GetTranslation("store.storeTip.subHurt", StoreTips.SPACING, StoreTips.SPACINGII, _loc2_);
      _loc4_ = LanguageMgr.GetTranslation("store.storeTip.chatSubHurt", _loc2_);
    }
    else if (EquipType.isEquip(param1)) {
      _loc2_ = StaticFormula.getDefenseAddition(int(param1.Property7), param1.StrengthenLevel) - StaticFormula.getDefenseAddition(int(param1.Property7), param1.StrengthenLevel - 1);
      _loc3_ = LanguageMgr.GetTranslation("store.storeTip.Armor", StoreTips.SPACING, StoreTips.SPACINGII, _loc2_);
      _loc4_ = LanguageMgr.GetTranslation("store.storeTip.chatArmor", _loc2_);
    }
    this._lastTipString += _loc3_;
    return _loc4_;
  }

  showHoleTip(param1: InventoryItemInfo): string {
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    this._changeTxtII.text = "";
    var _loc2_: string = "";
    var _loc3_: string = LanguageMgr.GetTranslation("store.storeTip.openHole");
    if (param1.CategoryID == EquipType.HEAD || param1.CategoryID == EquipType.CLOTH) {
      if (param1.StrengthenLevel == 3 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12) {
        _loc3_ += StoreTips.SPACINGIII + LanguageMgr.GetTranslation("store.storeTip.weaponOpenProperty");
        _loc2_ = LanguageMgr.GetTranslation("store.storeTip.OpenProperty");
      }
      if (param1.StrengthenLevel == 6) {
        _loc3_ += StoreTips.SPACINGIII + LanguageMgr.GetTranslation("store.storeTip.clothOpenDefense");
        _loc2_ = LanguageMgr.GetTranslation("store.storeTip.OpenDefense");
      }
    }
    else if (param1.CategoryID == EquipType.ARM) {
      if (param1.StrengthenLevel == 6 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12) {
        _loc3_ += StoreTips.SPACINGIII + LanguageMgr.GetTranslation("store.storeTip.weaponOpenProperty");
        _loc2_ = LanguageMgr.GetTranslation("store.storeTip.OpenProperty");
      }
      if (param1.StrengthenLevel == 3) {
        _loc3_ += StoreTips.SPACINGIII + LanguageMgr.GetTranslation("store.storeTip.weaponOpenAttack");
        _loc2_ = LanguageMgr.GetTranslation("store.storeTip.OpenAttack");
      }
    }
    if ((param1.CategoryID == EquipType.HEAD || param1.CategoryID == EquipType.CLOTH || param1.CategoryID == EquipType.ARM) && (param1.StrengthenLevel == 3 || param1.StrengthenLevel == 6 || param1.StrengthenLevel == 9 || param1.StrengthenLevel == 12)) {
      _loc4_ = param1.Hole.split("|");
      _loc5_ = int(param1.StrengthenLevel / 3);
      if (_loc4_[_loc5_ - 1].split(",")[1] > 0 && param1["Hole" + _loc5_] >= 0) {
        this._lastTipString += "\n" + _loc3_;
        return _loc2_;
      }
    }
    return null;
  }

  showOpenHoleTip(param1: InventoryItemInfo): string {
    var _loc2_: string = LanguageMgr.GetTranslation("store.storeTip.openHole");
    return _loc2_ + (StoreTips.SPACINGIII + LanguageMgr.GetTranslation("store.storeTip.weaponOpenProperty"));
  }

  showSuccess(param1: number = -1): void {
    param1 |= 0;
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._successBit);
      this.createTween();
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("063", false, false);
    this._timer.start();
    switch (param1) {
      case StoreTips.TRANSFER:
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("store.Transfer.Succes.ChatSay"));
        break;
      case StoreTips.EMBED:
        ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("store.Embed.Succes.ChatSay"));
    }
  }

  showStrengthSuccess(param1: InventoryItemInfo, param2: boolean): void {
    var _loc3_: string = null;
    var _loc4_: string = null;
    this._lastTipString = "";
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._successBit);
      _loc3_ = this.showPropertyChange(param1);
      _loc4_ = !!param2 ? this.showHoleTip(param1) : null;
      if (_loc4_) {
        _loc3_ = _loc3_.replace("!", ",");
        _loc3_ += _loc4_;
      }
      this.createTween($m(this, "strengthTweenComplete"), [_loc3_]);
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("store.Strength.Succes.ChatSay") + _loc3_);
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("063", false, false);
    this._timer.start();
  }

  strengthTweenComplete(param1: string): void {
    if (param1) {
      MessageTipManager.getInstance().show(param1);
    }
    this.removeTips();
  }

  showEmbedSuccess(param1: InventoryItemInfo): void {
    var _loc2_: string = null;
    this._lastTipString = "";
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._successBit);
      _loc2_ = this.showOpenHoleTip(param1);
      this.createTween($m(this, "embedTweenComplete"));
      this._lastTipString = _loc2_;
      ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("store.Strength.Succes.ChatSay") + this._lastTipString);
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("063", false, false);
    this._timer.start();
  }

  embedTweenComplete(): void {
    MessageTipManager.getInstance().show(this._lastTipString);
    this.removeTips();
  }

  showFail(): void {
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._failBit);
      this.createTween();
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("064", false, false);
    this._timer.start();
  }

  showFiveFail(): void {
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._failBit);
      this.createTween();
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("064", false, false);
    this._timer.start();
  }

  __timerComplete(param1: TimerEvent): void {
    this._timer.reset();
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
  }

  removeTips(): void {
    if (this._moveSprite && this._moveSprite.parent) {
      while (this._moveSprite.numChildren) {
        this._moveSprite.removeChildAt(0);
      }
      TweenMax.killTweensOf(this._moveSprite);
      this._moveSprite.parent.removeChild(this._moveSprite);
      this._moveSprite = null;
    }
  }

  dispose(): void {
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._timer.stop();
    this._timer = null;
    TweenMax.killTweensOf(this._moveSprite);
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
    this.removeTips();
    if (this._successBit) {
      ObjectUtils.disposeObject(this._successBit);
    }
    this._successBit = null;
    if (this._failBit) {
      ObjectUtils.disposeObject(this._failBit);
    }
    this._failBit = null;
    if (this._fiveFailBit) {
      ObjectUtils.disposeObject(this._fiveFailBit);
    }
    this._fiveFailBit = null;
    if (this._moveSprite) {
      ObjectUtils.disposeObject(this._moveSprite);
    }
    this._moveSprite = null;
    if (this._changeTxtI) {
      ObjectUtils.disposeObject(this._changeTxtI);
    }
    this._changeTxtI = null;
    if (this._changeTxtII) {
      ObjectUtils.disposeObject(this._changeTxtII);
    }
    this._changeTxtII = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreTips, "store.StoreTips", {
  implements: [Disposeable],
  fields(this: StoreTips) {
    this._timer ??= null;
    this._successBit ??= null;
    this._failBit ??= null;
    this._fiveFailBit ??= null;
    this._changeTxtI ??= null;
    this._changeTxtII ??= null;
    this._moveSprite ??= null;
    this.isDisplayerTip = true;
    this._lastTipString = "";
  },
  describe: "v:isDisplayerTip:Boolean",
});
