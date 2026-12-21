// Gerado de `ddt/view/academyCommon/recommend/AcademyMasterMainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { AcademyApprenticeMainFrame } from "./AcademyApprenticeMainFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../../manager/SharedManager";
import { RecommendMasterPlayerCellView } from "./RecommendMasterPlayerCellView";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AcademyManager } from "../../../manager/AcademyManager";

export class AcademyMasterMainFrame extends AcademyApprenticeMainFrame {
  constructor() {
    super();
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.bottomGap = 11;
    this.info = this._alertInfo;
    this.info.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.recommend.AcademyMasterMainFrame.title");
    this._tree9CornerImage = ComponentFactory.Instance.creatComponentByStylename("AcademyApprenticeMainFrame.scale9cornerImageTree");
    this.addToContent(this._tree9CornerImage);
    this._recommendTitle = ComponentFactory.Instance.creatBitmap("asset.academy.recommendTitleAssetII");
    this.addToContent(this._recommendTitle);
    this._titleBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyApprenticeMainFrame.titleBtn");
    this.addToContent(this._titleBtn);
    this._playerContainer = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyApprenticeMainFrame.playerContainer");
    this.addToContent(this._playerContainer);
    this._checkBoxBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame.checkBoxBtn");
    this._checkBoxBtn.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame.checkBoxBtnInfo");
    if (!SharedManager.Instance.isRecommend) {
      this.addToContent(this._checkBoxBtn);
    }
  }

  initPlayerContainer(): void {
    var _loc2_: RecommendMasterPlayerCellView = null;
    this._items = [];
    var _loc1_: number = 0;
    while (_loc1_ < AcademyApprenticeMainFrame.MAX_ITEM) {
      _loc2_ = new RecommendMasterPlayerCellView();
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._playerContainer.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
    this._players = AcademyManager.Instance.recommendPlayers;
    this.updateItem();
  }

  dispose(): void {
    super.dispose();
  }

}
$class(AcademyMasterMainFrame, "ddt.view.academyCommon.recommend.AcademyMasterMainFrame", {
  implements: [Disposeable],
});
