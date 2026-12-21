// Gerado de `game/model/GameNeedMovieInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { PathManager } from "../../ddt/manager/PathManager";
import { LoadBombManager } from "../../ddt/manager/LoadBombManager";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";

export class GameNeedMovieInfo {
  declare type: number;
  declare path: string;
  declare classPath: string;
  declare bombId: number;

  constructor() {
    $init(this);
  }

  get filePath(): string {
    var _loc1_: string = "";
    if (this.type == 2) {
      _loc1_ = PathManager.SITE_MAIN;
    }
    return _loc1_ + this.path;
  }

  startBomb(): void {
    var _loc1_: string = this.classPath.replace("tank.resource.bombs.Bomb", "");
    this.bombId = int(_loc1_);
    LoadBombManager.Instance.loadLivingBomb(this.bombId);
  }

  startLoad(): void {
    if (StringUtils.endsWith(this.filePath.toLocaleLowerCase(), "jpg") || StringUtils.endsWith(this.filePath.toLocaleLowerCase(), "png")) {
      LoaderManager.Instance.creatAndStartLoad(this.filePath, BaseLoader.BITMAP_LOADER);
    }
    else {
      if (this.type == 2) {
        LoaderManager.Instance.creatAndStartLoad(this.filePath, BaseLoader.MODULE_LOADER);
      }
      if (this.type == 1) {
        this.startBomb();
      }
    }
  }

}
$class(GameNeedMovieInfo, "game.model.GameNeedMovieInfo", {
  fields(this: GameNeedMovieInfo) {
    this.type ??= 0;
    this.path ??= null;
    this.classPath ??= null;
    this.bombId ??= 0;
  },
  describe: "v:type:int;v:path:String;v:classPath:String;v:bombId:int;a:filePath:String:readonly",
});
