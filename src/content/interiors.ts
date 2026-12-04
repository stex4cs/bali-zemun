import { l, type L10n } from "@/lib/i18n";
import { interiorPhoto, type Photo } from "@/lib/images";

/**
 * Every individually designed room and suite in the hotel, one entry per physical
 * interior. Photo counts must match INTERIORS in scripts/export_web.py.
 * Names describe each interior's design; TODO: replace with the hotel's own room names if it has them.
 */
export type Interior = { id: string; kind: "suite" | "room"; name: L10n; photos: Photo[] };

const def = (id: string, kind: Interior["kind"], count: number, name: L10n): Interior => ({
  id,
  kind,
  name,
  photos: Array.from({ length: count }, (_, i) => interiorPhoto(id, i + 1, name)),
});

export const interiors: Interior[] = [
  def("spa-apartman", "suite", 4, l("Apartman sa saunom i đakuzijem", "Suite with Sauna and Jacuzzi", "Suite mit Sauna und Whirlpool", "Люкс с сауной и джакузи")),
  def("zlatni-apartman", "suite", 4, l("Zlatni apartman", "Golden Suite", "Goldene Suite", "Золотой люкс")),
  def("apartman-baldahin", "suite", 4, l("Apartman sa baldahinom", "Four-Poster Suite", "Suite mit Himmelbett", "Люкс с балдахином")),
  def("beli-apartman", "suite", 4, l("Beli apartman", "White Suite", "Weiße Suite", "Белый люкс")),
  def("studio", "suite", 4, l("Studio apartman sa kuhinjom", "Studio Apartment with Kitchen", "Studio-Apartment mit Küche", "Студия с кухней")),
  def("kamena", "room", 4, l("Soba sa kamenim zidovima", "Stone Room", "Steinzimmer", "Номер с каменными стенами")),
  def("crno-zlatna", "room", 4, l("Crno-zlatna soba", "Black and Gold Room", "Schwarz-goldenes Zimmer", "Чёрно-золотой номер")),
  def("stuko", "room", 4, l("Soba sa štukaturom", "Stucco Room", "Stuckzimmer", "Номер с лепниной")),
  def("narandzasta", "room", 4, l("Jantarna soba", "Amber Room", "Bernsteinzimmer", "Янтарный номер")),
  def("srebrno-bela", "room", 4, l("Srebrno-bela soba", "Silver and White Room", "Silber-weißes Zimmer", "Серебристо-белый номер")),
  def("crvena", "room", 4, l("Soba sa okruglim krevetom", "Round Bed Room", "Zimmer mit rundem Bett", "Номер с круглой кроватью")),
  def("bordo", "room", 3, l("Bordo soba", "Burgundy Room", "Bordeauxrotes Zimmer", "Бордовый номер")),
  def("plava", "room", 3, l("Plava soba", "Blue Room", "Blaues Zimmer", "Синий номер")),
  def("zlatno-bela", "room", 3, l("Zlatno-bela soba", "Gold and White Room", "Gold-weißes Zimmer", "Золотисто-белый номер")),
  def("srebrna", "room", 3, l("Srebrna soba", "Silver Room", "Silbernes Zimmer", "Серебряный номер")),
  def("maslinasta", "room", 3, l("Maslinasta soba", "Olive Room", "Olivgrünes Zimmer", "Оливковый номер")),
  def("siva", "room", 3, l("Siva soba", "Grey Room", "Graues Zimmer", "Серый номер")),
  def("crni-krevet", "room", 3, l("Ebanovina soba", "Ebony Room", "Ebenholzzimmer", "Номер «Эбен»")),
  def("oslikana", "room", 3, l("Soba sa oslikanim zidovima", "Painted Room", "Bemaltes Zimmer", "Номер с росписью")),
  def("ljubicasta", "room", 3, l("Lila soba", "Lilac Room", "Fliederzimmer", "Сиреневый номер")),
  def("belo-crna", "room", 3, l("Belo-crna soba", "Black and White Room", "Schwarz-weißes Zimmer", "Чёрно-белый номер")),
  def("belo-crna-fotelje", "room", 3, l("Belo-crna soba sa salonom", "Black and White Room with Lounge", "Schwarz-weißes Zimmer mit Sitzecke", "Чёрно-белый номер с гостиной")),
  def("dvokrevetna", "room", 3, l("Soba sa odvojenim krevetima", "Twin Room", "Zweibettzimmer", "Номер с раздельными кроватями")),
  def("zelena", "room", 2, l("Zelena soba", "Green Room", "Grünes Zimmer", "Зелёный номер")),
];

export const getInterior = (id: string) => interiors.find((i) => i.id === id)!;
