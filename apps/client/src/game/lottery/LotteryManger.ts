// Gerado de `lottery/LotteryManger.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { LotteryWorldWagerAnalyzer } from "./data/LotteryWorldWagerAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class LotteryManger {
  constructor() {
    $init(this);
  }

  setup(): void {
  }

  refreshTotalAmount(): void {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("Casdfsdf.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.data.analyze.MyAcademyPlayersAnalyze");
    _loc2_.analyzer = new LotteryWorldWagerAnalyzer($m(this, "onLoadCardLotteryInfoComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  onLoadCardLotteryInfoComplete(param1: LotteryWorldWagerAnalyzer): void {
    param1.worldWager;
  }

  __onLoadError(param1: LoaderEvent): void {
  }

}
$class(LotteryManger, "lottery.LotteryManger");
