// Gerado de `worldboss/view/WorldBossRankingFram.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $statics } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { RankingPersonInfo } from "../player/RankingPersonInfo";
import { RankingPersonInfoItem } from "./RankingPersonInfoItem";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Point } from "@ddt/flash/geom/Point";

export class WorldBossRankingFram extends BaseAlerFrame {
  declare titleLineBg: MutipleImage;
  declare titleBg: MovieImage;
  declare numTitle: FilterFrameText;
  declare nameTitle: FilterFrameText;
  declare souceTitle: FilterFrameText;
  declare _sureBtn: TextButton;

  declare static _rankingPersons: any[];

  constructor() {
    super();
    try {
      this._init();
    } catch (error: any) {
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.COREI);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onCoreiLoaded"));
    }
  }

  __onCoreiLoaded(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.COREI) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onCoreiLoaded"));
      this._init();
    }
  }

  _init(): void {
    this.titleText = LanguageMgr.GetTranslation("worldboss.ranking.title");
    this.titleBg = ComponentFactory.Instance.creatComponentByStylename("worldboss.RankingFrame.RankingTitleBg");
    this.addToContent(this.titleBg);
    this.titleLineBg = ComponentFactory.Instance.creatComponentByStylename("worldboss.RankingItem.bgLine");
    this.addToContent(this.titleLineBg);
    this.numTitle = ComponentFactory.Instance.creatComponentByStylename("worldboss.ranking.numTitle");
    this.numTitle.text = LanguageMgr.GetTranslation("worldboss.ranking.num");
    this.addToContent(this.numTitle);
    this.nameTitle = ComponentFactory.Instance.creatComponentByStylename("worldboss.ranking.nameTitle");
    this.nameTitle.text = LanguageMgr.GetTranslation("worldboss.ranking.name");
    this.addToContent(this.nameTitle);
    this.souceTitle = ComponentFactory.Instance.creatComponentByStylename("worldboss.ranking.souceTitle");
    this.souceTitle.text = LanguageMgr.GetTranslation("worldboss.ranking.socre");
    this.addToContent(this.souceTitle);
    this._sureBtn = ComponentFactory.Instance.creat("worldboss.ranking.btn");
    this._sureBtn.text = LanguageMgr.GetTranslation("shop.PresentFrame.OkBtnText");
    this.addToContent(this._sureBtn);
    this._sureBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sureBtnClick"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  addPersonRanking(param1: RankingPersonInfo): void {
    var _loc3_: number = 0;
    if (WorldBossRankingFram._rankingPersons.length == 0) {
      WorldBossRankingFram._rankingPersons.push(param1);
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < WorldBossRankingFram._rankingPersons.length) {
        if (($as(WorldBossRankingFram._rankingPersons[_loc3_], RankingPersonInfo)).damage < param1.damage) {
          WorldBossRankingFram._rankingPersons.splice(_loc3_, 0, param1);
          return;
        }
        _loc3_++;
      }
      WorldBossRankingFram._rankingPersons.push(param1);
    }
  }

  show(): void {
    var _loc2_: number = 0;
    var _loc3_: RankingPersonInfoItem = null;
    var _loc1_: Point = ComponentFactory.Instance.creat("worldBoss.ranking.itemPos");
    _loc2_ = 0;
    while (_loc2_ < WorldBossRankingFram._rankingPersons.length) {
      _loc3_ = new RankingPersonInfoItem(_loc2_ + 1, $as(WorldBossRankingFram._rankingPersons[_loc2_], RankingPersonInfo));
      _loc3_.x = _loc1_.x;
      _loc3_.y = _loc1_.y * (_loc2_ + 1) + 50;
      this.addChild(_loc3_);
      _loc2_++;
    }
    LayerManager.Instance.addToLayer(this, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  __sureBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    super.dispose();
    while (0 < WorldBossRankingFram._rankingPersons.length) {
      WorldBossRankingFram._rankingPersons.shift();
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossRankingFram, "worldboss.view.WorldBossRankingFram", {
  fields(this: WorldBossRankingFram) {
    this.titleLineBg ??= null;
    this.titleBg ??= null;
    this.numTitle ??= null;
    this.nameTitle ??= null;
    this.souceTitle ??= null;
    this._sureBtn ??= null;
  },
});
$statics(WorldBossRankingFram, ["_rankingPersons"], () => {
  WorldBossRankingFram._rankingPersons = new Array();
});
