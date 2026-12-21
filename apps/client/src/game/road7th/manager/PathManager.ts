// Gerado de `road7th/manager/PathManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML } from "@ddt/flash/as3";

export class PathManager {
  static _site: string = null;
  static _language: string = null;
  static _flashSite: string = "";
  static _requestPath: string = "";

  constructor() {
    $init(this);
  }

  static get FLASHSITE(): string {
    return PathManager._flashSite;
  }

  static get site(): string {
    return PathManager._site;
  }

  static initialize(config: XML): void {
    PathManager._flashSite = String(config.child("FLASHSITE").attribute("value"));
    PathManager._site = String(config.child("SITE").attribute("value"));
    PathManager._language = String(config.child("LANGUAGE").attribute("value"));
    PathManager._requestPath = String(config.child("REQUEST_PATH").attribute("value"));
  }

  static solveRequestPath(path: string): string {
    return PathManager._requestPath + path + "?rn=" + Math.random();
  }

  static solveHatPath(sex: string, id: number): string {
    id |= 0;
    var s: string = sex == "male" ? "m" : "f";
    return PathManager._site + "image/equip/" + s + "/head/head" + id + "/1/game.png";
  }

  static solveWeaponPath(id: string): string {
    return PathManager._site + "image/arm/" + id + "/1/1/game.png";
  }

  static solveMapNPCPath(id: string): string {
    return PathManager._site + "image/game/living/living" + id + ".swf";
  }

  static solveCharacterPath(sex: string): string {
    return PathManager._flashSite + "ui/" + PathManager._language + "/img/trainer/character/" + sex + ".png";
  }

  static solveResourcePath(resource: string): string {
    return PathManager._flashSite + "ui/" + PathManager._language + "/swf/" + resource + ".swf?rn=" + Math.random();
  }

  static solveBombPath(id: number): string {
    id |= 0;
    return PathManager._site + "bomb/" + id + ".swf" + "?lv=" + Math.random();
  }

  static get mapback(): string {
    return PathManager._site + "image/map/{id}/back.jpg";
  }

  static get mapdead(): string {
    return PathManager._site + "image/map/{id}/dead.png";
  }

  static solveBlastOut(id: number): string {
    id |= 0;
    return PathManager._site + "image/bomb/blastOut/blastOut" + id + ".swf" + "?lv=" + Math.random();
  }

  static solveBullet(blastOutID: number): string {
    blastOutID |= 0;
    return PathManager._site + "image/bomb/bullet/bullet" + blastOutID + ".swf" + "?lv=" + Math.random();
  }

  static solveCrater(craterID: number): string {
    craterID |= 0;
    return PathManager._site + "image/bomb/crater/" + craterID + "/crater.png";
  }

  static solveCraterBrink(id: number): string {
    id |= 0;
    return PathManager._site + "image/bomb/crater/" + id + "/craterBrink.png";
  }

}
$class(PathManager, "road7th.manager.PathManager");
