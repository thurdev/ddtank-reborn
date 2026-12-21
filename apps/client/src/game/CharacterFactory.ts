// Gerado de `CharacterFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $keys, XML, XMLList, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { CharacterType } from "./character/CharacterType";
import { SimpleBitmapCharacter } from "./character/SimpleBitmapCharacter";
import { ComplexBitmapCharacter } from "./character/ComplexBitmapCharacter";
import { MovieClipCharacter } from "./character/MovieClipCharacter";
import { Loader } from "@ddt/flash/display/Loader";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import type { ICharacter } from "./character/ICharacter";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class CharacterFactory {
  declare _filse: Dictionary;
  declare _loadedResource: any[];
  declare _bitmapdatas: Dictionary;
  declare _characterDefines: Dictionary;
  declare _movieClips: Dictionary;
  declare _loader: URLLoader;

  static _instance: CharacterFactory = null;

  constructor() {
    $init(this);
    this._loadedResource = [];
    this._bitmapdatas = new Dictionary();
    this._characterDefines = new Dictionary();
    this._movieClips = new Dictionary();
    this._loader = new URLLoader();
    this._loader.dataFormat = URLLoaderDataFormat.BINARY;
  }

  static get Instance(): CharacterFactory {
    if (CharacterFactory._instance == null) {
      CharacterFactory._instance = new CharacterFactory();
    }
    return CharacterFactory._instance;
  }

  addResource(url: string): URLLoader {
    var onComplete: Function = null;
    onComplete = null;
    onComplete = (event: Event): void => {
      this._loader.removeEventListener(Event.COMPLETE, onComplete);
      var data: ByteArray = this._loader.data;
      this.readFile(data);
      this._loadedResource.push(url);
    };
    var request: URLRequest = new URLRequest(url);
    this._loader.addEventListener(Event.COMPLETE, onComplete, false, 99);
    this._loader.load(request);
    return this._loader;
  }

  hasResource(url: string): boolean {
    return this._loadedResource.indexOf(url) > -1;
  }

  hasChactater(label: string): boolean {
    return this._characterDefines.get(label) != null;
  }

  creatChacrater(label: string): ICharacter {
    var define: XML = null;
    var fileName: any = null;
    var result: ICharacter = null;
    for (fileName of $keys(this._characterDefines)) {
      if (this._characterDefines.get(fileName)[label]) {
        define = this._characterDefines.get(fileName)[label];
        break;
      }
    }
    if (define) {
      if (int(define.attribute("type")) == CharacterType.SIMPLE_BITMAP_TYPE) {
        result = new SimpleBitmapCharacter(this._bitmapdatas.get(fileName)[String(define.attribute("resource"))], define);
      }
      else if (int(define.attribute("type")) == CharacterType.COMPLEX_BITMAP_TYPE) {
        result = new ComplexBitmapCharacter(this._bitmapdatas.get(fileName), define);
      }
      else if (int(define.attribute("type")) == CharacterType.MOVIECLIP_TYPE) {
        result = new MovieClipCharacter(null, define, label);
      }
    }
    return result;
  }

  releaseResource(): void {
    var bms: Dictionary = null;
    var bm: BitmapData = null;
    for (bms of $each(this._bitmapdatas)) {
      for (bm of $each(bms)) {
        bm.dispose();
      }
    }
    this._bitmapdatas = new Dictionary();
    this._filse = new Dictionary();
    this._characterDefines = new Dictionary();
  }

  hasFile(name: string): boolean {
    return this._filse.get(name) == true;
  }

  addFile(name: string, file: ByteArray): void {
    this._filse.set(name, true);
    this.readFile(file);
  }

  readFile(file: ByteArray): void {
    var bitmapdatas: Dictionary = null;
    var loaderComplete: Function = null;
    bitmapdatas = null;
    loaderComplete = null;
    var label: string = null;
    var content: ByteArray = null;
    var contentLen: number = 0;
    var loader: Loader = null;
    var swfLabel: string = null;
    var swfContent: ByteArray = null;
    var swfLen: number = 0;
    var ld: Loader = null;
    var context: LoaderContext = null;
    var description: XML = null;
    loaderComplete = (event: Event): void => {
      var ld: Loader = (event.target as LoaderInfo).loader;
      ld.contentLoaderInfo.removeEventListener(Event.COMPLETE, loaderComplete);
      bitmapdatas.set(ld.name, (ld.content as Bitmap).bitmapData);
    };
    if (file.position == 0) {
      file.uncompress();
    }
    else {
      file.position = 0;
    }
    var assetNum: number = 0;
    var assetInitNum: number = 0;
    var swfNum: number = 0;
    var swfInitNum: number = 0;
    var monstNum: number = 0;
    assetNum = file.readByte();
    for (var i: number = 0; i < assetNum; i++) {
      label = file.readUTF();
      content = new ByteArray();
      contentLen = file.readUnsignedInt();
      file.readBytes(content, 0, contentLen);
      loader = new Loader();
      loader.name = label;
      loader.contentLoaderInfo.addEventListener(Event.COMPLETE, loaderComplete);
      loader.loadBytes(content);
    }
    swfNum = file.readByte();
    for (var j: number = 0; j < swfNum; j++) {
      swfLabel = file.readUTF();
      swfContent = new ByteArray();
      swfLen = file.readUnsignedInt();
      file.readBytes(swfContent, 0, swfLen);
      ld = new Loader();
      context = new LoaderContext(false, ApplicationDomain.currentDomain);
      ld.loadBytes(swfContent, context);
    }
    var fileDescription: XML = new XML(file.readUTF());
    var characters: XMLList = fileDescription.descendants("character");
    var fileName: string = String(fileDescription.attribute("fileName"));
    bitmapdatas = new Dictionary();
    var characterDefines: Dictionary = new Dictionary();
    monstNum = characters.length();
    for (var k: number = 0; k < monstNum; k++) {
      description = characters[k];
      characterDefines.set(String(description.attribute("label")), description);
    }
    this._characterDefines.set(fileName, characterDefines);
    this._bitmapdatas.set(fileName, bitmapdatas);
  }

}
$class(CharacterFactory, "CharacterFactory", {
  fields(this: CharacterFactory) {
    this._filse ??= null;
    this._loadedResource ??= null;
    this._bitmapdatas ??= null;
    this._characterDefines ??= null;
    this._movieClips ??= null;
    this._loader ??= null;
    this._filse = new Dictionary();
  },
});
