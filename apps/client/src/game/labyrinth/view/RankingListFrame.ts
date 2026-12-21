// Gerado de `labyrinth/view/RankingListFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LabyrinthManager } from "../LabyrinthManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { Event } from "@ddt/flash/events/Event";

export class RankingListFrame extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _list: ListPanel;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.labyrinth.RankingListFrame.title"));
    this.info = _loc1_;
    this._bg = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.RankingListFrame.BG");
    this.addToContent(this._bg);
    this._list = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.RankingListFrame.List");
    this.addToContent(this._list);
    this.initEvent();
    var _loc2_: any[] = LabyrinthManager.Instance.model.rankingList;
    this._list.vectorListModel.appendAll(_loc2_);
    LabyrinthManager.Instance.loadRankingList();
  }

  initEvent(): void {
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.RANKING_LOAD_COMPLETE, $m(this, "__updateList"));
  }

  __updateList(param1: Event): void {
    var _loc2_: any[] = LabyrinthManager.Instance.model.rankingList;
    this._list.vectorListModel.appendAll(_loc2_);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.RANKING_LOAD_COMPLETE, $m(this, "__updateList"));
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    super.dispose();
  }

}
$class(RankingListFrame, "labyrinth.view.RankingListFrame", {
  fields(this: RankingListFrame) {
    this._bg ??= null;
    this._list ??= null;
  },
});
