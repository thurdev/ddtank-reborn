// Gerado de `eliteGame/view/EliteGameScoreRankView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { EliteGameScoreRankItem } from "./EliteGameScoreRankItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { EliteGameController } from "../EliteGameController";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { EliteGameEvent } from "../EliteGameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { CloneImage } from "../../com/pickgliss/ui/image/CloneImage";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { EliteGameAllScoreRankInfo } from "../info/EliteGameAllScoreRankInfo";
import type { EliteGameScroeRankInfo } from "../info/EliteGameScroeRankInfo";

export class EliteGameScoreRankView extends Sprite {
  declare _between30_40: SelectedCheckButton;
  declare _between41_50: SelectedCheckButton;
  declare _betweenBtnGroup: SelectedButtonGroup;
  declare _bg1: ScaleBitmapImage;
  declare _bg2: ScaleBitmapImage;
  declare _bg3: ScaleBitmapImage;
  declare _bg4: ScaleBitmapImage;
  declare _rankBmp: Bitmap;
  declare _nameBmp: Bitmap;
  declare _scoreBmp: Bitmap;
  declare _myRank: Bitmap;
  declare _myScore: Bitmap;
  declare _mySRBG1: Bitmap;
  declare _mySRBG2: Bitmap;
  declare _myRankText: FilterFrameText;
  declare _myScoreText: FilterFrameText;
  declare _nextPage: SimpleBitmapButton;
  declare _prePage: SimpleBitmapButton;
  declare _pageTextBG: ScaleBitmapImage;
  declare _pageText: FilterFrameText;
  declare _updateTimeText: FilterFrameText;
  declare _gridBG: CloneImage;
  declare _vbox: VBox;
  declare _items: EliteGameScoreRankItem[];
  declare _allInfo: EliteGameAllScoreRankInfo;
  declare _list: EliteGameScroeRankInfo[];
  declare _totalPage: number;
  declare _currentPage: number;

  static type30_40: number = 0;
  static type41_50: number = 1;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  get currentPage(): number {
    return this._currentPage;
  }

  set currentPage(param1: number) {
    param1 |= 0;
    this._currentPage = param1;
    this._pageText.text = this._currentPage.toString();
    if (this._currentPage == 1) {
      this._prePage.enable = false;
    }
    else {
      this._prePage.enable = true;
    }
    if (this._currentPage == this._totalPage) {
      this._nextPage.enable = false;
    }
    else {
      this._nextPage.enable = true;
    }
  }

