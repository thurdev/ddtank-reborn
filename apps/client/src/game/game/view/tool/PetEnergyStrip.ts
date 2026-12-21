// Gerado de `game/view/tool/PetEnergyStrip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { ChangeNumToolTipInfo } from "../../../ddt/view/tips/ChangeNumToolTipInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Pet } from "../../model/Pet";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PetEnergyStrip extends Sprite {
  declare _pet: Pet;
  declare _text: FilterFrameText;
  declare _bg: MovieClip;
  declare _mp: number;
  declare _maxMp: number;
  declare _TipInfo: ChangeNumToolTipInfo;

  constructor(param1: Pet) {
    super();
    $init(this);
    this._pet = param1;
    this._mp = this._pet.MP;
    this._maxMp = this._pet.MaxMP;
    this._TipInfo = new ChangeNumToolTipInfo();
    this._TipInfo.currentTxt = ComponentFactory.Instance.creatComponentByStylename("game.DanderStrip.currentTxt");
    this._TipInfo.title = LanguageMgr.GetTranslation("tank.game.petmp.mp") + ":";
    this._TipInfo.current = 0;
    this._TipInfo.total = this._maxMp;
    this._TipInfo.content = LanguageMgr.GetTranslation("core.petMptip.description");
    this.initView();
    this.initEvents();
  }

  initEvents(): void {
    this._pet.addEventListener(LivingEvent.PET_MP_CHANGE, $m(this, "onChange"));
  }

  removeEvents(): void {
    this._pet.removeEventListener(LivingEvent.PET_MP_CHANGE, $m(this, "onChange"));
  }

  onChange(param1: LivingEvent): void {
    this._mp = this._pet.MP;
    this._maxMp = this._pet.MaxMP;
    this._text.text = [this._mp, this._maxMp].join("/");
    this._bg.gotoAndStop(this._mp * 100 / this._maxMp);
  }

  initView(): void {
    this._text = ComponentFactory.Instance.creatComponentByStylename("game.petEnergyStrip.PowerTxtII");
    this._text.text = [this._mp, this._maxMp].join("/");
    this._bg = ComponentFactory.Instance.creat("asset.game.petEnergyBar");
    this.addChild(this._bg);
    this.addChild(this._text);
    this._bg.gotoAndStop(this._mp * 100 / this._maxMp);
    ShowTipManager.Instance.addTip(this);
  }

  get tipData(): any {
    this._TipInfo.current = this._mp;
    this._TipInfo.total = this._maxMp;
    return this._TipInfo;
  }

  set tipData(param1: any) {
  }

  get tipDirctions(): string {
    return "0";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 0;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 20;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "ddt.view.tips.ChangeNumToolTip";
  }

  set tipStyle(param1: string) {
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvents();
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeObject(this._text);
    this._text = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    this._pet = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetEnergyStrip, "game.view.tool.PetEnergyStrip", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: PetEnergyStrip) {
    this._pet ??= null;
    this._text ??= null;
    this._bg ??= null;
    this._mp ??= 0;
    this._maxMp = 100;
    this._TipInfo ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
