// Gerado de `game/view/tool/DanderStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Shape } from "@ddt/flash/display/Shape";
import { ChangeNumToolTip } from "../../../ddt/view/tips/ChangeNumToolTip";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { GameManager } from "../../GameManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";
import { Player } from "../../model/Player";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class DanderStrip extends Sprite {
  declare _specialEnabled: boolean;
  declare _movie: MovieClip;
  declare _danderStrip: Bitmap;
  declare _mask: Shape;
  declare _skillBtn: Sprite;
  declare _info: LocalPlayer;
  declare _danderStripTip: ChangeNumToolTip;
  declare _danderStripTipInfo: ChangeNumToolTipInfo;
  declare _danderStripCopy: Sprite;
  declare _btn: SimpleBitmapButton;
  declare _btn2: SimpleBitmapButton;
  declare _danderField: FilterFrameText;
  declare _isDisable: boolean;
  declare _enable: boolean;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this._info = GameManager.Instance.Current.selfGamePlayer;
    this._danderStrip = ComponentFactory.Instance.creatBitmap("asset.game.danderStripAsset");
    this.addChild(this._danderStrip);
    this._mask = new Shape();
    this._mask.graphics.beginFill(16711680, 1);
    this._mask.graphics.drawRect(0, 0, -96, 41);
    this._mask.graphics.endFill();
    this._mask.x = 124;
    this._mask.y = 4;
    this.addChild(this._mask);
    this._mask.width = 0;
    this._danderStrip.mask = this._mask;
    this._danderStripCopy = new Sprite();
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.game.danderStripAsset");
    this.addChild(this._danderStripCopy);
    this._danderStripCopy.addChild(_loc1_);
    this._danderStripCopy.alpha = 0;
    this.addDanderStripTip();
    this._movie = $as(ClassUtils.CreatInstance("asset.game.danderCartoonAsset"), MovieClip);
    this.addChild(this._movie);
    this._movie.gotoAndStop(1);
    this._movie.mouseEnabled = false;
    this._movie.mouseChildren = false;
    this._btn = new SimpleBitmapButton();
    this.addChild(this._btn);
    this._btn.mouseChildren = true;
    this._btn.buttonMode = false;
    this._skillBtn = new Sprite();
    this._skillBtn.graphics.beginFill(16777215, 1);
    this._skillBtn.graphics.drawCircle(0, 0, 22);
    this._skillBtn.graphics.endFill();
    this._skillBtn.x = 22;
    this._skillBtn.y = 17;
    this._skillBtn.alpha = 0;
    this._btn.addChild(this._skillBtn);
    this._btn2 = new SimpleBitmapButton();
    this.addChild(this._btn2);
    this._btn2.mouseChildren = true;
    this._btn2.buttonMode = false;
    this._btn.tipStyle = "core.ToolPropTips";
    this._btn.tipDirctions = "0";
    this._btn.tipGapV = 5;
    var _loc2_: ItemTemplateInfo = new ItemTemplateInfo();
    _loc2_.Name = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Name");
    _loc2_.Description = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Description");
    var _loc3_: ToolPropInfo = new ToolPropInfo();
    _loc3_.info = _loc2_;
    _loc3_.showPrice = false;
    _loc3_.showThew = false;
    _loc3_.showCount = false;
    this._btn.tipData = _loc3_;
    this._btn2.tipStyle = "core.ToolPropTips";
    this._btn2.tipDirctions = "0";
    this._btn2.tipGapV = 5;
    _loc2_ = new ItemTemplateInfo();
    _loc2_.Name = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Name2");
    _loc2_.Description = LanguageMgr.GetTranslation("tank.game.ToolStripView.itemTemplateInfo.Description2");
    _loc3_ = new ToolPropInfo();
    _loc3_.info = _loc2_;
    _loc3_.showPrice = false;
    _loc3_.showThew = false;
    _loc3_.showCount = false;
    this._btn2.tipData = _loc3_;
    this.setDander();
    this.initEvents();
  }

  addDanderStripTip(): void {
    this._danderStripTip = new ChangeNumToolTip();
    this._danderStripTipInfo = new ChangeNumToolTipInfo();
    this._danderStripTipInfo.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.DanderStrip.currentTxt");
    this._danderStripTipInfo.title = LanguageMgr.GetTranslation("tank.game.danderStripTip.pow") + ":";
    this._danderStripTipInfo.current = 0;
    this._danderStripTipInfo.total = int(Player.TOTAL_DANDER / 2);
    this._danderStripTipInfo.content = LanguageMgr.GetTranslation("tank.game.DanderStrip.tip");
    this._danderStripTip.tipData = this._danderStripTipInfo;
    this._danderStripTip.mouseChildren = false;
    this._danderStripTip.mouseEnabled = false;
    this._danderStripTip.x = 640;
    this._danderStripTip.y = 430;
    this.addChild(this._danderStripTip);
    this._danderStripTip.visible = false;
  }

  setInfo(param1: LocalPlayer): void {
    this._info = param1;
  }

  initEvents(): void {
    this._danderStripCopy.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showDanderStripTip"));
    this._danderStripCopy.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideDanderStripTip"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    this._info.addEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__update"));
    this._info.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__updateBtn"));
  }

  removeEvents(): void {
    this._danderStripCopy.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showDanderStripTip"));
    this._danderStripCopy.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideDanderStripTip"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    this._info.removeEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__update"));
    this._info.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__updateBtn"));
    this._skillBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__useSkill"));
  }

  __showDanderStripTip(param1: MouseEvent): void {
    this._danderStripTip.visible = true;
    LayerManager.Instance.addToLayer(this._danderStripTip, LayerManager.STAGE_TOP_LAYER, false);
  }

  __hideDanderStripTip(param1: MouseEvent): void {
    this._danderStripTip.visible = false;
  }

  __update(param1: LivingEvent): void {
    this.setDander();
  }

  setDander(): void {
    this._danderStripTipInfo.current = int(this._info.dander / 2);
    this._danderStripTip.tipData = this._danderStripTipInfo;
    var _loc1_: number = this._info.dander / Player.TOTAL_DANDER;
    TweenLite.killTweensOf(this._mask, true);
    if (_loc1_ > 0) {
      TweenLite.to(this._mask, 1, { "scaleX": _loc1_ });
    }
    else {
      this._mask.scaleX = 0;
    }
    this.__updateBtn(null);
  }

  __updateBtn(param1: LivingEvent): void {
    this._movie.gotoAndStop(this._info.dander >= Player.TOTAL_DANDER ? 2 : 1);
    if (this._info.isAttacking && this._info.dander >= Player.TOTAL_DANDER && !this._isDisable) {
      this._skillBtn.buttonMode = true;
      this._skillBtn.addEventListener(MouseEvent.CLICK, $m(this, "__useSkill"));
      KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    }
    else {
      this._skillBtn.buttonMode = false;
      this._skillBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__useSkill"));
      KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keydown"));
    }
    if (this._isDisable) {
      this._movie.gotoAndStop(1);
    }
    this._isDisable = false;
  }

  __useSkill(param1: MouseEvent): void {
    if (this._specialEnabled && GameManager.Instance.Current.selfGamePlayer.dander >= Player.TOTAL_DANDER && GameManager.Instance.Current.selfGamePlayer.isAttacking) {
      GameManager.Instance.Current.selfGamePlayer.skill = 0;
      GameManager.Instance.Current.selfGamePlayer.isSpecialSkill = true;
      GameInSocketOut.sendGameCMDStunt();
      GameManager.Instance.Current.selfGamePlayer.dander = 0;
      SoundManager.instance.play("008");
    }
  }

  __useSkill2(param1: MouseEvent): void {
    GameManager.Instance.Current.selfGamePlayer.isSpecialSkill = true;
    GameManager.Instance.Current.selfGamePlayer.skill = 1;
    GameInSocketOut.sendGameCMDStunt(1);
    GameManager.Instance.Current.selfGamePlayer.dander = 0;
    SoundManager.instance.play("008");
  }

  disable(): void {
    if (GameManager.Instance.Current.selfGamePlayer.isAttacking) {
      this._isDisable = true;
      this.__updateBtn(null);
    }
  }

  __keydown(param1: KeyboardEvent): void {
    if (param1.keyCode == KeyStroke.VK_B.getCode()) {
      this.__useSkill(null);
    }
    else if (param1.keyCode == KeyStroke.VK_N.getCode()) {
      this.__useSkill2(null);
    }
  }

  set specialEnabled(param1: boolean) {
    this._specialEnabled = param1;
  }

  get enable(): boolean {
    return this._enable;
  }

  set enable(param1: boolean) {
    this._enable = param1;
  }

  dispose(): void {
    this.removeEvents();
    this._movie.stop();
    this.removeChild(this._movie);
    this.removeChild(this._danderStrip);
    this._danderStrip.bitmapData.dispose();
    this._danderStrip = null;
    this.removeChild(this._mask);
    this._mask = null;
    this._btn.removeChild(this._skillBtn);
    this._skillBtn = null;
    this._btn.dispose();
    this._btn = null;
    this._info = null;
    this._danderStripTip.dispose();
    this._danderStrip = null;
    this._danderStripTipInfo = null;
    ObjectUtils.disposeAllChildren(this._danderStripCopy);
    this.removeChild(this._danderStripCopy);
    this._danderStripCopy = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DanderStrip, "game.view.tool.DanderStrip", {
  implements: [Disposeable],
  fields(this: DanderStrip) {
    this._specialEnabled = true;
    this._movie ??= null;
    this._danderStrip ??= null;
    this._mask ??= null;
    this._skillBtn ??= null;
    this._info ??= null;
    this._danderStripTip ??= null;
    this._danderStripTipInfo ??= null;
    this._danderStripCopy ??= null;
    this._btn ??= null;
    this._btn2 ??= null;
    this._danderField ??= null;
    this._isDisable ??= false;
    this._enable = true;
  },
  describe: "a:specialEnabled:Boolean:writeonly;a:enable:Boolean:readwrite",
});