  initView(): void {
    this._between30_40 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.between30_40Btn");
    this._between41_50 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.between41_50Btn");
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.bg1");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.bg2");
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.bg3");
    this._bg4 = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.bg4");
    this._rankBmp = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.rankBmp");
    this._nameBmp = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.nameBmp");
    this._scoreBmp = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.scorebmp");
    this._myRank = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.myRank");
    this._myScore = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.scoretitle");
    this._mySRBG1 = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.mySRBG");
    this._mySRBG2 = ComponentFactory.Instance.creatBitmap("EliteGame.scoreRank.mySRBG");
    this._myRankText = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.rankAndScoreTxt");
    this._myScoreText = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.rankAndScoreTxt");
    this._nextPage = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.nextBtn");
    this._prePage = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.preBtn");
    this._pageTextBG = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.pageTextBG");
    this._pageText = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.pageText");
    this._updateTimeText = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.updateTimeTxt");
    this._gridBG = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.GridBG");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreItem.vbox");
    this.addChild(this._between30_40);
    this.addChild(this._between41_50);
    this.addChild(this._bg1);
    this.addChild(this._bg2);
    this.addChild(this._bg3);
    this.addChild(this._bg4);
    this.addChild(this._rankBmp);
    this.addChild(this._nameBmp);
    this.addChild(this._scoreBmp);
    this.addChild(this._myRank);
    this.addChild(this._myScore);
    this.addChild(this._mySRBG1);
    this.addChild(this._mySRBG2);
    this.addChild(this._myRankText);
    this.addChild(this._myScoreText);
    this.addChild(this._nextPage);
    this.addChild(this._prePage);
    this.addChild(this._pageTextBG);
    this.addChild(this._pageText);
    this.addChild(this._updateTimeText);
    this.addChild(this._gridBG);
    this.addChild(this._vbox);
    this._betweenBtnGroup = new SelectedButtonGroup();
    this._betweenBtnGroup.addSelectItem(this._between30_40);
    this._betweenBtnGroup.addSelectItem(this._between41_50);
    if (PlayerManager.Instance.Self.Grade >= 41 && PlayerManager.Instance.Self.Grade <= 50) {
      this._betweenBtnGroup.selectIndex = 1;
    }
    else {
      this._betweenBtnGroup.selectIndex = 0;
    }
    PositionUtils.setPos(this._mySRBG1, "eliteGame.scoreRank.myRankbg.pos");
    PositionUtils.setPos(this._mySRBG2, "eliteGame.scoreRank.myscroebg.pos");
    PositionUtils.setPos(this._myRankText, "eliteGame.scoreRank.myRankText.pos");
    PositionUtils.setPos(this._myScoreText, "eliteGame.scoreRank.myScoreText.pos");
    this._myRankText.text = EliteGameController.Instance.Model.selfRank.toString();
    this._myScoreText.text = EliteGameController.Instance.Model.selfScore.toString();
    this._allInfo = EliteGameController.Instance.Model.scoreRankInfo;
    this.currentPage = 1;
    if (this._allInfo) {
      this._updateTimeText.text = LanguageMgr.GetTranslation("tank.tofflist.view.lastUpdateTime") + this._allInfo.lassUpdateTime;
    }
    this.showType(this._betweenBtnGroup.selectIndex);
  }

  initEvent(): void {
    this._prePage.addEventListener(MouseEvent.CLICK, $m(this, "__prePageHandler"));
    this._nextPage.addEventListener(MouseEvent.CLICK, $m(this, "__nextPagehandler"));
    this._betweenBtnGroup.addEventListener(Event.CHANGE, $m(this, "__betweenChangeHandler"));
    EliteGameController.Instance.Model.addEventListener(EliteGameEvent.SCORERANK_DATAREADY, $m(this, "__dataReady"));
    EliteGameController.Instance.Model.addEventListener(EliteGameEvent.SELF_RANK_SCORE_READY, $m(this, "__selfRankReady"));
  }

  removeEvent(): void {
    this._prePage.removeEventListener(MouseEvent.CLICK, $m(this, "__prePageHandler"));
    this._nextPage.removeEventListener(MouseEvent.CLICK, $m(this, "__nextPagehandler"));
    this._betweenBtnGroup.removeEventListener(Event.CHANGE, $m(this, "__betweenChangeHandler"));
    EliteGameController.Instance.Model.removeEventListener(EliteGameEvent.SCORERANK_DATAREADY, $m(this, "__dataReady"));
    EliteGameController.Instance.Model.removeEventListener(EliteGameEvent.SELF_RANK_SCORE_READY, $m(this, "__selfRankReady"));
  }

  __selfRankReady(param1: EliteGameEvent): void {
    this._myRankText.text = EliteGameController.Instance.Model.selfRank.toString();
    this._myScoreText.text = EliteGameController.Instance.Model.selfScore.toString();
  }

  __prePageHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.setPage(this.currentPage - 1);
  }

  __nextPagehandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.setPage(this.currentPage + 1);
  }

  __dataReady(param1: Event): void {
    this._allInfo = EliteGameController.Instance.Model.scoreRankInfo;
    this._updateTimeText.text = LanguageMgr.GetTranslation("tank.tofflist.view.lastUpdateTime") + this._allInfo.lassUpdateTime;
    this.showType(this._betweenBtnGroup.selectIndex);
  }

  __betweenChangeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.showType(this._betweenBtnGroup.selectIndex);
  }

  showType(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case EliteGameScoreRankView.type30_40:
        if (this._allInfo) {
          this.setTypeData(this._allInfo.rank30_40);
        }
        break;
      case EliteGameScoreRankView.type41_50:
        if (this._allInfo) {
          this.setTypeData(this._allInfo.rank41_50);
        }
    }
    this.setPage(1);
  }

  setTypeData(param1: EliteGameScroeRankInfo[]): void {
    this._list = param1;
    this._totalPage = Math.ceil(this._list.length / 8) == 0 ? int(int(1)) : int(int(Math.ceil(this._list.length / 8)));
  }

  setPage(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this.currentPage = param1;
    if (this._list) {
      _loc2_ = (param1 - 1) * 8;
      _loc3_ = param1 * 8 > this._list.length ? int(int(this._list.length)) : int(int(param1 * 8));
      this.setPageData(this._list.slice(_loc2_, _loc3_));
    }
  }

  setPageData(param1: EliteGameScroeRankInfo[]): void {
    var _loc3_: EliteGameScoreRankItem = null;
    this.clearItems();
    this._items = [];
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new EliteGameScoreRankItem();
      _loc3_.info = param1[_loc2_];
      this._vbox.addChild(_loc3_);
      this._items.push(_loc3_);
      _loc2_++;
    }
  }

  clearItems(): void {
    var _loc1_: number = 0;
    if (this._items && this._items.length != 0) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        ObjectUtils.disposeObject(this._items[_loc1_]);
        this._items[_loc1_] = null;
        _loc1_++;
      }
    }
    this._items = null;
  }

  dispose(): void {
    this.removeEvent();
    if (this._between30_40) {
      ObjectUtils.disposeObject(this._between30_40);
    }
    this._between30_40 = null;
    if (this._between41_50) {
      ObjectUtils.disposeObject(this._between41_50);
    }
    this._between41_50 = null;
    if (this._bg1) {
      ObjectUtils.disposeObject(this._bg1);
    }
    this._bg1 = null;
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
    }
    this._bg2 = null;
    if (this._bg3) {
      ObjectUtils.disposeObject(this._bg3);
    }
    this._bg3 = null;
    if (this._bg4) {
      ObjectUtils.disposeObject(this._bg4);
    }
    this._bg4 = null;
    if (this._rankBmp) {
      ObjectUtils.disposeObject(this._rankBmp);
    }
    this._rankBmp = null;
    if (this._nameBmp) {
      ObjectUtils.disposeObject(this._nameBmp);
    }
    this._nameBmp = null;
    if (this._scoreBmp) {
      ObjectUtils.disposeObject(this._scoreBmp);
    }
    this._scoreBmp = null;
    if (this._myRank) {
      ObjectUtils.disposeObject(this._myRank);
    }
    this._myRank = null;
    if (this._myScore) {
      ObjectUtils.disposeObject(this._myScore);
    }
    this._myScore = null;
    if (this._mySRBG1) {
      ObjectUtils.disposeObject(this._mySRBG1);
    }
    this._mySRBG1 = null;
    if (this._mySRBG2) {
      ObjectUtils.disposeObject(this._mySRBG2);
    }
    this._mySRBG2 = null;
    if (this._myRankText) {
      ObjectUtils.disposeObject(this._myRankText);
    }
    this._myRankText = null;
    if (this._myScoreText) {
      ObjectUtils.disposeObject(this._myScoreText);
    }
    this._myScoreText = null;
    if (this._nextPage) {
      ObjectUtils.disposeObject(this._nextPage);
    }
    this._nextPage = null;
    if (this._prePage) {
      ObjectUtils.disposeObject(this._prePage);
    }
    this._prePage = null;
    if (this._pageTextBG) {
      ObjectUtils.disposeObject(this._pageTextBG);
    }
    this._pageTextBG = null;
    if (this._pageText) {
      ObjectUtils.disposeObject(this._pageText);
    }
    this._pageText = null;
    if (this._updateTimeText) {
      ObjectUtils.disposeObject(this._updateTimeText);
    }
    this._updateTimeText = null;
    if (this._gridBG) {
      ObjectUtils.disposeObject(this._gridBG);
    }
    this._gridBG = null;
    this.clearItems();
    if (this._vbox) {
      ObjectUtils.disposeObject(this._vbox);
    }
    this._vbox = null;
    this._allInfo = null;
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EliteGameScoreRankView, "eliteGame.view.EliteGameScoreRankView", {
  implements: [Disposeable],
  fields(this: EliteGameScoreRankView) {
    this._between30_40 ??= null;
    this._between41_50 ??= null;
    this._betweenBtnGroup ??= null;
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._bg4 ??= null;
    this._rankBmp ??= null;
    this._nameBmp ??= null;
    this._scoreBmp ??= null;
    this._myRank ??= null;
    this._myScore ??= null;
    this._mySRBG1 ??= null;
    this._mySRBG2 ??= null;
    this._myRankText ??= null;
    this._myScoreText ??= null;
    this._nextPage ??= null;
    this._prePage ??= null;
    this._pageTextBG ??= null;
    this._pageText ??= null;
    this._updateTimeText ??= null;
    this._gridBG ??= null;
    this._vbox ??= null;
    this._items ??= null;
    this._allInfo ??= null;
    this._list ??= null;
    this._totalPage = 1;
    this._currentPage ??= 0;
  },
  describe: "a:currentPage:int:readwrite",
});
